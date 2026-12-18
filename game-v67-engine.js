var $d=0,xh=1,jd=2;var ef=1,pc=2,ei=3,wi=0,sn=1,zt=2;var Mi=0,Es=1,Ft=2,yh=3,bh=4,Qd=5,ki=100,ep=101,tp=102,_h=103,Mh=104,np=200,ip=201,sp=202,rp=203,Ml=204,vl=205,op=206,ap=207,lp=208,cp=209,hp=210,up=211,fp=212,dp=213,pp=214,mp=0,gp=1,xp=2,Io=3,yp=4,bp=5,_p=6,Mp=7,mc=0,vp=1,Sp=2,vi=0,wp=1,Tp=2,Ap=3,Nr=4,Ep=5,Rp=6;var tf=300,Ps=301,Is=302,_r=303,Sl=304,ua=306,Vn=1e3,ln=1001,wl=1002,an=1003,vh=1004;var Oa=1005;var bn=1006,Cp=1007;var Mr=1008;var Si=1009,Pp=1010,Ip=1011,gc=1012,nf=1013,bi=1014,_i=1015,vr=1016,sf=1017,rf=1018,Fi=1020,Lp=1021,Ln=1023,Dp=1024,Np=1025,Oi=1026,Ls=1027,kp=1028,of=1029,Up=1030,af=1031,lf=1033,za=33776,Ba=33777,Ha=33778,Ga=33779,Sh=35840,wh=35841,Th=35842,Ah=35843,cf=36196,Eh=37492,Rh=37496,Ch=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Nh=37813,kh=37814,Uh=37815,Fh=37816,Oh=37817,zh=37818,Bh=37819,Hh=37820,Gh=37821,Va=36492,Vh=36494,Wh=36495,Fp=36283,Xh=36284,Yh=36285,qh=36286;var Lo=2300,Do=2301,Wa=2302,Zh=2400,Kh=2401,Jh=2402;var hf=3e3,zi=3001,Op=3200,zp=3201,xc=0,Bp=1,_n="",ft="srgb",ri="srgb-linear",yc="display-p3",fa="display-p3-linear",No="linear",Ct="srgb",ko="rec709",Uo="p3";var ns=7680;var $h=519,Hp=512,Gp=513,Vp=514,uf=515,Wp=516,Xp=517,Yp=518,qp=519,Tl=35044;var jh="300 es",Al=1035,ii=2e3,Fo=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xa=Math.PI/180,El=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Zp(i,e){return(i%e+e)%e}function Ya(i,e,t){return(1-t)*i+t*e}function Qh(i){return(i&i-1)===0&&i!==0}function Rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],M=s[1],y=s[4],_=s[7],A=s[2],S=s[5],T=s[8];return r[0]=o*x+a*M+l*A,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*T,r[1]=c*x+h*M+u*A,r[4]=c*p+h*y+u*S,r[7]=c*m+h*_+u*T,r[2]=f*x+d*M+g*A,r[5]=f*p+d*y+g*S,r[8]=f*m+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new ut;function ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=Oo("canvas");return i.style.display="block",i}var eu={};function mr(i){i in eu||(eu[i]=!0)}var tu=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nu=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$r={[ri]:{transfer:No,primaries:ko,toReference:i=>i,fromReference:i=>i},[ft]:{transfer:Ct,primaries:ko,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fa]:{transfer:No,primaries:Uo,toReference:i=>i.applyMatrix3(nu),fromReference:i=>i.applyMatrix3(tu)},[yc]:{transfer:Ct,primaries:Uo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(nu),fromReference:i=>i.applyMatrix3(tu).convertLinearToSRGB()}},Jp=new Set([ri,fa]),vt={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Jp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=$r[e].toReference,s=$r[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return $r[i].primaries},getTransfer:function(i){return i===_n?No:$r[i].transfer}};function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Za(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,zo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Oo("canvas")),is.width=e.width,is.height=e.height;let n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},$p=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=si(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var jp=0,Mn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=bn,o=Mr,a=Ln,l=Si,c=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=si(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===zi?ft:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ft?zi:hf}set encoding(e){mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===zi?ft:_n}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=tf;Mn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,A=(m+1)/2,S=(h+f)/4,T=(u+x)/4,L=(g+p)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=T/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===zi?ft:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pl=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,m*M);p=Math.sin(p*S)/A,a=Math.sin(a*S)/A}let _=a*M;if(l=l*p+f*_,c=c*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new B,iu=new Wn,ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Qr.subVectors(this.max,or),ss.subVectors(e.a,or),rs.subVectors(e.b,or),os.subVectors(e.c,or),pi.subVectors(rs,ss),mi.subVectors(os,rs),Pi.subVectors(ss,os);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Pi.z,Pi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Pi.z,0,-Pi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Pi.y,Pi.x,0];return!$a(t,ss,rs,os,Qr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,ss,rs,os,Qr))?!1:(eo.crossVectors(pi,mi),t=[eo.x,eo.y,eo.z],$a(t,ss,rs,os,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,jr=new ai,ss=new B,rs=new B,os=new B,pi=new B,mi=new B,Pi=new B,or=new B,Qr=new B,eo=new B,Ii=new B;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);let a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qp=new ai,ar=new B,ja=new B,li=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(ja)),this.expandByPoint(ar.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new B,Qa=new B,to=new B,gi=new B,el=new B,no=new B,tl=new B,Sr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Qa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=gi.dot(this.direction),l=-gi.dot(to),c=gi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(to,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),no.subVectors(n,e),tl.crossVectors(el,no);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);let l=a*this.direction.dot(no.crossVectors(gi,no));if(l<0)return null;let c=a*this.direction.dot(el.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(tl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e0,e,t0)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),xi.crossVectors(n,pn),xi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),xi.crossVectors(n,pn)),xi.normalize(),io.crossVectors(pn,xi),s[0]=xi.x,s[4]=io.x,s[8]=pn.x,s[1]=xi.y,s[5]=io.y,s[9]=pn.y,s[2]=xi.z,s[6]=io.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],M=n[3],y=n[7],_=n[11],A=n[15],S=s[0],T=s[4],L=s[8],v=s[12],b=s[1],E=s[5],P=s[9],X=s[13],I=s[2],D=s[6],H=s[10],Z=s[14],W=s[3],J=s[7],Y=s[11],G=s[15];return r[0]=o*S+a*b+l*I+c*W,r[4]=o*T+a*E+l*D+c*J,r[8]=o*L+a*P+l*H+c*Y,r[12]=o*v+a*X+l*Z+c*G,r[1]=h*S+u*b+f*I+d*W,r[5]=h*T+u*E+f*D+d*J,r[9]=h*L+u*P+f*H+d*Y,r[13]=h*v+u*X+f*Z+d*G,r[2]=g*S+x*b+p*I+m*W,r[6]=g*T+x*E+p*D+m*J,r[10]=g*L+x*P+p*H+m*Y,r[14]=g*v+x*X+p*Z+m*G,r[3]=M*S+y*b+_*I+A*W,r[7]=M*T+y*E+_*D+A*J,r[11]=M*L+y*P+_*H+A*Y,r[15]=M*v+y*X+_*Z+A*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,S=t*M+n*y+s*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=M*T,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*T,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=y*T,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=_*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,M=l*c,y=l*h,_=l*u,A=n.x,S=n.y,T=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(g+y)*T,s[9]=(p-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===ii)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===ii)g=(o+r)*u,x=-2*u;else if(a===Fo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new B,Pn=new bt,e0=new B(0,0,0),t0=new B(1,1,1),xi=new B,io=new B,pn=new B,su=new bt,ru=new Wn,Ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},n0=0,ou=new B,ls=new Wn,$n=new bt,so=new B,lr=new B,i0=new B,s0=new Wn,au=new B(1,0,0),lu=new B(0,1,0),cu=new B(0,0,1),r0={type:"added"},o0={type:"removed"},Tt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Ds,n=new Wn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new ut}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(lr,so,this.up):$n.lookAt(so,lr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(r0)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new B(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new B,jn=new B,nl=new B,Qn=new B,cs=new B,hs=new B,hu=new B,il=new B,sl=new B,rl=new B,ro=!1,Ui=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),jn.subVectors(n,t),nl.subVectors(e,t);let o=In.dot(In),a=In.dot(jn),l=In.dot(nl),c=jn.dot(jn),h=jn.dot(nl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,n,s,r,o,a,l){return ro===!1&&(ro=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),jn.subVectors(e,t),In.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ro===!1&&(ro=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),il.subVectors(e,n);let l=cs.dot(il),c=hs.dot(il);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,s);let h=cs.dot(sl),u=hs.dot(sl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cs,o);rl.subVectors(e,r);let d=cs.dot(rl),g=hs.dot(rl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return hu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(hu,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Zp(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ol(o,r,e+1/3),this.g=ol(o,r,e),this.b=ol(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=df[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return vt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Jt(nn.r*255,0,255))*65536+Math.round(Jt(nn.g*255,0,255))*256+Math.round(Jt(nn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ft){vt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(oo);let n=Ya(yi.h,oo.h,t),s=Ya(yi.s,oo.s,t),r=Ya(yi.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ye;Ye.NAMES=df;var a0=0,Dn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=vl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new B,ao=new Ee,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}};var Vo=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var l0=0,yn=new bt,al=new Tt,us=new B,mn=new ai,cr=new ai,Kt=new B,gt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ff(e)?Wo:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(mn.min,cr.min),mn.expandByPoint(Kt),Kt.addVectors(mn.max,cr.max),mn.expandByPoint(Kt)):(mn.expandByPoint(cr.min),mn.expandByPoint(cr.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),Kt.add(us)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new B,h[b]=new B;let u=new B,f=new B,d=new B,g=new Ee,x=new Ee,p=new Ee,m=new B,M=new B;function y(b,E,P){u.fromArray(s,b*3),f.fromArray(s,E*3),d.fromArray(s,P*3),g.fromArray(o,b*2),x.fromArray(o,E*2),p.fromArray(o,P*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let X=1/(x.x*p.y-p.x*x.y);isFinite(X)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(X),M.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(X),c[b].add(m),c[E].add(m),c[P].add(m),h[b].add(M),h[E].add(M),h[P].add(M))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let b=0,E=_.length;b<E;++b){let P=_[b],X=P.start,I=P.count;for(let D=X,H=X+I;D<H;D+=3)y(n[D+0],n[D+1],n[D+2])}let A=new B,S=new B,T=new B,L=new B;function v(b){T.fromArray(r,b*3),L.copy(T);let E=c[b];A.copy(E),A.sub(T.multiplyScalar(T.dot(E))).normalize(),S.crossVectors(L,E);let X=S.dot(h[b])<0?-1:1;l[b*4]=A.x,l[b*4+1]=A.y,l[b*4+2]=A.z,l[b*4+3]=X}for(let b=0,E=_.length;b<E;++b){let P=_[b],X=P.start,I=P.count;for(let D=X,H=X+I;D<H;D+=3)v(n[D+0]),v(n[D+1]),v(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new nt(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uu=new bt,Li=new Sr,lo=new li,fu=new B,fs=new B,ds=new B,ps=new B,ll=new B,co=new B,ho=new Ee,uo=new Ee,fo=new Ee,du=new B,pu=new B,mu=new B,po=new B,mo=new B,Xe=class extends Tt{constructor(e=new gt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,e),o?co.addScaledVector(ll,h):co.addScaledVector(ll.sub(t),h))}t.add(co)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(lo.containsPoint(Li.origin)===!1&&(Li.intersectSphere(lo,fu)===null||Li.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),Li.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){let S=a.getX(_),T=a.getX(_+1),L=a.getX(_+2);s=go(this,m,e,n,c,h,u,S,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=go(this,o,e,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){let S=_,T=_+1,L=_+2;s=go(this,m,e,n,c,h,u,S,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,y=p+1,_=p+2;s=go(this,o,e,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function c0(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,fs),i.getVertexPosition(l,ds),i.getVertexPosition(c,ps);let h=c0(i,e,t,n,fs,ds,ps,po);if(h){s&&(ho.fromBufferAttribute(s,a),uo.fromBufferAttribute(s,l),fo.fromBufferAttribute(s,c),h.uv=Ui.getInterpolation(po,fs,ds,ps,ho,uo,fo,new Ee)),r&&(ho.fromBufferAttribute(r,a),uo.fromBufferAttribute(r,l),fo.fromBufferAttribute(r,c),h.uv1=Ui.getInterpolation(po,fs,ds,ps,ho,uo,fo,new Ee),h.uv2=h.uv1),o&&(du.fromBufferAttribute(o,a),pu.fromBufferAttribute(o,l),mu.fromBufferAttribute(o,c),h.normal=Ui.getInterpolation(po,fs,ds,ps,du,pu,mu,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Ui.getNormal(fs,ds,ps,u.normal),h.face=u}return h}var qe=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(x,p,m,M,y,_,A,S,T,L,v){let b=_/T,E=A/L,P=_/2,X=A/2,I=S/2,D=T+1,H=L+1,Z=0,W=0,J=new B;for(let Y=0;Y<H;Y++){let G=Y*E-X;for(let ne=0;ne<D;ne++){let K=ne*b-P;J[x]=K*M,J[p]=G*y,J[m]=I,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(ne/T),u.push(1-Y/L),Z+=1}}for(let Y=0;Y<L;Y++)for(let G=0;G<T;G++){let ne=f+G+D*Y,K=f+G+D*(Y+1),z=f+(G+1)+D*(Y+1),ce=f+(G+1)+D*Y;l.push(ne,K,ce),l.push(K,z,ce),W+=6}a.addGroup(d,W,v),d+=W,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function h0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){return i.getRenderTarget()===null?i.outputColorSpace:vt.workingColorSpace}var u0={clone:Ns,merge:on},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Il=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ms,gs,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ms,gs,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ms,gs,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===zi?ft:_n),this.texture=new Yo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===Mr&&(t.minFilter=bn),new Il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cl=new B,p0=new B,m0=new ut,ti=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cl.subVectors(n,t).cross(p0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m0.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new li,xo=new B,wr=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,p-d,_-m).normalize(),n[1].setComponents(l+r,f+c,p+d,_+m).normalize(),n[2].setComponents(l+o,f+h,p+g,_+M).normalize(),n[3].setComponents(l-o,f-h,p-g,_-M).normalize(),n[4].setComponents(l-a,f-u,p-x,_-y).normalize(),t===ii)n[5].setComponents(l+a,f+u,p+x,_+y).normalize();else if(t===Fo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function g0(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Bt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-M,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,_=M+c*(m+1),A=M+1+c*(m+1),S=M+1+c*m;d.push(y,_,S),d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`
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
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:b0,alphamap_pars_fragment:_0,alphatest_fragment:M0,alphatest_pars_fragment:v0,aomap_fragment:S0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:A0,begin_vertex:E0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:k0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:z0,common:B0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:Y0,colorspace_fragment:q0,colorspace_pars_fragment:Z0,envmap_fragment:K0,envmap_common_pars_fragment:J0,envmap_pars_fragment:$0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:hm,envmap_vertex:Q0,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:ym,lights_fragment_end:bm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Em,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:km,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:qm,dithering_fragment:Zm,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:bg,cube_vert:_g,cube_frag:Mg,depth_vert:vg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Eg,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:kg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:zg,meshphysical_vert:Bg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Wg,points_frag:Xg,shadow_vert:Yg,shadow_frag:qg,sprite_vert:Zg,sprite_frag:Kg},Oe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Gn={basic:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:on([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:on([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:on([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:on([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:on([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:on([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:on([Oe.common,Oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:on([Oe.lights,Oe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var yo={r:0,b:0,g:0};function Jg(i,e,t,n,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let M=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new Xe(new qe(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ns(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Xe(new Bt(2,2),new ci({name:"BackgroundMaterial",uniforms:Ns(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(yo,pf(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function $g(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(I,D,H,Z,W){let J=!1;if(o){let Y=x(Z,H,D);c!==Y&&(c=Y,d(c.object)),J=m(I,Z,H,W),J&&M(I,Z,H,W)}else{let Y=D.wireframe===!0;(c.geometry!==Z.id||c.program!==H.id||c.wireframe!==Y)&&(c.geometry=Z.id,c.program=H.id,c.wireframe=Y,J=!0)}W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,L(I,D,H,Z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,D,H){let Z=H.wireframe===!0,W=a[I.id];W===void 0&&(W={},a[I.id]=W);let J=W[D.id];J===void 0&&(J={},W[D.id]=J);let Y=J[Z];return Y===void 0&&(Y=p(f()),J[Z]=Y),Y}function p(I){let D=[],H=[],Z=[];for(let W=0;W<s;W++)D[W]=0,H[W]=0,Z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:Z,object:I,attributes:{},index:null}}function m(I,D,H,Z){let W=c.attributes,J=D.attributes,Y=0,G=H.getAttributes();for(let ne in G)if(G[ne].location>=0){let z=W[ne],ce=J[ne];if(ce===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),z===void 0||z.attribute!==ce||ce&&z.data!==ce.data)return!0;Y++}return c.attributesNum!==Y||c.index!==Z}function M(I,D,H,Z){let W={},J=D.attributes,Y=0,G=H.getAttributes();for(let ne in G)if(G[ne].location>=0){let z=J[ne];z===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(z=I.instanceColor));let ce={};ce.attribute=z,z&&z.data&&(ce.data=z.data),W[ne]=ce,Y++}c.attributes=W,c.attributesNum=Y,c.index=Z}function y(){let I=c.newAttributes;for(let D=0,H=I.length;D<H;D++)I[D]=0}function _(I){A(I,0)}function A(I,D){let H=c.newAttributes,Z=c.enabledAttributes,W=c.attributeDivisors;H[I]=1,Z[I]===0&&(i.enableVertexAttribArray(I),Z[I]=1),W[I]!==D&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,D),W[I]=D)}function S(){let I=c.newAttributes,D=c.enabledAttributes;for(let H=0,Z=D.length;H<Z;H++)D[H]!==I[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function T(I,D,H,Z,W,J,Y){Y===!0?i.vertexAttribIPointer(I,D,H,W,J):i.vertexAttribPointer(I,D,H,Z,W,J)}function L(I,D,H,Z){if(n.isWebGL2===!1&&(I.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let W=Z.attributes,J=H.getAttributes(),Y=D.defaultAttributeValues;for(let G in J){let ne=J[G];if(ne.location>=0){let K=W[G];if(K===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let z=K.normalized,ce=K.itemSize,_e=t.get(K);if(_e===void 0)continue;let ue=_e.buffer,Ce=_e.type,Ie=_e.bytesPerElement,Ne=n.isWebGL2===!0&&(Ce===i.INT||Ce===i.UNSIGNED_INT||K.gpuType===nf);if(K.isInterleavedBufferAttribute){let Ve=K.data,F=Ve.stride,we=K.offset;if(Ve.isInstancedInterleavedBuffer){for(let ee=0;ee<ne.locationSize;ee++)A(ne.location+ee,Ve.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let ee=0;ee<ne.locationSize;ee++)_(ne.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ee=0;ee<ne.locationSize;ee++)T(ne.location+ee,ce/ne.locationSize,Ce,z,F*Ie,(we+ce/ne.locationSize*ee)*Ie,Ne)}else{if(K.isInstancedBufferAttribute){for(let Ve=0;Ve<ne.locationSize;Ve++)A(ne.location+Ve,K.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ve=0;Ve<ne.locationSize;Ve++)_(ne.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Ve=0;Ve<ne.locationSize;Ve++)T(ne.location+Ve,ce/ne.locationSize,Ce,z,ce*Ie,ce/ne.locationSize*Ve*Ie,Ne)}}else if(Y!==void 0){let z=Y[G];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(ne.location,z);break;case 3:i.vertexAttrib3fv(ne.location,z);break;case 4:i.vertexAttrib4fv(ne.location,z);break;default:i.vertexAttrib1fv(ne.location,z)}}}}S()}function v(){P();for(let I in a){let D=a[I];for(let H in D){let Z=D[H];for(let W in Z)g(Z[W].object),delete Z[W];delete D[H]}delete a[I]}}function b(I){if(a[I.id]===void 0)return;let D=a[I.id];for(let H in D){let Z=D[H];for(let W in Z)g(Z[W].object),delete Z[W];delete D[H]}delete a[I.id]}function E(I){for(let D in a){let H=a[D];if(H[I.id]===void 0)continue;let Z=H[I.id];for(let W in Z)g(Z[W].object),delete Z[W];delete H[I.id]}}function P(){X(),h=!0,c!==l&&(c=l,d(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:P,resetDefaultState:X,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:_,disableUnusedAttributes:S}}function jg(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null)return;d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Qg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,_=o||e.has("OES_texture_float"),A=y&&_,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:A,maxSamples:S}}function e1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,_=m.clippingState||null;l.value=_,_=h(g,f,y,d);for(let A=0;A!==y;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function t1(i){let e=new WeakMap;function t(o,a){return a===_r?o.mapping=Ps:a===Sl&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_r||a===Sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qo=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=4,gu=[.125,.215,.35,.446,.526,.582],ws=20,hl=new qo,xu=new Ye,ul=null,fl=0,dl=0,Ni=(1+Math.sqrt(5))/2,xs=1/Ni,yu=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Ni,xs),new B(0,Ni,-xs),new B(xs,0,Ni),new B(-xs,0,Ni),new B(Ni,xs,0),new B(-Ni,xs,0)],Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,fl,dl),e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:vr,format:Ln,colorSpace:ri,depthBuffer:!1},s=bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n1(r)),this._blurMaterial=i1(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,n,s){let a=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(xu),h.toneMapping=vi,h.autoClear=!1;let d=new pt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new Xe(new qe,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(xu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;bo(s,M*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yu[(s-1)%yu.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,u=new Xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ws;p>ws;let m=[],M=0;for(let T=0;T<ws;++T){let L=T/x,v=Math.exp(-L*L/2);m.push(v),T===0?M+=v:T<p&&(M+=2*v)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],A=3*_*(s>y-Ss?s-y+Ss:0),S=4*(this._cubeSize-_);bo(t,A,S,3*_,2*_),l.setRenderTarget(t),l.render(u,hl)}};function n1(i){let e=[],t=[],n=[],s=i,r=i-Ss+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ss?l=gu[o-i+Ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,L=S>2?0:-1,v=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];M.set(v,x*g*S),y.set(f,p*g*S);let b=[S,S,S,S,S,S];_.set(b,m*g*S)}let A=new gt;A.setAttribute("position",new nt(M,x)),A.setAttribute("uv",new nt(y,p)),A.setAttribute("faceIndex",new nt(_,m)),e.push(A),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bu(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function i1(i,e,t){let n=new Float32Array(ws),s=new B(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function _u(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Mu(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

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
	`}function s1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_r||l===Sl,h=l===Ps||l===Is;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Zo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Zo(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function r1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function o1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,_=M.length;y<_;y+=3){let A=M[y+0],S=M[y+1],T=M[y+2];f.push(A,S,S,T,T,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let A=y+0,S=y+1,T=y+2;f.push(A,S,S,T,T,A)}}else return;let p=new(ff(f)?Wo:Vo)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function a1(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null)return;p[m](r,g,a,d*l,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let m=0;for(let M=0;M<x;M++)m+=g[M];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function l1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c1(i,e){return i[0]-e[0]}function h1(i,e){return Math.abs(e[1])-Math.abs(i[1])}function u1(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],L=0;M===!0&&(L=1),y===!0&&(L=2),_===!0&&(L=3);let v=h.attributes.position.count*L,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*g),P=new Ho(E,v,b,g);P.type=_i,P.needsUpdate=!0;let X=L*4;for(let D=0;D<g;D++){let H=A[D],Z=S[D],W=T[D],J=v*b*4*D;for(let Y=0;Y<H.count;Y++){let G=Y*X;M===!0&&(o.fromBufferAttribute(H,Y),E[J+G+0]=o.x,E[J+G+1]=o.y,E[J+G+2]=o.z,E[J+G+3]=0),y===!0&&(o.fromBufferAttribute(Z,Y),E[J+G+4]=o.x,E[J+G+5]=o.y,E[J+G+6]=o.z,E[J+G+7]=0),_===!0&&(o.fromBufferAttribute(W,Y),E[J+G+8]=o.x,E[J+G+9]=o.y,E[J+G+10]=o.z,E[J+G+11]=W.itemSize===4?o.w:1)}}x={count:g,texture:P,size:new Ee(v,b)},r.set(h,x),h.addEventListener("dispose",I)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let _=g[y];_[0]=y,_[1]=f[y]}g.sort(h1);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(c1);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let _=a[y],A=_[0],S=_[1];A!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),p&&h.getAttribute("morphNormal"+y)!==p[A]&&h.setAttribute("morphNormal"+y,p[A]),s[y]=S,m+=S):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function f1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ko=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=bi),n===void 0&&h===Ls&&(n=Fi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gf=new Mn,xf=new Ko(1,1);xf.compareFunction=uf;var yf=new Ho,bf=new Pl,_f=new Yo,vu=[],Su=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),qt(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),qt(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),qt(t,n)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xf:gf;t.setTexture2D(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bf,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_f,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yf,s)}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return _1;case 35667:case 35671:return M1;case 35668:case 35672:return v1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}function D1(i,e){i.uniform1fv(this.addr,e)}function N1(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function k1(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function U1(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function F1(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O1(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z1(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function B1(i,e){i.uniform1iv(this.addr,e)}function H1(i,e){i.uniform2iv(this.addr,e)}function G1(i,e){i.uniform3iv(this.addr,e)}function V1(i,e){i.uniform4iv(this.addr,e)}function W1(i,e){i.uniform1uiv(this.addr,e)}function X1(i,e){i.uniform2uiv(this.addr,e)}function Y1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function Z1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gf,r[o])}function K1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bf,r[o])}function J1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_f,r[o])}function $1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yf,r[o])}function j1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return k1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return B1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return X1;case 36295:return Y1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j1(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function Eu(i,e){i.seq.push(e),i.map[e.id]=e}function Q1(i,e,t){let n=i.name,s=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),o=pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eu(t,c===void 0?new Dl(a,i,e):new Nl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kl(a),Eu(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Q1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ex=37297,tx=0;function nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ix(i){let e=vt.getPrimaries(vt.workingColorSpace),t=vt.getPrimaries(i),n;switch(e===t?n="":e===Uo&&t===ko?n="LinearDisplayP3ToLinearSRGB":e===ko&&t===Uo&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case fa:return[n,"LinearTransferOETF"];case ft:case yc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function Cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+nx(i.getShaderSource(e),o)}else return s}function sx(i,e){let t=ix(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rx(i,e){let t;switch(e){case wp:t="Linear";break;case Tp:t="Reinhard";break;case Ap:t="OptimizedCineon";break;case Nr:t="ACESFilmic";break;case Rp:t="AgX";break;case Ep:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ox(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ts).join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ts).join(`
`)}function lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ts(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(hx,fx)}var ux=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fx(i,e){let t=lt[e];if(t===void 0){let n=ux.get(e);if(n!==void 0)t=lt[n];else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(dx,px)}function px(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function gx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(e="ENVMAP_MODE_REFRACTION"),e}function yx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function bx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _x(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mx(t),c=gx(t),h=xx(t),u=yx(t),f=bx(t),d=t.isWebGL2?"":ox(t),g=ax(t),x=lx(r),p=s.createProgram(),m,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ts).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ts).join(`
`),M.length>0&&(M+=`
`)):(m=[Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),M=[d,Du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?lt.tonemapping_pars_fragment:"",t.toneMapping!==vi?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Ul(o),o=Pu(o,t),o=Iu(o,t),a=Ul(a),a=Pu(a,t),a=Iu(a,t),o=Lu(o),a=Lu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let _=y+m+o,A=y+M+a,S=Ru(s,s.VERTEX_SHADER,_),T=Ru(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(P){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(S).trim(),D=s.getShaderInfoLog(T).trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let W=Cu(s,S,"vertex"),J=Cu(s,T,"fragment")}else X!==""||(I===""||D==="")&&(Z=!1);Z&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:I,prefix:m},fragmentShader:{log:D,prefix:M}})}s.deleteShader(S),s.deleteShader(T),v=new Cs(s,p),b=cx(s,p)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,ex)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var Mx=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function vx(i,e,t,n,s,r,o){let a=new Go,l=new Fl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,b,E,P,X){let I=P.fog,D=X.geometry,H=v.isMeshStandardMaterial?P.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),W=Z&&Z.mapping===ua?Z.image.height:null,J=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),v.precision);let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=Y!==void 0?Y.length:0,ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let K,z,ce,_e;if(J){let xt=Gn[J];K=xt.vertexShader,z=xt.fragmentShader}else K=v.vertexShader,z=v.fragmentShader,l.update(v),ce=l.getVertexShaderID(v),_e=l.getFragmentShaderID(v);let ue=i.getRenderTarget(),Ce=X.isInstancedMesh===!0,Ie=X.isBatchedMesh===!0,Ne=!!v.map,Ve=!!v.matcap,F=!!Z,we=!!v.aoMap,ee=!!v.lightMap,ge=!!v.bumpMap,pe=!!v.normalMap,ze=!!v.displacementMap,Ue=!!v.emissiveMap,R=!!v.metalnessMap,w=!!v.roughnessMap,j=v.anisotropy>0,Me=v.clearcoat>0,O=v.iridescence>0,te=v.sheen>0,Ae=v.transmission>0,U=j&&!!v.anisotropyMap,Q=Me&&!!v.clearcoatMap,re=Me&&!!v.clearcoatNormalMap,Te=Me&&!!v.clearcoatRoughnessMap,ie=O&&!!v.iridescenceMap,Le=O&&!!v.iridescenceThicknessMap,Pe=te&&!!v.sheenColorMap,xe=te&&!!v.sheenRoughnessMap,q=!!v.specularMap,ve=!!v.specularColorMap,fe=!!v.specularIntensityMap,Fe=Ae&&!!v.transmissionMap,Je=Ae&&!!v.thicknessMap,We=!!v.gradientMap,de=!!v.alphaMap,N=v.alphaTest>0,be=!!v.alphaHash,Se=!!v.extensions,Be=!!D.attributes.uv1,ke=!!D.attributes.uv2,tt=!!D.attributes.uv3,it=vi;return v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(it=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:z,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ie,instancing:Ce,instancingColor:Ce&&X.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ri,map:Ne,matcap:Ve,envMap:F,envMapMode:F&&Z.mapping,envMapCubeUVHeight:W,aoMap:we,lightMap:ee,bumpMap:ge,normalMap:pe,displacementMap:f&&ze,emissiveMap:Ue,normalMapObjectSpace:pe&&v.normalMapType===Bp,normalMapTangentSpace:pe&&v.normalMapType===xc,metalnessMap:R,roughnessMap:w,anisotropy:j,anisotropyMap:U,clearcoat:Me,clearcoatMap:Q,clearcoatNormalMap:re,clearcoatRoughnessMap:Te,iridescence:O,iridescenceMap:ie,iridescenceThicknessMap:Le,sheen:te,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:q,specularColorMap:ve,specularIntensityMap:fe,transmission:Ae,transmissionMap:Fe,thicknessMap:Je,gradientMap:We,opaque:v.transparent===!1&&v.blending===Es,alphaMap:de,alphaTest:N,alphaHash:be,combine:v.combine,mapUv:Ne&&x(v.map.channel),aoMapUv:we&&x(v.aoMap.channel),lightMapUv:ee&&x(v.lightMap.channel),bumpMapUv:ge&&x(v.bumpMap.channel),normalMapUv:pe&&x(v.normalMap.channel),displacementMapUv:ze&&x(v.displacementMap.channel),emissiveMapUv:Ue&&x(v.emissiveMap.channel),metalnessMapUv:R&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:U&&x(v.anisotropyMap.channel),clearcoatMapUv:Q&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(v.sheenRoughnessMap.channel),specularMapUv:q&&x(v.specularMap.channel),specularColorMapUv:ve&&x(v.specularColorMap.channel),specularIntensityMapUv:fe&&x(v.specularIntensityMap.channel),transmissionMapUv:Fe&&x(v.transmissionMap.channel),thicknessMapUv:Je&&x(v.thicknessMap.channel),alphaMapUv:de&&x(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pe||j),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:ke,vertexUv3s:tt,pointsUvs:X.isPoints===!0&&!!D.attributes.uv&&(Ne||de),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:X.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zt,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Se&&v.extensions.derivatives===!0,extensionFragDepth:Se&&v.extensions.fragDepth===!0,extensionDrawBuffers:Se&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(M(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function M(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function _(v){let b=g[v.type],E;if(b){let P=Gn[b];E=u0.clone(P.uniforms)}else E=v.uniforms;return E}function A(v,b){let E;for(let P=0,X=c.length;P<X;P++){let I=c[P];if(I.cacheKey===b){E=I,++E.usedTimes;break}}return E===void 0&&(E=new _x(i,b,v,r),c.push(E)),E}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:L}}function Sx(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||wx),n.length>1&&n.sort(f||Nu),s.length>1&&s.sort(f||Nu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ye};break;case"SpotLight":t={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rx=0;function Cx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Px(i,e){let t=new Ax,n=Ex(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new bt,a=new bt;function l(h,u){let f=0,d=0,g=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let x=0,p=0,m=0,M=0,y=0,_=0,A=0,S=0,T=0,L=0,v=0;h.sort(Cx);let b=u===!0?Math.PI:1;for(let P=0,X=h.length;P<X;P++){let I=h[P],D=I.color,H=I.intensity,Z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=D.r*H*b,d+=D.g*H*b,g+=D.b*H*b;else if(I.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(I.sh.coefficients[J],H);v++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){let Y=I.shadow,G=n.get(I);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,s.directionalShadow[x]=G,s.directionalShadowMap[x]=W,s.directionalShadowMatrix[x]=I.shadow.matrix,_++}s.directional[x]=J,x++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(D).multiplyScalar(H*b),J.distance=Z,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,s.spot[m]=J;let Y=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,Y.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[m]=Y.matrix,I.castShadow){let G=n.get(I);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,s.spotShadow[m]=G,s.spotShadowMap[m]=W,S++}m++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(D).multiplyScalar(H),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=J,M++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*b),J.distance=I.distance,J.decay=I.decay,I.castShadow){let Y=I.shadow,G=n.get(I);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,s.pointShadow[p]=G,s.pointShadowMap[p]=W,s.pointShadowMatrix[p]=I.shadow.matrix,A++}s.point[p]=J,p++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(H*b),J.groundColor.copy(I.groundColor).multiplyScalar(H*b),s.hemi[y]=J,y++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Oe.LTC_FLOAT_1,s.rectAreaLTC2=Oe.LTC_FLOAT_2):(s.rectAreaLTC1=Oe.LTC_HALF_1,s.rectAreaLTC2=Oe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Oe.LTC_FLOAT_1,s.rectAreaLTC2=Oe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Oe.LTC_HALF_1,s.rectAreaLTC2=Oe.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let E=s.hash;(E.directionalLength!==x||E.pointLength!==p||E.spotLength!==m||E.rectAreaLength!==M||E.hemiLength!==y||E.numDirectionalShadows!==_||E.numPointShadows!==A||E.numSpotShadows!==S||E.numSpotMaps!==T||E.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=v,E.directionalLength=x,E.pointLength=p,E.spotLength=m,E.rectAreaLength=M,E.hemiLength=y,E.numDirectionalShadows=_,E.numPointShadows=A,E.numSpotShadows=S,E.numSpotMaps=T,E.numLightProbes=v,s.version=Rx++)}function c(h,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let _=h[M];if(_.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(_.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(_.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let A=s.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Uu(i,e){let t=new Px(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ix(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Uu(i,e),t.set(r,[l])):o>=a.length?(l=new Uu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var zl=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Nx(i,e,t){let n=new wr,s=new Ee,r=new Ee,o=new $t,a=new zl({depthPacking:zp}),l=new Bl,c={},h=t.maxTextureSize,u={[wi]:sn,[sn]:wi,[zt]:zt},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let m=this.type;this.render=function(S,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Mi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let X=m!==ei&&this.type===ei,I=m===ei&&this.type!==ei;for(let D=0,H=S.length;D<H;D++){let Z=S[D],W=Z.shadow;if(W===void 0||W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let J=W.getFrameExtents();if(s.multiply(J),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,W.mapSize.y=r.y)),W.map===null||X===!0||I===!0){let G=this.type!==ei?{minFilter:an,magFilter:an}:{};W.map!==null&&W.map.dispose(),W.map=new oi(s.x,s.y,G),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Y=W.getViewportCount();for(let G=0;G<Y;G++){let ne=W.getViewport(G);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),P.viewport(o),W.updateMatrices(Z,G),n=W.getFrustum(),_(T,L,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&M(W,L),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,b,E)};function M(S,T){let L=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,L,d,x,null)}function y(S,T,L,v){let b=null,E=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let P=b.uuid,X=T.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let D=I[X];D===void 0&&(D=b.clone(),I[X]=D,T.addEventListener("dispose",A)),b=D}if(b.visible=T.visible,b.wireframe=T.wireframe,v===ei?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=L}return b}function _(S,T,L,v,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let X=e.update(S),I=S.material;if(Array.isArray(I)){let D=X.groups;for(let H=0,Z=D.length;H<Z;H++){let W=D[H],J=I[W.materialIndex];if(J&&J.visible){let Y=y(S,J,v,b);S.onBeforeShadow(i,S,T,L,X,Y,W),i.renderBufferDirect(L,null,X,Y,S,W),S.onAfterShadow(i,S,T,L,X,Y,W)}}}else if(I.visible){let D=y(S,I,v,b);S.onBeforeShadow(i,S,T,L,X,D,null),i.renderBufferDirect(L,null,X,D,S,null),S.onAfterShadow(i,S,T,L,X,D,null)}}let P=S.children;for(let X=0,I=P.length;X<I;X++)_(P[X],T,L,v,b)}function A(S){S.target.removeEventListener("dispose",A);for(let L in c){let v=c[L],b=S.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function kx(i,e,t){let n=t.isWebGL2;function s(){let N=!1,be=new $t,Se=null,Be=new $t(0,0,0,0);return{setMask:function(ke){Se!==ke&&!N&&(i.colorMask(ke,ke,ke,ke),Se=ke)},setLocked:function(ke){N=ke},setClear:function(ke,tt,it,dt,xt){xt===!0&&(ke*=dt,tt*=dt,it*=dt),be.set(ke,tt,it,dt),Be.equals(be)===!1&&(i.clearColor(ke,tt,it,dt),Be.copy(be))},reset:function(){N=!1,Se=null,Be.set(-1,0,0,0)}}}function r(){let N=!1,be=null,Se=null,Be=null;return{setTest:function(ke){ke?Ie(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ke){be!==ke&&!N&&(i.depthMask(ke),be=ke)},setFunc:function(ke){if(Se!==ke){switch(ke){case mp:i.depthFunc(i.NEVER);break;case gp:i.depthFunc(i.ALWAYS);break;case xp:i.depthFunc(i.LESS);break;case Io:i.depthFunc(i.LEQUAL);break;case yp:i.depthFunc(i.EQUAL);break;case bp:i.depthFunc(i.GEQUAL);break;case _p:i.depthFunc(i.GREATER);break;case Mp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ke}},setLocked:function(ke){N=ke},setClear:function(ke){Be!==ke&&(i.clearDepth(ke),Be=ke)},reset:function(){N=!1,be=null,Se=null,Be=null}}}function o(){let N=!1,be=null,Se=null,Be=null,ke=null,tt=null,it=null,dt=null,xt=null;return{setTest:function(ct){N||(ct?Ie(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ct){be!==ct&&!N&&(i.stencilMask(ct),be=ct)},setFunc:function(ct,It,yt){(Se!==ct||Be!==It||ke!==yt)&&(i.stencilFunc(ct,It,yt),Se=ct,Be=It,ke=yt)},setOp:function(ct,It,yt){(tt!==ct||it!==It||dt!==yt)&&(i.stencilOp(ct,It,yt),tt=ct,it=It,dt=yt)},setLocked:function(ct){N=ct},setClear:function(ct){xt!==ct&&(i.clearStencil(ct),xt=ct)},reset:function(){N=!1,be=null,Se=null,Be=null,ke=null,tt=null,it=null,dt=null,xt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,y=null,_=null,A=null,S=null,T=null,L=null,v=new Ye(0,0,0),b=0,E=!1,P=null,X=null,I=null,D=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=J>=2);let G=null,ne={},K=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),ce=new $t().fromArray(K),_e=new $t().fromArray(z);function ue(N,be,Se,Be){let ke=new Uint8Array(4),tt=i.createTexture();i.bindTexture(N,tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<Se;it++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(be,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(be+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return tt}let Ce={};Ce[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ce[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ie(i.DEPTH_TEST),l.setFunc(Io),Ue(!1),R(xh),Ie(i.CULL_FACE),pe(Mi);function Ie(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Ne(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Ve(N,be){return d[N]!==be?(i.bindFramebuffer(N,be),d[N]=be,n&&(N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=be),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=be)),!0):!1}function F(N,be){let Se=x,Be=!1;if(N)if(Se=g.get(be),Se===void 0&&(Se=[],g.set(be,Se)),N.isWebGLMultipleRenderTargets){let ke=N.texture;if(Se.length!==ke.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,it=ke.length;tt<it;tt++)Se[tt]=i.COLOR_ATTACHMENT0+tt;Se.length=ke.length,Be=!0}}else Se[0]!==i.COLOR_ATTACHMENT0&&(Se[0]=i.COLOR_ATTACHMENT0,Be=!0);else Se[0]!==i.BACK&&(Se[0]=i.BACK,Be=!0);Be&&(t.isWebGL2?i.drawBuffers(Se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Se))}function we(N){return p!==N?(i.useProgram(N),p=N,!0):!1}let ee={[ki]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[_h]=i.MIN,ee[Mh]=i.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(ee[_h]=N.MIN_EXT,ee[Mh]=N.MAX_EXT)}let ge={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(N,be,Se,Be,ke,tt,it,dt,xt,ct){if(N===Mi){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(Ie(i.BLEND),m=!0),N!==Qd){if(N!==M||ct!==E){if((y!==ki||S!==ki)&&(i.blendEquation(i.FUNC_ADD),y=ki,S=ki),ct)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}_=null,A=null,T=null,L=null,v.set(0,0,0),b=0,M=N,E=ct}return}ke=ke||be,tt=tt||Se,it=it||Be,(be!==y||ke!==S)&&(i.blendEquationSeparate(ee[be],ee[ke]),y=be,S=ke),(Se!==_||Be!==A||tt!==T||it!==L)&&(i.blendFuncSeparate(ge[Se],ge[Be],ge[tt],ge[it]),_=Se,A=Be,T=tt,L=it),(dt.equals(v)===!1||xt!==b)&&(i.blendColor(dt.r,dt.g,dt.b,xt),v.copy(dt),b=xt),M=N,E=!1}function ze(N,be){N.side===zt?Ne(i.CULL_FACE):Ie(i.CULL_FACE);let Se=N.side===sn;be&&(Se=!Se),Ue(Se),N.blending===Es&&N.transparent===!1?pe(Mi):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Be=N.stencilWrite;c.setTest(Be),Be&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),j(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function R(N){N!==$d?(Ie(i.CULL_FACE),N!==X&&(N===xh?i.cullFace(i.BACK):N===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),X=N}function w(N){N!==I&&(W&&i.lineWidth(N),I=N)}function j(N,be,Se){N?(Ie(i.POLYGON_OFFSET_FILL),(D!==be||H!==Se)&&(i.polygonOffset(be,Se),D=be,H=Se)):Ne(i.POLYGON_OFFSET_FILL)}function Me(N){N?Ie(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function O(N){N===void 0&&(N=i.TEXTURE0+Z-1),G!==N&&(i.activeTexture(N),G=N)}function te(N,be,Se){Se===void 0&&(G===null?Se=i.TEXTURE0+Z-1:Se=G);let Be=ne[Se];Be===void 0&&(Be={type:void 0,texture:void 0},ne[Se]=Be),(Be.type!==N||Be.texture!==be)&&(G!==Se&&(i.activeTexture(Se),G=Se),i.bindTexture(N,be||Ce[N]),Be.type=N,Be.texture=be)}function Ae(){let N=ne[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function U(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch{}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch{}}function q(){try{i.texImage2D.apply(i,arguments)}catch{}}function ve(){try{i.texImage3D.apply(i,arguments)}catch{}}function fe(N){ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function Fe(N){_e.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),_e.copy(N))}function Je(N,be){let Se=u.get(be);Se===void 0&&(Se=new WeakMap,u.set(be,Se));let Be=Se.get(N);Be===void 0&&(Be=i.getUniformBlockIndex(be,N.name),Se.set(N,Be))}function We(N,be){let Be=u.get(be).get(N);h.get(be)!==Be&&(i.uniformBlockBinding(be,Be,N.__bindingPointIndex),h.set(be,Be))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},G=null,ne={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,y=null,_=null,A=null,S=null,T=null,L=null,v=new Ye(0,0,0),b=0,E=!1,P=null,X=null,I=null,D=null,H=null,ce.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ie,disable:Ne,bindFramebuffer:Ve,drawBuffers:F,useProgram:we,setBlending:pe,setMaterial:ze,setFlipSided:Ue,setCullFace:R,setLineWidth:w,setPolygonOffset:j,setScissorTest:Me,activeTexture:O,bindTexture:te,unbindTexture:Ae,compressedTexImage2D:U,compressedTexImage3D:Q,texImage2D:q,texImage3D:ve,updateUBOMapping:Je,uniformBlockBinding:We,texStorage2D:Pe,texStorage3D:xe,texSubImage2D:re,texSubImage3D:Te,compressedTexSubImage2D:ie,compressedTexSubImage3D:Le,scissor:fe,viewport:Fe,reset:de}}function Ux(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):Oo("canvas")}function x(R,w,j,Me){let O=1;if((R.width>Me||R.height>Me)&&(O=Me/Math.max(R.width,R.height)),O<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let te=w?Rl:Math.floor,Ae=te(O*R.width),U=te(O*R.height);u===void 0&&(u=g(Ae,U));let Q=j?g(Ae,U):u;return Q.width=Ae,Q.height=U,Q.getContext("2d").drawImage(R,0,0,Ae,U),Q}else return"data"in R,R;return R}function p(R){return Qh(R.width)&&Qh(R.height)}function m(R){return a?!1:R.wrapS!==ln||R.wrapT!==ln||R.minFilter!==an&&R.minFilter!==bn}function M(R,w){return R.generateMipmaps&&w&&R.minFilter!==an&&R.minFilter!==bn}function y(R){i.generateMipmap(R)}function _(R,w,j,Me,O=!1){if(a===!1)return w;if(R!==null&&i[R]!==void 0)return i[R];let te=w;if(w===i.RED&&(j===i.FLOAT&&(te=i.R32F),j===i.HALF_FLOAT&&(te=i.R16F),j===i.UNSIGNED_BYTE&&(te=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(te=i.R8UI),j===i.UNSIGNED_SHORT&&(te=i.R16UI),j===i.UNSIGNED_INT&&(te=i.R32UI),j===i.BYTE&&(te=i.R8I),j===i.SHORT&&(te=i.R16I),j===i.INT&&(te=i.R32I)),w===i.RG&&(j===i.FLOAT&&(te=i.RG32F),j===i.HALF_FLOAT&&(te=i.RG16F),j===i.UNSIGNED_BYTE&&(te=i.RG8)),w===i.RGBA){let Ae=O?No:vt.getTransfer(Me);j===i.FLOAT&&(te=i.RGBA32F),j===i.HALF_FLOAT&&(te=i.RGBA16F),j===i.UNSIGNED_BYTE&&(te=Ae===Ct?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function A(R,w,j){return M(R,j)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){return R===an||R===vh||R===Oa?i.NEAREST:i.LINEAR}function T(R){let w=R.target;w.removeEventListener("dispose",T),v(w),w.isVideoTexture&&h.delete(w)}function L(R){let w=R.target;w.removeEventListener("dispose",L),E(w)}function v(R){let w=n.get(R);if(w.__webglInit===void 0)return;let j=R.source,Me=f.get(j);if(Me){let O=Me[w.__cacheKey];O.usedTimes--,O.usedTimes===0&&b(R),Object.keys(Me).length===0&&f.delete(j)}n.remove(R)}function b(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let j=R.source,Me=f.get(j);delete Me[w.__cacheKey],o.memory.textures--}function E(R){let w=R.texture,j=n.get(R),Me=n.get(w);if(Me.__webglTexture!==void 0&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(j.__webglFramebuffer[O]))for(let te=0;te<j.__webglFramebuffer[O].length;te++)i.deleteFramebuffer(j.__webglFramebuffer[O][te]);else i.deleteFramebuffer(j.__webglFramebuffer[O]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[O])}else{if(Array.isArray(j.__webglFramebuffer))for(let O=0;O<j.__webglFramebuffer.length;O++)i.deleteFramebuffer(j.__webglFramebuffer[O]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let O=0;O<j.__webglColorRenderbuffer.length;O++)j.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[O]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let O=0,te=w.length;O<te;O++){let Ae=n.get(w[O]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(w[O])}n.remove(w),n.remove(R)}let P=0;function X(){P=0}function I(){let R=P;return R>=s.maxTextures,P+=1,R}function D(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function H(R,w){let j=n.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){let Me=R.image;if(Me!==null){if(Me.complete!==!1){ce(j,R,w);return}}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function Z(R,w){let j=n.get(R);if(R.version>0&&j.__version!==R.version){ce(j,R,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function W(R,w){let j=n.get(R);if(R.version>0&&j.__version!==R.version){ce(j,R,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function J(R,w){let j=n.get(R);if(R.version>0&&j.__version!==R.version){_e(j,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let Y={[Vn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},G={[an]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Cp]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},ne={[Hp]:i.NEVER,[qp]:i.ALWAYS,[Gp]:i.LESS,[uf]:i.LEQUAL,[Vp]:i.EQUAL,[Yp]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function K(R,w,j){if(j?(i.texParameteri(R,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,G[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,G[w.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),w.wrapS!==ln||w.wrapT,i.texParameteri(R,i.TEXTURE_MAG_FILTER,S(w.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==an&&w.minFilter),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Me=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===an||w.minFilter!==Oa&&w.minFilter!==Mr||w.type===_i&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===vr&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(R,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function z(R,w){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));let Me=w.source,O=f.get(Me);O===void 0&&(O={},f.set(Me,O));let te=D(w);if(te!==R.__cacheKey){O[te]===void 0&&(O[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),O[te].usedTimes++;let Ae=O[R.__cacheKey];Ae!==void 0&&(O[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(w)),R.__cacheKey=te,R.__webglTexture=O[te].texture}return j}function ce(R,w,j){let Me=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Me=i.TEXTURE_3D);let O=z(R,w),te=w.source;t.bindTexture(Me,R.__webglTexture,i.TEXTURE0+j);let Ae=n.get(te);if(te.version!==Ae.__version||O===!0){t.activeTexture(i.TEXTURE0+j);let U=vt.getPrimaries(vt.workingColorSpace),Q=w.colorSpace===_n?null:vt.getPrimaries(w.colorSpace),re=w.colorSpace===_n||U===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Te=m(w)&&p(w.image)===!1,ie=x(w.image,Te,!1,s.maxTextureSize);ie=Ue(w,ie);let Le=p(ie)||a,Pe=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),q=_(w.internalFormat,Pe,xe,w.colorSpace,w.isVideoTexture);K(Me,w,Le);let ve,fe=w.mipmaps,Fe=a&&w.isVideoTexture!==!0&&q!==cf,Je=Ae.__version===void 0||O===!0,We=A(w,ie,Le);if(w.isDepthTexture)q=i.DEPTH_COMPONENT,a?w.type===_i?q=i.DEPTH_COMPONENT32F:w.type===bi?q=i.DEPTH_COMPONENT24:w.type===Fi?q=i.DEPTH24_STENCIL8:q=i.DEPTH_COMPONENT16:w.type,w.format===Oi&&q===i.DEPTH_COMPONENT&&w.type!==gc&&w.type!==bi&&(w.type=bi,xe=r.convert(w.type)),w.format===Ls&&q===i.DEPTH_COMPONENT&&(q=i.DEPTH_STENCIL,w.type!==Fi&&(w.type=Fi,xe=r.convert(w.type))),Je&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,q,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,q,ie.width,ie.height,0,Pe,xe,null));else if(w.isDataTexture)if(fe.length>0&&Le){Fe&&Je&&t.texStorage2D(i.TEXTURE_2D,We,q,fe[0].width,fe[0].height);for(let de=0,N=fe.length;de<N;de++)ve=fe[de],Fe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve.width,ve.height,Pe,xe,ve.data):t.texImage2D(i.TEXTURE_2D,de,q,ve.width,ve.height,0,Pe,xe,ve.data);w.generateMipmaps=!1}else Fe?(Je&&t.texStorage2D(i.TEXTURE_2D,We,q,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Pe,xe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,q,ie.width,ie.height,0,Pe,xe,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,q,fe[0].width,fe[0].height,ie.depth);for(let de=0,N=fe.length;de<N;de++)ve=fe[de],w.format!==Ln?Pe!==null&&(Fe?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ve.width,ve.height,ie.depth,Pe,ve.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,q,ve.width,ve.height,ie.depth,0,ve.data,0,0)):Fe?t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ve.width,ve.height,ie.depth,Pe,xe,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,q,ve.width,ve.height,ie.depth,0,Pe,xe,ve.data)}else{Fe&&Je&&t.texStorage2D(i.TEXTURE_2D,We,q,fe[0].width,fe[0].height);for(let de=0,N=fe.length;de<N;de++)ve=fe[de],w.format!==Ln?Pe!==null&&(Fe?t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ve.width,ve.height,Pe,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,de,q,ve.width,ve.height,0,ve.data)):Fe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve.width,ve.height,Pe,xe,ve.data):t.texImage2D(i.TEXTURE_2D,de,q,ve.width,ve.height,0,Pe,xe,ve.data)}else if(w.isDataArrayTexture)Fe?(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,q,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Pe,xe,ie.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,ie.width,ie.height,ie.depth,0,Pe,xe,ie.data);else if(w.isData3DTexture)Fe?(Je&&t.texStorage3D(i.TEXTURE_3D,We,q,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Pe,xe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,q,ie.width,ie.height,ie.depth,0,Pe,xe,ie.data);else if(w.isFramebufferTexture){if(Je)if(Fe)t.texStorage2D(i.TEXTURE_2D,We,q,ie.width,ie.height);else{let de=ie.width,N=ie.height;for(let be=0;be<We;be++)t.texImage2D(i.TEXTURE_2D,be,q,de,N,0,Pe,xe,null),de>>=1,N>>=1}}else if(fe.length>0&&Le){Fe&&Je&&t.texStorage2D(i.TEXTURE_2D,We,q,fe[0].width,fe[0].height);for(let de=0,N=fe.length;de<N;de++)ve=fe[de],Fe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,Pe,xe,ve):t.texImage2D(i.TEXTURE_2D,de,q,Pe,xe,ve);w.generateMipmaps=!1}else Fe?(Je&&t.texStorage2D(i.TEXTURE_2D,We,q,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,xe,ie)):t.texImage2D(i.TEXTURE_2D,0,q,Pe,xe,ie);M(w,Le)&&y(Me),Ae.__version=te.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function _e(R,w,j){if(w.image.length!==6)return;let Me=z(R,w),O=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+j);let te=n.get(O);if(O.version!==te.__version||Me===!0){t.activeTexture(i.TEXTURE0+j);let Ae=vt.getPrimaries(vt.workingColorSpace),U=w.colorSpace===_n?null:vt.getPrimaries(w.colorSpace),Q=w.colorSpace===_n||Ae===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let re=w.isCompressedTexture||w.image[0].isCompressedTexture,Te=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let de=0;de<6;de++)!re&&!Te?ie[de]=x(w.image[de],!1,!0,s.maxCubemapSize):ie[de]=Te?w.image[de].image:w.image[de],ie[de]=Ue(w,ie[de]);let Le=ie[0],Pe=p(Le)||a,xe=r.convert(w.format,w.colorSpace),q=r.convert(w.type),ve=_(w.internalFormat,xe,q,w.colorSpace),fe=a&&w.isVideoTexture!==!0,Fe=te.__version===void 0||Me===!0,Je=A(w,Le,Pe);K(i.TEXTURE_CUBE_MAP,w,Pe);let We;if(re){fe&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ve,Le.width,Le.height);for(let de=0;de<6;de++){We=ie[de].mipmaps;for(let N=0;N<We.length;N++){let be=We[N];w.format!==Ln?xe!==null&&(fe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,be.width,be.height,xe,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,ve,be.width,be.height,0,be.data)):fe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,be.width,be.height,xe,q,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,ve,be.width,be.height,0,xe,q,be.data)}}}else{We=w.mipmaps,fe&&Fe&&(We.length>0&&Je++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ve,ie[0].width,ie[0].height));for(let de=0;de<6;de++)if(Te){fe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ie[de].width,ie[de].height,xe,q,ie[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ve,ie[de].width,ie[de].height,0,xe,q,ie[de].data);for(let N=0;N<We.length;N++){let Se=We[N].image[de].image;fe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,Se.width,Se.height,xe,q,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,ve,Se.width,Se.height,0,xe,q,Se.data)}}else{fe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,xe,q,ie[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ve,xe,q,ie[de]);for(let N=0;N<We.length;N++){let be=We[N];fe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,xe,q,be.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,ve,xe,q,be.image[de])}}}M(w,Pe)&&y(i.TEXTURE_CUBE_MAP),te.__version=O.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ue(R,w,j,Me,O,te){let Ae=r.convert(j.format,j.colorSpace),U=r.convert(j.type),Q=_(j.internalFormat,Ae,U,j.colorSpace);if(!n.get(w).__hasExternalTextures){let Te=Math.max(1,w.width>>te),ie=Math.max(1,w.height>>te);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,te,Q,Te,ie,w.depth,0,Ae,U,null):t.texImage2D(O,te,Q,Te,ie,0,Ae,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),pe(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,O,n.get(j).__webglTexture,0,ge(w)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,O,n.get(j).__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let Me=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||pe(w)){let O=w.depthTexture;O&&O.isDepthTexture&&(O.type===_i?Me=i.DEPTH_COMPONENT32F:O.type===bi&&(Me=i.DEPTH_COMPONENT24));let te=ge(w);pe(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Me,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Me,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let Me=ge(w);j&&pe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,i.DEPTH24_STENCIL8,w.width,w.height):pe(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let Me=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let O=0;O<Me.length;O++){let te=Me[O],Ae=r.convert(te.format,te.colorSpace),U=r.convert(te.type),Q=_(te.internalFormat,Ae,U,te.colorSpace),re=ge(w);j&&pe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Q,w.width,w.height):pe(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let Me=n.get(w.depthTexture).__webglTexture,O=ge(w);if(w.depthTexture.format===Oi)pe(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(w.depthTexture.format===Ls)pe(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ne(R){let w=n.get(R),j=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ie(w.__webglFramebuffer,R)}else if(j){w.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Me]),w.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ce(w.__webglDepthbuffer[Me],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Ce(w.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,w,j){let Me=n.get(R);w!==void 0&&ue(Me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ne(R)}function F(R){let w=R.texture,j=n.get(R),Me=n.get(w);R.addEventListener("dispose",L),R.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=w.version,o.memory.textures++);let O=R.isWebGLCubeRenderTarget===!0,te=R.isWebGLMultipleRenderTargets===!0,Ae=p(R)||a;if(O){j.__webglFramebuffer=[];for(let U=0;U<6;U++)if(a&&w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[U]=[];for(let Q=0;Q<w.mipmaps.length;Q++)j.__webglFramebuffer[U][Q]=i.createFramebuffer()}else j.__webglFramebuffer[U]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let U=0;U<w.mipmaps.length;U++)j.__webglFramebuffer[U]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(te&&s.drawBuffers){let U=R.texture;for(let Q=0,re=U.length;Q<re;Q++){let Te=n.get(U[Q]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&R.samples>0&&pe(R)===!1){let U=te?w:[w];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Q=0;Q<U.length;Q++){let re=U[Q];j.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Q]);let Te=r.convert(re.format,re.colorSpace),ie=r.convert(re.type),Le=_(re.internalFormat,Te,ie,re.colorSpace,R.isXRRenderTarget===!0),Pe=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,j.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(j.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),K(i.TEXTURE_CUBE_MAP,w,Ae);for(let U=0;U<6;U++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ue(j.__webglFramebuffer[U][Q],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,Q);else ue(j.__webglFramebuffer[U],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);M(w,Ae)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let U=R.texture;for(let Q=0,re=U.length;Q<re;Q++){let Te=U[Q],ie=n.get(Te);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),K(i.TEXTURE_2D,Te,Ae),ue(j.__webglFramebuffer,R,Te,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,0),M(Te,Ae)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&a&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Me.__webglTexture),K(U,w,Ae),a&&w.mipmaps&&w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ue(j.__webglFramebuffer[Q],R,w,i.COLOR_ATTACHMENT0,U,Q);else ue(j.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,U,0);M(w,Ae)&&y(U),t.unbindTexture()}R.depthBuffer&&Ne(R)}function we(R){let w=p(R)||a,j=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let Me=0,O=j.length;Me<O;Me++){let te=j[Me];if(M(te,w)){let Ae=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,U=n.get(te).__webglTexture;t.bindTexture(Ae,U),y(Ae),t.unbindTexture()}}}function ee(R){if(a&&R.samples>0&&pe(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],j=R.width,Me=R.height,O=i.COLOR_BUFFER_BIT,te=[],Ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(R),Q=R.isWebGLMultipleRenderTargets===!0;if(Q)for(let re=0;re<w.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let re=0;re<w.length;re++){te.push(i.COLOR_ATTACHMENT0+re),R.depthBuffer&&te.push(Ae);let Te=U.__ignoreDepthValues!==void 0?U.__ignoreDepthValues:!1;if(Te===!1&&(R.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),Q&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[re]),Te===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ae]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ae])),Q){let ie=n.get(w[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,j,Me,0,0,j,Me,O,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let re=0;re<w.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,U.__webglColorRenderbuffer[re]);let Te=n.get(w[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}}function ge(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let w=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ue(R,w){let j=R.colorSpace,Me=R.format,O=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Al||j!==ri&&j!==_n&&vt.getTransfer(j)===Ct&&a===!1&&(e.has("EXT_sRGB")===!0&&Me===Ln?(R.format=Al,R.minFilter=bn,R.generateMipmaps=!1):w=zo.sRGBToLinear(w)),w}this.allocateTextureUnit=I,this.resetTextureUnits=X,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=W,this.setTextureCube=J,this.rebindTextures=Ve,this.setupRenderTarget=F,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=pe}function Fx(i,e,t){let n=t.isWebGL2;function s(r,o=_n){let a,l=vt.getTransfer(o);if(r===Si)return i.UNSIGNED_BYTE;if(r===sf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===rf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Pp)return i.BYTE;if(r===Ip)return i.SHORT;if(r===gc)return i.UNSIGNED_SHORT;if(r===nf)return i.INT;if(r===bi)return i.UNSIGNED_INT;if(r===_i)return i.FLOAT;if(r===vr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Lp)return i.ALPHA;if(r===Ln)return i.RGBA;if(r===Dp)return i.LUMINANCE;if(r===Np)return i.LUMINANCE_ALPHA;if(r===Oi)return i.DEPTH_COMPONENT;if(r===Ls)return i.DEPTH_STENCIL;if(r===Al)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kp)return i.RED;if(r===of)return i.RED_INTEGER;if(r===Up)return i.RG;if(r===af)return i.RG_INTEGER;if(r===lf)return i.RGBA_INTEGER;if(r===za||r===Ba||r===Ha||r===Ga)if(l===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sh||r===wh||r===Th||r===Ah)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Th)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ah)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Eh||r===Rh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Eh)return l===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Rh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ch||r===Ph||r===Ih||r===Lh||r===Dh||r===Nh||r===kh||r===Uh||r===Fh||r===Oh||r===zh||r===Bh||r===Hh||r===Gh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ch)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ph)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ih)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Hh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Va||r===Vh||r===Wh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Va)return l===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fp||r===Xh||r===Yh||r===qh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Va)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Xh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Hl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ox={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gl=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,M=[],y=[],_=new Ee,A=null,S=new Qt;S.layers.enable(1),S.viewport=new $t;let T=new Qt;T.layers.enable(2),T.viewport=new $t;let L=[S,T],v=new Hl;v.layers.enable(1),v.layers.enable(2);let b=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getGripSpace()},this.getHand=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getHandSpace()};function P(K){let z=y.indexOf(K.inputSource);if(z===-1)return;let ce=M[z];ce!==void 0&&(ce.update(K.inputSource,K.frame,c||o),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",I);for(let K=0;K<M.length;K++){let z=y[K];z!==null&&(y[K]=null,M[K].disconnect(z))}b=null,E=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting},this.setReferenceSpaceType=function(K){a=K,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",X),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new oi(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let z=null,ce=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?Ls:Oi,ce=x.stencil?Fi:bi);let ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new oi(f.textureWidth,f.textureHeight,{format:Ln,type:Si,depthTexture:new Ko(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ce=e.properties.get(m);Ce.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(K){for(let z=0;z<K.removed.length;z++){let ce=K.removed[z],_e=y.indexOf(ce);_e>=0&&(y[_e]=null,M[_e].disconnect(ce))}for(let z=0;z<K.added.length;z++){let ce=K.added[z],_e=y.indexOf(ce);if(_e===-1){for(let Ce=0;Ce<M.length;Ce++)if(Ce>=y.length){y.push(ce),_e=Ce;break}else if(y[Ce]===null){y[Ce]=ce,_e=Ce;break}if(_e===-1)break}let ue=M[_e];ue&&ue.connect(ce)}}let D=new B,H=new B;function Z(K,z,ce){D.setFromMatrixPosition(z.matrixWorld),H.setFromMatrixPosition(ce.matrixWorld);let _e=D.distanceTo(H),ue=z.projectionMatrix.elements,Ce=ce.projectionMatrix.elements,Ie=ue[14]/(ue[10]-1),Ne=ue[14]/(ue[10]+1),Ve=(ue[9]+1)/ue[5],F=(ue[9]-1)/ue[5],we=(ue[8]-1)/ue[0],ee=(Ce[8]+1)/Ce[0],ge=Ie*we,pe=Ie*ee,ze=_e/(-we+ee),Ue=ze*-we;z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ue),K.translateZ(ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let R=Ie+ze,w=Ne+ze,j=ge-Ue,Me=pe+(_e-Ue),O=Ve*Ne/w*R,te=F*Ne/w*R;K.projectionMatrix.makePerspective(j,Me,O,te,R,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function W(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.near=T.near=S.near=K.near,v.far=T.far=S.far=K.far,(b!==v.near||E!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,E=v.far);let z=K.parent,ce=v.cameras;W(v,z);for(let _e=0;_e<ce.length;_e++)W(ce[_e],z);ce.length===2?Z(v,S,T):v.projectionMatrix.copy(S.projectionMatrix),J(K,v,z)};function J(K,z,ce){ce===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=El*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)};let Y=null;function G(K,z){if(h=z.getViewerPose(c||o),g=z,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let _e=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let ue=0;ue<ce.length;ue++){let Ce=ce[ue],Ie=null;if(d!==null)Ie=d.getViewport(Ce);else{let Ve=u.getViewSubImage(f,Ce);Ie=Ve.viewport,ue===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let Ne=L[ue];Ne===void 0&&(Ne=new Qt,Ne.layers.enable(ue),Ne.viewport=new $t,L[ue]=Ne),Ne.matrix.fromArray(Ce.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ce.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ue===0&&(v.matrix.copy(Ne.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Ne)}}for(let ce=0;ce<M.length;ce++){let _e=y[ce],ue=M[ce];_e!==null&&ue!==void 0&&ue.update(_e,z,c||o)}Y&&Y(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let ne=new mf;ne.setAnimationLoop(G),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}};function zx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,pf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bx(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));let A=y.program;n.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){let y=u();M.__bindingPointIndex=y;let _=i.createBuffer(),A=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return 0}function f(M){let y=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,T=_.length;S<T;S++){let L=Array.isArray(_[S])?_[S]:[_[S]];for(let v=0,b=L.length;v<b;v++){let E=L[v];if(d(E,S,v,A)===!0){let P=E.__offset,X=Array.isArray(E.value)?E.value:[E.value],I=0;for(let D=0;D<X.length;D++){let H=X[D],Z=x(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+I,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,A){let S=M.value,T=y+"_"+_;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let L=A[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return A[T]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(M){let y=M.uniforms,_=0,A=16;for(let T=0,L=y.length;T<L;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,E=v.length;b<E;b++){let P=v[b],X=Array.isArray(P.value)?P.value:[P.value];for(let I=0,D=X.length;I<D;I++){let H=X[I],Z=x(H),W=_%A;W!==0&&A-W<Z.boundary&&(_+=A-W),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Z.storage}}}let S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture,y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Bi=class{constructor(e={}){let{canvas:t=Kp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let y=this,_=!1,A=0,S=0,T=null,L=-1,v=null,b=new $t,E=new $t,P=null,X=new Ye(0),I=0,D=t.width,H=t.height,Z=1,W=null,J=null,Y=new $t(0,0,D,H),G=new $t(0,0,D,H),ne=!1,K=new wr,z=!1,ce=!1,_e=null,ue=new bt,Ce=new Ee,Ie=new B,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return T===null?Z:1}let F=n;function we(C,$){for(let oe=0;oe<C.length;oe++){let ae=C[oe],se=t.getContext(ae,$);if(se!==null)return se}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){let $=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&$.shift(),F=we($,C),F===null)throw we($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext,F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw C}let ee,ge,pe,ze,Ue,R,w,j,Me,O,te,Ae,U,Q,re,Te,ie,Le,Pe,xe,q,ve,fe,Fe;function Je(){ee=new r1(F),ge=new Qg(F,ee,e),ee.init(ge),ve=new Fx(F,ee,ge),pe=new kx(F,ee,ge),ze=new l1(F),Ue=new Sx,R=new Ux(F,ee,pe,Ue,ge,ve,ze),w=new t1(y),j=new s1(y),Me=new g0(F,ge),fe=new $g(F,ee,Me,ge),O=new o1(F,Me,ze,fe),te=new f1(F,O,Me,ze),Pe=new u1(F,ge,R),Te=new e1(Ue),Ae=new vx(y,w,j,ee,ge,fe,Te),U=new zx(y,Ue),Q=new Tx,re=new Ix(ee,ge),Le=new Jg(y,w,j,pe,te,f,l),ie=new Nx(y,te,ge),Fe=new Bx(F,ze,ge,pe),xe=new jg(F,ee,ze,ge),q=new a1(F,ee,ze,ge),ze.programs=Ae.programs,y.capabilities=ge,y.extensions=ee,y.properties=Ue,y.renderLists=Q,y.shadowMap=ie,y.state=pe,y.info=ze}Je();let We=new Gl(y,F);this.xr=We,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(D,H,!1))},this.getSize=function(C){return C.set(D,H)},this.setSize=function(C,$,oe=!0){We.isPresenting||(D=C,H=$,t.width=Math.floor(C*Z),t.height=Math.floor($*Z),oe===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$))},this.getDrawingBufferSize=function(C){return C.set(D*Z,H*Z).floor()},this.setDrawingBufferSize=function(C,$,oe){D=C,H=$,Z=oe,t.width=Math.floor(C*oe),t.height=Math.floor($*oe),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(Y)},this.setViewport=function(C,$,oe,ae){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,$,oe,ae),pe.viewport(b.copy(Y).multiplyScalar(Z).floor())},this.getScissor=function(C){return C.copy(G)},this.setScissor=function(C,$,oe,ae){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,$,oe,ae),pe.scissor(E.copy(G).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){pe.setScissorTest(ne=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(C=!0,$=!0,oe=!0){let ae=0;if(C){let se=!1;if(T!==null){let Ge=T.texture.format;se=Ge===lf||Ge===af||Ge===of}if(se){let Ge=T.texture.type,Ze=Ge===Si||Ge===bi||Ge===gc||Ge===Fi||Ge===sf||Ge===rf,je=Le.getClearColor(),Qe=Le.getClearAlpha(),Ke=je.r,st=je.g,at=je.b;Ze?(d[0]=Ke,d[1]=st,d[2]=at,d[3]=Qe,F.clearBufferuiv(F.COLOR,0,d)):(g[0]=Ke,g[1]=st,g[2]=at,g[3]=Qe,F.clearBufferiv(F.COLOR,0,g))}else ae|=F.COLOR_BUFFER_BIT}$&&(ae|=F.DEPTH_BUFFER_BIT),oe&&(ae|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Q.dispose(),re.dispose(),Ue.dispose(),w.dispose(),j.dispose(),te.dispose(),fe.dispose(),Fe.dispose(),Ae.dispose(),We.dispose(),We.removeEventListener("sessionstart",xt),We.removeEventListener("sessionend",ct),_e&&(_e.dispose(),_e=null),It.stop()};function de(C){C.preventDefault(),_=!0}function N(){_=!1;let C=ze.autoReset,$=ie.enabled,oe=ie.autoUpdate,ae=ie.needsUpdate,se=ie.type;Je(),ze.autoReset=C,ie.enabled=$,ie.autoUpdate=oe,ie.needsUpdate=ae,ie.type=se}function be(C){}function Se(C){let $=C.target;$.removeEventListener("dispose",Se),Be($)}function Be(C){ke(C),Ue.remove(C)}function ke(C){let $=Ue.get(C).programs;$!==void 0&&($.forEach(function(oe){Ae.releaseProgram(oe)}),C.isShaderMaterial&&Ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,oe,ae,se,Ge){$===null&&($=Ne);let Ze=se.isMesh&&se.matrixWorld.determinant()<0,je=Gr(C,$,oe,ae,se);pe.setMaterial(ae,Ze);let Qe=oe.index,Ke=1;if(ae.wireframe===!0){if(Qe=O.getWireframeAttribute(oe),Qe===void 0)return;Ke=2}let st=oe.drawRange,at=oe.attributes.position,Ut=st.start*Ke,Ot=(st.start+st.count)*Ke;Ge!==null&&(Ut=Math.max(Ut,Ge.start*Ke),Ot=Math.min(Ot,(Ge.start+Ge.count)*Ke)),Qe!==null?(Ut=Math.max(Ut,0),Ot=Math.min(Ot,Qe.count)):at!=null&&(Ut=Math.max(Ut,0),Ot=Math.min(Ot,at.count));let Et=Ot-Ut;if(Et<0||Et===1/0)return;fe.setup(se,ae,je,oe,Qe);let jt,Rt=xe;if(Qe!==null&&(jt=Me.get(Qe),Rt=q,Rt.setIndex(jt)),se.isMesh)ae.wireframe===!0?(pe.setLineWidth(ae.wireframeLinewidth*Ve()),Rt.setMode(F.LINES)):Rt.setMode(F.TRIANGLES);else if(se.isLine){let rt=ae.linewidth;rt===void 0&&(rt=1),pe.setLineWidth(rt*Ve()),se.isLineSegments?Rt.setMode(F.LINES):se.isLineLoop?Rt.setMode(F.LINE_LOOP):Rt.setMode(F.LINE_STRIP)}else se.isPoints?Rt.setMode(F.POINTS):se.isSprite&&Rt.setMode(F.TRIANGLES);if(se.isBatchedMesh)Rt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)Rt.renderInstances(Ut,Et,se.count);else if(oe.isInstancedBufferGeometry){let rt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,zn=Math.min(oe.instanceCount,rt);Rt.renderInstances(Ut,Et,zn)}else Rt.render(Ut,Et)};function tt(C,$,oe){C.transparent===!0&&C.side===zt&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,ui(C,$,oe),C.side=wi,C.needsUpdate=!0,ui(C,$,oe),C.side=zt):ui(C,$,oe)}this.compile=function(C,$,oe=null){oe===null&&(oe=C),p=re.get(oe),p.init(),M.push(p),oe.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),C!==oe&&C.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights(y._useLegacyLights);let ae=new Set;return C.traverse(function(se){let Ge=se.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let je=Ge[Ze];tt(je,oe,se),ae.add(je)}else tt(Ge,oe,se),ae.add(Ge)}),M.pop(),p=null,ae},this.compileAsync=function(C,$,oe=null){let ae=this.compile(C,$,oe);return new Promise(se=>{function Ge(){if(ae.forEach(function(Ze){Ue.get(Ze).currentProgram.isReady()&&ae.delete(Ze)}),ae.size===0){se(C);return}setTimeout(Ge,10)}ee.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let it=null;function dt(C){it&&it(C)}function xt(){It.stop()}function ct(){It.start()}let It=new mf;It.setAnimationLoop(dt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(C){it=C,We.setAnimationLoop(C),C===null?It.stop():It.start()},We.addEventListener("sessionstart",xt),We.addEventListener("sessionend",ct),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0||_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera($),$=We.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,$,T),p=re.get(C,M.length),p.init(),M.push(p),ue.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(ue),ce=this.localClippingEnabled,z=Te.init(this.clippingPlanes,ce),x=Q.get(C,m.length),x.init(),m.push(x),yt(C,$,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(W,J),this.info.render.frame++,z===!0&&Te.beginShadows();let oe=p.state.shadowsArray;if(ie.render(oe,C,$),z===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),Le.render(x,C),p.setupLights(y._useLegacyLights),$.isArrayCamera){let ae=$.cameras;for(let se=0,Ge=ae.length;se<Ge;se++){let Ze=ae[se];xn(x,C,Ze,Ze.viewport)}}else xn(x,C,$);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(y,C,$),fe.resetDefaultState(),L=-1,v=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function yt(C,$,oe,ae){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){ae&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);let Ze=te.update(C),je=C.material;je.visible&&x.push(C,Ze,je,oe,Ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let Ze=te.update(C),je=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Ie.copy(Ze.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(je)){let Qe=Ze.groups;for(let Ke=0,st=Qe.length;Ke<st;Ke++){let at=Qe[Ke],Ut=je[at.materialIndex];Ut&&Ut.visible&&x.push(C,Ze,Ut,oe,Ie.z,at)}}else je.visible&&x.push(C,Ze,je,oe,Ie.z,null)}}let Ge=C.children;for(let Ze=0,je=Ge.length;Ze<je;Ze++)yt(Ge[Ze],$,oe,ae)}function xn(C,$,oe,ae){let se=C.opaque,Ge=C.transmissive,Ze=C.transparent;p.setupLightsView(oe),z===!0&&Te.setGlobalState(y.clippingPlanes,oe),Ge.length>0&&Ci(se,Ge,$,oe),ae&&pe.viewport(b.copy(ae)),se.length>0&&On(se,$,oe),Ge.length>0&&On(Ge,$,oe),Ze.length>0&&On(Ze,$,oe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ci(C,$,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;let Ge=ge.isWebGL2;_e===null&&(_e=new oi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?vr:Si,minFilter:Mr,samples:Ge?4:0})),y.getDrawingBufferSize(Ce),Ge?_e.setSize(Ce.x,Ce.y):_e.setSize(Rl(Ce.x),Rl(Ce.y));let Ze=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(X),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let je=y.toneMapping;y.toneMapping=vi,On(C,oe,ae),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e);let Qe=!1;for(let Ke=0,st=$.length;Ke<st;Ke++){let at=$[Ke],Ut=at.object,Ot=at.geometry,Et=at.material,jt=at.group;if(Et.side===zt&&Ut.layers.test(ae.layers)){let Rt=Et.side;Et.side=sn,Et.needsUpdate=!0,fn(Ut,oe,ae,Ot,Et,jt),Et.side=Rt,Et.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e)),y.setRenderTarget(Ze),y.setClearColor(X,I),y.toneMapping=je}function On(C,$,oe){let ae=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Ge=C.length;se<Ge;se++){let Ze=C[se],je=Ze.object,Qe=Ze.geometry,Ke=ae===null?Ze.material:ae,st=Ze.group;je.layers.test(oe.layers)&&fn(je,$,oe,Qe,Ke,st)}}function fn(C,$,oe,ae,se,Ge){C.onBeforeRender(y,$,oe,ae,se,Ge),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(y,$,oe,ae,C,Ge),se.transparent===!0&&se.side===zt&&se.forceSinglePass===!1?(se.side=sn,se.needsUpdate=!0,y.renderBufferDirect(oe,$,ae,se,C,Ge),se.side=wi,se.needsUpdate=!0,y.renderBufferDirect(oe,$,ae,se,C,Ge),se.side=zt):y.renderBufferDirect(oe,$,ae,se,C,Ge),C.onAfterRender(y,$,oe,ae,se,Ge)}function ui(C,$,oe){$.isScene!==!0&&($=Ne);let ae=Ue.get(C),se=p.state.lights,Ge=p.state.shadowsArray,Ze=se.state.version,je=Ae.getParameters(C,se.state,Ge,$,oe),Qe=Ae.getProgramCacheKey(je),Ke=ae.programs;ae.environment=C.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(C.isMeshStandardMaterial?j:w).get(C.envMap||ae.environment),Ke===void 0&&(C.addEventListener("dispose",Se),Ke=new Map,ae.programs=Ke);let st=Ke.get(Qe);if(st!==void 0){if(ae.currentProgram===st&&ae.lightsStateVersion===Ze)return Qs(C,je),st}else je.uniforms=Ae.getUniforms(C),C.onBuild(oe,je,y),C.onBeforeCompile(je,y),st=Ae.acquireProgram(je,Qe),Ke.set(Qe,st),ae.uniforms=je.uniforms;let at=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=Te.uniform),Qs(C,je),ae.needsLights=Tn(C),ae.lightsStateVersion=Ze,ae.needsLights&&(at.ambientLightColor.value=se.state.ambient,at.lightProbe.value=se.state.probe,at.directionalLights.value=se.state.directional,at.directionalLightShadows.value=se.state.directionalShadow,at.spotLights.value=se.state.spot,at.spotLightShadows.value=se.state.spotShadow,at.rectAreaLights.value=se.state.rectArea,at.ltc_1.value=se.state.rectAreaLTC1,at.ltc_2.value=se.state.rectAreaLTC2,at.pointLights.value=se.state.point,at.pointLightShadows.value=se.state.pointShadow,at.hemisphereLights.value=se.state.hemi,at.directionalShadowMap.value=se.state.directionalShadowMap,at.directionalShadowMatrix.value=se.state.directionalShadowMatrix,at.spotShadowMap.value=se.state.spotShadowMap,at.spotLightMatrix.value=se.state.spotLightMatrix,at.spotLightMap.value=se.state.spotLightMap,at.pointShadowMap.value=se.state.pointShadowMap,at.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.currentProgram=st,ae.uniformsList=null,st}function js(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=Cs.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Qs(C,$){let oe=Ue.get(C);oe.outputColorSpace=$.outputColorSpace,oe.batching=$.batching,oe.instancing=$.instancing,oe.instancingColor=$.instancingColor,oe.skinning=$.skinning,oe.morphTargets=$.morphTargets,oe.morphNormals=$.morphNormals,oe.morphColors=$.morphColors,oe.morphTargetsCount=$.morphTargetsCount,oe.numClippingPlanes=$.numClippingPlanes,oe.numIntersection=$.numClipIntersection,oe.vertexAlphas=$.vertexAlphas,oe.vertexTangents=$.vertexTangents,oe.toneMapping=$.toneMapping}function Gr(C,$,oe,ae,se){$.isScene!==!0&&($=Ne),R.resetTextureUnits();let Ge=$.fog,Ze=ae.isMeshStandardMaterial?$.environment:null,je=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ri,Qe=(ae.isMeshStandardMaterial?j:w).get(ae.envMap||Ze),Ke=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,st=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),at=!!oe.morphAttributes.position,Ut=!!oe.morphAttributes.normal,Ot=!!oe.morphAttributes.color,Et=vi;ae.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Et=y.toneMapping);let jt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Rt=jt!==void 0?jt.length:0,rt=Ue.get(ae),zn=p.state.lights;if(z===!0&&(ce===!0||C!==v)){let cn=C===v&&ae.id===L;Te.setState(ae,C,cn)}let Lt=!1;ae.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==zn.state.version||rt.outputColorSpace!==je||se.isBatchedMesh&&rt.batching===!1||!se.isBatchedMesh&&rt.batching===!0||se.isInstancedMesh&&rt.instancing===!1||!se.isInstancedMesh&&rt.instancing===!0||se.isSkinnedMesh&&rt.skinning===!1||!se.isSkinnedMesh&&rt.skinning===!0||se.isInstancedMesh&&rt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&rt.instancingColor===!1&&se.instanceColor!==null||rt.envMap!==Qe||ae.fog===!0&&rt.fog!==Ge||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Te.numPlanes||rt.numIntersection!==Te.numIntersection)||rt.vertexAlphas!==Ke||rt.vertexTangents!==st||rt.morphTargets!==at||rt.morphNormals!==Ut||rt.morphColors!==Ot||rt.toneMapping!==Et||ge.isWebGL2===!0&&rt.morphTargetsCount!==Rt)&&(Lt=!0):(Lt=!0,rt.__version=ae.version);let en=rt.currentProgram;Lt===!0&&(en=ui(ae,$,se));let er=!1,fi=!1,$i=!1,Zt=en.getUniforms(),An=rt.uniforms;if(pe.useProgram(en.program)&&(er=!0,fi=!0,$i=!0),ae.id!==L&&(L=ae.id,fi=!0),er||v!==C){Zt.setValue(F,"projectionMatrix",C.projectionMatrix),Zt.setValue(F,"viewMatrix",C.matrixWorldInverse);let cn=Zt.map.cameraPosition;cn!==void 0&&cn.setValue(F,Ie.setFromMatrixPosition(C.matrixWorld)),ge.logarithmicDepthBuffer&&Zt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Zt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,fi=!0,$i=!0)}if(se.isSkinnedMesh){Zt.setOptional(F,se,"bindMatrix"),Zt.setOptional(F,se,"bindMatrixInverse");let cn=se.skeleton;cn&&ge.floatVertexTextures&&(cn.boneTexture===null&&cn.computeBoneTexture(),Zt.setValue(F,"boneTexture",cn.boneTexture,R))}se.isBatchedMesh&&(Zt.setOptional(F,se,"batchingTexture"),Zt.setValue(F,"batchingTexture",se._matricesTexture,R));let tr=oe.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0&&ge.isWebGL2===!0)&&Pe.update(se,oe,en),(fi||rt.receiveShadow!==se.receiveShadow)&&(rt.receiveShadow=se.receiveShadow,Zt.setValue(F,"receiveShadow",se.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(An.envMap.value=Qe,An.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),fi&&(Zt.setValue(F,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&Vr(An,$i),Ge&&ae.fog===!0&&U.refreshFogUniforms(An,Ge),U.refreshMaterialUniforms(An,ae,Z,H,_e),Cs.upload(F,js(rt),An,R)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Cs.upload(F,js(rt),An,R),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Zt.setValue(F,"center",se.center),Zt.setValue(F,"modelViewMatrix",se.modelViewMatrix),Zt.setValue(F,"normalMatrix",se.normalMatrix),Zt.setValue(F,"modelMatrix",se.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let cn=ae.uniformsGroups;for(let nr=0,Ra=cn.length;nr<Ra;nr++)if(ge.isWebGL2){let Wr=cn[nr];Fe.update(Wr,en),Fe.bind(Wr,en)}}return en}function Vr(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Tn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,$,oe){Ue.get(C.texture).__webglTexture=$,Ue.get(C.depthTexture).__webglTexture=oe;let ae=Ue.get(C);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,$){let oe=Ue.get(C);oe.__webglFramebuffer=$,oe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,oe=0){T=C,A=$,S=oe;let ae=!0,se=null,Ge=!1,Ze=!1;if(C){let Qe=Ue.get(C);Qe.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(F.FRAMEBUFFER,null),ae=!1):Qe.__webglFramebuffer===void 0?R.setupRenderTarget(C):Qe.__hasExternalTextures&&R.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);let Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ze=!0);let st=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(st[$])?se=st[$][oe]:se=st[$],Ge=!0):ge.isWebGL2&&C.samples>0&&R.useMultisampledRTT(C)===!1?se=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(st)?se=st[oe]:se=st,b.copy(C.viewport),E.copy(C.scissor),P=C.scissorTest}else b.copy(Y).multiplyScalar(Z).floor(),E.copy(G).multiplyScalar(Z).floor(),P=ne;if(pe.bindFramebuffer(F.FRAMEBUFFER,se)&&ge.drawBuffers&&ae&&pe.drawBuffers(C,se),pe.viewport(b),pe.scissor(E),pe.setScissorTest(P),Ge){let Qe=Ue.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Qe.__webglTexture,oe)}else if(Ze){let Qe=Ue.get(C.texture),Ke=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,oe||0,Ke)}L=-1},this.readRenderTargetPixels=function(C,$,oe,ae,se,Ge,Ze){if(!(C&&C.isWebGLRenderTarget))return;let je=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(je=je[Ze]),je){pe.bindFramebuffer(F.FRAMEBUFFER,je);try{let Qe=C.texture,Ke=Qe.format,st=Qe.type;if(Ke!==Ln&&ve.convert(Ke)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT))return;let at=st===vr&&(ee.has("EXT_color_buffer_half_float")||ge.isWebGL2&&ee.has("EXT_color_buffer_float"));if(st!==Si&&ve.convert(st)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(st===_i&&(ge.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!at)return;$>=0&&$<=C.width-ae&&oe>=0&&oe<=C.height-se&&F.readPixels($,oe,ae,se,ve.convert(Ke),ve.convert(st),Ge)}finally{let Qe=T!==null?Ue.get(T).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(C,$,oe=0){let ae=Math.pow(2,-oe),se=Math.floor($.image.width*ae),Ge=Math.floor($.image.height*ae);R.setTexture2D($,0),F.copyTexSubImage2D(F.TEXTURE_2D,oe,0,0,C.x,C.y,se,Ge),pe.unbindTexture()},this.copyTextureToTexture=function(C,$,oe,ae=0){let se=$.image.width,Ge=$.image.height,Ze=ve.convert(oe.format),je=ve.convert(oe.type);R.setTexture2D(oe,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,oe.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,oe.unpackAlignment),$.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ae,C.x,C.y,se,Ge,Ze,je,$.image.data):$.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ae,C.x,C.y,$.mipmaps[0].width,$.mipmaps[0].height,Ze,$.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,ae,C.x,C.y,Ze,je,$.image),ae===0&&oe.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(C,$,oe,ae,se=0){if(y.isWebGL1Renderer)return;let Ge=C.max.x-C.min.x+1,Ze=C.max.y-C.min.y+1,je=C.max.z-C.min.z+1,Qe=ve.convert(ae.format),Ke=ve.convert(ae.type),st;if(ae.isData3DTexture)R.setTexture3D(ae,0),st=F.TEXTURE_3D;else if(ae.isDataArrayTexture||ae.isCompressedArrayTexture)R.setTexture2DArray(ae,0),st=F.TEXTURE_2D_ARRAY;else return;F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ae.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ae.unpackAlignment);let at=F.getParameter(F.UNPACK_ROW_LENGTH),Ut=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ot=F.getParameter(F.UNPACK_SKIP_PIXELS),Et=F.getParameter(F.UNPACK_SKIP_ROWS),jt=F.getParameter(F.UNPACK_SKIP_IMAGES),Rt=oe.isCompressedTexture?oe.mipmaps[se]:oe.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,C.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,C.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C.min.z),oe.isDataTexture||oe.isData3DTexture?F.texSubImage3D(st,se,$.x,$.y,$.z,Ge,Ze,je,Qe,Ke,Rt.data):oe.isCompressedArrayTexture?F.compressedTexSubImage3D(st,se,$.x,$.y,$.z,Ge,Ze,je,Qe,Rt.data):F.texSubImage3D(st,se,$.x,$.y,$.z,Ge,Ze,je,Qe,Ke,Rt),F.pixelStorei(F.UNPACK_ROW_LENGTH,at),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),F.pixelStorei(F.UNPACK_SKIP_ROWS,Et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jt),se===0&&ae.generateMipmaps&&F.generateMipmap(st),pe.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){A=0,S=0,T=null,pe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===yc?"display-p3":"srgb",t.unpackColorSpace=vt.workingColorSpace===fa?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ft?zi:hf}set outputEncoding(e){this.outputColorSpace=e===zi?ft:ri}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Vl=class extends Bi{};Vl.prototype.isWebGL1Renderer=!0;var Tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Wl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new B,Jo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hi=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ys,hr=new B,bs=new B,_s=new B,Ms=new Ee,ur=new Ee,Mf=new bt,_o=new B,fr=new B,Mo=new B,Fu=new Ee,ml=new Ee,Ou=new Ee,Us=class extends Tt{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wl(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Jo(n,3,0,!1)),ys.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=ys,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera,bs.setFromMatrixScale(this.matrixWorld),Mf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;vo(_o.set(-.5,-.5,0),_s,o,bs,s,r),vo(fr.set(.5,-.5,0),_s,o,bs,s,r),vo(Mo.set(.5,.5,0),_s,o,bs,s,r),Fu.set(0,0),ml.set(1,0),Ou.set(1,1);let a=e.ray.intersectTriangle(_o,fr,Mo,!1,hr);if(a===null&&(vo(fr.set(-.5,.5,0),_s,o,bs,s,r),ml.set(0,1),a=e.ray.intersectTriangle(_o,Mo,fr,!1,hr),a===null))return;let l=e.ray.origin.distanceTo(hr);l<e.near||l>e.far||t.push({distance:l,point:hr.clone(),uv:Ui.getInterpolation(hr,_o,fr,Mo,Fu,ml,Ou,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vo(i,e,t,n,s,r){Ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*Ms.x-s*Ms.y,ur.y=s*Ms.x+r*Ms.y):ur.copy(Ms),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Mf)}var $o=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new bt,zu=new bt,So=[],Bu=new ai,Hx=new bt,dr=new Xe,pr=new li,vn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Bu.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),pr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),zu.multiplyMatrices(n,vs),dr.matrixWorld=zu,dr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ar=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hu=new B,Gu=new B,Vu=new bt,gl=new Sr,wo=new li,Xl=class extends Tt{constructor(e=new gt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hu.fromBufferAttribute(t,s-1),Gu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hu.distanceTo(Gu);e.setAttribute("lineDistance",new mt(n,1))}return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Vu.copy(s).invert(),gl.copy(e.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new B,h=new B,u=new B,f=new B,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let y=m,_=M-1;y<_;y+=d){let A=g.getX(y),S=g.getX(y+1);if(c.fromBufferAttribute(p,A),h.fromBufferAttribute(p,S),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(f);L<e.near||L>e.far||t.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let y=m,_=M-1;y<_;y+=d){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wu=new B,Xu=new B,jo=class extends Xl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wu.fromBufferAttribute(t,s),Xu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo(Xu);e.setAttribute("lineDistance",new mt(n,1))}return this}};var Gi=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yu=new bt,Yl=new Sr,To=new li,Ao=new B,Fs=class extends Tt{constructor(e=new gt,t=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Yu.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Ao.fromBufferAttribute(u,p),qu(Ao,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ao.fromBufferAttribute(u,g),qu(Ao,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qu(i,e,t,n,s,r,o){let a=Yl.distanceSqToPoint(i);if(a<t){let l=new B;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Vt=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,s=[],r=[],o=[],a=new B,l=new bt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Ee,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Eo=new B,xl=new _c,yl=new _c,bl=new _c,Zl=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),xl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),yl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),bl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(xl.calc(l),yl.calc(l),bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gx(i,e){let t=1-i;return t*t*e}function Vx(i,e){return 2*(1-i)*i*e}function Wx(i,e){return i*i*e}function xr(i,e,t,n){return Gx(i,e)+Vx(i,t)+Wx(i,n)}function Xx(i,e){let t=1-i;return t*t*t*e}function Yx(i,e){let t=1-i;return 3*t*t*i*e}function qx(i,e){return 3*(1-i)*i*i*e}function Zx(i,e){return i*i*i*e}function yr(i,e,t,n,s){return Xx(i,e)+Yx(i,t)+qx(i,n)+Zx(i,s)}var Qo=class extends Sn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends Sn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y),yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Sn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends Sn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Sn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Sn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y),xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,l.x,c.x,h.x,u.x),Zu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Zl,CubicBezierCurve:Qo,CubicBezierCurve3:Kl,EllipseCurve:Er,LineCurve:ea,LineCurve3:Jl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:$l,SplineCurve:na}),Ql=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this}},ia=class extends Ql{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Er(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sa=class i extends gt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,f=new Ee,d=new B,g=new B,x=new B,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let y=n+M*h*s,_=Math.sin(y),A=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),f.x=M/t,f.y=S/(e.length-1),a.push(f.x,f.y);let T=l[3*S+0]*_,L=l[3*S+1],v=l[3*S+0]*A;c.push(T,L,v)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let _=y+M*e.length,A=_,S=_+e.length,T=_+e.length+1,L=_+1;r.push(A,S,L),r.push(T,L,S)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Os=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function M(){let _=new B,A=new B,S=0,T=(t-e)/n;for(let L=0;L<=r;L++){let v=[],b=L/r,E=b*(t-e)+e;for(let P=0;P<=s;P++){let X=P/s,I=X*l+a,D=Math.sin(I),H=Math.cos(I);A.x=E*D,A.y=-b*n+p,A.z=E*H,u.push(A.x,A.y,A.z),_.set(D,T,H).normalize(),f.push(_.x,_.y,_.z),d.push(X,1-b),v.push(g++)}x.push(v)}for(let L=0;L<s;L++)for(let v=0;v<r;v++){let b=x[v][L],E=x[v+1][L],P=x[v+1][L+1],X=x[v][L+1];h.push(b,E,X),h.push(E,P,X),S+=6}c.addGroup(m,S,0),m+=S}function y(_){let A=g,S=new Ee,T=new B,L=0,v=_===!0?e:t,b=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let E=g;for(let P=0;P<=s;P++){let I=P/s*l+a,D=Math.cos(I),H=Math.sin(I);T.x=v*H,T.y=p*b,T.z=v*D,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=D*.5+.5,S.y=H*.5*b+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){let X=A+P,I=E+P;_===!0?h.push(I,I+1,X):h.push(I+1,I,X),L+=3}c.addGroup(m,L,_===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ht=class i extends _t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new B,_=new B,A=new B;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],_),d(t[S+2],A),l(y,_,A,M)}function l(M,y,_,A){let S=A+1,T=[];for(let L=0;L<=S;L++){T[L]=[];let v=M.clone().lerp(_,L/S),b=y.clone().lerp(_,L/S),E=S-L;for(let P=0;P<=E;P++)P===0&&L===S?T[L][P]=v:T[L][P]=v.clone().lerp(b,P/E)}for(let L=0;L<S;L++)for(let v=0;v<2*(S-L)-1;v++){let b=Math.floor(v/2);v%2===0?(f(T[L][b+1]),f(T[L+1][b]),f(T[L][b])):(f(T[L][b+1]),f(T[L+1][b+1]),f(T[L+1][b]))}}function c(M){let y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new B;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=p(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],_=o[M+2],A=o[M+4],S=Math.max(y,_,A),T=Math.min(y,_,A);S>.9&&T<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let _=M*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let M=new B,y=new B,_=new B,A=new B,S=new Ee,T=new Ee,L=new Ee;for(let v=0,b=0;v<r.length;v+=9,b+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),A.copy(M).add(y).add(_).divideScalar(3);let E=p(A);x(S,b+0,M,E),x(T,b+2,y,E),x(L,b+4,_,E)}}function x(M,y,_,A){A<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xn=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rr=class extends ia{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}},Kx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=ey(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Cr(r,o,t,a,l,d,0),o}};function vf(i,e,t,n,s){let r,o;if(s===uy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Ku(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ku(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Ir(o),o=o.next),o}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pa(t,t.next)||kt(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ry(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$x(i,n,s,r):Jx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jx(Vi(i),e,t),Cr(i,e,t,n,s,r,2)):o===2&&Qx(i,e,t,n,s,r):Cr(Vi(i),e,t,n,s,r,1);break}}}function Jx(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&As(s,a,r,l,o,c,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $x(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=ec(d,g,e,t,n),M=ec(x,p,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&Sf(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ir(n),Ir(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function Qx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ly(o,a)){let l=wf(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Cr(o,e,t,n,s,r,0),Cr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ey(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=vf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ay(c));for(s.sort(ty),r=0;r<s.length;r++)t=ny(s[r],t);return t}function ty(i,e){return i.x-e.x}function ny(i,e){let t=iy(i,e);if(!t)return e;let n=wf(t,i);return Vi(n,n.next),Vi(t,t.next)}function iy(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Pr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&sy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function sy(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function ry(i,e,t,n){let s=i;do s.z===0&&(s.z=ec(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,oy(s)}function oy(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ec(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ay(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function As(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ly(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cy(i,e)&&(Pr(i,e)&&Pr(e,i)&&hy(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||pa(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pa(i,e){return i.x===e.x&&i.y===e.y}function Sf(i,e,t,n){let s=Co(kt(i,e,t)),r=Co(kt(i,e,n)),o=Co(kt(t,n,i)),a=Co(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ro(i,t,e)||r===0&&Ro(i,n,e)||o===0&&Ro(t,i,n)||a===0&&Ro(t,e,n))}function Ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Co(i){return i>0?1:i<0?-1:0}function cy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function hy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wf(i,e){let t=new tc(i.i,i.x,i.y),n=new tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ku(i,e,t,n){let s=new tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ju(e),$u(n,e);let o=e.length;t.forEach(Ju);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,$u(n,t[l]);let a=Kx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ju(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $u(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oa=class i extends gt{constructor(e=new Rr([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:fy,y,_=!1,A,S,T,L;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,A=m.computeFrenetFrames(h,!1),S=new B,T=new B,L=new B),f||(p=0,d=0,g=0,x=0);let v=a.extractPoints(c),b=v.shape,E=v.holes;if(!br.isClockWise(b)){b=b.reverse();for(let F=0,we=E.length;F<we;F++){let ee=E[F];br.isClockWise(ee)&&(E[F]=ee.reverse())}}let X=br.triangulateShape(b,E),I=b;for(let F=0,we=E.length;F<we;F++){let ee=E[F];b=b.concat(ee)}function D(F,we,ee){return F.clone().addScaledVector(we,ee)}let H=b.length,Z=X.length;function W(F,we,ee){let ge,pe,ze,Ue=F.x-we.x,R=F.y-we.y,w=ee.x-F.x,j=ee.y-F.y,Me=Ue*Ue+R*R,O=Ue*j-R*w;if(Math.abs(O)>Number.EPSILON){let te=Math.sqrt(Me),Ae=Math.sqrt(w*w+j*j),U=we.x-R/te,Q=we.y+Ue/te,re=ee.x-j/Ae,Te=ee.y+w/Ae,ie=((re-U)*j-(Te-Q)*w)/(Ue*j-R*w);ge=U+Ue*ie-F.x,pe=Q+R*ie-F.y;let Le=ge*ge+pe*pe;if(Le<=2)return new Ee(ge,pe);ze=Math.sqrt(Le/2)}else{let te=!1;Ue>Number.EPSILON?w>Number.EPSILON&&(te=!0):Ue<-Number.EPSILON?w<-Number.EPSILON&&(te=!0):Math.sign(R)===Math.sign(j)&&(te=!0),te?(ge=-R,pe=Ue,ze=Math.sqrt(Me)):(ge=Ue,pe=R,ze=Math.sqrt(Me/2))}return new Ee(ge/ze,pe/ze)}let J=[];for(let F=0,we=I.length,ee=we-1,ge=F+1;F<we;F++,ee++,ge++)ee===we&&(ee=0),ge===we&&(ge=0),J[F]=W(I[F],I[ee],I[ge]);let Y=[],G,ne=J.concat();for(let F=0,we=E.length;F<we;F++){let ee=E[F];G=[];for(let ge=0,pe=ee.length,ze=pe-1,Ue=ge+1;ge<pe;ge++,ze++,Ue++)ze===pe&&(ze=0),Ue===pe&&(Ue=0),G[ge]=W(ee[ge],ee[ze],ee[Ue]);Y.push(G),ne=ne.concat(G)}for(let F=0;F<p;F++){let we=F/p,ee=d*Math.cos(we*Math.PI/2),ge=g*Math.sin(we*Math.PI/2)+x;for(let pe=0,ze=I.length;pe<ze;pe++){let Ue=D(I[pe],J[pe],ge);ue(Ue.x,Ue.y,-ee)}for(let pe=0,ze=E.length;pe<ze;pe++){let Ue=E[pe];G=Y[pe];for(let R=0,w=Ue.length;R<w;R++){let j=D(Ue[R],G[R],ge);ue(j.x,j.y,-ee)}}}let K=g+x;for(let F=0;F<H;F++){let we=f?D(b[F],ne[F],K):b[F];_?(T.copy(A.normals[0]).multiplyScalar(we.x),S.copy(A.binormals[0]).multiplyScalar(we.y),L.copy(y[0]).add(T).add(S),ue(L.x,L.y,L.z)):ue(we.x,we.y,0)}for(let F=1;F<=h;F++)for(let we=0;we<H;we++){let ee=f?D(b[we],ne[we],K):b[we];_?(T.copy(A.normals[F]).multiplyScalar(ee.x),S.copy(A.binormals[F]).multiplyScalar(ee.y),L.copy(y[F]).add(T).add(S),ue(L.x,L.y,L.z)):ue(ee.x,ee.y,u/h*F)}for(let F=p-1;F>=0;F--){let we=F/p,ee=d*Math.cos(we*Math.PI/2),ge=g*Math.sin(we*Math.PI/2)+x;for(let pe=0,ze=I.length;pe<ze;pe++){let Ue=D(I[pe],J[pe],ge);ue(Ue.x,Ue.y,u+ee)}for(let pe=0,ze=E.length;pe<ze;pe++){let Ue=E[pe];G=Y[pe];for(let R=0,w=Ue.length;R<w;R++){let j=D(Ue[R],G[R],ge);_?ue(j.x,j.y+y[h-1].y,y[h-1].x+ee):ue(j.x,j.y,u+ee)}}}z(),ce();function z(){let F=s.length/3;if(f){let we=0,ee=H*we;for(let ge=0;ge<Z;ge++){let pe=X[ge];Ce(pe[2]+ee,pe[1]+ee,pe[0]+ee)}we=h+p*2,ee=H*we;for(let ge=0;ge<Z;ge++){let pe=X[ge];Ce(pe[0]+ee,pe[1]+ee,pe[2]+ee)}}else{for(let we=0;we<Z;we++){let ee=X[we];Ce(ee[2],ee[1],ee[0])}for(let we=0;we<Z;we++){let ee=X[we];Ce(ee[0]+H*h,ee[1]+H*h,ee[2]+H*h)}}n.addGroup(F,s.length/3-F,0)}function ce(){let F=s.length/3,we=0;_e(I,we),we+=I.length;for(let ee=0,ge=E.length;ee<ge;ee++){let pe=E[ee];_e(pe,we),we+=pe.length}n.addGroup(F,s.length/3-F,1)}function _e(F,we){let ee=F.length;for(;--ee>=0;){let ge=ee,pe=ee-1;pe<0&&(pe=F.length-1);for(let ze=0,Ue=h+p*2;ze<Ue;ze++){let R=H*ze,w=H*(ze+1),j=we+ge+R,Me=we+pe+R,O=we+pe+w,te=we+ge+w;Ie(j,Me,O,te)}}}function ue(F,we,ee){l.push(F),l.push(we),l.push(ee)}function Ce(F,we,ee){Ne(F),Ne(we),Ne(ee);let ge=s.length/3,pe=M.generateTopUV(n,s,ge-3,ge-2,ge-1);Ve(pe[0]),Ve(pe[1]),Ve(pe[2])}function Ie(F,we,ee,ge){Ne(F),Ne(we),Ne(ge),Ne(we),Ne(ee),Ne(ge);let pe=s.length/3,ze=M.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);Ve(ze[0]),Ve(ze[1]),Ve(ze[3]),Ve(ze[1]),Ve(ze[2]),Ve(ze[3])}function Ne(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function Ve(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,e.options)}},fy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(f,1-g),new Ee(x,1-m)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(d,1-g),new Ee(p,1-m)]}};function dy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var aa=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var la=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new B,g=new Ee;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let M=m+p,y=M,_=M+n+1,A=M+n+2,S=M+1;a.push(y,_,S),a.push(_,A,S)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wi=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let M=[],y=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-y),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let y=h[m][M+1],_=h[m][M],A=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&d.push(y,_,S),(m!==n-1||l<Math.PI)&&d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ye=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lr=class extends ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Po(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function py(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,a=2*t-n;break;case Jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=e,l=2*n-t;break;case Jh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+M*o[c+A]+y*o[l+A]+_*o[u+A];return r}},ic=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},sc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&py(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Do;var Xi=class extends Nn{};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Lo;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Nn{};rc.prototype.ValueTypeName="color";var oc=class extends Nn{};oc.prototype.ValueTypeName="number";var ac=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dr=class extends Nn{InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=Do;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Nn{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Lo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Nn{};lc.prototype.ValueTypeName="vector";var cc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},my=new cc,hc=class{constructor(e){this.manager=e!==void 0?e:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Bs=class extends ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_l=new bt,ju=new B,Qu=new B,uc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var fc=class extends uc{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mc="\\[\\]\\.:\\/",gy=new RegExp("["+Mc+"]","g"),vc="[^"+Mc+"]",xy="[^"+Mc.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",vc),by=/(WCOD+)?/.source.replace("WCOD",xy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),vy=new RegExp("^"+yy+by+_y+My+"$"),Sy=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(e){let t=vy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=dc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function Sc(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Tf=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.94,edgeBlur:.9,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.8,edgeBlur:.8,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.68,edgeBlur:.7,carDetail:.35,shadows:!1,pixelRatio:1})]);function wc(i){let e=Math.max(0,Math.min(Tf.length-1,Math.round(Number.isFinite(i)?i:0)));return Tf[e]}function Af(i){return wc(i).carDetail}function wy(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function Ef(i,e,t,n,s){let r=wy(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(Sc(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Gs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},Ty=1.8,Ay=6;function wn(i){return i<0?0:i>1?1:i}function Rf(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function Ey(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function At(i,e,t){let n=Rf(i),s=Rf(e),r=wn(Number.isFinite(t)?t:0);return Ey({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function Tc(i){return i?Ay:Ty}function Cf(i){return i?1.45:1}function Pf(i){return At(Gs.tailDim,Gs.tail,i?1:.55)}var Ec=62;var Ry=14;function Vs(i){let e=Number.isFinite(i)?i:0;return wn((e-8)/22)}function Cy(i,e,t){let n=Number.isFinite(i)?i:0,s=wn((n-Ry)/14),r=e?1:0,o=t?1:0;return Ec+s*15+r*(2+s*5.5)+o*(1.2+s*4.2)}function Py(i,e,t){let n=Vs(i),s=e?1:0,r=wn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function Lf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:wn(1-t/7)*wn(n)}function Iy(i,e){let t=Vs(i),n=e?1:0;return 6.75-t*2.1-n*.6}var Ac=1.15,Ly=.46;function Dy(i){let e=Number.isFinite(i)&&i>0?i:1.78;return e>=Ac?0:wn((Ac-e)/(Ac-Ly))}function Df(i){let e=i||{},t=e.speed,n=!!e.nitro,s=!!e.rush,r=e.launch,o=Dy(e.aspect),a=Iy(t,n),l=Py(t,n,r),c=Cy(t,n,s);if(o<=0)return{narrow:0,lagRate:a,followDistance:l,nitroPull:1.15,fov:c};let h=1-o*.45;return{narrow:o,lagRate:a*(1+o*1.9),followDistance:l*h,nitroPull:1.15*h,fov:Ec+(c-Ec)*(1-o*.25)}}function Nf(i,e){return 7.5+Vs(i)*2.4+(e?.9:0)}function kf(i,e,t){let n=wn(Number.isFinite(i)?i:0),s=wn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=wn(r/10);return s*.055-n*.036*(.25+o*.75)}function Uf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var Ny=6;function Ff(i){return wn(Number.isFinite(i)?i:0)*Ny}var If={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ma(i){let e=i&&i.props?i.props:"city",t=If[e]||If.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var ky=["asphalt","concrete","wet","sand","snow","cobble","gravel"];function xa(i){let e=i&&i.theme?i.theme:{};return e.surface&&ky.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"||e.props==="canyon"?"sand":e.props==="snow"?"snow":e.props==="oldtown"?"cobble":e.props==="quarry"?"gravel":"asphalt"}var Of=Object.freeze({city:Object.freeze({horizon:"skyline",shoulder:"sidewalk",roadside:"street",chevron:["#f2b705","#f4f7fb"]}),coast:Object.freeze({horizon:"islands",shoulder:"boardwalk",roadside:"beach",chevron:["#c94a34","#f4efe4"]}),mountain:Object.freeze({horizon:"peaks",shoulder:"gravel",roadside:"trail",chevron:["#3a4a52","#f4f7fb"]}),dock:Object.freeze({horizon:"cranes",shoulder:"steel",roadside:"yard",chevron:["#2a2e33","#ffb000"]}),desert:Object.freeze({horizon:"mesas",shoulder:"sand",roadside:"highway",chevron:["#a8553a","#f7e7c4"]}),harbor:Object.freeze({horizon:"harbor",shoulder:"wetdock",roadside:"quay",chevron:["#1f3340","#4ad7ff"]}),snow:Object.freeze({horizon:"snowpeaks",shoulder:"snow",roadside:"alpine",chevron:["#7fa7c9","#f4fbff"]}),motorway:Object.freeze({horizon:"ring",shoulder:"concrete",roadside:"motorway",chevron:["#20242c","#ff2e88"]}),oldtown:Object.freeze({horizon:"rooftops",shoulder:"cobble",roadside:"market",chevron:["#8a3b2a","#f0d8b0"]}),valley:Object.freeze({horizon:"hills",shoulder:"grass",roadside:"farm",chevron:["#2f8f6a","#f4f0e0"]}),canyon:Object.freeze({horizon:"canyon",shoulder:"dirt",roadside:"switchback",chevron:["#8a3d22","#f2d3a0"]}),quarry:Object.freeze({horizon:"terraces",shoulder:"gravel",roadside:"pit",chevron:["#55534c","#e8e2d0"]})});function kr(i){let e=i&&i.props?i.props:"city";return Of[e]||Of.city}var zf={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function Bf(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function Hf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function Uy(i,e){let{sample:t}=Bf(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=Hf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function Fy(i){let e=i&&i.id;return(zf[e]||zf.city).map(n=>Object.assign({},n))}function Gf(i){return Fy(i).map(e=>Uy(i,e))}function Vf(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,u=-c.tx;for(let f=-1;f<=1;f+=2)a.push({x:c.x+h*f*(r+t),z:c.z+u*f*(r+t),ry:c.heading,color:l%2===0?0:1,side:f,k:l})}return a}function Wf(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Ws(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function Ur(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var Oy=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function Rc(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return Oy[e]}function Xf(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function Cc(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=ga(i,e,r[a],o[l]);if(Xf(i,c.x,c.z)>=s)return c}return ga(i,e,t,n)}var $e=Object.freeze({postWidth:.75,postHeight:7,postOffset:1.35,plinthWidth:.95,plinthHeight:.45,postTileCount:5,postTileWidth:.5,postTileHeight:.34,postTileStep:.36,postTileY:.95,postStripWidth:.14,postStripHeight:4.3,postStripY:4.85,postFrontZ:-.42,beamY:7,beamHeight:.85,beamDepth:.7,beamOverhang:1.2,checkerInset:.5,checkerBlock:.55,checkerRows:2,checkerRowHeight:.36,checkerRowOffset:.2,checkerFaceZ:-.38,checkerDepth:.08,stripY:6.5,stripHeight:.14,stripInset:1,panelWidth:4.9,panelHeight:1,panelY:6.3,panelZ:-.36,panelDepth:.16,panelTrim:.08,panelTrimDepth:.08,panelTrimInset:.02,lightCount:5,lightSpacing:1,lightSize:.42,lightY:6.3,lightZ:-.52,lightDepth:.14});function Pc(i){let e=i&&Number.isFinite(i.width)?i.width:12,n=Math.max(6,e)/2+$e.postOffset,s=n*2+$e.beamOverhang,r=s-$e.checkerInset,o=2*Math.max(6,Math.round(r/(2*$e.checkerBlock))),a=[];for(let u=0;u<$e.lightCount;u+=1)a.push((u-($e.lightCount-1)/2)*$e.lightSpacing);let l=$e.panelY+$e.panelHeight/2,c=$e.panelY-$e.panelHeight/2,h=$e.panelZ-$e.panelDepth/2;return{postSpan:n,postWidth:$e.postWidth,postHeight:$e.postHeight,plinthWidth:$e.plinthWidth,plinthHeight:$e.plinthHeight,postTileCount:$e.postTileCount,postTileWidth:$e.postTileWidth,postTileHeight:$e.postTileHeight,postTileStep:$e.postTileStep,postTileY:$e.postTileY,postStripWidth:$e.postStripWidth,postStripHeight:$e.postStripHeight,postStripY:$e.postStripY,postFrontZ:$e.postFrontZ,beamWidth:s,beamY:$e.beamY,beamHeight:$e.beamHeight,beamDepth:$e.beamDepth,checkerWidth:r,checkerCount:o,checkerBlockWidth:r/o,checkerRows:$e.checkerRows,checkerRowHeight:$e.checkerRowHeight,checkerRowOffset:$e.checkerRowOffset,checkerFaceZ:$e.checkerFaceZ,checkerDepth:$e.checkerDepth,stripWidth:s-$e.stripInset,stripY:$e.stripY,stripHeight:$e.stripHeight,panelWidth:$e.panelWidth,panelHeight:$e.panelHeight,panelY:$e.panelY,panelZ:$e.panelZ,panelDepth:$e.panelDepth,panelTop:l,panelBottom:c,panelFrontZ:h,panelTrim:$e.panelTrim,panelTrimDepth:$e.panelTrimDepth,panelTrimZ:h-$e.panelTrimInset,trimTopY:l-$e.panelTrim/2,trimBottomY:c+$e.panelTrim/2,lightCount:$e.lightCount,lightOffsets:a,lightSize:$e.lightSize,lightY:$e.lightY,lightZ:$e.lightZ,lightDepth:$e.lightDepth,lightFrontZ:$e.lightZ-$e.lightDepth/2}}function Yf(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>Cc(i,e.s,e.side,e.offset))}function Ic(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>Cc(i,e.s,e.side,e.offset))}function ga(i,e,t,n){let{sample:s}=Bf(i,e),r=Hf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}function qf(i){let e=i.samples,t=e.length,n=i.width/2,s=Math.max(3,Math.min(6,Math.round(t/70))),r=[];for(let u=0;u<t;u+=1){let f=e[(u-s+t)%t],d=e[(u+s)%t],g=f.tx*d.tz-f.tz*d.tx,x=Math.asin(Math.max(-1,Math.min(1,g)));r.push({i:u,angle:x})}let o=.14,a=Math.max(10,Math.round(t/13)),l=r.filter(u=>Math.abs(u.angle)>o).sort((u,f)=>Math.abs(f.angle)-Math.abs(u.angle)),c=[];for(let u=0;u<l.length&&c.length<8;u+=1){let f=l[u],d=!1;for(let g=0;g<c.length;g+=1){let x=Math.abs(c[g].i-f.i);if(Math.min(x,t-x)<a){d=!0;break}}d||c.push(f)}c.sort((u,f)=>u.i-f.i);let h=[];for(let u=0;u<c.length;u+=1){let f=c[u],d=e[f.i],g=e[(f.i-s+t)%t],x=e[(f.i+s)%t],p=(g.x+x.x)/2-d.x,m=(g.z+x.z)/2-d.z,M=d.tz,y=-d.tx,_=p*M+m*y>=0?1:-1,A=-_,S=null,T=[A,-A],L=[n+1.6,n+2.3,n+3.2];for(let v=0;v<T.length&&!S;v+=1)for(let b=0;b<L.length;b+=1){let E=d.x+M*T[v]*L[b],P=d.z+y*T[v]*L[b];if(Xf(i,E,P)>=n+1.3){S={x:E,z:P,side:T[v]};break}}S&&h.push({x:S.x,z:S.z,ry:d.heading,heading:d.heading,side:S.side,arrow:_===1?1:-1,strength:Math.abs(f.angle),index:f.i})}return h}function Zf(i,e,t,n){let s=Math.max(1,e|0),r=Number.isFinite(n)?n:.5,o=[];for(let a=0;a<s;a+=1){let l=((a+r)/s%1+1)%1,c=a%2===0?1:-1,h=Cc(i,l,c,t);o.push({x:h.x,z:h.z,ry:h.ry,heading:h.heading,fraction:l,k:a})}return o}var zy=Object.freeze(["base","dusk","night","rain"]),By=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function qi(i){return zy.indexOf(i)>=0?i:"base"}function Jf(i){return By[qi(i)].label}function ya(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function $f(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Kf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function jf(i,e){let t=qi(e);return t==="base"||t==="dusk"||t==="night"?ya(i)?"snow":Kf(i)?"rain":null:ya(i)?"snow":$f(i)?"dust":"rain"}var mb=Object.freeze({city:"city",coast:"coast",mountain:"wind",dock:"dock",desert:"desert",harbor:"rain",snow:"snow",motorway:"motorway",oldtown:"oldtown",valley:"wind",canyon:"wind",quarry:"quarry"});function Lc(i,e){let t=jf(i,e);return t==="rain"?{kind:"rain",color:"#b9dcff",speed:38,driftX:6,driftZ:1.2,streak:.48,opacity:.52,count:860,splash:60,splashLife:.24,height:12,width:22,depth:26}:t==="snow"?{kind:"snow",color:"#ffffff",size:.15,speed:3.2,driftX:1.5,driftZ:.4,sway:.7,opacity:1,count:700,height:14,width:22,depth:26}:t==="dust"?{kind:"dust",color:"#efc590",size:.13,speed:1.4,driftX:9.5,driftZ:.6,sway:.4,opacity:.62,count:500,height:11,width:24,depth:28}:null}function Qf(i,e){let t=jf(i,e);return t==="rain"?{kind:"rain",color:"#d5e9ff",size:.36,opacity:.32,count:96,life:.42}:t==="snow"?{kind:"snow",color:"#ffffff",size:.42,opacity:.5,count:96,life:.5}:t==="dust"?{kind:"dust",color:"#e2b27c",size:.4,opacity:.3,count:72,life:.55}:null}function ed(i,e){let t=qi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:At(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:At(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:At(n.fog||"#b9cfe0","#d98a5a",.5),ground:At(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:At(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:At(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:At(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:At(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:At(n.sky||"#9bbbd6","#05070f",.78),skyTop:At(n.skyTop||"#3d6a96","#02030a",.82),fog:At(n.fog||"#b9cfe0","#070b18",.72),ground:At(n.ground||"#d7e2e8","#0e1218",.65),shoulder:At(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:At(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:At(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:At(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=ya(i),o=$f(i),a=!r&&!o;return{...n,sky:At(n.sky||"#9bbbd6","#16232e",.72),skyTop:At(n.skyTop||"#3d6a96","#070d16",.78),fog:At(n.fog||"#b9cfe0","#1a2a36",.68),ground:At(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:At(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:At(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:At(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:At(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}function Dc(i,e,t){let n=Math.max(0,i|0),s=Math.max(0,Math.min(n,e|0)),r=[];for(let o=0;o<n;o+=1)t?r.push("green"):r.push(n-1-o<s?"red":"off");return r}var td=new ye({vertexColors:!0,roughness:.72,metalness:.12}),nd=new pt({vertexColors:!0,toneMapped:!1}),id=new pt({vertexColors:!0,toneMapped:!1});for(let i of[td,nd,id])i.userData.shared=!0;function sd(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Xs(){let i=[],e=[];function t(s,r,o,a,l,c,h,u,f){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new qe(r,o,a),s,l,c,h,u,f,d),n},glowBox(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new qe(r,o,a),s,l,c,h,u,f,d),n},cyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(i,new _t(r,o,a,l),s,c,h,u,g,f,d),n},glowCyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(e,new _t(r,o,a,l),s,c,h,u,g,f,d),n},cone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new Ht(r,o,a),s,l,c,h,u,f,d),n},glowCone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new Ht(r,o,a),s,l,c,h,u,f,d),n},sphere(s,r,o,a,l,c,h=1,u=1,f=1){let d={geo:new Wi(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(d),(h!==1||u!==1||f!==1)&&d.geo.applyMatrix4(new bt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,l,c){return t(e,new Wi(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(i,new hi(r,o,a,l,c),s,h,u,f,g,d,x),n},glowTorus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(e,new hi(r,o,a,l,c),s,h,u,f,g,d,x),n},build(s){let r=new Nt;if(s){let l=Nc(i.concat(e),id);return l&&r.add(l),r}let o=Nc(i,td);o&&r.add(o);let a=Nc(e,nd);return a&&r.add(a),r}};return n}function Nc(i,e){if(!i.length)return null;let t=[],n=new B,s=new Wn,r=new Ds,o=new B(1,1,1),a=new bt,l=0;for(let x=0;x<i.length;x+=1){let p=i[x],m=p.geo.index?p.geo.toNonIndexed():p.geo.clone();r.set(p.rx||0,p.ry||0,p.rz||0),s.setFromEuler(r),a.compose(n.set(p.x||0,p.y||0,p.z||0),s,o),m.applyMatrix4(a);let M=m.attributes.position.array,y=m.attributes.normal?m.attributes.normal.array:new Float32Array(M.length),_=m.attributes.uv?m.attributes.uv.array:new Float32Array(M.length/3*2),A=new Ye(p.color),S=M.length/3;t.push({pos:M,nor:y,uv:_,color:A,vc:S}),l+=S,p.geo.dispose(),m.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*3),d=0;for(let x=0;x<t.length;x+=1){let p=t[x];c.set(p.pos,d*3),h.set(p.nor,d*3),u.set(p.uv,d*2);for(let m=0;m<p.vc;m+=1){let M=(d+m)*3;f[M]=p.color.r,f[M+1]=p.color.g,f[M+2]=p.color.b}d+=p.vc}let g=new gt;return g.setAttribute("position",new nt(c,3)),g.setAttribute("normal",new nt(h,3)),g.setAttribute("uv",new nt(u,2)),g.setAttribute("color",new nt(f,3)),g.computeBoundingSphere(),new Xe(g,e)}var kc=null,Fr=null,Yn=null;function Hy(i,e,t){let n=qi(t);if(Yn&&Yn.track===i&&Yn.atmosphere===n)return Yn;Yn&&(Yn.mat.dispose(),Yn.tex&&Yn.tex.dispose());let s=Gy(i,e,n);s.userData.shared=!0;let r=new pt({map:s,toneMapped:!1,side:zt});return r.userData.shared=!0,Yn={track:i,atmosphere:n,tex:s,mat:r},Yn}function Gy(i,e,t){let n=sd(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let d=0;d<2;d+=1)(f+d)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+d*16,16,16),s.fillRect(496-(f+1)*16,22+d*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=qi(t),l=a==="base"?"":" \xB7 "+Jf(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let u=new Vt(n);return u.colorSpace=ft,u}function Vy(){if(kc)return kc;let i=sd(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Vt(i);return t.colorSpace=ft,t.userData.shared=!0,kc=t,t}function Wy(){return Fr||(Fr=new pt({map:Vy(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Fr.userData.shared=!0,Fr)}function Xy(i,e,t,n){let s=new Bt(e,t);return new Xe(s,n)}function Yy(i,e,t){let n=Xs(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(d=>{n.box(h,1.1,l,1.1,d*a,l/2,0),n.glowBox(u,.22,l*.55,.25,d*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,d*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,d*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?u:f,.75,.9,.18,-2.2+d*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+d*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let d=0;d<5;d+=1)n.cone("#b5663c",.5+d%2*.25,1.6,5,-a+1+d*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let d=0;d<7;d+=1)n.box(d%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+d*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",2.6,8,10,.4,4,0),n.box("#10151c",.3,5.6,4.6,-.95,2.9,0),n.torus("#58626b",2.4,.45,5,12,Math.PI,-1.05,5.7,0,0,Math.PI/2,0),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,-1.05,3.2,a*3),n.glowSphere("#ffd58a",.35,6,-1.45,4.6,a*1.9)}),n.box("#5b3a24",.6,.55,7.2,-1.05,6.35,0),n.box("#6b747c",3.2,.7,10.6,.3,8.2,0),n.cone("#eef5fa",4.2,2.4,4,.4,9.8,0,Math.PI/4),n.box("#607a52",1.2,.8,9,-1.7,.4,0);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,c,.85,h*6.2,c/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let u=a[(l+h+c)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function qy(i,e){let t=Xs(),n=Pc(i),s=e.accent||"#ffb703",r="#2b333d",o="#f4f7fb",a="#0a0f17";[-1,1].forEach(l=>{let c=l*n.postSpan;t.box(r,n.postWidth,n.postHeight,n.postWidth,c,n.postHeight/2,0),t.box(s,n.plinthWidth,n.plinthHeight,n.plinthWidth,c,n.plinthHeight/2,0);for(let h=0;h<n.postTileCount;h+=1)t.box(h%2===0?o:a,n.postTileWidth,n.postTileHeight,n.checkerDepth,c,n.postTileY+h*n.postTileStep,n.postFrontZ);t.glowBox(s,n.postStripWidth,n.postStripHeight,n.checkerDepth,c,n.postStripY,n.postFrontZ)}),t.box(r,n.beamWidth,n.beamHeight,n.beamDepth,0,n.beamY,0);for(let l=0;l<n.checkerRows;l+=1){let c=n.beamY+(l===0?n.checkerRowOffset:-n.checkerRowOffset);for(let h=0;h<n.checkerCount;h+=1){let u=-n.checkerWidth/2+(h+.5)*n.checkerBlockWidth,f=(h+l)%2===0;t.box(f?o:a,n.checkerBlockWidth,n.checkerRowHeight,n.checkerDepth,u,c,n.checkerFaceZ)}}return t.glowBox(s,n.stripWidth,n.stripHeight,n.beamDepth,0,n.stripY,0),t.box("#070b11",n.panelWidth,n.panelHeight,n.panelDepth,0,n.panelY,n.panelZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimTopY,n.panelTrimZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimBottomY,n.panelTrimZ),t.build(!0)}function Zy(i){let e=new Bt(i.width,1.6);e.rotateX(-Math.PI/2);let t=new Xe(e,Wy());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function Ky(i,e){let t=Xs(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function Jy(i,e,t,n){let s=Xs(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=Xy(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function $y(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let u=t(o,a),f=c.index?c.toNonIndexed():c.clone();f.applyMatrix4(h);let d=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(d.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(d.length/3*2),p=f.attributes.color?f.attributes.color.array:null,m=d.length/3;u.pos.push(d),u.nor.push(g),u.uv.push(x),u.col.push(p),u.chunks.push({index:l,start:u.vertices,count:m}),u.vertices+=m,f.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let u=0;u<h.length;u+=1)n(h[u],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),u=new Float32Array(l.vertices*2),f=new Float32Array(l.vertices*3);f.fill(1);let d=0;for(let p=0;p<l.pos.length;p+=1)c.set(l.pos[p],d*3),h.set(l.nor[p],d*3),u.set(l.uv[p],d*2),l.col[p]&&f.set(l.col[p],d*3),d+=l.pos[p].length/3;let g=new gt;g.setAttribute("position",new nt(c,3)),g.setAttribute("normal",new nt(h,3)),g.setAttribute("uv",new nt(u,2)),g.setAttribute("color",new nt(f,3)),g.computeBoundingSphere();let x=new Xe(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function Or(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function jy(i,e){let t=new Nt,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(Y=>new Ye(Y));function o(Y,G,ne){let K=Math.cos(Y.ry),z=Math.sin(Y.ry);return{x:Y.x+G*K+ne*z,z:Y.z-G*z+ne*K}}Ic(i).forEach(function(Y,G){for(let ne=0;ne<3;ne+=1)for(let K=0;K<14;K+=1){if((K+ne+G)%2===0)continue;let z=o(Y,-1.2+ne*1.05,-6+K*.92);n.push({x:z.x,y:1.49+ne*.42,z:z.z,phase:(K*.7+ne*1.3+G)%6.28})}[-1,1].forEach(function(ne,K){let z=o(Y,2.25,ne*6.1);s.push({x:z.x,y:2.35,z:z.z,ry:Y.ry,phase:(G+K)*1.7})})}),[.18,.38,.58,.78].forEach(function(Y,G){let ne=G%2===0?1:-1,K=ga(i,Y,ne,4.6);for(let ce=0;ce<5;ce+=1){let _e=o(K,-1.2+ce*.6,ce%2*.7);n.push({x:_e.x,y:.02,z:_e.z,phase:(ce*1.1+G)%6.28})}let z=o(K,1.9,.2);s.push({x:z.x,y:2.35,z:z.z,ry:K.ry,phase:G*1.9})});let a=new qe(.26,.5,.26).toNonIndexed(),l=new qe(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,u=a.attributes.normal.array,f=l.attributes.normal.array,d=new Float32Array(c.length+h.length),g=new Float32Array(u.length+f.length);d.set(c,0),d.set(h,c.length),g.set(u,0),g.set(f,u.length);let x=new gt;x.setAttribute("position",new nt(d,3)),x.setAttribute("normal",new nt(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let p=new ye({color:16777215,roughness:.9}),m=new vn(x,p,n.length),M=new Tt;for(let Y=0;Y<n.length;Y+=1){let G=n[Y];M.position.set(G.x,G.y+.25,G.z),M.rotation.set(0,0,0),M.updateMatrix(),m.setMatrixAt(Y,M.matrix),m.setColorAt(Y,r[Y%r.length])}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.computeBoundingSphere(),m.userData.lux=!0,t.add(m);let y=new Bt(.9,.55),_=new pt({color:16777215,side:zt,toneMapped:!1}),A=new vn(y,_,s.length);for(let Y=0;Y<s.length;Y+=1){let G=s[Y];M.position.set(G.x,G.y,G.z),M.rotation.set(0,G.ry,0),M.updateMatrix(),A.setMatrixAt(Y,M.matrix),A.setColorAt(Y,r[(Y+2)%r.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.userData.lux=!0,t.add(A);let S=Pc(i),T=new qe(S.lightSize,S.lightSize,S.lightDepth),L=new pt({color:16777215,toneMapped:!1}),v=new vn(T,L,S.lightCount),b=i.finish,E=Math.cos(b.heading),P=-Math.sin(b.heading),X=Math.sin(b.heading),I=Math.cos(b.heading);for(let Y=0;Y<S.lightCount;Y+=1){let G=S.lightOffsets[Y];M.position.set(b.x+E*G+X*S.lightZ,S.lightY,b.z+P*G+I*S.lightZ),M.rotation.set(0,b.heading,0),M.updateMatrix(),v.setMatrixAt(Y,M.matrix),v.setColorAt(Y,new Ye("#3a1111"))}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.computeBoundingSphere(),t.add(v);let D=new Ye("#ff2f3f"),H=new Ye("#4dff88"),Z=new Ye("#3a1111"),W=new Tt;function J(Y,G){for(let z=0;z<n.length;z+=1){let ce=n[z],_e=Math.sin(Y*2.2+ce.phase)*.035;M.position.set(ce.x,ce.y+.25+_e,ce.z),M.rotation.set(0,0,0),M.updateMatrix(),m.setMatrixAt(z,M.matrix)}m.instanceMatrix.needsUpdate=!0;for(let z=0;z<s.length;z+=1){let ce=s[z];W.position.set(ce.x,ce.y,ce.z),W.rotation.set(0,ce.ry+Math.sin(Y*1.7+ce.phase)*.12,Math.sin(Y*3.1+ce.phase)*.18),W.updateMatrix(),A.setMatrixAt(z,W.matrix)}A.instanceMatrix.needsUpdate=!0;let ne=S.lightCount,K;if(G)K=Dc(ne,G.lit,G.green);else{let z=Y%5,ce=z<3?Math.min(ne,Math.floor(z/.6)):ne;K=Dc(ne,ce,ce===ne)}for(let z=0;z<ne;z+=1)v.setColorAt(z,K[z]==="green"?H:K[z]==="red"?D:Z);v.instanceColor&&(v.instanceColor.needsUpdate=!0)}return{group:t,animate:J}}function Qy(i,e){let t=Xs(),n=e.chevron[0],s=e.chevron[1];t.box("#1b222b",.26,2.3,.26,0,1.15,0),t.box("#141a22",2.9,1.6,.16,0,2.4,0),t.glowBox(n,2.98,.1,.2,0,3.16,0),t.glowBox(n,2.98,.1,.2,0,1.64,0);let r=i.arrow>=0?1:-1;for(let o=0;o<3;o+=1){let a=(-.82+o*.72)*r;t.glowBox(s,.9,.2,.1,a,2.4+.22,-.12,0,0,-r*Math.PI/4),t.glowBox(s,.9,.2,.1,a,2.4-.22,-.12,0,0,r*Math.PI/4)}return t.build()}function e2(i,e,t){let n=t%2?1:-1;e==="street"?(i.box("#2f4a3c",.7,1,.7,1,.5,.5),i.box("#b23a2e",.3,.8,.3,-.8,.4,-.6),i.glowBox("#ffd166",.4,.2,.4,-.8,.9,-.6),i.box("#3c4654",.5,.7,1.1,.5,.35,-1)):e==="beach"?(i.cyl("#e8e0cc",.06,.08,2.3,6,.6,1.15,.4),i.cone("#e4573d",1.4,.7,8,.6,2.3,.4),i.glowBox("#f7e7c4",.25,.06,1.5,.6,2.62,.4),i.box("#3aa7b8",1.3,.12,2,-.8,.06,.2,.25),i.box("#d8cfb8",.6,.5,.5,-.5,.25,-1.1)):e==="trail"?([-.6,0,.6].forEach((s,r)=>{i.cyl("#6b4a30",.32,.32,2.4,7,.4,.34+(r===1?.6:0),s,0,Math.PI/2,0)}),i.box("#3f4a52",.16,1.8,.16,-1,.9,.8),i.glowBox("#f2b705",.2,.3,.5,-1,1.65,.8),i.box("#e8e4d8",.2,1.2,.2,-.9,.6,-.9)):e==="yard"?(i.cyl("#b83b2f",.4,.4,1,8,.9,.5,.6),i.cyl("#1f6f8b",.4,.4,1,8,.9,.5,-.3),i.cyl("#d98c1f",.4,.4,1,8,.9,1.5,.15),i.box("#8a6a44",1.5,.16,1.7,-.6,.08,.2),i.box("#8a6a44",1.3,.16,1.5,-.6,.28,.2),i.cone("#ff8a2a",.3,.7,6,-.9,.35,-1)):e==="highway"?(i.cyl("#3f7a4a",.28,.34,2.4,7,.7,1.2,.3),i.cyl("#3f7a4a",.18,.2,1.1,6,.1,1.5,.3,0,Math.PI/2,0),i.cyl("#3f7a4a",.18,.2,.9,6,1.3,1.1,.3,0,Math.PI/2,0),i.box("#4a3a2a",.14,1.9,.14,-.9,.95,-.7),i.glowBox("#f2d3a0",.55,.55,.08,-.9,1.9,-.7,0,0,Math.PI/4),i.torus("#23262b",.5,.2,6,10,Math.PI*2,-.4,.25,1,Math.PI/2,0,0)):e==="quay"?([-1,1].forEach(s=>{i.cyl("#2a3038",.28,.34,.8,8,.8,.4,s*1.1),i.cyl("#2a3038",.14,.14,.2,6,.8,.86,s*1.1)}),i.box("#2b7a94",.9,.5,.7,-.7,.25,.2),i.box("#3a95b0",.8,.5,.6,-.7,.75,.25,.2),i.glowBox("#4ad7ff",.3,.16,.3,-.2,1.1,-1)):e==="alpine"?([-.7,.7].forEach(s=>{i.box("#3a4a52",.12,2.2,.12,.6,1.1,s),i.glowBox("#e74c3c",.16,.36,.16,.6,2.1,s)}),i.sphere("#f4fbff",.55,7,-.6,.4,.2,1.2,.8,1.1),i.sphere("#dfeef8",.36,6,-.7,.95,.3,1.1,.8,1),i.box("#8a3b2a",.7,.25,1.6,-.5,.14,-.9)):e==="motorway"?(i.box("#d9a514",.8,1.7,.6,.9,.85,.4),i.glowBox("#ffe08a",.5,.6,.1,.9,1.2,.05),i.box("#3a4450",.16,1.1,.16,-.8,.55,-.7),i.glowBox("#ff2e88",.22,.28,.2,-.8,1.18,-.7),i.cyl("#ff8a2a",.4,.4,.9,8,-.4,.45,.9),i.glowBox("#f4f7fb",.82,.2,.82,-.4,.56,.9)):e==="market"?(i.cyl("#7a5230",.42,.46,1,8,.8,.5,.6),i.cyl("#5a3c22",.46,.42,.12,8,.8,.55,.6),i.box("#8c6f5a",1.2,.5,1.6,-.8,.25,.3),i.sphere("#d9532f",.22,6,-.5,.68,.1,1,1,1),i.sphere("#f2b705",.2,6,-.9,.68,.4),i.sphere("#3f8f5a",.24,6,-.6,.68,.75),i.box("#2a2f36",.18,1.8,.18,-.2,.9,-1),i.glowBox("#ffe0a6",.34,.34,.34,-.2,1.9,-1)):e==="farm"?(i.cyl("#d9b45a",.7,.7,1.2,10,.8,.7,.2,0,Math.PI/2,0),i.box("#7a5a3a",.16,1.1,.16,-1,.55,.9),i.box("#7a5a3a",.16,1.1,.16,-1,.55,-.2),i.box("#8a6844",.12,.16,1.4,-1,.78,.35),i.box("#8a6844",.12,.16,1.4,-1,.5,.35),i.cyl("#b8bcc2",.26,.3,.7,8,-.2,.35,-1)):e==="switchback"?(i.sphere("#9a5530",.6,7,.8,.45,.5,1.2,.8,1.1),i.sphere("#b76a3e",.42,6,.7,1,.4),i.sphere("#7f4328",.3,6,.85,1.4,.5),i.box("#6a4226",.18,1.6,.18,-.8,.8,-.6),i.glowBox("#f2d3a0",.6,.6,.1,-.8,1.65,-.6,0,0,Math.PI/4),i.box("#7f4328",1.2,.7,1.4,-.4,.35,.9,.3)):e==="pit"?(i.sphere("#7d7a70",.7,6,.9,.5,.4,1.2,.8,1.1),i.sphere("#96928a",.5,6,.6,.95,.2),i.sphere("#615f58",.4,6,1,.35,.9),i.cyl("#e0a83c",.42,.42,.95,8,-.8,.48,-.5),i.glowBox("#f1efe6",.84,.2,.84,-.8,.58,-.5),i.box("#4a4a4a",.16,1.7,.16,-.4,.85,-1),i.glowBox("#e8c547",.66,.66,.1,-.4,1.75,-1,0,0,Math.PI/4)):i.box("#3c4654",.8+Math.abs(n)*.2,.8,.8,.6,.4,.2)}function rd(i,e,t){let n=new Nt,s=Hy(i,e,t),r=new ye({color:16777215,roughness:.72}),o=Vf(i),a=Ws(o.length),l=o.map((b,E)=>o[a[E]]),c=new vn(new qe(.36,.14,1.7),r,l.length),h=new Tt,u=Wf(e).map(b=>new Ye(b));for(let b=0;b<l.length;b+=1){let E=l[b];h.position.set(E.x,.075,E.z),h.rotation.set(0,E.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(b,h.matrix),c.setColorAt(b,u[E.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let f=$y(),d=Zy(i);f.addGroup(d,"line",null);let g=qy(i,e);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),Yf(i).forEach(function(b,E){let P=Jy(b,e,s.tex,s.mat);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"sign",E)}),Ic(i).forEach(function(b,E){let P=Ky(b,e);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"stand",E)}),Gf(i).forEach(function(b,E){let P=Yy(b,i,e);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,b.scale&&b.scale!==1&&P.scale.setScalar(b.scale),f.addGroup(P,"landmark",E)});let x=kr(e),p=qf(i);p.forEach(function(b,E){let P=Qy(b,x);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"chevron",E)});let m=10;Zf(i,m,5.6,.5).forEach(function(b,E){let P=Xs();e2(P,x.roadside,E);let X=P.build();X.position.set(b.x,0,b.z),X.rotation.y=b.ry+(E%3-1)*.08,f.addGroup(X,"roadside",E)});let M=jy(i,e);n.add(M.group),n.userData.animate=M.animate;let y=f.build(n),_=y.filter(function(b){return b.category==="landmark"}),A=y.filter(function(b){return b.category==="sign"}),S=y.filter(function(b){return b.category==="stand"}),T=y.filter(function(b){return b.category==="chevron"}),L=y.filter(function(b){return b.category==="roadside"});function v(b){for(let X=0;X<_.length;X+=1){let I=_[X];Or(I.mesh,I.chunks,b.landmarkCount)}for(let X=0;X<A.length;X+=1){let I=A[X];Or(I.mesh,I.chunks,b.signCount)}for(let X=0;X<S.length;X+=1){let I=S[X];Or(I.mesh,I.chunks,b.standCount)}let E=Math.max(1,Math.round(p.length*b.keep));for(let X=0;X<T.length;X+=1){let I=T[X];Or(I.mesh,I.chunks,E)}let P=Math.max(1,Math.round(m*b.keep));for(let X=0;X<L.length;X+=1){let I=L[X];Or(I.mesh,I.chunks,P)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*b.kerbKeep))),M.group.visible=b.standCount>0}return{group:n,kerbMesh:c,landmarks:_.map(function(b){return b.mesh}),signs:A.map(function(b){return b.mesh}),stands:S.map(function(b){return b.mesh}),applyProfile:v}}function zr(i,e,t){let n=t/2,s=i-e;if(s>=-n&&s<=n)return i;let r=Math.floor((s+n)/t);return i-r*t}function od(i,e,t,n){let s=Number.isFinite(n)?Math.max(0,Math.min(1,n)):1,r=Ur(e,s),o=i==="rain"&&t>0&&s>=.75?Ur(t,s):0,a=i==="rain"?0:r,l=i==="rain"?(r+o)*2:r;return{streaks:r,splashes:o,points:a,drawn:l}}function ad(i,e,t,n){let s=n??6,r=Math.max(0,i)+Math.max(0,e)*Math.max(0,t),o=Math.min(s,Math.floor(r));return{n:o,carry:Math.min(s,r-o)}}var ld=900,t2=Math.PI*2;function Ei(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Ys={},cd=null,ba=null,_a=null;function Bc(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Zs(i,e,t){if(i!==cd){for(let n of Object.keys(Ys)){let s=Ys[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Ys[n]}cd=i}return Ys[e]||(Ys[e]=Bc(t())),Ys[e]}function qs(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function kn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function Uc(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function Ma(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,qs(e.sunGlow,.95)),o.addColorStop(.3,qs(e.sunGlow,.5)),o.addColorStop(1,qs(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function n2(i,e,t){let n=e||ma(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=Ei(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,l,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,l);let f=h.createLinearGradient(0,l,0,l*.42);if(f.addColorStop(0,qs(n.skyGlow,.85)),f.addColorStop(.3,qs(n.skyGlow,.26)),f.addColorStop(1,qs(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,l*.42,a,l*.58),s==="night"){Uc(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){Uc(h,o,a,l);let g=s==="sunset"?360:120,x=172,p=h.createRadialGradient(g,x,8,g,x,150);p.addColorStop(0,"rgba(255,235,180,0.85)"),p.addColorStop(.35,"rgba(255,170,90,0.35)"),p.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=p,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let m=0;m<6;m+=1)h.fillRect(0,118+m*14,512,5)}else if(s==="rain"){Uc(h,o,a,l);let g=kn(23);for(let p=0;p<28;p+=1){let m=g()*512,M=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(m,M,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=kn(41);for(let x=0;x<24;x+=1){let p=g()*512,m=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(p,m,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),Ma(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){Ma(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=kn(67);for(let p=0;p<9;p+=1){let m=x()*512,M=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(m,M,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){Ma(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let p=0;p<7;p+=1)h.fillRect(0,128+p*16,512,5);let x=kn(71);for(let p=0;p<12;p+=1){let m=x()*512,M=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(m,M,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){Ma(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let p=0;p<6;p+=1)h.fillRect(0,138+p*13,512,4+p%2);let x=kn(83);for(let p=0;p<7;p+=1){let m=x()*512,M=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(m,M,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=kn(97);for(let p=0;p<30;p+=1){let m=g()*512,M=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(m,M,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let p=h.createRadialGradient(356,176,6,356,176,146);p.addColorStop(0,"rgba(255,244,214,0.75)"),p.addColorStop(.34,"rgba(255,216,164,0.28)"),p.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=p,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let m=kn(59);for(let M=0;M<12;M+=1){let y=m()*512,_=40+m()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,_,46+m()*70,7+m()*6,0,0,Math.PI*2),h.fill()}}i2(h,kr(i).horizon,a,l);let d=new Vt(c);return d.colorSpace=ft,d}function i2(i,e,t,n){let s=kn(e.length*37+11|0),r=n*.9,o="rgba(12,18,30,0.72)",a="rgba(22,32,48,0.58)";if(i.save(),e==="skyline"){let l=-10;for(;l<t+10;){let c=16+s()*28,h=30+s()*78;i.fillStyle=l%3===0?o:a,i.fillRect(l,r-h,c,h+30),s()>.35&&i.fillRect(l+c*.4,r-h-12,3,12);for(let u=r-h+8;u<r-4;u+=11)for(let f=l+4;f<l+c-4;f+=8)s()>.42&&(i.fillStyle=s()>.5?"rgba(255,214,140,0.8)":"rgba(120,200,255,0.6)",i.fillRect(f,u,3,4));l+=c+2+s()*8}}else if(e==="islands")for(let l=0;l<4;l+=1){let c=l*150+40+s()*30,h=70+s()*70,u=22+s()*12;i.fillStyle="rgba(24,62,70,0.62)",i.beginPath(),i.ellipse(c,r+6,h,u,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(30,86,84,0.56)",i.beginPath(),i.ellipse(c+h*.35,r+8,h*.45,u*.7,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(10,34,40,0.8)",i.fillRect(c-2,r-u-12,3,18),i.beginPath(),i.ellipse(c+14,r-u-10,16,5,-.4,0,Math.PI*2),i.fill()}else if(e==="peaks"||e==="snowpeaks"){let l=e==="snowpeaks";for(let c=0;c<2;c+=1){i.fillStyle=c===0?"rgba(44,72,96,0.5)":l?"rgba(92,124,150,0.85)":"rgba(28,52,68,0.72)",i.beginPath(),i.moveTo(-20,r+20);let h=-20;for(;h<t+40;){let u=46+s()*70,f=(c===0?48:74)+s()*55;i.lineTo(h+u*.5,r-f),i.lineTo(h+u,r+6),h+=u*(.62+s()*.2)}if(i.lineTo(t+40,r+20),i.closePath(),i.fill(),c===1){i.fillStyle=l?"rgba(235,248,255,0.85)":"rgba(210,228,240,0.38)";for(let u=0;u<5;u+=1){let f=30+u*104+s()*30,d=26+s()*20;i.beginPath(),i.moveTo(f,r-84),i.lineTo(f-d*.6,r-84+d),i.lineTo(f+d*.6,r-84+d),i.closePath(),i.fill()}}}}else if(e==="cranes"){for(let l=0;l<5;l+=1){let c=30+l*108+s()*20,h=58+s()*28;i.strokeStyle="rgba(20,18,26,0.78)",i.lineWidth=4,i.beginPath(),i.moveTo(c,r+12),i.lineTo(c,r-h),i.lineTo(c+46,r-h),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(c,r-h+14),i.lineTo(c+30,r-h),i.stroke(),i.fillStyle="rgba(255,176,80,0.9)",i.fillRect(c+12,r-h+2,4,4)}for(let l=0;l<9;l+=1){let c=30+s()*44;i.fillStyle=l%2?"rgba(22,22,34,0.72)":"rgba(44,32,38,0.62)",i.fillRect(l*58-10,r-12-s()*14,c,28)}}else if(e==="mesas")for(let l=0;l<4;l+=1){let c=-30+l*148+s()*30,h=96+s()*60,u=42+s()*34;i.fillStyle="rgba(126,62,42,0.62)",i.beginPath(),i.moveTo(c,r+14),i.lineTo(c+14,r-u),i.lineTo(c+h-18,r-u),i.lineTo(c+h,r+14),i.closePath(),i.fill(),i.fillStyle="rgba(186,104,64,0.42)",i.fillRect(c+18,r-u+10,h-40,5),i.fillRect(c+12,r-u+24,h-28,4)}else if(e==="harbor"){i.fillStyle="rgba(16,34,48,0.76)",i.fillRect(0,r-8,t,40);for(let l=0;l<9;l+=1){let c=32+s()*46,h=16+s()*22,u=l*58+s()*14-10;i.fillStyle=l%2?"rgba(18,40,56,0.8)":"rgba(28,52,68,0.72)",i.fillRect(u,r-h,c,h+12);for(let f=0;f<3;f+=1)s()>.4&&(i.fillStyle="rgba(255,206,130,0.85)",i.fillRect(u+5+f*9,r-h+6,4,5))}i.fillStyle="rgba(74,215,255,0.7)";for(let l=0;l<6;l+=1)i.fillRect(50+l*86,r-14,5,5)}else if(e==="ring"){i.strokeStyle="rgba(18,20,36,0.72)",i.lineWidth=10,i.beginPath(),i.arc(t*.5,r+40,210,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.strokeStyle="rgba(255,46,136,0.75)",i.lineWidth=2,i.beginPath(),i.arc(t*.5,r+40,216,Math.PI*1.08,Math.PI*1.92),i.stroke();for(let l=0;l<11;l+=1){let c=Math.PI+l/10*Math.PI,h=t*.5+Math.cos(c)*210,u=r+40+Math.sin(c)*210;u<r+6&&(i.fillStyle=l%2?"rgba(255,214,120,0.9)":"rgba(150,210,255,0.85)",i.fillRect(h-2,u-8,4,4))}for(let l=0;l<6;l+=1){let c=30+s()*44;i.fillStyle="rgba(16,18,34,0.78)",i.fillRect(l*96-10,r-c,44,c+20),i.fillStyle="rgba(255,60,150,0.5)",i.fillRect(l*96+30,r-c+10,3,c-12)}}else if(e==="rooftops")for(let l=0;l<10;l+=1){let c=l*56-18+s()*10,h=40+s()*22,u=34+s()*30;i.fillStyle=l%2?"rgba(88,48,36,0.68)":"rgba(66,38,32,0.72)",i.fillRect(c,r-u,h,u+20),i.beginPath(),i.moveTo(c-4,r-u),i.lineTo(c+h*.5,r-u-20),i.lineTo(c+h+4,r-u),i.closePath(),i.fill(),i.fillRect(c+h*.7,r-u-26,7,16);for(let f=0;f<2;f+=1)s()>.3&&(i.fillStyle="rgba(255,224,150,0.85)",i.fillRect(c+8+f*16,r-u+10,6,8))}else if(e==="hills"){for(let l=0;l<2;l+=1){i.fillStyle=l===0?"rgba(52,92,82,0.5)":"rgba(38,78,66,0.72)",i.beginPath(),i.moveTo(-10,r+20);for(let c=-10;c<=t+20;c+=36){let h=r-(l===0?34:22)-Math.sin(c*.018+l)*20-Math.cos(c*.007)*12;i.lineTo(c,h)}i.lineTo(t+20,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(244,240,224,0.75)",i.lineWidth=2;for(let l=0;l<5;l+=1){let c=40+l*104,h=r-44-l%2*14;i.beginPath(),i.moveTo(c,h),i.lineTo(c,h-22),i.moveTo(c,h-22),i.lineTo(c-10,h-40),i.moveTo(c,h-22),i.lineTo(c+11,h-39),i.moveTo(c,h-22),i.lineTo(c-2,h-45),i.stroke()}}else if(e==="canyon")for(let l=0;l<5;l+=1){let c=-20+l*118+s()*26,h=74+s()*44,u=64+s()*44;i.fillStyle="rgba(124,54,30,0.66)",i.beginPath(),i.moveTo(c,r+16),i.lineTo(c+10,r-u),i.lineTo(c+h*.42,r-u-12),i.lineTo(c+h*.6,r-u+6),i.lineTo(c+h,r+16),i.closePath(),i.fill(),i.fillStyle="rgba(214,128,72,0.42)";for(let f=0;f<4;f+=1)i.fillRect(c+12,r-u+16+f*14,h-26,4)}else if(e==="terraces"){for(let l=0;l<4;l+=1){let c=r-l*14;i.fillStyle=l%2?"rgba(88,86,78,0.55)":"rgba(112,108,98,0.5)",i.beginPath(),i.moveTo(-10,r+20),i.lineTo(-10,c-8);for(let h=0;h<=t;h+=64)i.lineTo(h,c-8-(h/64+l)%2*10);i.lineTo(t+10,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(232,226,208,0.5)",i.lineWidth=2;for(let l=0;l<6;l+=1)i.beginPath(),i.moveTo(l*98-10,r-4),i.lineTo(l*98-10,r-46),i.stroke()}else i.fillStyle=a,i.fillRect(0,r-10,t,30);i.restore()}function hd(i,e,t){return Zs(i,t!=null&&t<1?"skyLow":"sky",function(){return n2(i,e,t)})}function s2(i){let e=Ei(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Vt(e);return n.colorSpace=ft,n.wrapS=n.wrapT=Vn,n.repeat.set(9,9),n.anisotropy=4,n}function r2(i){return Zs(i,"ground",function(){return s2(i)})}function o2(i,e){let s=Ei(256,512),r=s.getContext("2d"),o=kn(101),a=e||xa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let d=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,d,256*.875,2)}let c=a==="wet"?700:1500;for(let f=0;f<c;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let d=30+f*78;r.beginPath(),r.moveTo(d,0);for(let g=0;g<=512;g+=64)r.lineTo(d+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let d=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(d,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(d-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let d=o()*256;r.beginPath(),r.ellipse(d,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let d=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=d+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="cobble"){r.fillStyle="rgba(24,20,18,0.55)",r.fillRect(0,0,256,512);let f=26,d=22;for(let g=0;g*d<512+d;g+=1)for(let x=-1;x*f<256+f;x+=1){let p=x*f+(g%2?f*.5:0),m=g*d,M=58+Math.floor(o()*34);r.fillStyle="rgb("+(M+12)+","+(M+4)+","+M+")";let y=2+o()*1.6;r.beginPath(),r.roundRect?r.roundRect(p+y,m+y,f-y*2,d-y*2,5):r.rect(p+y,m+y,f-y*2,d-y*2),r.fill(),r.fillStyle="rgba(255,232,196,0.13)",r.fillRect(p+y+3,m+y+2,f-y*2-8,2)}}else if(a==="gravel"){r.fillStyle="rgba(214,208,190,0.12)",r.fillRect(0,0,256,512);for(let f=0;f<1800;f+=1){let d=o()*256,g=o()*512,x=1+o()*2.6;r.fillStyle=o()>.45?"rgba(232,226,208,0.5)":"rgba(36,34,30,0.42)",r.beginPath(),r.arc(d,g,x,0,Math.PI*2),r.fill()}r.fillStyle="rgba(226,220,200,0.22)",r.fillRect(256*.24,0,20,512),r.fillRect(256*.68,0,20,512);for(let f=0;f<10;f+=1)r.fillStyle="rgba(90,86,78,0.16)",r.fillRect(0,o()*512,256,3)}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let d=r.createLinearGradient(256,0,186,0);d.addColorStop(0,"rgba(244,251,255,0.92)"),d.addColorStop(.45,"rgba(228,242,250,0.55)"),d.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=d,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new Vt(s);return u.colorSpace=ft,u.wrapS=ln,u.wrapT=Vn,u.anisotropy=8,u}function a2(i,e){return Zs(i,"road",function(){return o2(i,e)})}function l2(i,e){let n=Ei(256,256),s=n.getContext("2d"),r=kn(e.length*29+7);if(s.fillStyle=i.shoulder,s.fillRect(0,0,256,256),e==="sidewalk"){s.strokeStyle="rgba(20,24,32,0.35)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",s.fillRect(r()*256,r()*256,3,3)}else if(e==="boardwalk"){s.strokeStyle="rgba(58,34,18,0.42)",s.lineWidth=3;for(let a=0;a<=256;a+=26)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<700;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.12)":"rgba(60,34,16,0.14)",s.fillRect(r()*256,Math.floor(r()*10)*26+3,10+r()*30,2)}else if(e==="gravel")for(let a=0;a<1900;a+=1)s.fillStyle=r()>.45?"rgba(240,236,222,0.5)":"rgba(40,38,34,0.42)",s.beginPath(),s.arc(r()*256,r()*256,1+r()*2.8,0,Math.PI*2),s.fill();else if(e==="steel"||e==="wetdock"||e==="concrete"){s.strokeStyle="rgba(0,0,0,0.3)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<900;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3);if(e==="wetdock")for(let a=0;a<14;a+=1)s.fillStyle="rgba(160,220,255,0.14)",s.beginPath(),s.ellipse(r()*256,r()*256,14+r()*30,6+r()*16,0,0,Math.PI*2),s.fill()}else if(e==="sand"||e==="dirt"){s.strokeStyle="rgba(255,224,170,0.16)",s.lineWidth=3;for(let a=0;a<16;a+=1){let l=a*17+5;s.beginPath();for(let c=0;c<=256;c+=24){let h=l+Math.sin((c+a*31)*.04)*4;c===0?s.moveTo(c,h):s.lineTo(c,h)}s.stroke()}for(let a=0;a<800;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.14)":"rgba(70,40,20,0.14)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3)}else if(e==="snow"){for(let a=0;a<24;a+=1)s.fillStyle="rgba(255,255,255,0.38)",s.beginPath(),s.ellipse(r()*256,r()*256,24+r()*44,8+r()*16,0,0,Math.PI*2),s.fill();for(let a=0;a<500;a+=1)s.fillStyle="rgba(150,185,215,0.25)",s.fillRect(r()*256,r()*256,2+r()*3,2)}else if(e==="cobble"){s.strokeStyle="rgba(40,28,18,0.4)",s.lineWidth=2;for(let a=0;a<=256;a+=24){s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let l=a/24%2?12:0;l<=256;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+24),s.stroke()}for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,232,190,0.12)":"rgba(50,32,18,0.12)",s.fillRect(r()*256,r()*256,4+r()*5,3)}else if(e==="grass")for(let a=0;a<2200;a+=1){s.strokeStyle=r()>.5?"rgba(220,244,170,0.28)":"rgba(30,74,34,0.3)",s.lineWidth=1.4;let l=r()*256,c=r()*256;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(r()-.5)*4,c-4-r()*6),s.stroke()}let o=new Vt(n);return o.colorSpace=ft,o.wrapS=Vn,o.wrapT=Vn,o.anisotropy=4,o}function c2(i,e){return Zs(i,"shoulder",function(){return l2(i,e)})}function h2(i,e){let t=Ei(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Vt(t);return s.colorSpace=ft,s.wrapS=ln,s.wrapT=Vn,s.anisotropy=8,s}function u2(i,e){return Zs(i,"kerb",function(){return h2(i,e)})}function ud(){if(_a)return _a;let i=Ei(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Vt(i);return n.colorSpace=ft,n.wrapS=ln,n.wrapT=Vn,_a=Bc(n),_a}function f2(i){let e=Ei(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Vt(e);return n.colorSpace=ft,n}function Hc(i){return Zs(i,"window",function(){return f2(i)})}function Ri(){if(ba)return ba;let i=Ei(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Vt(i);return n.colorSpace=ft,ba=Bc(n),ba}function Br(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let u=0;u<r;u+=1){let f=i[u],d=f.tz,g=-f.tx;o[u*6]=f.x+d*(c+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(c+e),o[u*6+3]=f.x+d*(c-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(c-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,d=u*2,g=u*2+1,x=f*2,p=f*2+1;l.push(d,g,x,g,p,x)}let h=new gt;return h.setAttribute("position",new nt(o,3)),h.setAttribute("uv",new nt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Pt(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Zi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Hr=null,va=null,Oc=null,Fc=4;function d2(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<Fc;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/t2+.5)*Fc)%Fc;n[a].push(s)}return n.filter(function(s){return s.length>0})}function De(i,e,t,n,s,r){return n.length?dd(i,e,t,n,null,n.map(function(){return null}),s,r):null}function zc(i,e,t,n,s,r,o){return n.length?dd(i,e,t,n,s,s,r,o):null}function dd(i,e,t,n,s,r,o,a){let l=d2(n,Oc),c=null;for(let h=0;h<l.length;h+=1){let u=l[h],f=a&&Hr?Ws(u.length):u.map(function(p,m){return m}),d=f.map(function(p){return n[u[p]]}),g=new vn(e,t,d.length),x=new Tt;for(let p=0;p<d.length;p+=1){let m=d[p];x.position.set(m.x,m.y||0,m.z),x.rotation.set(m.rx||0,m.ry||0,m.rz||0);let M=m.scale||1;x.scale.set(m.sx||M,m.sy||M,m.sz||M),x.updateMatrix(),g.setMatrixAt(p,x.matrix);let y=r[u[f[p]]];y&&g.setColorAt(p,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),va&&va.push(g),a&&Hr&&Hr.push({mesh:g,total:d.length,key:a}),c||(c=g)}return c}function Ki(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new gt;o.setAttribute("position",new nt(r,3));let a=new Gi({map:Ri(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ft,depthWrite:!1,sizeAttenuation:!0}),l=new Fs(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function p2(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],p=g%2===0?-1:1,m=Pt(x,p,s+1.25),M={x:m.x,y:2.8+g%3*.8,z:m.z,ry:m.ry};(g%2===0?l:c).push(M)}let h=new qe(.12,.32,2.4),u=new ye({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new ye({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),d=i.children.length;De(i,h,u,l,!1),De(i,h,f,c,!1);for(let g=d;g<i.children.length;g+=1)i.children[g].userData.lux=!0;Ki(i,l.concat(c),n.secondary,2.4,.38)}function m2(i,e,t){let n=new Nt,s=i.width/2,r=!!e.wet||xa(i)==="wet",o=xa(i),a=t||ma(e),l=kr(e),c=new Xe(Br(i.samples,s+2.4,.012,7),new ye({color:16777215,roughness:r||l.shoulder==="wetdock"?.38:.98,metalness:r||l.shoulder==="steel"||l.shoulder==="wetdock"?.3:.02,side:zt,map:c2(e,l.shoulder)}));c.receiveShadow=!0,n.add(c);let h=new Xe(Br(i.samples,s,.03,5.5),new ye({map:a2(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:zt}));h.receiveShadow=!0,n.add(h);let u=new ye({map:u2(e,a),roughness:.5,metalness:.05,side:zt});for(let f=-1;f<=1;f+=2){let d=new Xe(Br(i.samples,.28,.046,1.8,f*(s-.3)),u);n.add(d)}if(r){let f=new Xe(Br(i.samples,s*.96,.04,8),new pt({map:ud(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}));f.userData.lux=!0,n.add(f);let d=new pt({map:Ri(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ft,depthWrite:!1,side:zt}),g=new Bt(1,1);g.rotateX(-Math.PI/2);let x=i.samples.length,p=[];for(let M=0;M<14;M+=1){let y=i.samples[Math.floor(M/14*x)],_=y.tz,A=-y.tx,T=(M%2===0?1:-1)*(s*.35+M*7%3*.8);p.push({x:y.x+_*T,y:.052,z:y.z+A*T,ry:y.heading,sx:2.4+M%3,sz:5+M%4})}let m=n.children.length;De(n,g,d,p,!1,"keep");for(let M=m;M<n.children.length;M+=1)n.children[M].userData.lux=!0}else{let f=new Xe(Br(i.samples,s*.92,.041,7),new pt({map:ud(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ft,depthWrite:!1}));f.userData.lux=!0,n.add(f)}return n}function gn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],u=Pt(h,l,t);(l<0?o:a).push(Object.assign(u,{k:c}))}return{left:o,right:a,count:r}}function g2(i,e,t){let n=i.width/2,s=gn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(b=>{b.k%4===0?o.push({x:b.x,y:.4,z:b.z,ry:b.ry}):r.push({x:b.x,y:.4,z:b.z,ry:b.ry})});let a=new qe(.55,.8,3.2);De(t,a,new ye({color:3422786,roughness:.9}),r,!0,"keep"),De(t,a,new ye({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new qe(.22,7.2,.22),c=new qe(1.5,.26,.6),h=new ye({color:2764598,roughness:.8}),u=new ye({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new Bt(1,1);f.rotateX(-Math.PI/2);let d=new pt({map:Ri(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ft,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],p=[],m=[];for(let b=0;b<g;b+=1){let E=b%2===0?-1:1,P=i.samples[Math.floor(b/g*i.samples.length)],X=Pt(P,E,n+2.3);x.push({x:X.x,y:3.6,z:X.z,ry:X.ry}),p.push({x:X.x,y:7.35,z:X.z,ry:X.ry}),m.push({x:X.x,y:.05,z:X.z,ry:0,scale:15})}De(t,l,h,x,!1,"lampKeep"),De(t,c,u,p,!1,"lampKeep"),De(t,f,d,m,!1,"lampKeep"),Ki(t,p.map(b=>({x:b.x,y:b.y-.2,z:b.z})),e.windowColor,3.4,.6);let M=Hc(e),y=new ye({color:790551,roughness:.95}),_=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],A=_.map(b=>new ye({color:b,roughness:.85,emissive:16777215,emissiveMap:M,emissiveIntensity:1.25})),S=_.map(()=>[]),T=[],L=Math.max(14,Math.round(i.length/17));for(let b=0;b<L;b+=1){let E=i.samples[Math.floor(b/L*i.samples.length)],P=Zi(i,E),X=n+14+b*7%12,I=8+b*5%6,D=8+b*3%5,H=10+b*13%19,Z=E.x+P.x*X,W=E.z+P.z*X,J=E.heading+(b%3-1)*.14;S[b%_.length].push({x:Z,y:H/2,z:W,ry:J,sx:I,sy:H,sz:D}),T.push({x:Z,y:H+.16,z:W,ry:J,sx:I+.5,sy:.32,sz:D+.5})}let v=new qe(1,1,1);for(let b=0;b<S.length;b+=1)De(t,v,A[b],S[b],!1,"keep");De(t,v,y,T,!1,"keep")}function x2(i,e,t){let n=i.width/2,s=gn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(_=>{_.k%2===0?r.push({x:_.x,y:.35,z:_.z,ry:_.ry}):o.push({x:_.x,y:.35,z:_.z,ry:_.ry})});let a=new qe(.35,.7,2.6);De(t,a,new ye({color:15789540,roughness:.65}),r,!0,"keep"),De(t,a,new ye({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let _=0;_<c;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/c*i.samples.length)],T=Pt(S,A,n+6+_*11%16),L=1.2+_*7%18/10;l.push({x:T.x,y:L*.35,z:T.z,ry:_*1.7,scale:L})}De(t,new Xn(1,0),new ye({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let _=0;_<h;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/h*i.samples.length)],T=Pt(S,A,n+4+_*7%10),L=.8+_*5%7/10;u.push({x:T.x,y:2.3*L,z:T.z,ry:_*.7,rz:(_%5-2)*.04,scale:L}),f.push({x:T.x+(_%3-1)*.2,y:5.1*L,z:T.z,ry:_*.9,scale:L})}De(t,new _t(.16,.28,4.8,6),new ye({color:7031344,roughness:.95}),u,!1,"keep");let d=new ye({color:3111492,roughness:.9});De(t,new Ht(1.7,1.2,6),d,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],p=[];for(let _=0;_<g;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/g*i.samples.length)],T=Pt(S,A,n+2.2);x.push({x:T.x,y:3.3,z:T.z,ry:T.ry}),p.push({x:T.x,y:6.75,z:T.z,ry:T.ry})}De(t,new _t(.1,.14,6.6,6),new ye({color:4931640,roughness:.7}),x,!1,"lampKeep"),De(t,new qe(1.1,.24,.5),new ye({color:16769704,emissive:16766346,emissiveIntensity:1.8}),p,!1,"lampKeep");let m=i.bounds,M=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[];for(let _=0;_<7;_+=1){let A=_/7*Math.PI*2+.35,S=M*.72+60+_%3*24;y.push({x:m.cx+Math.sin(A)*S,y:6+_%3*3,z:m.cz+Math.cos(A)*S,ry:_*.7,sx:1.6+_%3*.5,sy:.5+_%2*.25,sz:1.3+(_+1)%3*.4})}De(t,new Ht(34,26,7),new ye({color:3103836,roughness:1}),y,!1)}function y2(i,e,t){let n=i.width/2,s=gn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),De(t,new qe(.2,1.3,.2),new ye({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new Ht(1.15,4.6,6),a=new ye({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=Ws(l),h=[],u=[],f=[new Ye("#1f4a36"),new Ye("#2a5d42"),new Ye("#1b4030")];for(let y=0;y<c.length;y+=1){let _=c[y],A=_%2===0?-1:1,S=i.samples[Math.floor(_/l*i.samples.length)],T=Pt(S,A,n+4.5+_*13%20),L=.75+_*7%10/10;h.push({x:T.x,y:2.2*L,z:T.z,ry:_*.9,scale:L}),u.push(f[_%f.length])}h.length&&zc(t,o,a,h,u,!1,"keep");let d=[];for(let y=0;y<28;y+=1){let _=y%2===0?1:-1,A=i.samples[Math.floor(y/28*i.samples.length)],S=Pt(A,_,n+5+y*17%18),T=.8+y*5%14/10;d.push({x:S.x,y:T*.3,z:S.z,ry:y*1.3,scale:T})}De(t,new Xn(1,0),new ye({color:7766667,roughness:1}),d,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],p=[];for(let y=0;y<g;y+=1){let _=y%2===0?-1:1,A=i.samples[Math.floor(y/g*i.samples.length)],S=Pt(A,_,n+2.1);x.push({x:S.x,y:2.9,z:S.z,ry:S.ry}),p.push({x:S.x,y:5.85,z:S.z,ry:S.ry})}De(t,new _t(.1,.14,5.8,6),new ye({color:4936796,roughness:.7}),x,!1,"lampKeep"),De(t,new qe(.8,.26,.5),new ye({color:16774358,emissive:16769704,emissiveIntensity:2}),p,!1,"lampKeep");let m=new Ht(52,70,6),M=[];for(let y=0;y<9;y+=1){let _=y/9*Math.PI*2+.3,A=190+y%3*28,S=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(_)*A,y:30*S,z:i.bounds.cz+Math.cos(_)*A,ry:0,sx:.8+y%2*.4,sy:S,sz:.8+(y+1)%2*.4})}De(t,m,new ye({color:10467273,roughness:1}),M,!1)}function fd(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new qe(2.5,2.6,6.2);a.translate(0,1.3,0);let l=gn(i,10,n+.9),c=l.left.concat(l.right).map(P=>({x:P.x,y:.45,z:P.z,ry:P.ry}));De(t,new qe(.5,.9,2.6),new ye({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let P=-1;P<=1;P+=2)for(let X=0;X<u;X+=1){let I=r[Math.floor(X/u*o)],D=Pt(I,P,n+3.4),H=h[(X+(P>0?2:0))%h.length];H.push({x:D.x,y:0,z:D.z,ry:D.ry+(X%2*.18-.09)}),X%4===1&&H.push({x:D.x,y:2.6,z:D.z,ry:D.ry+.12})}for(let P=0;P<s.length;P+=1)h[P].length&&De(t,a,new ye({color:s[P],roughness:.75,metalness:.2}),h[P],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],d=new qe(1,1,1),g=new ye({color:1317150,roughness:.9}),x=f.map(()=>[]),p=[],m=Math.max(6,Math.round(i.length/55));for(let P=0;P<m;P+=1){let X=r[Math.floor((P+.4)/m*o)],I=Zi(i,X),D=n+20+P*7%9,H=12+P%3*3,Z=8+P%2*3,W=5+P%3*2,J=X.x+I.x*D,Y=X.z+I.z*D,G=X.heading+(P%3-1)*.1;x[P%f.length].push({x:J,y:W/2,z:Y,ry:G,sx:H,sy:W,sz:Z}),p.push({x:J,y:W+.22,z:Y,ry:G,sx:H+.5,sy:.44,sz:Z+.5})}for(let P=0;P<x.length;P+=1)De(t,d,new ye({color:f[P],roughness:.85,metalness:.15}),x[P],!1,"keep");De(t,d,g,p,!1,"keep");let M=new ye({color:2763565,roughness:.85}),y=new ye({color:16765578,emissive:16757575,emissiveIntensity:2.2}),_=new qe(.24,8,.24),A=new qe(1.4,.28,.7),S=new Bt(1,1);S.rotateX(-Math.PI/2);let T=new pt({map:Ri(),color:16757575,transparent:!0,opacity:.18,blending:Ft,depthWrite:!1}),L=[],v=[],b=[],E=Math.max(5,Math.round(i.length/62));for(let P=0;P<E;P+=1){let X=P%2===0?-1:1,I=r[Math.floor(P/E*o)],D=Pt(I,X,n+2.2);L.push({x:D.x,y:4,z:D.z,ry:D.ry}),v.push({x:D.x,y:8.15,z:D.z,ry:D.ry}),b.push({x:D.x,y:.05,z:D.z,ry:0,scale:15})}De(t,_,M,L,!1,"lampKeep"),De(t,A,y,v,!1,"lampKeep"),De(t,S,T,b,!1,"lampKeep"),Ki(t,v.map(P=>({x:P.x,y:P.y-.15,z:P.z})),"#ffb347",3.2,.55)}function b2(i,e,t){let n=Math.max(1,t.count|0),s=e.bounds,r=t.width||26,o=t.depth||26,a=t.height||14,l=kn(21994+n),c=new gt,h={kind:t.kind,spec:t,width:r,depth:o,height:a,count:n,splashCount:0,splashLife:null,splashMax:t.splashLife||.24,splashActive:0,streaksActive:0,pointsActive:0,speed:t.speed,driftX:t.driftX||0,driftZ:t.driftZ||0,sway:t.sway||0,object:null};if(t.kind==="rain"){let u=Math.max(0,t.splash|0),f=new Float32Array((u+n)*6);h.splashCount=u,h.splashLife=new Float32Array(u);for(let x=0;x<n;x+=1){let p=s.cx+(l()-.5)*r,m=l()*a,M=s.cz+(l()-.5)*o,y=x*6;f[y]=p,f[y+1]=m,f[y+2]=M,f[y+3]=p,f[y+4]=m+(t.streak||.5),f[y+5]=M}for(let x=0;x<u;x+=1){let p=s.cx+(l()-.5)*20,m=s.cz+(l()-.5)*24,M=(n+x)*6;f[M]=p,f[M+1]=.03,f[M+2]=m,f[M+3]=p,f[M+4]=.03,f[M+5]=m,h.splashLife[x]=l()*h.splashMax}c.setAttribute("position",new nt(f,3));let d=new Ar({color:t.color,transparent:!0,opacity:t.opacity,depthWrite:!1,blending:Ft}),g=new jo(c,d);g.frustumCulled=!1,i.add(g),h.object=g}else{let u=new Float32Array(n*3);for(let g=0;g<n;g+=1)u[g*3]=s.cx+(l()-.5)*r,u[g*3+1]=l()*a,u[g*3+2]=s.cz+(l()-.5)*o;c.setAttribute("position",new nt(u,3));let f=new Gi({color:t.color,size:t.size,map:Ri(),transparent:!0,opacity:t.opacity,depthWrite:!1}),d=new Fs(c,f);d.frustumCulled=!1,i.add(d),h.object=d}i.userData.weather=h}function _2(i,e){let t=Math.max(1,e.count|0),n=new Float32Array(t*3);for(let a=0;a<t;a+=1)n[a*3+1]=-500;let s=new gt;s.setAttribute("position",new nt(n,3));let r=new Gi({color:e.color,size:e.size,map:Ri(),transparent:!0,opacity:e.opacity,depthWrite:!1}),o=new Fs(s,r);o.frustumCulled=!1,i.add(o),i.userData.spray={points:o,spec:e,count:t,life:new Float32Array(t),vel:new Float32Array(t*3),next:0,carry:0}}function M2(i,e,t){let n=i.width/2,s=gn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(L=>{r.push({x:L.x,y:.55,z:L.z,ry:L.ry}),L.k%3===0&&o.push({x:L.x,y:1.12,z:L.z,ry:L.ry})}),De(t,new qe(.28,1.1,2.8),new ye({color:7031350,roughness:.9}),r,!0,"keep"),De(t,new qe(.3,.16,.5),new ye({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new _t(.3,.38,3.6,6),l=new _t(.16,.18,1.5,6),c=new ye({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let L=0;L<f;L+=1){let v=L%2===0?-1:1,b=i.samples[Math.floor(L/f*i.samples.length)],E=Pt(b,v,n+4+L*11%18),P=.8+L*7%10/10;h.push({x:E.x,y:1.8*P,z:E.z,ry:L*1.1,scale:P}),u.push({x:E.x+v*.42*P,y:2.3*P,z:E.z,ry:0,scale:P}),L%3===0&&u.push({x:E.x-v*.38*P,y:2.7*P,z:E.z+.2,ry:0,scale:P})}De(t,a,c,h,!0,"keep"),De(t,l,c,u,!0,"keep");let d=[],g=Math.max(20,Math.round(i.length/11));for(let L=0;L<g;L+=1){let v=L%2===0?1:-1,b=i.samples[Math.floor(L/g*i.samples.length)],E=Pt(b,v,n+7+L*17%22),P=1.1+L*5%16/10;d.push({x:E.x,y:P*.4,z:E.z,ry:L*1.4,scale:P})}De(t,new Xn(1,0),new ye({color:11034426,roughness:1}),d,!0,"keep");let x=new ye({color:9063480,roughness:1}),p=new _t(18,26,34,7),m=[];for(let L=0;L<7;L+=1){let v=L/7*Math.PI*2+.4,b=190+L%3*30,E=.6+L%3*.25;m.push({x:i.bounds.cx+Math.sin(v)*b,y:16*E,z:i.bounds.cz+Math.cos(v)*b,ry:0,sx:.8+L%2*.4,sy:E,sz:.8+(L+1)%2*.4})}De(t,p,x,m,!1);let M=new ye({color:3813163,roughness:.8}),y=new ye({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),_=Math.max(4,Math.round(i.length/110)),A=[],S=[];for(let L=0;L<_;L+=1){let v=i.samples[Math.floor((L+.5)/_*i.samples.length)],b=Pt(v,L%2===0?-1:1,n+3.2);A.push({x:b.x,y:2.7,z:b.z,ry:b.ry}),S.push({x:b.x,y:5.1,z:b.z,ry:b.ry})}De(t,new qe(.22,5.4,.22),M,A,!1,"keep"),De(t,new qe(3.2,1.3,.14),y,S,!1,"keep");let T=new Xe(new Os(24,24),new pt({color:16761466,fog:!1}));T.position.set(i.bounds.cx-130,42,i.bounds.cz-150),T.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(T)}function v2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=gn(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(z=>{z.k%3===0?c.push({x:z.x,y:.45,z:z.z,ry:z.ry}):l.push({x:z.x,y:.45,z:z.z,ry:z.ry})});let h=new qe(.4,.9,2.4);De(t,h,new ye({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),De(t,h,new ye({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new qe(2.5,2.6,6.2);f.translate(0,1.3,0);let d=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let z=-1;z<=1;z+=2)for(let ce=0;ce<g;ce+=1){let _e=s[Math.floor(ce/g*r)],ue=Pt(_e,z,n+3.6),Ce=d[(ce+(z>0?2:0))%d.length];Ce.push({x:ue.x,y:0,z:ue.z,ry:ue.ry+(ce%2*.16-.08)}),ce%5===2&&Ce.push({x:ue.x,y:2.6,z:ue.z,ry:ue.ry+.1})}for(let z=0;z<u.length;z+=1)d[z].length&&De(t,f,new ye({color:u[z],roughness:.45,metalness:.35}),d[z],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],p=new qe(1,1,1),m=new ye({color:1120801,roughness:.9}),M=x.map(()=>[]),y=[],_=Math.max(6,Math.round(i.length/55));for(let z=0;z<_;z+=1){let ce=s[Math.floor((z+.4)/_*r)],_e=Zi(i,ce),ue=n+20+z*7%9,Ce=12+z%3*3,Ie=8+z%2*3,Ne=5+z%3*2,Ve=ce.x+_e.x*ue,F=ce.z+_e.z*ue,we=ce.heading+(z%3-1)*.1;M[z%x.length].push({x:Ve,y:Ne/2,z:F,ry:we,sx:Ce,sy:Ne,sz:Ie}),y.push({x:Ve,y:Ne+.24,z:F,ry:we,sx:Ce+.6,sy:.48,sz:Ie+.6})}for(let z=0;z<M.length;z+=1)De(t,p,new ye({color:x[z],roughness:.75,metalness:.15}),M[z],!1,"keep");De(t,p,m,y,!1,"keep");let A=i.bounds,S=new ye({color:531240,roughness:.12,metalness:.78}),T=new Bt(160,Math.max(220,A.maxZ-A.minZ+220));T.rotateX(-Math.PI/2),[-1,1].forEach(z=>{let ce=new Xe(T,S);ce.position.set(z<0?A.minX-84:A.maxX+84,.008,A.cz),t.add(ce)});let L=new Bt(1,1);L.rotateX(-Math.PI/2);let v=new pt({color:o,transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}),b=[];for(let z=0;z<16;z+=1){let ce=z%2===0?-1:1,_e=A.minZ+z*37%Math.max(1,A.maxZ-A.minZ),ue=ce<0?A.minX-84+(z%5*18-36):A.maxX+84+(z%5*18-36);b.push({x:ue,y:.02,z:_e,ry:0,sx:2.2,sz:26})}De(t,L,v,b,!1,"keep");let E=new qe(.24,8.4,.24),P=new qe(1.5,.28,.72),X=new ye({color:2765627,roughness:.7,metalness:.4}),I=new ye({color:o,emissive:o,emissiveIntensity:2.6}),D=Ri(),H=new Bt(1,1);H.rotateX(-Math.PI/2);let Z=new pt({map:D,color:o,transparent:!0,opacity:.26,blending:Ft,depthWrite:!1}),W=new pt({map:D,color:o,transparent:!0,opacity:.35,blending:Ft,depthWrite:!1}),J=Math.max(6,Math.round(i.length/40)),Y=[],G=[],ne=[],K=[];for(let z=0;z<J;z+=1){let ce=z%2===0?-1:1,_e=s[Math.floor(z/J*r)],ue=Pt(_e,ce,n+2.3);Y.push({x:ue.x,y:4.2,z:ue.z,ry:ue.ry}),G.push({x:ue.x,y:8.55,z:ue.z,ry:ue.ry}),ne.push({x:ue.x,y:.06,z:ue.z,ry:0,scale:16}),K.push({x:_e.x,y:.062,z:_e.z,ry:_e.heading,sx:2.6,sz:16})}De(t,E,X,Y,!1,"lampKeep"),De(t,P,I,G,!1,"lampKeep"),De(t,H,Z,ne,!1,"lampKeep"),De(t,H,W,K,!1,"lampKeep"),Ki(t,G.map(z=>({x:z.x,y:z.y-.2,z:z.z})),o,3.6,.65)}function S2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=gn(i,8,n+1.5);a.left.concat(a.right).forEach((y,_)=>{let A=1.4+_*7%10/10;o.push({x:y.x,y:.35*A,z:y.z,ry:_*1.1,scale:A})}),De(t,new aa(1,1),new ye({color:15397624,roughness:.95}),o,!0,"keep");let l=gn(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));De(t,new qe(.16,3,.16),new ye({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=Ws(h),f=[],d=[],g=[],x=[new Ye("#1c4034"),new Ye("#245244"),new Ye("#18362c")];for(let y=0;y<u.length;y+=1){let _=u[y],A=_%2===0?-1:1,S=s[Math.floor(_/h*r)],T=Pt(S,A,n+5+_*13%22),L=.75+_*7%10/10;f.push({x:T.x,y:2.3*L,z:T.z,ry:_*.9,scale:L}),d.push({x:T.x,y:3.7*L,z:T.z,ry:_*.9,scale:L}),g.push(x[_%x.length])}if(f.length){let y=new Ht(1.15,4.8,7),_=new ye({color:16777215,roughness:.95}),A=new Ht(.78,2.4,7),S=new ye({color:15923452,roughness:.9});zc(t,y,_,f,g,!1,"keep"),zc(t,A,S,d,d.map(function(){return null}),!1,"keep")}let p=[];for(let y=0;y<26;y+=1){let _=y%2===0?1:-1,A=s[Math.floor(y/26*r)],S=Pt(A,_,n+6+y*17%20),T=.8+y*5%14/10;p.push({x:S.x,y:T*.3,z:S.z,ry:y*1.3,scale:T})}De(t,new Xn(1,0),new ye({color:10465987,roughness:1}),p,!0,"keep");let m=new Ht(50,76,6),M=[];for(let y=0;y<8;y+=1){let _=y/8*Math.PI*2+.2,A=190+y%3*26,S=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(_)*A,y:32*S,z:i.bounds.cz+Math.cos(_)*A,ry:0,sx:.8+y%2*.4,sy:S,sz:.8+(y+1)%2*.4})}De(t,m,new ye({color:15003382,roughness:1}),M,!1)}function w2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=gn(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(G=>{l.push({x:G.x,y:.55,z:G.z,ry:G.ry}),G.k%3===0&&c.push({x:G.x,y:.15,z:G.z,ry:G.ry})}),De(t,new qe(.3,.55,2.2),new ye({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),De(t,new qe(.3,.18,.6),new ye({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new qe(.24,9,.24),u=new qe(1.8,.28,.7),f=new ye({color:2830908,roughness:.7,metalness:.4}),d=new ye({color:o,emissive:o,emissiveIntensity:2.8}),g=Ri(),x=new Bt(1,1);x.rotateX(-Math.PI/2);let p=new pt({map:g,color:o,transparent:!0,opacity:.2,blending:Ft,depthWrite:!1}),m=Math.max(8,Math.round(i.length/38)),M=[],y=[],_=[];for(let G=0;G<m;G+=1){let ne=G%2===0?-1:1,K=s[Math.floor(G/m*r)],z=Pt(K,ne,n+2.4);M.push({x:z.x,y:4.5,z:z.z,ry:z.ry}),y.push({x:z.x,y:9.15,z:z.z,ry:z.ry}),_.push({x:z.x,y:.055,z:z.z,ry:0,scale:19})}De(t,h,f,M,!1,"lampKeep"),De(t,u,d,y,!1,"lampKeep"),De(t,x,p,_,!1,"lampKeep"),Ki(t,y.map(G=>({x:G.x,y:G.y-.2,z:G.z})),o,3.8,.65);let A=new ye({color:4871523,roughness:.55,metalness:.5}),S=new ye({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),T=new ye({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),L=Math.max(3,Math.round(i.length/170)),v=[],b=[],E=[],P=[];for(let G=0;G<L;G+=1){let ne=s[Math.floor((G+.5)/L*r)],K=Math.sin(ne.heading),z=Math.cos(ne.heading),ce=Math.cos(ne.heading),_e=-Math.sin(ne.heading);[-1,1].forEach(ue=>{v.push({x:ne.x+ce*ue*(n+1.2),y:4.1,z:ne.z+_e*ue*(n+1.2),ry:ne.heading})}),b.push({x:ne.x,y:8,z:ne.z,ry:ne.heading}),E.push({x:ne.x,y:6.4,z:ne.z,ry:ne.heading}),P.push({x:ne.x+K*.02,y:5.55,z:ne.z+z*.02,ry:ne.heading})}De(t,new qe(.45,8.2,.45),A,v,!1,"keep"),De(t,new qe(i.width+3.2,.7,.7),A,b,!1,"keep"),De(t,new qe(6.2,2.1,.18),S,E,!1,"keep"),De(t,new qe(5.4,.16,.22),T,P,!1,"keep");let X=Hc(e),I=new ye({color:527122,roughness:.95}),D=e.buildingColors||["#101626","#151b2a","#0b101d"],H=D.map(G=>new ye({color:G,roughness:.85,emissive:16777215,emissiveMap:X,emissiveIntensity:1.35})),Z=new qe(1,1,1),W=D.map(()=>[]),J=[],Y=Math.max(18,Math.round(i.length/19));for(let G=0;G<Y;G+=1){let ne=s[Math.floor(G/Y*r)],K=Zi(i,ne),z=n+22+G*11%18,ce=9+G*5%7,_e=9+G*3%6,ue=16+G*13%28,Ce=ne.x+K.x*z,Ie=ne.z+K.z*z,Ne=ne.heading+(G%3-1)*.12;W[G%D.length].push({x:Ce,y:ue/2,z:Ie,ry:Ne,sx:ce,sy:ue,sz:_e}),J.push({x:Ce,y:ue+.2,z:Ie,ry:Ne,sx:ce+.6,sy:.4,sz:_e+.6})}for(let G=0;G<W.length;G+=1)De(t,Z,H[G],W[G],!1,"keep");De(t,Z,I,J,!1,"keep")}function T2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));De(t,new qe(.55,.76,1.8),new ye({color:10127984,roughness:.95}),a,!0,"keep");let l=Hc(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new ye({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),u=c.map(()=>[]),f=[],d=Math.max(14,Math.round(i.length/12)),g=new qe(1,1,1);for(let v=0;v<d;v+=1){let b=s[Math.floor(v/d*r)],E=Zi(i,b),P=n+9+v*5%7,X=7+v*5%5,I=7+v*3%4,D=8+v*11%13,H=b.x+E.x*P,Z=b.z+E.z*P,W=b.heading+(v%3-1)*.08;u[v%c.length].push({x:H,y:D/2,z:Z,ry:W,sx:X,sy:D,sz:I}),f.push({x:H,y:D+.15+D*.14,z:Z,ry:W+Math.PI/4,sx:X*.78,sy:D*.32,sz:I*.78})}for(let v=0;v<u.length;v+=1)De(t,g,h[v],u[v],!1,"keep");De(t,new Ht(1,1,4),new ye({color:7028528,roughness:.95}),f,!1,"keep");let x=[],p=[],m=Math.max(8,Math.round(i.length/26));for(let v=0;v<m;v+=1){let b=v%2===0?-1:1,E=s[Math.floor(v/m*r)],P=Pt(E,b,n+5.2+v%3*1.1),X=2.4+v%3*.5;x.push({x:P.x,y:X*.42,z:P.z,ry:0,sx:1,sy:X*.85,sz:1}),p.push({x:P.x,y:X+1,z:P.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}De(t,new _t(.18,.26,1,5),new ye({color:5980464,roughness:.95}),x,!1,"keep"),De(t,new Ht(1,1,6),new ye({color:5208634,roughness:.95}),p,!1,"keep");let M=new qe(.18,4.8,.18),y=new qe(1,.24,.5),_=new ye({color:3090982,roughness:.8}),A=new ye({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),S=Math.max(6,Math.round(i.length/46)),T=[],L=[];for(let v=0;v<S;v+=1){let b=v%2===0?-1:1,E=s[Math.floor(v/S*r)],P=Pt(E,b,n+2.1);T.push({x:P.x,y:2.4,z:P.z,ry:P.ry}),L.push({x:P.x,y:4.85,z:P.z,ry:P.ry})}De(t,M,_,T,!1,"lampKeep"),De(t,y,A,L,!1,"lampKeep"),Ki(t,L.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function A2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(E=>{a.push({x:E.x,y:.55,z:E.z,ry:E.ry}),E.k%2===0&&l.push({x:E.x,y:.72,z:E.z,ry:E.ry})}),De(t,new qe(.2,1.1,.2),new ye({color:8018490,roughness:.95}),a,!0,"keep"),De(t,new qe(.14,.18,3.6),new ye({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let E=0;E<u;E+=1){let P=E%2===0?-1:1,X=s[Math.floor(E/u*r)],I=Pt(X,P,n+8+E*7%16),D=3.2+E%4*.8;c.push({x:I.x,y:D*.4,z:I.z,ry:0,sx:1,sy:D*.8,sz:1}),h.push({x:I.x,y:D+1.7,z:I.z,ry:E*.6,sx:2.7,sy:4.6,sz:2.7})}De(t,new _t(.24,.34,1,5),new ye({color:5915184,roughness:.95}),c,!1,"keep"),De(t,new Ht(1,1,6),new ye({color:4157496,roughness:.95}),h,!1,"keep");let f=new Ht(1,1,7),d=[];for(let E=0;E<12;E+=1){let P=E/12*Math.PI*2+.2,X=245+E%3*34;d.push({x:i.bounds.cx+Math.sin(P)*X,y:0,z:i.bounds.cz+Math.cos(P)*X,ry:0,sx:70+E%4*18,sy:24+E%5*9,sz:70+(E+1)%4*18})}De(t,f,new ye({color:7182946,roughness:1}),d,!1);let g=[],x=[],p=7;for(let E=0;E<p;E+=1){let P=s[Math.floor((E+.5)/p*r)],X=Zi(i,P),I=n+26+E*11%22,D=6+E%3*2,H=8+E%2*3,Z=4.2+E%3,W=P.x+X.x*I,J=P.z+X.z*I;g.push({x:W,y:Z/2,z:J,ry:P.heading,sx:D,sy:Z,sz:H}),x.push({x:W,y:Z+1.2,z:J,ry:P.heading+Math.PI/4,sx:D*.78,sy:2.4,sz:H*.78})}De(t,new qe(1,1,1),new ye({color:10701370,roughness:.95}),g,!1,"keep"),De(t,new Ht(1,1,4),new ye({color:4865332,roughness:.95}),x,!1,"keep");let m=i.bounds,M=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[],_=[],A=[];for(let E=0;E<8;E+=1){let P=E/8*Math.PI*2+.2,X=M*.7+55+E%3*20,I=m.cx+Math.sin(P)*X,D=m.cz+Math.cos(P)*X,H=30+E%3*6;y.push({x:I,y:H/2,z:D,ry:0,sx:1,sy:H,sz:1}),_.push({x:I,y:H+.6,z:D,ry:0}),A.push({x:I,y:H+.6,z:D,ry:P*2.3,scale:1})}De(t,new _t(.7,1.3,1,6),new ye({color:15262936,roughness:.7}),y,!1),De(t,new qe(.5,.5,.5),new ye({color:14210248,roughness:.6}),_,!1);let S=new qe(18,.5,.9),T=new ye({color:15921126,roughness:.6}),L=new vn(S,T,A.length*3),v=new Tt,b=0;for(let E=0;E<A.length;E+=1){let P=A[E];for(let X=0;X<3;X+=1)v.position.set(P.x,P.y,P.z),v.rotation.set(0,P.ry,X/3*Math.PI),v.scale.set(1,1,1),v.translateX(8.4),v.updateMatrix(),L.setMatrixAt(b,v.matrix),b+=1}L.instanceMatrix.needsUpdate=!0,L.computeBoundingSphere(),L.receiveShadow=!0,t.add(L)}function E2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,10,n+1),a=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.65,z:d.z,ry:d.ry})}),De(t,new qe(.3,1.3,.3),new ye({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let d=0;d<c;d+=1){let g=d%2===0?-1:1,x=s[Math.floor(d/c*r)],p=Pt(x,g,n+7+d*7%14),m=1.2+d%4*.55;l.push({x:p.x,y:m*.7,z:p.z,ry:d*.7,sx:m,sy:m*1.1,sz:m*.9})}De(t,new Xn(1,0),new ye({color:11033654,roughness:1}),l,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let d=0;d<u;d+=1){let g=d%2===0?1:-1,x=s[Math.floor((d+.5)/u*r)],p=Pt(x,g,n+4+d*5%9);h.push({x:p.x,y:.55,z:p.z,ry:d*.9,sx:1.3,sy:1,sz:1.3})}De(t,new Xn(1,0),new ye({color:7305794,roughness:1}),h,!1);let f=[];for(let d=0;d<12;d+=1){let g=d/12*Math.PI*2+.35,x=225+d%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+d%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:d*.5,sx:36+d%4*12,sy:38+d%5*10,sz:32+(d+1)%4*10})}De(t,new _t(.8,1,1,6),new ye({color:10245684,roughness:1}),f,!1)}function R2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),De(t,new qe(.7,.9,2.4),new ye({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let p=x%2===0?-1:1,m=s[Math.floor(x/c*r)],M=Pt(m,p,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:M.x,y:y*.55,z:M.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}De(t,new Xn(1,0),new ye({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let p=x/10*Math.PI*2+.15,m=58+x%3*22,M=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(p)*m,y:M*.32,z:i.bounds.cz+Math.cos(p)*m,ry:x,sx:M,sy:M*.65,sz:M})}De(t,new Ht(1,1,7),new ye({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let p=x/12*Math.PI*2+.4,m=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(p)*m,y:12+x%3*5,z:i.bounds.cz+Math.cos(p)*m,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}De(t,new _t(.76,1,1,7),new ye({color:8420466,roughness:1}),u,!1);let f=[],d=[],g=8;for(let x=0;x<g;x+=1){let p=s[Math.floor((x+.5)/g*r)],m=Zi(i,p),M=n+5,y=p.x+m.x*M,_=p.z+m.z*M;f.push({x:y,y:4.5,z:_,ry:p.heading}),d.push({x:y,y:9.2,z:_,ry:p.heading})}De(t,new _t(.16,.24,9,5),new ye({color:5065541,roughness:.7,metalness:.3}),f,!1),De(t,new qe(1.8,.45,.7),new ye({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),d,!1),Ki(t,d.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function C2(i,e,t,n,s,r){e.props==="city"?g2(i,e,t):e.props==="coast"?x2(i,e,t):e.props==="mountain"?y2(i,e,t):e.props==="dock"?fd(i,e,t):e.props==="desert"?M2(i,e,t):e.props==="harbor"?v2(i,e,t):e.props==="snow"?S2(i,e,t):e.props==="motorway"?w2(i,e,t):e.props==="oldtown"?T2(i,e,t):e.props==="valley"?A2(i,e,t):e.props==="canyon"?E2(i,e,t):e.props==="quarry"?R2(i,e,t):fd(i,e,t),p2(t,i,e,n);let o=r!==void 0?r:Lc(i,s);o&&b2(t,i,o);let a=Qf(i,s);a&&_2(t,a)}function P2(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function pd(i){let e=new Bi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=Sc(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ft,e.toneMapping=Nr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=pc;let s=new ks;s.background=new Ye(Gs.night),s.fog=new Tr("#0c1426",110,240);let r=new Xe(new Wi(500,32,16),new pt({color:659219,side:sn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Qt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Bs(13229292,1316634,1.05);s.add(a);let l=new Ai(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Ai(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let u=new Tt;s.add(u),l.target=u;let f=new B(38,62,26),d=NaN,g=NaN;function x(U,Q){U===d&&Q===g||(d=U,g=Q,u.position.set(U,0,Q),l.position.set(U+f.x,f.y,Q+f.z),u.updateMatrixWorld(),l.updateMatrixWorld())}let p=new ye({color:2830131,roughness:.96,metalness:.02}),m=new Xe(new Bt(ld,ld),p);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let M=null,y=null,_=null,A=null,S=0,T=null,L=null,v=0,b=!1,E=.5,P=[],X=null,I=0,D=Rc(0),H=[],Z=null,W=null,J=1;function Y(){let U=!b&&v<1;y&&y.traverse(function(Q){Q.userData&&Q.userData.lux&&(Q.visible=U)}),c.intensity=U?E:0}function G(){D=Rc(I);for(let U=0;U<P.length;U+=1){let Q=P[U],re=D[Q.key]!=null?D[Q.key]:D.keep;Q.mesh.count=Ur(Q.total,re)}if(X&&X.applyProfile(D),_){let U=od(_.kind,_.count,_.splashCount,D.weatherKeep);_.streaksActive=U.streaks,_.splashActive=U.splashes,_.pointsActive=U.points,_.object.geometry.setDrawRange(0,U.drawn)}}function ne(U,Q){if(!U||!U.theme)return;let re=ed(U,Q),Te=ma(re);_=null,A=null,T=null,L=null,P=[],X=null,H=[],Z=re,W=Te,J=1,y&&(s.remove(y),P2(y)),r.material.map=hd(re,Te,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0;let ie=Lc(U,Q),Le=ie&&ie.kind==="rain"?.84:ie&&ie.kind==="snow"?.9:1;s.background=new Ye(re.sky),s.fog=new Tr(re.fog,re.fogNear,re.fogFar*Le),e.toneMappingExposure=Te.exposure,a.color.set(re.hemiSky),a.groundColor.set(re.hemiGround),a.intensity=re.hemiInt,l.color.set(re.sunColor),l.intensity=re.sunInt,f.set(re.sunPos[0],re.sunPos[1],re.sunPos[2]),d=NaN,g=NaN,x(U.start?U.start.x:U.bounds.cx,U.start?U.start.z:U.bounds.cz),E=Te.fill,c.color.set(Te.secondary),c.intensity=E,c.position.set(-re.sunPos[0],42,-re.sunPos[2]),M=r2(re),p.map=M,p.color.set("#ffffff"),p.needsUpdate=!0,y=new Nt,y.userData={},y.add(m2(U,re,Te)),Hr=P,va=H,Oc=U.bounds,C2(U,re,y,Te,Q,ie),Hr=null,X=rd(U,re,Q),y.add(X.group),T=X.group.userData.animate||null,va=null,Oc=null,X.group.traverse(function(Pe){!Pe.isMesh&&!Pe.isPoints||(Pe.isInstancedMesh?Pe.boundingSphere||Pe.computeBoundingSphere():Pe.geometry&&!Pe.geometry.boundingSphere&&Pe.geometry.computeBoundingSphere(),H.push(Pe))}),s.add(y),_=y.userData.weather||null,A=y.userData.spray||null,S=performance.now(),Y(),G()}function K(){let U=window.innerWidth,Q=window.innerHeight;e.setSize(U,Q,!1),o.aspect=U/Q,o.updateProjectionMatrix()}function z(U){v=Math.max(0,U||0),Y(),I=Math.max(0,Math.min(3,Math.round(Number.isFinite(U)?U:0))),G();let Q=wc(I);Z&&Q.skyDetail!==J&&(J=Q.skyDetail,r.material.map=hd(Z,W,J),r.material.needsUpdate=!0);let re=Q.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-re)>1e-6&&(e.setPixelRatio(re),K());let Te=Q.shadows&&te;e.shadowMap.enabled!==Te&&(e.shadowMap.enabled=Te,l.castShadow=Te,s.traverse(function(ie){if(!ie.material)return;let Le=Array.isArray(ie.material)?ie.material:[ie.material];for(let Pe=0;Pe<Le.length;Pe+=1)Le[Pe].needsUpdate=!0}))}let ce=0,_e=.5,ue=0,Ce=!1,Ie=0;function Ne(U,Q){ce=Math.max(ce,U),Q!=null&&(_e=Math.max(_e,Q))}let Ve=new B,F=!1,we=0,ee=0;function ge(U,Q,re,Te){let ie=Te||{},Le=Math.sin(U.heading),Pe=Math.cos(U.heading),xe=re&&!!ie.nitro,q=ie.throttle||0,ve=Q>0?Q:0;if(re?ve>0&&(xe&&!Ce&&(ue=1),Ce=xe,ue*=Math.exp(-5.5*ve),ue<.01&&(ue=0)):(ue=0,Ce=!1),re&&ve>0){let ke=Lf(U.speed,q),tt=ke>we?9:3.2;we+=(ke-we)*(1-Math.exp(-tt*ve))}else re||(we=0);let fe=Df({speed:U.speed,nitro:xe,rush:!!ie.rush,launch:we,aspect:o.aspect}),Fe=xe?fe.nitroPull:0,Je=9.5+(re?fe.followDistance+Fe:0),We=re?fe.lagRate:6.75,de=ve>0?1-Math.exp(-We*ve):1;o.position.x+=(U.x-Le*Je-o.position.x)*de,o.position.z+=(U.z-Pe*Je-o.position.z)*de,o.position.y+=(4.7+(re?Vs(U.speed)*.28:0)-o.position.y)*de;let N=re?Nf(U.speed,xe):7.5,be=U.x+Le*N,Se=U.z+Pe*N;if(!F)Ve.set(be,1.15,Se),F=!0;else{let ke=ve>0?1-Math.exp(-12*ve):1;Ve.x+=(be-Ve.x)*ke,Ve.y+=(1.15-Ve.y)*ke,Ve.z+=(Se-Ve.z)*ke}o.lookAt(Ve),x(Ve.x,Ve.z);let Be=re?fe.fov+(xe?9:0)+Ff(ue):62;if(o.fov+=(Be-o.fov)*de,o.updateProjectionMatrix(),typeof window<"u"){let ke=window.__driftFeelProbe||(window.__driftFeelProbe={fov:62,boostKick:0,shake:!1});ke.fov=o.fov,ke.boostKick=ue,ke.shake=!!(xe&&ie.shake)}if(re&&ce>0){ce-=Q;let ke=Math.min(.5,ce)*_e;o.position.x+=(Math.random()-.5)*ke,o.position.y+=(Math.random()-.5)*ke}else re||(ce=0);if(re&&ve>0){let ke=Vs(U.speed);if(ke>.45){let tt=(ke-.45)/.55,it=tt*tt*(xe?.06:.03);ee+=ve,o.position.y+=Math.sin(ee*41)*it,o.position.x+=Math.cos(ee*33)*it*.5}xe&&ie.shake&&(Ie+=ve,o.position.x+=Math.sin(Ie*61)*.032,o.position.y+=Math.cos(Ie*47)*.024)}pe(U,ve,re)}function pe(U,Q,re){if(!A)return;let Te=A,ie=Te.points.geometry.attributes.position,Le=ie.array,Pe=Te.vel,xe=Te.life,q=!1;if(Q>0)for(let fe=0;fe<Te.count;fe+=1){if(xe[fe]<=0)continue;xe[fe]-=Q;let Fe=fe*3;xe[fe]<=0?(Le[Fe]=0,Le[Fe+1]=-500,Le[Fe+2]=0):(Le[Fe]+=Pe[Fe]*Q,Le[Fe+1]+=Pe[Fe+1]*Q,Le[Fe+2]+=Pe[Fe+2]*Q,Pe[Fe+1]-=2.4*Q,Pe[Fe]*=1-1.6*Q,Pe[Fe+2]*=1-1.6*Q),q=!0}let ve=U?Math.abs(U.speed||0):0;if(re&&Q>0&&U&&ve>5){let fe=Math.abs(U.driftAngle||0),Fe=!!U.drifting||fe>.2,Je=16+ve*4+(Fe?60:0),We=ad(Te.carry,Je,Q,6);Te.carry=We.carry;let de=We.n;if(de>0){let N=Math.sin(U.heading),be=Math.cos(U.heading),Se=Math.cos(U.heading),Be=-Math.sin(U.heading),ke=U.driftAngle>=0?1:-1,tt=1.2+ve*.05;for(let it=0;it<de;it+=1){let dt=Te.next;Te.next=(Te.next+1)%Te.count;let xt=dt*3,ct=it%2===0?-1:1;Le[xt]=U.x-N*1.75+Se*ct*.72,Le[xt+1]=.08,Le[xt+2]=U.z-be*1.75+Be*ct*.72;let It=ct*.5+ke*fe*2.2;Pe[xt]=-N*tt+Se*It+(U.vx||0)*.1+(Math.random()-.5)*1.2,Pe[xt+1]=.9+Math.random()*1.1,Pe[xt+2]=-be*tt+Be*It+(U.vz||0)*.1+(Math.random()-.5)*1.2,xe[dt]=Te.spec.life*(.7+Math.random()*.5)}q=!0}}q&&(ie.needsUpdate=!0)}function ze(U,Q){if(!_||!(U>0))return;let re=o.position,Te=_.spec,ie=_.object.geometry.attributes.position,Le=ie.array,Pe=_.speed;if(_.kind==="rain"){let xe=_.height,q=_.driftX,ve=_.driftZ,fe=Math.sqrt(q*q+Pe*Pe+ve*ve)||1,Fe=(Te.streak||.5)/fe,Je=_.splashMax,We=_.splashLife;for(let de=0;de<_.splashActive;de+=1){let N=(_.count+de)*6,be=We[de]+U;if(be>=Je){be=0;let Se=re.x+(Math.random()-.5)*20,Be=re.z+(Math.random()-.5)*24;Le[N]=Se,Le[N+2]=Be,Le[N+3]=Se,Le[N+5]=Be,Le[N+1]=.03,Le[N+4]=.03}We[de]=be,Le[N+4]=.03+Math.sin(Math.PI*Math.min(1,be/Je))*.16}for(let de=0;de<_.streaksActive;de+=1){let N=de*6,be=.82+de*7%10*.036,Se=zr(Le[N]+q*U,re.x,_.width),Be=Le[N+1]-Pe*be*U,ke=zr(Le[N+2]+ve*U,re.z,_.depth);Be<.02&&(Be+=xe),Le[N]=Se,Le[N+1]=Be,Le[N+2]=ke,Le[N+3]=Se-q*Fe,Le[N+4]=Be+Pe*be*Fe,Le[N+5]=ke-ve*Fe}}else{let xe=_.height,q=_.driftX,ve=_.driftZ,fe=_.sway;for(let Fe=0;Fe<_.pointsActive;Fe+=1){let Je=Fe*3,We=.72+Fe*5%9*.07,de=fe?Math.sin(Q*.9+Fe*.7)*fe:0,N=zr(Le[Je]+(q+de)*U,re.x,_.width),be=Le[Je+1]-Pe*We*U,Se=zr(Le[Je+2]+ve*U,re.z,_.depth);be<.05&&(be+=xe),Le[Je]=N,Le[Je+1]=be,Le[Je+2]=Se}}ie.needsUpdate=!0}function Ue(U,Q,re){o.position.set(U.x,U.y,U.z),Ve.set(Q.x,Q.y,Q.z),F=!0,o.lookAt(Ve),x(Q.x,Q.z),re!=null&&o.fov!==re&&(o.fov=re,o.updateProjectionMatrix())}function R(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function w(){let U=s.fog&&s.fog.far?s.fog.far:240;for(let Q=0;Q<H.length;Q+=1){let re=H[Q];if(re.userData&&re.userData.lux)continue;if(!re.isInstancedMesh&&re.geometry&&re.geometry.drawRange&&re.geometry.drawRange.count===0){re.visible=!1;continue}let Te=re.isInstancedMesh?re.boundingSphere:re.geometry&&re.geometry.boundingSphere;if(!Te)continue;let ie=U+Te.radius,Le=Te.center.x-o.position.x,Pe=Te.center.z-o.position.z;re.visible=Le*Le+Pe*Pe<=ie*ie}}function j(U){L=U?{lit:Math.max(0,Math.min(5,U.lit|0)),green:!!U.green}:null,T&&T(performance.now()/1e3,L)}function Me(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),S=performance.now()}function O(){w();let U=performance.now(),Q=Math.min(.05,(U-S)/1e3);S=U,T&&T(U/1e3,L),ze(Q,U/1e3),e.render(s,o)}let te=!0;function Ae(U){b=U==="low";let Q=Ef(e,l,U,window.devicePixelRatio||1,t);return Y(),Q.shadows!==te&&(s.traverse(function(re){if(!re||!re.material)return;(Array.isArray(re.material)?re.material:[re.material]).forEach(function(ie){ie.needsUpdate=!0})}),te=Q.shadows),Q}return K(),{renderer:e,scene:s,camera:o,resize:K,follow:ge,shake:Ne,render:O,setTrack:ne,setStartLights:j,setQuality:Ae,setEffectsLevel:z,prewarm:Me,setCameraPose:Ue,getCameraPose:R}}var Gc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var md={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var I2={city:[9800,11500,13300],coast:[6800,8600,10400],mountain:[1900,2500,3150],dock:[6900,7700,8500],desert:[5200,5700,6200],harbor:[6200,7500,8900],snow:[2050,2650,3250],motorway:[3350,3650,3950],oldtown:[2100,3e3,3950],valley:[1600,1750,1850],canyon:[610,800,1e3],quarry:[2e3,2400,2850]};function L2(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function D2(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],u=i[(l+1)%t],f=i[(l+2)%t];for(let d=0;d<e;d+=1)n.push(L2(c,h,u,f,d/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],u=h[0]-c[0],f=h[1]-c[1],d=Math.hypot(u,f)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=u/d,x=f/d;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function N2(i){let{samples:e,length:t}=D2(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let p=0;p<n;p+=1)s=Math.min(s,e[p].x),r=Math.max(r,e[p].x),o=Math.min(o,e[p].z),a=Math.max(a,e[p].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let p=0;p<n;p+=1)if(e[p].s>=t-6){h=p;break}let u=e[h],f=e[0],d={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(p=>Math.floor(n*p));return{...i,starThresholds:I2[i.id]||Gc.starThresholds,samples:e,length:t,bounds:c,start:d,finish:g,checkpoints:x,startIndex:h}}var k2=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:12610,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9860,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:2970,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:8140,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:5870,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:8440,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:3070,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],gd=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:3750,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"cobble",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:3760,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:1770,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:940,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"gravel",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function U2(i){return{...i,extra:!0,pending:!0}}var Fb=gd.map(function(i){return i.id}),Vc=k2.map(N2).concat(gd.map(U2));var Bb=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var Gb=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var F2=3;var qb=Object.freeze({version:F2,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var O2=10,$b=1/O2;var z2=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],xd={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},B2=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function Wc(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function yd(i){let e=Wc(z2,i);if(e)return e;let t=Object.keys(xd);for(let n=0;n<t.length;n+=1){let s=Wc(xd[t[n]],i);if(s)return s}return null}function bd(i){return Wc(B2,i)}var _d=6,H2=15,G2=13,i_={free:{label:"Free run",blurb:"90 seconds. Solo drift run, no opponents.",intro:"90 seconds alone on the lot. No rivals or traffic. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time, no opponents.",intro:"One lap against the clock. No rivals or traffic. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+_d+" gates to win.",intro:"Start with "+H2+" seconds. Each gate adds "+G2+" more. Reach "+_d+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var s_=Object.freeze({city:24.94,coast:26.27,mountain:32.36,dock:32.33,desert:29.33,harbor:29.79,snow:39.78,motorway:29.5,oldtown:40.46,valley:36.48,canyon:49.2,quarry:43.97});var V2=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less, run slower and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more, run faster and drive sharper. You need more points to win; cash stays the same."})]),o_=Object.freeze(V2.map(i=>i.id));var Q_=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var X2=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function Y2(){return X2[0]}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Ks(i){let e=Y2(),t={...md,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),l=Math.max(a+.16,t.bodyY+t.bodyH*.5),c=Math.max(l+.24,t.roofY),h=t.wheelScale||1,u=un(.32*h,.23,.42),f={hatch:.92,coupe:.88,sprint:.94,rally:.84,sedan:.88,classic:.88,muscle:.88,bull:.82,van:.88,pickup:.84,roadster:.8,hyper:.76,super:.76,hypercar:.7},d=un((Number(t.wheelY)||.38)*h*(f[n]||.86),.29,.45),g=2*d+.065,x=a,p=l,m=c,M=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(p=Math.max(g,l-.14),m=Math.max(1.9,p+.72),x=Math.max(a,p-.12)):n==="pickup"?(p=Math.max(g,l),m=Math.max(c,p+.58),x=Math.max(a,p-.22)):M?(p=Math.max(g,l),m=Math.max(c,p+(n==="muscle"?.31:n==="classic"?.33:.36)),x=Math.max(a,p-(n==="bull"?.19:.17))):y?(p=Math.max(g,l),m=Math.max(c,p+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31)),x=Math.max(a,p-.22)):(p=Math.max(g,l),m=Math.max(c,p+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,p-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,p-.12),m=Math.max(m,p+.28);let _=Math.max(.04,d*.13),A=o-d-_-.085,S=o-d-(n==="pickup"?.24:n==="van"?.2:M?.18:y?.16:.22),T=un(Math.max(un(t.wheelZ,.6,o-.35),S),.6,Math.max(.6,A)),L=-T,v=un(t.wheelX,r*.35,r*.58),b=un(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),E=un(t.cabinZ-t.cabinL*.5,-o+.35,b-.35);n==="van"?(b=o-.34,E=-o+.03):n==="pickup"?(b=Math.min(b,o-.7),E=un(E,-o+.3,b-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(b=Math.max(b,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),E=-o+(n==="sprint"?.22:.29)):n==="coupe"?(b=Math.max(b,o-s*.29),E=Math.min(E,-o+.68)):n==="sedan"?E=Math.min(E,-o+.92):n==="muscle"?(b=Math.min(b,o-s*.44),E=Math.max(E,-o+.86)):(n==="classic"||n==="bull")&&(b=Math.min(b,o-s*.43),E=Math.max(E,-o+.9)),b=un(b,-o+.5,o-Math.max(.38,d*.7)),E=un(E,-o+.05,b-.85);let P=Math.max(.24,m-p),X={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},I={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},D=X[n]||[1,.8],H=Math.max(.2,(b-E)*.48),Z=b-un(P*D[0],.12,H),W=E+un(P*D[1],.06,H);if(Z-W<.3){let ue=(Z+W)/2;Z=ue+.15,W=ue-.15}Z=un(Z,E+.26,b-.06),W=un(W,E+.02,Z-.26);let J=I[n]||I.hatch,Y=r*J[0],G=Math.min(Y*.94,r*J[1]),ne=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",K=t.spoilerOn===!1?"none":ne||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip",z=y||n==="coupe"||n==="sedan"||n==="sprint",ce=n==="hatch"||n==="rally"||n==="sprint"||M,_e=n==="muscle"?"#15171d":n==="classic"?"#f2e5c6":n==="bull"?"#f1ece2":n==="rally"?"#f4f1e6":n==="sprint"?"#1d2f2b":"#f2e8d8";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,headlight:z?"#e8f8ff":"#fff3d2",taillight:z?"#ff2f45":"#ff2a1a",stripe:_e,stripes:ce,glass:n==="van"||n==="pickup"?"#0a1014":"#0b1522",shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:p,roofHeight:m,cabinFront:b,cabinRear:E,roofFront:Z,roofRear:W,cabinWidth:Y,roofWidth:G,spoiler:K,wheelRadius:d,wheelWidth:u,wheelFront:T,wheelRear:L,wheelX:v}}}function Js(i){let e=Ks(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}var Un=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function wa(i){return i?{lamp:5.2,halo:1,haloScale:1.32,beam:.42}:{lamp:2.8,halo:.2,haloScale:.6,beam:.2}}function vd(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var Sd=.45;function wd(i,e){if(!e||!i)return!1;let t=Number(i.x),n=Number(i.y),s=Number(i.z);return!(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(s)||s<-1||s>1||t<-.96||t>.96||n<-.52||n>.98)}var q2=.75;function Xc(i,e){let t=i==="low";return e?{pixelRatioCap:q2,fpsCap:t?20:30,lights:t?2:3}:t?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var Z2=1;function Td(i){return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(i||""))}function Ad(i,e){let t=i&&Number.isFinite(i.fpsCap)&&i.fpsCap>0?i.fpsCap:30;return Math.max(1e3/t,e?1e3/Z2:0)}var K2=14,Yc=1.1,Ed=.3,Ta=null;function qc(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Vt(t);return o.colorSpace=ft,o}function J2(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Vt(i);return n.colorSpace=ft,n}function $2(){return qc(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function j2(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#1a2c42"),t.addColorStop(.28,"#456a8c"),t.addColorStop(.44,"#8fb0c9"),t.addColorStop(.49,"#d8c7a8"),t.addColorStop(.52,"#5d6b7d"),t.addColorStop(.68,"#1c242e"),t.addColorStop(1,"#070a10"),e.fillStyle=t,e.fillRect(0,0,256,128);function n(r,o,a,l,c,h){let u=e.createLinearGradient(r-o,0,r+o,0);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.5,c),u.addColorStop(1,"rgba(255,255,255,0)"),e.globalAlpha=h,e.fillStyle=u,e.fillRect(r-o,a,o*2,l-a),e.globalAlpha=1}n(44,20,16,62,"#ffffff",.48),n(128,26,10,60,"#fff1d2",.55),n(208,18,20,62,"#b9e6ff",.48),e.fillStyle="rgba(255,244,220,0.32)",e.fillRect(0,62,256,2),e.fillStyle="rgba(8,12,18,0.32)",e.fillRect(0,70,256,6);let s=new Vt(i);return s.mapping=_r,s.colorSpace=ft,s}function Kc(){return Ta||(Ta={glow:qc(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:qc(128,[[0,"rgba(0,0,0,0.95)"],[.45,"rgba(0,0,0,0.68)"],[.78,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]),beam:J2(),smoke:$2(),env:j2()},Ta)}var Aa=null;function Q2(){if(Aa)return Aa;let i=Kc();return Aa={rubber:new ye({color:724241,roughness:.95}),trim:new ye({color:1119515,roughness:.55,metalness:.22,envMap:i.env,envMapIntensity:.35}),trimFlat:new ye({color:1119515,roughness:.55,metalness:.22}),chrome:new ye({color:13095128,roughness:.2,metalness:.94,envMap:i.env,envMapIntensity:.9}),chromeFlat:new ye({color:13095128,roughness:.2,metalness:.94}),plate:new ye({color:15265265,roughness:.55}),blob:new pt({map:i.shadow,color:0,transparent:!0,opacity:.58,depthWrite:!1})},Aa}function eb(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,l=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(l*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let c=new Float32Array(l*3);c.fill(1),i.col.push(c)}i.vertices+=l,s.dispose()}function $s(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new bt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let u=new bt().multiplyMatrices(s,a.matrixWorld);eb(h,a.geometry,u,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let d=0;d<o.pos.length;d+=1)a.set(o.pos[d],h*3),l.set(o.nor[d],h*3),c.set(o.uv[d],h*2),h+=o.pos[d].length/3;let u=new gt;if(u.setAttribute("position",new nt(a,3)),u.setAttribute("normal",new nt(l,3)),u.setAttribute("uv",new nt(c,2)),o.wantColor){let d=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)d.set(o.col[x],g*3),g+=o.col[x].length/3;u.setAttribute("color",new nt(d,3))}u.computeBoundingSphere();let f=new Xe(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function St(i,e,t,n,s,r,o,a,l){let c=new Xe(new qe(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function Fn(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Wt(i,e,t){return i+(e-i)*t}function Ji(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Rr;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let l=new oa(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return l.translate(0,0,-t/2),l.computeVertexNormals(),l}function Rd(i,e,t,n,s,r){let o=Math.max(.04,t),a=[{z:-o*.5,w:i*s,h:e*r},{z:-o*.5+Math.min(.035,o*.25),w:i*.985,h:e*.995},{z:o*.5,w:i,h:e}];return Zc(a,function(l){let c=l.w*.5,h=l.h*.5,u=Math.max(.008,Math.min(n||.05,c*.42,h*.42));return[[0,-h],[c-u,-h],[c,-h+u],[c,h-u],[c-u,h],[0,h],[-c+u,h],[-c,h-u],[-c,-h+u],[-c+u,-h]]})}function Zc(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let u=i[h],f=n[h];for(let d=0;d<s;d+=1){let g=f[d][0],x=f[d][1];if(r.push(g,x,u.z),o){let p=t(g,x,u.z,u);o.push(p[0],p[1],p[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let u=0;u<s;u+=1){let f=(u+1)%s,d=h*s+u,g=h*s+f,x=(h+1)*s+u,p=(h+1)*s+f;a.push(d,g,x,g,p,x)}function l(h,u,f){let d=r.length/3,g=0,x=0;for(let m=0;m<s;m+=1)g+=u[m][0],x+=u[m][1];g/=s,x/=s;let p=h.z;if(r.push(g,x,p),o){let m=t(g,x,p,h);o.push(m[0],m[1],m[2])}for(let m=0;m<s;m+=1){let M=u[m],y=u[(m+1)%s],_=r.length/3;if(r.push(M[0],M[1],p),o){let A=t(M[0],M[1],p,h);o.push(A[0],A[1],A[2])}if(r.push(y[0],y[1],p),o){let A=t(y[0],y[1],p,h);o.push(A[0],A[1],A[2])}f?a.push(d,_,_+1):a.push(d,_+1,_)}}l(i[0],n[0],!1),l(i[i.length-1],n[n.length-1],!0);let c=new gt;return c.setAttribute("position",new nt(new Float32Array(r),3)),o&&c.setAttribute("color",new nt(new Float32Array(o),3)),c.setIndex(a),c.computeVertexNormals(),c}function tb(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let l=i[o][a];n.push(l[0],l[1],l[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let l=o*t+a,c=l+1,h=l+t,u=h+1;s.push(l,h,c,c,h,u)}let r=new gt;return r.setAttribute("position",new nt(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function Cd(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let l=i[a],c=l.y+n;s.push(e-t,c,l.z,e+t,c,l.z)}for(let a=0;a<i.length-1;a+=1){let l=a*2,c=l+1,h=l+2,u=l+3;r.push(l,h,c,c,h,u)}let o=new gt;return o.setAttribute("position",new nt(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function Ea(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=Kc(),a=Q2(),l=new Nt,c=[],h=new Set,u=!!t.showroom&&!t.simple,f=u?o.env:null,d=t.simple?new ye({color:i.paint,roughness:.3,metalness:.52,vertexColors:!0,envMap:f,envMapIntensity:.5}):new Lr({color:i.paint,roughness:.26,metalness:.5,clearcoat:1,clearcoatRoughness:.075,envMap:f,envMapIntensity:.68,vertexColors:!0}),g=new ye({color:i.paintDark,roughness:.44,metalness:.38,envMap:f,envMapIntensity:.42}),x=new ye({color:i.stripe,roughness:.36,metalness:.22,emissive:i.stripe,emissiveIntensity:.06,envMap:f,envMapIntensity:.4,side:zt}),p=new Ye(i.glass).lerp(new Ye(5996452),.26),m=t.simple?new ye({color:p,roughness:.08,metalness:.4,side:zt,envMap:f,envMapIntensity:.75}):new Lr({color:p,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMap:f,envMapIntensity:1.5,emissive:793390,emissiveIntensity:.08,side:zt}),M=a.rubber,y=u?a.trim:a.trimFlat,_=u?a.chrome:a.chromeFlat,A=a.plate,S=new ye({color:i.rim,roughness:.3,metalness:.62,envMap:f,envMapIntensity:.8}),T=new ye({color:i.headlight,emissive:i.headlight,emissiveIntensity:wa(!1).lamp,roughness:.2,metalness:.05,envMap:f,envMapIntensity:.25}),L=new ye({color:Gs.tailDim,emissive:i.taillight,emissiveIntensity:Tc(!1),roughness:.22,metalness:.1,envMap:f,envMapIntensity:.25}),v=!!t.shadows,b=n.wheelRadius,E=n.wheelWidth,P=Math.max(.18,Math.min(.25,b*.55)),X=Math.max(.028,Math.min(b*.095,Math.max(.028,n.beltHeight-.055-2*b))),I=b+X,D=n.beltHeight,H=n.noseHeight,Z=n.roofHeight,W=Math.min(n.cabinFront,r-.15),J=Math.max(n.cabinRear,-r+.03),Y=n.roofFront,G=n.roofRear,ne=(n.cabinWidth||n.width*.42)/2,K=Math.min(ne*.95,(n.roofWidth||ne*1.64)/2),z=n.wheelFront,ce=n.wheelRear,_e=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",ue=_e||s==="sprint"||s==="coupe",Ce=s==="muscle"||s==="classic"||s==="bull",Ie=s==="van",Ne=s==="pickup",Ve=s==="rally",F=Math.max(P+.28,D-.3),we=D-.055;function ee(k,V){return V!=null&&c.push({mesh:k,min:V}),k}function ge(k,V,le,he,Re,me,He,et,ht,ot){let Mt=new Xe(Ji(k,V,le,he),Re);return Mt.position.set(me,He,et),ht&&(Mt.castShadow=!0),ot!=null&&c.push({mesh:Mt,min:ot}),l.add(Mt),Mt}function pe(k){if(k>=W){let V=Math.max(0,Math.min(1,(k-W)/Math.max(.05,r-W))),le=Wt(D-.025,H-.025,Fn(V)),he=Ce?.034:ue?.016:0;return le+=Math.sin(Math.PI*V)*he,le}if(k<=J){if(Ne){if(k<=J-.18)return F;let le=Math.max(0,Math.min(1,(J-k)/.18));return Wt(D-.025,F,Fn(le))}let V=Math.max(0,Math.min(1,(J-k)/Math.max(.05,J+r)));return Wt(D-.025,D-.035,Fn(V))}return D-.025}function ze(k){let V=P,le=[z,ce];for(let he=0;he<le.length;he+=1){let Re=Math.abs(k-le[he]);if(Re<I){let me=b+Math.sqrt(Math.max(0,I*I-Re*Re));me>V&&(V=me)}}return V}function Ue(k){let V=n.width/2,le=V,he=Fn((k-(r-.42))/.42),Re=Fn((-r+.34-k)/.34);le*=1-.11*he-.08*Re;let me=(k-z)/(b*1.06),He=(k-ce)/(b*1.06),et=Math.exp(-me*me),ht=Math.exp(-He*He),ot=_e?.036:ue?.032:Ce?.019:Ve||Ne?.025:.022,Mt=Ce?.075:_e?.054:ue?.038:Ve||Ne?.032:.028,Xt=Math.min(1,V*.6);return le+=et*ot*Xt+ht*Mt*Xt,(Ce||_e||s==="coupe"||s==="classic"||s==="bull")&&(le+=.018*Fn((z-k)/Math.max(.5,z-ce))),le}function R(k){return Math.max(.4,Ue(k)-E*.5-.006)}function w(k){let V=ze(k),le=Math.max(pe(k),V+.055);return{z:k,yb:V,yt:le,w:Ue(k)}}let j=[z,ce],Me=[];function O(k){k>=-r&&k<=r&&Me.push(k)}O(-r),O(r);for(let k=0;k<=12;k+=1)O(-r+k/12*2*r);for(let k=0;k<j.length;k+=1){let V=j[k],le=[-1,-.72,-.38,0,.38,.72,1];for(let he=0;he<le.length;he+=1)O(V+le[he]*I);O(V-I-.035),O(V+I+.035)}O(W),O(J),O(Y),O(G),Me.sort(function(k,V){return k-V});let te=[];for(let k=0;k<Me.length;k+=1){let V=Me[k];te.length&&V-te[te.length-1].z<.022||te.push(w(V))}te[te.length-1].z<r-.001&&te.push(w(r)),te[0].z>-r+.001&&te.unshift(w(-r));function Ae(k,V,le,he){let Re=Math.max(.12,D-P),He=.42+.58*Math.pow(Math.max(0,Math.min(1,(V-P)/Re)),.72);return[He*.96,He*.985,He]}function U(k){let V=k.w,le=k.yb,he=k.yt,Re=Math.max(.05,he-le),me=V*.8,He=V*.84,et=Re*.032,ht=le+Re*.56,ot=[[me*.5,le],[me*.95,le+Re*.025],[me,le+Re*.12],[V*.9,le+Re*.3],[V*.922,ht-.055],[V*.958,ht-.032],[V*.998,ht-.012],[V*.994,ht+.05],[V*.965,le+Re*.78],[V*.925,le+Re*.905],[He,he-Math.min(.036,Re*.075)],[He*.62,he]],Mt=ot.slice().reverse().map(function(Xt){return[-Xt[0],Xt[1]]});return[[0,le]].concat(ot,[[0,he+et]],Mt)}let Q=Zc(te,U,Ae),re=new Xe(Q,d);v&&(re.castShadow=!0),l.add(re);function Te(k){let V=ze(k),le=Math.max(pe(k),V+.045);return le+(le-V)*.04}function ie(k){if(k>=Y){let V=Math.max(0,Math.min(1,(k-Y)/Math.max(.001,W-Y)));return Wt(Z,D+.022,Fn(V))}if(k<=G){let V=Math.max(0,Math.min(1,(G-k)/Math.max(.001,G-J)));return Wt(Z,D+.022,Fn(V))}return Z}function Le(k){if(k>=Y){let V=Math.max(0,Math.min(1,(k-Y)/Math.max(.001,W-Y)));return Wt(K,ne*.95,V)}if(k<=G){let V=Math.max(0,Math.min(1,(G-k)/Math.max(.001,G-J)));return Wt(K,ne*.96,V)}return K}let Pe=W-.012,xe=J+.016,q=[],ve=10;for(let k=0;k<=ve;k+=1)q.push(Wt(xe,Pe,k/ve));q.push(Y-.06,Y,Y+.06,G-.06,G,G+.06),q.sort(function(k,V){return k-V});let fe=[];for(let k=0;k<q.length;k+=1){let V=Math.max(xe,Math.min(Pe,q[k]));fe.length&&V-fe[fe.length-1].z<.02||fe.push({z:V})}let Fe=D-.028;function Je(k,V,le){let he=Math.max(0,Math.min(1,(V-Fe)/Math.max(.12,Z-Fe))),Re=.78+.22*Fn(he);return[Re,Re*.995,Re]}function We(k){let V=Fe,le=Math.max(V+.04,ie(k.z)),he=le-V,Re=Le(k.z),me=Math.max(Re*.74,K*.97),He=he*.045,et=[[Re*.74,V],[Re*.94,V+he*.08],[Re,V+he*.24],[Re*.955,V+he*.48],[Re*.86,V+he*.72],[me,V+he*.9],[me*.58,le]],ht=et.slice().reverse().map(function(ot){return[-ot[0],ot[1]]});return[[0,V]].concat(et,[[0,le+He]],ht)}let de=Zc(fe,We,Je),N=new Xe(de,d);v&&(N.castShadow=!0),l.add(N);function be(k){let V=new Xe(tb(k),m);return l.add(V),V}let Se=Math.max(.1,W-Y),Be=Math.max(.08,G-J),ke=Math.max(.2,Z-D),tt=Ie?.055:Ne?.08:.085,it=Ie?.045:Ne?.06:.065;(function(){let V=W-(Ie?.055:.075),le=Math.min(V-.18,Y+(Ie?.05:.085)),he=Ie?.88:Ne?.72:ue?.78:.76,Re=ne*he,me=K*Math.min(.94,he+.02),He=4,et=Ie?.03:.026,ht=Ie?.024:.02,ot=Ie?.026:.016,Mt=[];for(let Xt=0;Xt<=He;Xt+=1){let dn=Xt/He,En=Wt(V,le,dn),Rn=ie(En)+ht,di=Wt(Re,me,Fn(dn)),qn=[];for(let Hn=0;Hn<=4;Hn+=1){let Zn=-1+Hn*.5,Jr=ot*(1-Zn*Zn)*(1-.35*dn);qn.push([Zn*di,Rn,En+et+Jr])}Mt.push(qn)}be(Mt)})(),(function(){let V=J+(Ie?.06:.08),le=Math.max(V+.16,G-(Ie?.06:.08)),he=Ne?.7:Ie?.86:ue?.78:.76,Re=ne*he,me=K*Math.min(.94,he+.02),He=4,et=-.026,ht=.02,ot=[];for(let Mt=0;Mt<=He;Mt+=1){let Xt=Mt/He,dn=Wt(V,le,Xt),En=ie(dn)+ht,Rn=Wt(Re,me,Fn(Xt)),di=[];for(let qn=0;qn<=4;qn+=1){let Hn=-1+qn*.5,Zn=.014*(1-Hn*Hn)*(1-.35*Xt);di.push([Hn*Rn,En,dn+et-Zn])}ot.push(di)}be(ot)})();function dt(k,V){let le=Le(k),he=Fe,Re=Math.max(he+.04,ie(k)),me=Math.max(.04,Re-he),He=Math.max(le*.74,K*.97),et=[[0,le*.74],[.08,le*.94],[.24,le],[.48,le*.955],[.72,le*.86],[.9,He],[1,He*.58]],ht=Math.max(0,Math.min(1,(V-he)/me));for(let ot=1;ot<et.length;ot+=1)if(ht<=et[ot][0]){let Mt=(ht-et[ot-1][0])/(et[ot][0]-et[ot-1][0]);return Wt(et[ot-1][1],et[ot][1],Mt)}return et[et.length-1][1]}function xt(k){let V=D+Math.max(.034,ke*.09),le=Z-Math.max(.036,ke*.09);if(le<=V+.05)return;let he=(V-D)/ke,Re=Math.max(0,Math.min(1,(le-D)/ke)),me=W-Se*he-.07,He=W-Se*Re-.075,et=J+Be*he+.07,ht=J+Be*Re+.085;if(me-et<.22)return;function ot(Mt,Xt){if(Xt-Mt<.04)return;let dn=4,En=3,Rn=[];for(let di=0;di<=En;di+=1){let qn=di/En,Hn=[];for(let Zn=0;Zn<=dn;Zn+=1){let Jr=Wt(Mt,Xt,Zn/dn),Kd=Wt(et,me,Jr),ph=Wt(ht,He,Jr),mh=Wt(Kd,ph,qn),Jd=Math.max(V+.055,Math.min(le,ie(ph)-.04)),gh=Wt(V,Jd,qn);Hn.push([k*(dt(mh,gh)+.026),gh,mh])}Rn.push(Hn)}be(Rn)}Ie?ot(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(ot(0,.45),ot(.55,1)):ot(0,1)}xt(-1),xt(1);function ct(k,V,le,he,Re,me){if(V-k<.12)return;let He=7,et=[];for(let ot=0;ot<=He;ot+=1){let Mt=Wt(k,V,ot/He);et.push({z:Mt,y:Re(Mt)})}let ht=new Xe(Cd(et,le,he,.014),x);me!=null&&c.push({mesh:ht,min:me}),l.add(ht)}let It=i.stripes!==!1,yt=Ce?.062:.042,xn=n.width*.11,Ci=Math.min(W+.05,r-.16),On=r-.11;It&&On-Ci>.2&&(ct(Ci,On,xn,yt,Te,.5),ct(Ci,On,-xn,yt,Te,.5));let fn=Y-.07,ui=G+.07,js=function(){return Z+(Z-D)*.045};if(It&&fn-ui>.2&&(ct(ui,fn,xn*.85,yt,js,.5),ct(ui,fn,-xn*.85,yt,js,.5)),It&&!Ne&&!Ie){let k=-r+.13,V=J-.18;V-k>.2&&(ct(k,V,xn,yt,Te,.5),ct(k,V,-xn,yt,Te,.5))}function Qs(k,V,le){let he=Math.min(W+.1,r-.22),Re=r-.17;if(Re-he<.2)return;let me=[];for(let et=0;et<=6;et+=1){let ht=Wt(he,Re,et/6);me.push({z:ht,y:Te(ht)})}let He=new Xe(Cd(me,k,V,.011),d);le!=null&&c.push({mesh:He,min:le}),l.add(He)}let Gr=n.width*.215,Vr=Ce?.038:.026;Qs(Gr,Vr,.5),Qs(-Gr,Vr,.5);let Tn=null,C=null,$=null,oe=function(){return!1};if(!t.simple){C=document.createElement("canvas"),C.width=C.height=256,$=new Vt(C),$.colorSpace=ft;let k=new Bt(1,1);k.rotateX(-Math.PI/2);let V=new ye({map:$,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Tn=new Xe(k,V),Tn.visible=!1,Tn.renderOrder=3,l.add(Tn),oe=function(le){let he=C.getContext("2d");if(!he||typeof he.clearRect!="function"||(he.clearRect(0,0,256,256),!le||le==="none"))return $.needsUpdate=!0,!1;let Re="#f4f7f9";if(he.fillStyle=Re,he.strokeStyle=Re,le==="stripe")he.fillRect(22,0,24,256),he.fillRect(210,0,24,256);else if(le==="twin")he.fillRect(86,0,28,256),he.fillRect(142,0,28,256);else if(le==="racer"){he.font="bold 42px sans-serif",he.textAlign="center",he.textBaseline="middle";let me=[46,128,210];for(let He=0;He<me.length;He+=1){let et=me[He];he.fillStyle=Re,he.beginPath(),he.arc(128,et,42,0,Math.PI*2),he.fill(),he.fillStyle="#101418",he.fillText("07",128,et+4)}}else if(le==="chevron"){he.lineWidth=18,he.lineJoin="miter";for(let me=0;me<4;me+=1){let He=42+me*48;he.beginPath(),he.moveTo(He,32),he.lineTo(He+28,128),he.lineTo(He,224),he.stroke()}}else if(le==="checker")for(let me=0;me<8;me+=1)for(let He=0;He<8;He+=1)(He+me)%2===0&&he.fillRect(48+He*20,48+me*20,20,20);else return $.needsUpdate=!0,!1;return $.needsUpdate=!0,!0}}let ae=P,se=Math.max(H,P+.3),Ge=Math.max(.28,se-ae),Ze=Math.max(.2,Ge-.035),je=(se+ae)*.5-.005,Qe=new Xe(Rd(n.width*.94,Ze,.16,Ce||Ie?.045:.055,.92,.98),d);Qe.position.set(0,je,r-.01),v&&(Qe.castShadow=!0),l.add(Qe);let Ke=r+.062,st=Math.max(.11,P*.78),at=n.width*(_e?.97:Ce?.95:.92);if(ge(at,.055,_e?.3:Ce?.28:.26,.022,g,0,st,r-.03,v,.75),!t.simple&&(_e||Ce||Ve))for(let k=-1;k<=1;k+=2)ee(St(l,.05,_e?.11:.08,.13,g,k*n.width*.435,st+(_e?.07:.05),r+.035,!1),.75);let Ot=n.width*(Ie?.48:Ce?.42:_e?.56:ue?.5:.38),Et=Math.min(Ie?.2:Ce?.18:_e?.16:.14,Math.max(ue?.112:.09,Ge*(Ce||Ie?.32:ue?.31:.26))),jt=ae+Ge*(Ce||Ie?.47:.5);ge(Ot,Et,.03,.02,y,0,jt,Ke-.006,!1);let Rt=Ce||Ie||s==="classic"||s==="bull";if(!t.simple)if(Rt){for(let k=-1;k<=1;k+=1)ee(St(l,Ot*.86,.016,.016,_,0,jt+k*Et*.27,Ke+.004,!1),.75);ge(Ot+.032,.02,.026,.008,_,0,jt+Et*.5+.012,Ke+.002,!1,.75),ge(Ot+.032,.02,.026,.008,_,0,jt-Et*.5-.012,Ke+.002,!1,.75);for(let k=-1;k<=1;k+=2)ge(.02,Et+.026,.026,.008,_,k*(Ot*.5+.014),jt,Ke+.002,!1,.75)}else{for(let k=-1;k<=1;k+=2)ee(St(l,Ot*.82,.01,.012,y,0,jt+k*Et*.27,Ke+.006,!1),.75);ge(Ot*.48,.016,.02,.007,_,0,jt,Ke+.006,!1,.75)}if(ge(n.width*(Ie?.54:Ce?.5:_e?.56:ue?.52:.46),Math.max(ue?.072:.055,Ze*(ue?.2:.17)),.03,.022,y,0,ae+Ze*(ue||_e?.19:.17),Ke-.008,!1),Ce&&(ge(n.width*.96,.078,.1,.022,_,0,ae+Ze*.19,Ke-.03,!1),!t.simple))for(let k=-1;k<=1;k+=2)ee(St(l,.085,.1,.06,_,k*n.width*.29,ae+Ze*.19,Ke-.005,!1),.75);let rt=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",zn=se-Math.min(Ce?.17:Ie?.19:.155,Ge*(Ie?.3:.34)),Lt=n.width*(Ie?.335:Ce?.325:.31),en=Ce?.106:.094,er=new _t(en,en,.028,16);er.rotateX(Math.PI/2);let fi=new _t(en+.02,en+.02,.032,16);fi.rotateX(Math.PI/2);let $i=new _t(en*.28,en*.28,.018,12);$i.rotateX(Math.PI/2);let Zt=new hi(en*.56,en*.055,4,12),An=ue?.34:.3,tr=Ji(An,.056,.026,.022),cn=Ji(An+.05,.104,.03,.032),nr=Ji(.065,.024,.018,.01),Ra=Ji(.28,.14,.028,.045),Wr=Ji(.32,.175,.032,.055),Nd=rt?er:Ie?Ra:tr,kd=rt?fi:Ie?Wr:cn,Ud=rt?$i:nr,Xr=wa(!1),$c=new Hi({map:o.glow,color:i.headlight,transparent:!0,opacity:Xr.halo,blending:Ft,depthWrite:!1}),Ca=[];for(let k=-1;k<=1;k+=2){let V=k*Lt,le=new Xe(kd,y);le.position.set(V,zn,rt?Ke-.002:Ke-.004),ee(le,.25),l.add(le);let he=new Xe(Nd,T);if(he.position.set(V,zn,rt?Ke+.004:Ke+.003),l.add(he),!t.simple&&rt){let me=new Xe(Zt,y);me.position.set(V,zn,Ke+.018),ee(me,.25),l.add(me)}else if(!t.simple){let me=new Xe(Ud,y);me.position.set(V+k*An*.26,zn,Ke+.01),ee(me,.25),l.add(me)}let Re=new Us($c);Re.position.set(V,zn,Ke+.035),Re.scale.set(Xr.haloScale,Xr.haloScale,1),l.add(Re),Ca.push(Re)}i.id==="electric-sedan"&&ge(n.width*.68,.032,.022,.013,T,0,zn,Ke+.004,!1,0);let Yr=null;if(t.player){Yr=new pt({map:o.beam,color:i.headlight,transparent:!0,opacity:Xr.beam,blending:Ft,depthWrite:!1});let k=new Bt(2.4,8.5);k.rotateX(-Math.PI/2);for(let V=-1;V<=1;V+=2){let le=new Xe(k,Yr);le.position.set(V*n.width*.28,.035,r+4.28),le.renderOrder=2,l.add(le)}}let Bn=Ne?we:D-.04,jc=P+.16,Fd=Math.min(.3,Math.max(.22,Bn-P-.22)),Pa=new Xe(Rd(n.width*.94,Fd,.16,Ce||Ie?.045:.055,.92,.98),d);Pa.position.set(0,jc,-r+.01),v&&(Pa.castShadow=!0),l.add(Pa);let ji=-r-.07;if(ge(n.width*.82,.07,.14,.032,g,0,P+.032,-r+.005,v,.75),Ce&&(ge(n.width*.96,.078,.09,.022,_,0,P+.165,ji+.025,!1),!t.simple))for(let k=-1;k<=1;k+=2)ee(St(l,.085,.1,.065,_,k*n.width*.29,P+.165,ji+.01,!1),.75);if(!t.simple&&(_e||Ce))for(let k=-1;k<=1;k+=1)ee(St(l,.032,.11,.13,y,k*n.width*.17,P+.08,ji+.04,!1),.75);let ir=-r-.026,Qi=Math.max(P+.3,Ne?we-.16:D-.16),qr=n.width*.31,Od=Ce?.17:Ie||Ne?.31:ue?.075:.115,zd=Ie||Ne?n.width*.8:Ce?n.width*.68:n.width*.8;if(ge(zd,Od,.022,.018,y,0,Qi+(Ie||Ne?.02:0),-r-.008,!1,0),Ce)for(let k=-1;k<=1;k+=2)for(let V=0;V<2;V+=1){let le=k*(qr+(V===0?-.082:.082));ee(ge(.132,.105,.032,.018,L,le,Qi,ir-.004,!1),0)}else if(Ie||Ne)for(let k=-1;k<=1;k+=2)ee(ge(.085,.26,.032,.018,L,k*n.width*.36,Qi+.02,ir-.004,!1),0);else for(let k=-1;k<=1;k+=2)ee(ge(ue?.36:.3,ue?.052:.09,.032,.018,L,k*qr,Qi,ir-.004,!1),0);ee(ge(n.width*(Ce?.38:.48),ue?.026:.036,.028,.013,L,0,Qi,ir-.008,!1),0),!t.simple&&Ie&&ee(St(l,.03,.44,.03,g,0,D+.26,J-.02,!1),1);let Qc=new Hi({map:o.glow,color:i.taillight,transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}),Ia=[],eh=t.simple?[0]:[-qr,qr];for(let k=0;k<eh.length;k+=1){let V=new Us(Qc);V.position.set(eh[k],Qi,ir-.12),V.scale.set(.7,.7,1),l.add(V),Ia.push(V)}if(ee(ge(.44,.12,.022,.012,A,0,jc+.005,Ce?ji-.03:ji+.004,!1),.75),!t.simple&&i.id!=="electric-sedan"){let k=Ie||Ne?.054:.048,V=new _t(k,k,.16,12);V.rotateX(Math.PI/2);let le=Ie||Ne?[n.width*.24]:[-n.width*.24,n.width*.24];for(let he=0;he<le.length;he+=1){let Re=new Xe(V,_);Re.position.set(le[he],P+.075,ji+.055),ee(Re,.75),l.add(Re)}}for(let k=-1;k<=1;k+=2){let V=ce+I+.05,le=z-I-.05;if(le-V>.5){let ht=(V+le)*.5;if(ee(St(l,.09,.105,le-V,g,k*(Ue(ht)*.815),P+.06,ht,!1),.75),!t.simple&&(_e||Ce)&&ee(St(l,.035,.035,le-V,d,k*(Ue(ht)*.865),P+.125,ht,!1),.75),!t.simple&&(_e||ue)){let ot=z-I-.26,Mt=k*(Ue(ot)*.994+.003);ee(St(l,.022,.11,.22,y,Mt,P+.23,ot,!1),.75)}}let he=k*(ne+.06),Re=D+.066,me=W-.18;ee(ge(Ie?.17:.15,.075,.13,.035,d,he,Re,me,!1),.75),ee(St(l,.06,.03,.1,y,k*(ne+.012),D+.024,me,!1),.75),ee(St(l,.1,.052,.012,m,he,Re,me-.066,!1),.75);let He=s==="van"||Ne?W-.34:(W+J)*.5-.06,et=k*(Ue(He)*.965+.012);ee(ge(.035,.028,.14,.012,Ce||Ie?_:y,et,D-.13,He,!1),1)}let Bd=Ce||_e?.036:ue?.032:Ve||Ne?.035:.03,th=new hi(I+.008,Bd,4,14,Math.PI);th.rotateY(Math.PI/2);let Hd=new Os(I*.965,12),Gd=Ve||Ne?y:d;for(let k=0;k<j.length;k+=1){let V=j[k],le=R(V);for(let he=-1;he<=1;he+=2){let Re=new Xe(th,Gd);Re.position.set(he*(Ue(V)*.994+.004),b,V),v&&(Re.castShadow=!0),l.add(Re);let me=new Xe(Hd,y);me.position.set(he*(le-E*.5-.012),b,V),me.rotation.y=he>0?Math.PI/2:-Math.PI/2,l.add(me)}}if(!t.simple){if(Ce){let k=W+(r-W)*.45,V=Te(k)-.012;ee(ge(.4,.055,.5,.04,g,0,V+.025,k,v),.75),ee(St(l,.3,.028,.04,y,0,V+.035,k+.24,!1),.75)}if(Ve){let k=Ji(.26,.06,.24,.025),V=new Xe(k,g);V.position.set(0,Z+.055,Y-.22),ee(V,.75),l.add(V);for(let He=-1;He<=1;He+=2)ee(St(l,.05,.06,Y-G-.28,g,He*K*.74,Z+.055,(Y+G)*.5,!1),1),ee(St(l,.11,.22,.035,y,He*(R(-z)+E*.05),b-.02,-z-I-.04,!1),1);let le=Z+.126,he=Y-.1;ee(ge(.52,.036,.06,.014,y,0,le-.068,he,!1),0);let Re=new _t(.086,.086,.05,10);Re.rotateX(Math.PI/2);let me=new _t(.058,.058,.03,10);me.rotateX(Math.PI/2);for(let He=0;He<4;He+=1){let et=-.21+He*.14,ht=new Xe(Re,y);ht.position.set(et,le,he+.018),ee(ht,0),l.add(ht);let ot=new Xe(me,T);ot.position.set(et,le,he+.03),ee(ot,0),l.add(ot)}}if(Ie)for(let k=-1;k<=1;k+=2)ee(St(l,.055,.06,Y-G-.24,g,k*K*.72,Z+.055,(Y+G)*.5,!1),.75),ee(St(l,.035,.035,W-J-.5,y,k*(ne*.97),D-.045,(W+J)*.5-.2,!1),1);if(Ne){let k=-r+.11,V=J-.16,le=(k+V)*.5;for(let Re=-1;Re<=1;Re+=2)ee(St(l,.1,.085,V-k,g,Re*(n.width*.425),we,le,!1),.75),ee(St(l,.08,.3,.1,y,Re*(n.width*.42),we-.17,-r+.1,!1),.75);ee(St(l,n.width*.86,.1,V-k,g,0,we,le,!1),.75),ee(St(l,n.width*.72,.02,V-k-.06,y,0,F+.024,le,!1),.75);let he=J-.55;for(let Re=-1;Re<=1;Re+=2)ee(St(l,.075,.6,.075,y,Re*n.width*.33,we+.28,he,!1),.75);ee(St(l,n.width*.69,.07,.085,y,0,we+.57,he,!1),.75)}if(ue&&s!=="sprint")for(let k=-1;k<=1;k+=2){let V=ce+I+.22;ee(St(l,.045,.15,.3,y,k*(Ue(V)*.955+.01),D-.24,V,!1),.75)}}let Zr=E*.5,nh=new sa([new Ee(0,-Zr),new Ee(b*.62,-Zr),new Ee(b,-E*.3),new Ee(b,E*.3),new Ee(b*.62,Zr),new Ee(0,Zr)],12);nh.rotateZ(Math.PI/2);let La=b*.7,ih=new _t(b*.6,b*.6,E*.88,16,1);ih.rotateZ(Math.PI/2);let sh=new _t(La,La,E+.03,16,1);sh.rotateZ(Math.PI/2);let rh=new hi(La,b*.044,4,16);rh.rotateY(Math.PI/2);let oh=new _t(b*.16,b*.16,.04,12,1);oh.rotateZ(Math.PI/2);let ah=new qe(Math.max(.022,b*.072),b*.56,b*.085);ah.translate(0,b*.39,0);let lh=[],ch=[],Da=[],Na=[[-1,z],[1,z],[-1,ce],[1,ce]];for(let k=0;k<Na.length;k+=1){let V=Na[k][0],le=Na[k][1],he=new Nt;he.userData.wheel=!0,he.position.set(V*R(le),b,le);let Re=new Nt,me=new Xe(nh,M);if(v&&(me.castShadow=!0),Re.add(me),t.simple){let He=new Xe(sh,S);Re.add(He),Da.push(He)}else{let He=new Xe(ih,y);Re.add(He);let et=V*(E/2+.004),ht=[],ot=new Xe(rh,S);ot.position.set(et,0,0),Re.add(ot),ht.push(ot);let Mt=new Xe(oh,S);Mt.position.set(et,0,0),Re.add(Mt),ht.push(Mt);for(let dn=0;dn<5;dn+=1)for(let En=-1;En<=1;En+=2){let Rn=new Xe(ah,S);Rn.position.set(et,0,0),Rn.rotation.x=dn/5*Math.PI*2+En*.15,Re.add(Rn),ht.push(Rn)}let Xt=$s(Re,ht,null);Xt.length&&Da.push(Xt[0].mesh)}he.add(Re),l.add(he),lh.push(Re),k<2&&ch.push(he)}let hn={wing:[],lip:[],ducktail:[]};{let k=Math.max(D+.24,Bn+.14),V=-r+.17,le=ge(n.width*.88,.052,.34,.03,g,0,k,V,v);hn.wing.push(le);for(let me=-1;me<=1;me+=2)hn.wing.push(St(l,.062,Math.max(.16,k-Bn-.02),.1,g,me*n.width*.32,(k+Bn)*.5-.02,V+.04,!1)),hn.wing.push(St(l,.032,.11,.36,g,me*n.width*.44,k+.02,V,!1));hn.lip.push(ge(n.width*.84,.048,.17,.03,g,0,Math.max(D+.02,Bn+.005),-r+.09,v));let he=Bn+.1,Re=ge(n.width*.9,.07,.32,.038,g,0,he,-r+.16,v);hn.ducktail.push(Re),hn.ducktail.push(ge(n.width*.93,.09,.07,.026,g,0,he+.075,-r+.02,v));for(let me=-1;me<=1;me+=2)hn.ducktail.push(St(l,.075,.15,.12,g,me*n.width*.31,he-.095,-r+.23,!1))}Object.keys(hn).forEach(function(k){hn[k].forEach(function(V){h.add(V)})});function hh(k){return k==="lip"?"lip":k==="none"?"none":k==="ducktail"?"ducktail":"wing"}let Kr=hh(n.spoiler);function sr(k){Kr=k||"none";for(let V of Object.keys(hn)){let le=V===Kr;hn[V].forEach(function(he){he.visible=le})}}sr(Kr);let es=ge(n.width*.84,.06,.19,.032,g,0,Math.max(D+.02,Bn+.01),-r+.09,v);es.visible=!1;let ka=Math.max(D+.34,Bn+.22),ts=ge(n.width*.9,.065,.36,.036,g,0,ka,-r+.23,v);ts.visible=!1;let rr=[];for(let k=-1;k<=1;k+=2){let V=St(l,.075,Math.max(.2,ka-Bn-.04),.1,g,k*n.width*.32,(ka+Bn)*.5-.02,-r+.24,!1);V.visible=!1,rr.push(V)}h.add(es),h.add(ts),rr.forEach(function(k){h.add(k)});let uh=new Bt(n.width*1.48,n.length*1.06);uh.rotateX(-Math.PI/2);let Ua=new Xe(uh,a.blob);if(Ua.position.y=.022,Ua.renderOrder=1,l.add(Ua),t.player&&i.underglow){let k=new pt({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ft,depthWrite:!1}),V=new Bt(n.width*1.5,n.length*1.24);V.rotateX(-Math.PI/2);let le=new Xe(V,k);le.position.y=.03,le.renderOrder=2,l.add(le)}function Vd(){if(t.simple){let me=[];l.traverseVisible(function(He){He.isMesh&&me.push(He)}),$s(l,me,null);return}let k=new Map;for(let me=0;me<c.length;me+=1)k.set(c[me].mesh,c[me].min);let V=[],le=[];l.updateMatrixWorld(!0),l.traverseVisible(function(me){if(!me.isMesh||me===Tn||h.has(me))return;let He=me.parent,et=!1;for(;He&&He!==l;){if(He.userData&&He.userData.wheel){et=!0;break}He=He.parent}if(et){k.has(me)&&le.push({mesh:me,min:k.get(me)});return}V.push(me)});let he=$s(l,V,function(me){return k.get(me)||0});c.length=0;for(let me=0;me<le.length;me+=1)c.push(le[me]);for(let me=0;me<he.length;me+=1)he[me].min>0&&c.push(he[me]);for(let me of Object.keys(hn)){let He=$s(l,hn[me],null);hn[me]=He.map(function(et){return et.mesh})}es=$s(l,[es],null)[0].mesh,ts=$s(l,[ts].concat(rr),null)[0].mesh,rr.length=0,es.visible=!1,ts.visible=!1,sr(Kr)}Vd();let fh=0;function Wd(k){fh=Math.max(0,Math.min(3,Math.round(Number.isFinite(k)?k:0)));let V=Af(fh);for(let le=0;le<c.length;le+=1){let he=c[le];he.mesh.visible=V>=he.min-1e-9}}function Xd(k,V){let le=V&&V.paint?yd(V.paint):null;le&&le.color?(d.color.set(le.color),g.color.set(le.dark||le.color)):k&&k.color?(d.color.set(k.color),g.color.set(k.dark||i.paintDark)):(d.color.set(i.paint),g.color.set(i.paintDark));let he=V&&V.rims||bd("stock");if(he){S.color.set(he.color),he.metalness!=null&&(S.metalness=he.metalness),he.roughness!=null&&(S.roughness=he.roughness);let me=he.radius||1;Da.forEach(function(He){He.scale.set(1,me,me)})}let Re=V&&V.spoiler||"stock";if(Re==="stock"?k&&k.design&&k.design.spoilerOn===!1?sr("none"):sr(hh(n.spoiler)):sr("none"),es.visible=Re==="lip",ts.visible=Re==="wing",rr.forEach(function(me){me.visible=Re==="wing"}),Tn){let me=oe(V&&V.decal||"none");Tn.visible=me,me&&(Tn.position.set(0,Z+(Z-D)*.05,(Y+G)*.5),Tn.scale.set(K*1.34,1,Math.max(.4,(Y-G)*.84)))}}let dh=!1;function Yd(k){let V=!!k;if(V===dh)return;dh=V,L.emissiveIntensity=Tc(V),L.emissive.set(Pf(V)),Qc.opacity=V?.9:.3;let le=Cf(V);for(let he=0;he<Ia.length;he+=1)Ia[he].scale.set(.7*le,.7*le,1)}function qd(){l.parent&&l.parent.remove(l);let k=new Set,V=new Set;l.traverse(function(le){le.geometry&&!k.has(le.geometry)&&(k.add(le.geometry),typeof le.geometry.dispose=="function"&&le.geometry.dispose());let he=le.material?Array.isArray(le.material)?le.material:[le.material]:[];for(let Re=0;Re<he.length;Re+=1){let me=he[Re];!me||V.has(me)||(V.add(me),!(me===a.rubber||me===a.blob||me===a.trim||me===a.chrome||me===a.plate)&&typeof me.dispose=="function"&&me.dispose())}}),$&&typeof $.dispose=="function"&&$.dispose()}let Fa=!1;function Zd(k){let V=!!k;if(V===Fa)return;Fa=V;let le=wa(Fa);T.emissiveIntensity=le.lamp,$c.opacity=le.halo;for(let he=0;he<Ca.length;he+=1)Ca[he].scale.set(le.haloScale,le.haloScale,1);Yr&&(Yr.opacity=le.beam)}return{group:l,wheels:lh,steerPivots:ch,setBrake:Yd,setNight:Zd,setDetail:Wd,radius:b,paintMat:d,darkMat:g,applyLook:Xd,dispose:qd}}function Jc(i,e){let t=Ks(null),n=Ea(t,{shadows:!0,player:!0}),s=Js(null),r=new Nt;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new Ht(.18,1.05,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.525);let a=new pt({color:3123455,transparent:!0,opacity:.72,blending:Ft,depthWrite:!1}),l=new pt({color:14678015,transparent:!0,opacity:.92,blending:Ft,depthWrite:!1}),c=new Nt;[-.45,.45].forEach(O=>{let te=new Xe(o,a);te.position.set(O,.42,0),c.add(te);let Ae=new Xe(o,l);Ae.position.set(O,.42,0),Ae.scale.set(.42,.42,.55),c.add(Ae)}),c.position.z=-t.shape.length/2-.06,c.visible=!1,r.add(c);let h=null,u=1,f=0,d=0,g=0,x=1,p=0;function m(O){h=O||null}function M(){if(!h){u=1,f=0,d=0,g=0,x=0,p=1;return}h.updateMatrixWorld();let O=h.matrixWorld.elements;u=O[0],f=O[1],d=O[2],g=O[4],x=O[5],p=O[6]}function y(O,te,Ae){let U=new Float32Array(O*18),Q=new Float32Array(O*24),re=Ae?new Float32Array(O*12):null,Te=new gt;Te.setAttribute("position",new nt(U,3)),Te.setAttribute("color",new nt(Q,4)),re&&Te.setAttribute("uv",new nt(re,2)),Te.setDrawRange(0,0);let ie=new Xe(Te,te);return ie.frustumCulled=!1,ie.visible=!1,i.add(ie),{geo:Te,mesh:ie,pos:U,col:Q,uv:re,count:0,shown:0}}function _(O,te,Ae,U,Q,re,Te,ie,Le,Pe,xe,q,ve,fe,Fe,Je,We,de,N,be,Se,Be){let ke=O.pos,tt=O.col,it=te*18,dt=te*24,xt=[Ae,re,Le,Ae,Le,q],ct=[U,Te,Pe,U,Pe,ve],It=[Q,ie,xe,Q,xe,fe];for(let yt=0;yt<6;yt+=1)ke[it+yt*3]=xt[yt],ke[it+yt*3+1]=ct[yt],ke[it+yt*3+2]=It[yt],tt[dt+yt*4]=Fe,tt[dt+yt*4+1]=Je,tt[dt+yt*4+2]=We,tt[dt+yt*4+3]=de;if(O.uv){let yt=O.uv,xn=te*12,Ci=[N,Se,Se,N,Se,N],On=[be,be,Be,be,Be,Be];for(let fn=0;fn<6;fn+=1)yt[xn+fn*2]=Ci[fn],yt[xn+fn*2+1]=On[fn]}}function A(O,te){if(O.count=te,O.geo.attributes.position&&(O.geo.attributes.position.needsUpdate=!0,O.geo.attributes.color.needsUpdate=!0,O.geo.attributes.uv&&(O.geo.attributes.uv.needsUpdate=!0)),te<=0){O.shown=0,O.geo.setDrawRange(0,0),O.mesh.visible=!1;return}O.shown=te,O.geo.setDrawRange(0,te*6),O.mesh.visible=!0}let S=y(Un.skidMarks,new pt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);S.mesh.renderOrder=1;let T=[];for(let O=0;O<Un.skidMarks;O+=1)T.push({x:0,z:0,heading:0,life:0,alpha:.55});let L=0,v=0;function b(O,te,Ae,U){let Q=T[L];L=(L+1)%T.length,Q.x=O,Q.z=te,Q.heading=Ae,Q.life=K2,Q.alpha=U??.55,v+=1}let E=y(Un.smokePuffs,new pt({map:Kc().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);E.mesh.renderOrder=3;let P=[];for(let O=0;O<Un.smokePuffs;O+=1)P.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:Yc,drift:0});let X=0,I=0;function D(O,te,Ae){let U=Ae||{},Q=P[X];X=(X+1)%P.length,Q.x=O,Q.y=U.y!=null?U.y:.45,Q.z=te,Q.size=U.size!=null?U.size:1.5,Q.alpha=U.alpha!=null?U.alpha:.3,Q.life=Yc,Q.lifeMax=Yc,Q.drift=(Math.random()-.5)*.5,I+=1}let H=Un.sparks!=null?Un.sparks:36,Z=y(Un.trailGhosts+H,new pt({color:16777215,vertexColors:!0,transparent:!0,blending:Ft,depthWrite:!1}),!1);Z.mesh.renderOrder=4;let W=[];for(let O=0;O<Un.trailGhosts;O+=1)W.push({x:0,z:0,heading:0,life:0});let J=0,Y=0;function G(O,te,Ae){let U=W[J];J=(J+1)%W.length,U.x=O,U.z=te,U.heading=Ae,U.life=Ed}let ne=[];for(let O=0;O<H;O+=1)ne.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let K=0;function z(O,te,Ae,U,Q,re){let Te=Math.max(1,Math.min(U!=null?U|0:12,ne.length)),ie=Math.max(.2,Q??1);for(let Le=0;Le<Te;Le+=1){let Pe=ne[K];K=(K+1)%ne.length;let xe=Ae+(Math.random()-.5)*3,q=2.4+Math.random()*4.2+ie*2.4;Pe.x=O+(Math.random()-.5)*.5,Pe.y=.35+Math.random()*.5,Pe.z=te+(Math.random()-.5)*.5,Pe.vx=Math.sin(xe)*q,Pe.vy=1.4+Math.random()*3.2*ie,Pe.vz=Math.cos(xe)*q,Pe.lifeMax=.26+Math.random()*.36+ie*.08,Pe.life=Pe.lifeMax,Pe.size=.075+Math.random()*.075,Pe.warm=re??.75}}function ce(O,te){r.position.set(O.x,0,O.z),r.rotation.y=O.heading,Ie=Uf(O.driftAngle,te);for(let Ae=0;Ae<n.steerPivots.length;Ae+=1)n.steerPivots[Ae].rotation.y=te*.42}let _e=0,ue=0,Ce=0,Ie=0;function Ne(O,te,Ae){let U=Ae&&typeof Ae=="object"?Ae:{braking:!!Ae};if(_e+=O,n.setBrake(!!U.braking),te&&O>0){let xe=vd(te.speed,O,n.radius);for(let q=0;q<n.wheels.length;q+=1)n.wheels[q].rotation.x+=xe}let Q=kf(U.throttle||0,U.braking?1:0,te?te.speed:0);O>0&&(ue+=(Q-ue)*Math.min(1,O*9),Ce+=(Ie-Ce)*Math.min(1,O*10)),r.rotation.x=ue,r.rotation.z=Ce;for(let xe=0;xe<T.length;xe+=1){let q=T[xe];q.life<=0||(q.life-=O,q.life<0&&(q.life=0))}for(let xe=0;xe<P.length;xe+=1){let q=P[xe];q.life<=0||(q.life-=O,q.life<0&&(q.life=0),q.y+=O*1.35,q.x+=q.drift*O)}let re=!!(U.feel&&te);re&&te.speed>10&&!U.nitro?(Y-=O,Y<=0&&(Y=.045,G(te.x,te.z,te.heading))):Y=0;for(let xe=0;xe<W.length;xe+=1){let q=W[xe];if(!(q.life<=0)&&(q.life-=O,q.life<=0||!re)){q.life=0;continue}}for(let xe=0;xe<ne.length;xe+=1){let q=ne[xe];q.life<=0||(q.life-=O,q.life<0&&(q.life=0),q.vy-=11*O,q.x+=q.vx*O,q.y+=q.vy*O,q.z+=q.vz*O,q.y<.05&&(q.y=.05,q.vy*=-.35,q.vx*=.55,q.vz*=.55))}if(M(),ze&&Ue)if(h){ze.getWorldPosition(R);let xe=h.matrixWorld.elements,q=R.x-xe[12],ve=R.y-xe[13],fe=R.z-xe[14],Fe=q*-xe[8]+ve*-xe[9]+fe*-xe[10];R.project(h),ze.visible=wd(R,Fe>.1)}else ze.visible=!0;let Te=0;for(let xe=0;xe<T.length;xe+=1){let q=T[xe];if(q.life<=0)continue;let ve=Math.min(1,q.life/1.4),fe=Math.cos(q.heading),Fe=-Math.sin(q.heading),Je=Math.sin(q.heading),We=Math.cos(q.heading),de=.22,N=1.05,be=q.x-fe*de+Je*N,Se=q.z-Fe*de+We*N,Be=q.x+fe*de+Je*N,ke=q.z+Fe*de+We*N,tt=q.x+fe*de-Je*N,it=q.z+Fe*de-We*N,dt=q.x-fe*de-Je*N,xt=q.z-Fe*de-We*N;_(S,Te,be,.048,Se,Be,.048,ke,tt,.048,it,dt,.048,xt,.016,.02,.032,.86*q.alpha*ve),Te+=1}A(S,Te);let ie=0;for(let xe=0;xe<P.length;xe+=1){let q=P[xe];if(q.life<=0)continue;let ve=q.life/q.lifeMax,fe=q.size*(1+(1-ve)*2.15)*.5,Fe=q.x-u*fe-g*fe,Je=q.y-f*fe-x*fe,We=q.z-d*fe-p*fe,de=q.x+u*fe-g*fe,N=q.y+f*fe-x*fe,be=q.z+d*fe-p*fe,Se=q.x+u*fe+g*fe,Be=q.y+f*fe+x*fe,ke=q.z+d*fe+p*fe,tt=q.x-u*fe+g*fe,it=q.y-f*fe+x*fe,dt=q.z-d*fe+p*fe,xt=Math.min(1,q.alpha*1.18*Math.pow(Math.max(0,ve),1.1));_(E,ie,Fe,Je,We,de,N,be,Se,Be,ke,tt,it,dt,.92,.95,1,xt,0,0,1,1),ie+=1}A(E,ie);let Le=0;for(let xe=0;xe<W.length;xe+=1){let q=W[xe];if(q.life<=0||!re)continue;let ve=q.life/Ed,fe=Math.cos(q.heading),Fe=-Math.sin(q.heading),Je=Math.sin(q.heading),We=Math.cos(q.heading),de=.95,N=1.9,be=q.x-fe*de+Je*N,Se=q.z-Fe*de+We*N,Be=q.x+fe*de+Je*N,ke=q.z+Fe*de+We*N,tt=q.x+fe*de-Je*N,it=q.z+Fe*de-We*N,dt=q.x-fe*de-Je*N,xt=q.z-Fe*de-We*N;_(Z,Le,be,.05,Se,Be,.05,ke,tt,.05,it,dt,.05,xt,1,.4,.2,.2*ve),Le+=1}for(let xe=0;xe<ne.length;xe+=1){let q=ne[xe];if(q.life<=0)continue;let ve=q.life/q.lifeMax,fe=q.size*(.35+ve*.65)*.5,Fe=q.x-u*fe-g*fe,Je=q.y-f*fe-x*fe,We=q.z-d*fe-p*fe,de=q.x+u*fe-g*fe,N=q.y+f*fe-x*fe,be=q.z+d*fe-p*fe,Se=q.x+u*fe+g*fe,Be=q.y+f*fe+x*fe,ke=q.z+d*fe+p*fe,tt=q.x-u*fe+g*fe,it=q.y-f*fe+x*fe,dt=q.z-d*fe+p*fe;_(Z,Le,Fe,Je,We,de,N,be,Se,Be,ke,tt,it,dt,1,.55+q.warm*.35,.18+q.warm*.3,ve),Le+=1}A(Z,Le);let Pe=!!U.nitro;if(c.visible=Pe,Pe){let xe=.9+Math.sin(_e*47)*.16+Math.random()*.25;c.scale.set(1.05,1.05,xe*1.05),re&&(Y-=O,Y<=0&&(Y=.03,G(te.x,te.z,te.heading)))}}let Ve=!1,F=0;function we(O,te){let Ae=Js(O||null);if(Ae!==s){let U=Ks(O||null),Q=Ea(U,{shadows:!0,player:!0});r.add(Q.group),r.remove(n.group),n.dispose(),n=Q,t=U,s=Ae,c.position.z=-U.shape.length/2-.06,n.setNight(Ve),n.setDetail(F)}n.applyLook(O,te)}function ee(O){Ve=!!O,n.setNight(Ve)}function ge(O){F=O,n.setDetail(F)}we(null,null);let pe=e||{};(pe.color||pe.dark)&&we({color:pe.color||t.paint,dark:pe.dark||t.paintDark},null);let ze=null,Ue=!1,R=new B;function w(O,te){if(!O){Ue=!1,ze&&(ze.visible=!1);return}Ue=!0;let Ae=document.createElement("canvas");Ae.width=256,Ae.height=64;let U=Ae.getContext("2d"),Q=te||"#f4f7fb";U.clearRect(0,0,256,64),U.fillStyle="rgba(6,9,17,0.82)",U.fillRect(6,8,244,48),U.strokeStyle=Q,U.lineWidth=4,U.strokeRect(8,10,240,44),U.font="bold 32px system-ui, sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillStyle=Q,U.fillText(String(O).toUpperCase(),128,34);let re=new Vt(Ae);if(re.colorSpace=ft,!ze)ze=new Us(new Hi({map:re,transparent:!0,depthWrite:!1})),ze.position.set(0,2.4,0),ze.scale.set(2.4,.6,1),ze.renderOrder=6,r.add(ze);else{let Te=ze.material.map;ze.material.map=re,ze.material.needsUpdate=!0,Te&&Te!==re&&Te.dispose(),ze.visible=!0}}function j(){for(let O=0;O<T.length;O+=1)T[O].life=0;for(let O=0;O<P.length;O+=1)P[O].life=0;for(let O=0;O<W.length;O+=1)W[O].life=0;for(let O=0;O<ne.length;O+=1)ne[O].life=0}function Me(){let O=0;for(let U=0;U<T.length;U+=1)T[U].life>0&&(O+=1);let te=0;for(let U=0;U<P.length;U+=1)P[U].life>0&&(te+=1);let Ae=0;for(let U=0;U<ne.length;U+=1)ne[U].life>0&&(Ae+=1);return{skids:{pooled:T.length,active:O,cap:Un.skids,dropped:v},smoke:{pooled:P.length,active:te,cap:Un.smoke,puffed:I},sparks:{pooled:ne.length,active:Ae,cap:H},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:ce,setCamera:m,setDesign:we,setNight:ee,setDetail:ge,setLabel:w,dropSkid:b,puff:D,burst:z,clearEffects:j,update:Ne,stats:Me}}function Pd(i){let e=new qe(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],u=h.color||[1,1,1],f=c*s,d=c*t.length;for(let g=0;g<s;g+=1){let x=g*3,p=t[x+1],m=p+.5,M=h.topX!=null?1+(h.topX-1)*m:1,y=h.topZ!=null?1+(h.topZ-1)*m:1;r[d+x]=t[x]*h.w*M+h.x,r[d+x+1]=p*h.h+h.y,r[d+x+2]=t[x+2]*h.d*y+h.z,o[d+x]=n[x],o[d+x+1]=n[x+1],o[d+x+2]=n[x+2];let _=(f+g)*3;a[_]=u[0],a[_+1]=u[1],a[_+2]=u[2]}}e.dispose();let l=new gt;return l.setAttribute("position",new nt(r,3)),l.setAttribute("normal",new nt(o,3)),l.setAttribute("color",new nt(a,3)),i.some(c=>c.topX!=null||c.topZ!=null)&&l.computeVertexNormals(),l.computeBoundingSphere(),l}function Id(i){let e=new Nt;e.visible=!1,i.add(e);let t=Pd([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new pt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new Xe(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function Ld(i,e=20){let t=Math.max(1,Math.floor(e)),n=new Nt;n.visible=!1,i.add(n);let s=[1,1,1],r=[.07,.1,.14],o=[.03,.03,.035],a=[.34,.36,.4],l=[24,14,8],c=[14,.2,.1],u=Pd([{w:1.86,h:.42,d:4,x:0,y:.6,z:0,color:s},{w:1.74,h:.12,d:1.25,x:0,y:.86,z:1.25,color:s},{w:1.74,h:.1,d:.82,x:0,y:.85,z:-1.55,color:s},{w:1.6,h:.44,d:1.9,x:0,y:1.06,z:-.18,color:r,topX:.8,topZ:.66},{w:1.32,h:.08,d:1.28,x:0,y:1.3,z:-.2,color:s},{w:1.72,h:.07,d:.34,x:0,y:.99,z:-1.94,color:[.06,.07,.09]},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:1.22,color:o},{w:.52,h:.22,d:.06,x:-.9,y:.4,z:1.22,color:a},{w:.52,h:.22,d:.06,x:.9,y:.4,z:1.22,color:a},{w:.42,h:.11,d:.06,x:-.54,y:.74,z:2,color:l},{w:.42,h:.11,d:.06,x:.54,y:.74,z:2,color:l},{w:.48,h:.1,d:.06,x:-.54,y:.76,z:-2,color:c},{w:.48,h:.1,d:.06,x:.54,y:.76,z:-2,color:c}]),f=new ca({vertexColors:!0}),d=new vn(u,f,t);d.count=0,d.frustumCulled=!1,d.renderOrder=2,n.add(d);let g=new bt,x=new Ye;function p(M){let y=Array.isArray(M)?M:[],_=Math.min(t,y.length);if(_<=0){d.count=0,n.visible=!1;return}d.count=_,n.visible=!0;for(let A=0;A<_;A+=1){let S=y[A],T=Number.isFinite(S.x)?S.x:0,L=Number.isFinite(S.z)?S.z:0,v=Number.isFinite(S.heading)?S.heading:0,b=typeof S.color=="string"&&S.color?S.color:"#3a8fd0",E=(A*3+b.length)%6,P=E===0?1.13:E===2?.92:1,X=E===0?1.08:E===2?.94:1;g.makeRotationY(v),g.scale({x:1,y:X,z:P}),g.setPosition(T,0,L),d.setMatrixAt(A,g);try{x.set(b)}catch{x.set("#3a8fd0")}d.setColorAt(A,x)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}function m(){n.visible=!1}return{group:n,mesh:d,setCars:p,hide:m}}var Dd=.66,nb=15*Math.PI/180,ib=5.6;function sb(i){if(!i)return null;let e=new Bi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ft,e.toneMapping=Nr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=!1;try{let H=e.getContext(),Z=H&&H.getExtension?H.getExtension("WEBGL_debug_renderer_info"):null,W=H?H.getParameter(Z?Z.UNMASKED_RENDERER_WEBGL:H.RENDERER):"";t=Td(W)}catch{t=!1}let n=new ks,s=new Qt(34,1,.1,40),r=new Bs(15004159,1909804,.9);n.add(r);let o=new Ai(16777215,1.95);o.position.set(4.5,7.5,6),n.add(o);let a=new Ai(9426175,1.45);a.position.set(-6,4.5,-5),n.add(a);let l=new Nt,c=new Xe(new _t(2.35,2.5,.14,48),new ye({color:1778219,roughness:.32,metalness:.6}));c.position.y=-.07,l.add(c);let h=new la(2.28,2.36,64);h.rotateX(-Math.PI/2);let u=new Xe(h,new pt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));u.position.y=.012,l.add(u),n.add(l);let f=new Nt;n.add(f);let d="high",g=Xc(d,t),x=!1,p=0,m=0,M=-1,y=null,_="",A=4.15,S=.78;function T(){g=Xc(d,t);let H=window.devicePixelRatio||1,Z=Math.min(H,g.pixelRatioCap);e.getPixelRatio()!==Z&&e.setPixelRatio(Z),a.visible=g.lights>=3,M=-1}function L(){let H=Math.max(1,i.clientWidth||i.width||320),Z=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(H*e.getPixelRatio())||i.height!==Math.round(Z*e.getPixelRatio()))&&e.setSize(H,Z,!1);let W=H/Z;s.aspect!==W&&(s.aspect=W,s.updateProjectionMatrix());let J=Math.max(.86,Math.min(1.18,A/4.15)),Y=Math.max(1,1.18/W),G=ib*J*Y;s.position.set(Math.sin(Dd)*G,Math.tan(nb)*G,Math.cos(Dd)*G),s.lookAt(0,S*Math.min(1,Y),0)}function v(H){let Z=H==="low"?"low":"high";Z!==d&&(d=Z,T())}function b(H){let Z=y,W=Ks(H||null),J=Ea(W,{shadows:!1,player:!1,showroom:!0});J.group.position.y=.02,J.setNight(!1),J.setBrake(!1),y=J,_=Js(H||null);let Y=W.shape||{};A=Y.length||4.15,S=.48+(Y.roofHeight||1.35)*.22,f.add(J.group),Z&&typeof Z.dispose=="function"&&Z.dispose()}function E(H,Z){let W=Js(H||null);(!y||W!==_)&&b(H||null),y.applyLook(H||null,Z||null),x&&(M=-1)}function P(){y&&y.setNight(!1)}function X(H,Z,W){x=!!H,m=0,M=-1,x&&(Z?E(Z,W||null):y||b(null),p=0,L(),y.setBrake(!1))}function I(H){if(!x||!y)return!1;m===0&&(m=H);let Z=Ad(g,t);if(M>=0&&H-M<Z-.5)return!1;let W=Math.min(.1,Math.max(0,(H-m)/1e3));return m=H,M=H,p+=W,f.rotation.y=-.14+Math.sin(p*Sd*1.15)*.22,y.setBrake(!1),L(),e.render(n,s),!0}function D(){x&&(L(),M=-1)}return T(),{setActive:X,setQuality:v,setCar:E,setNight:P,render:I,resize:D}}function OM(i){let e=pd(i),t=Jc(e.scene);t.setCamera(e.camera);let n=Id(e.scene),s=Ld(e.scene,20);s.hide();let r=Jc(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{sb as createShowroom,OM as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
