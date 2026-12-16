var ju=0,Hl=1,Qu=2;var _h=1,Qa=2,bn=3,Bn=0,zt=1,kt=2;var Fn=0,Bi=1,Mt=2,Gl=3,Vl=4,ef=5,ei=100,tf=101,nf=102,Wl=103,Xl=104,sf=200,rf=201,of=202,af=203,oa=204,aa=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,xf=0,yf=1,_f=2,_r=3,bf=4,vf=5,Mf=6,Sf=7,bh=0,wf=1,Af=2,On=0,Ef=1,Tf=2,Cf=3,Ls=4,Rf=5,Pf=6;var vh=300,Vi=301,Wi=302,la=303,ca=304,Qr=306,Hn=1e3,Vt=1001,ha=1002,Gt=1003,Yl=1004;var wo=1005;var Jt=1006,If=1007;var bs=1008;var zn=1009,Lf=1010,Df=1011,el=1012,Mh=1013,kn=1014,Un=1015,vs=1016,Sh=1017,wh=1018,ni=1020,Nf=1021,sn=1023,kf=1024,Uf=1025,ii=1026,Xi=1027,Ff=1028,Ah=1029,Of=1030,Eh=1031,Th=1033,Ao=33776,Eo=33777,To=33778,Co=33779,ql=35840,Zl=35841,Kl=35842,Jl=35843,Ch=36196,$l=37492,jl=37496,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,Ro=36492,dc=36494,pc=36495,zf=36283,mc=36284,gc=36285,xc=36286;var br=2300,vr=2301,Po=2302,yc=2400,_c=2401,bc=2402;var Rh=3e3,si=3001,Bf=3200,Hf=3201,Ph=0,Gf=1,$t="",et="srgb",An="srgb-linear",tl="display-p3",eo="display-p3-linear",Mr="linear",ct="srgb",Sr="rec709",wr="p3";var mi=7680;var vc=519,Vf=512,Wf=513,Xf=514,Ih=515,Yf=516,qf=517,Zf=518,Kf=519,ua=35044;var Mc="300 es",fa=1035,Sn=2e3,Ar=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,da=180/Math.PI;function wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function Lo(i,e,t){return(1-t)*i+t*e}function Sc(i){return(i&i-1)===0&&i!==0}function pa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function at(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],b=s[7],E=s[2],w=s[5],T=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*m+a*y+l*w,r[6]=o*d+a*b+l*T,r[1]=c*x+h*_+u*E,r[4]=c*m+h*y+u*w,r[7]=c*d+h*b+u*T,r[2]=f*x+p*_+g*E,r[5]=f*m+p*y+g*w,r[8]=f*d+p*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Do.makeScale(e,t)),this}rotate(e){return this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Do=new Qe;function Lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=Er("canvas");return i.style.display="block",i}var wc={};function ms(i){i in wc||(wc[i]=!0)}var Ac=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ec=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Hs={[An]:{transfer:Mr,primaries:Sr,toReference:i=>i,fromReference:i=>i},[et]:{transfer:ct,primaries:Sr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[eo]:{transfer:Mr,primaries:wr,toReference:i=>i.applyMatrix3(Ec),fromReference:i=>i.applyMatrix3(Ac)},[tl]:{transfer:ct,primaries:wr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ec),fromReference:i=>i.applyMatrix3(Ac).convertLinearToSRGB()}},jf=new Set([An,eo]),rt={enabled:!0,_workingColorSpace:An,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!jf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Hs[e].toReference,s=Hs[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Hs[i].primaries},getTransfer:function(i){return i===$t?Mr:Hs[i].transfer}};function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function No(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gi,Tr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gi===void 0&&(gi=Er("canvas")),gi.width=e.width,gi.height=e.height;let n=gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gi}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},Qf=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=wn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ko(s[o].image)):r.push(ko(s[o]))}else r=ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var ed=0,jt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vt,s=Vt,r=Jt,o=bs,a=sn,l=zn,c=i.DEFAULT_ANISOTROPY,h=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=wn(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===si?et:$t),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Vt:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Vt:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===et?si:Rh}set encoding(e){ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===si?et:$t}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=vh;jt.DEFAULT_ANISOTROPY=1;var It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,E=(d+1)/2,w=(h+f)/4,T=(u+x)/4,L=(g+m)/4;return y>b&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=T/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=L/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=L/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ms("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===si?et:$t),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,d*_);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let b=a*_;if(l=l*m+f*b,c=c*m+p*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uo=new O,Tc=new hn,Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Vs.subVectors(this.max,os),xi.subVectors(e.a,os),yi.subVectors(e.b,os),_i.subVectors(e.c,os),Pn.subVectors(yi,xi),In.subVectors(_i,yi),Kn.subVectors(xi,_i);let t=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-Kn.z,Kn.y,Pn.z,0,-Pn.x,In.z,0,-In.x,Kn.z,0,-Kn.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-Kn.y,Kn.x,0];return!Fo(t,xi,yi,_i,Vs)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,xi,yi,_i,Vs))?!1:(Ws.crossVectors(Pn,In),t=[Ws.x,Ws.y,Ws.z],Fo(t,xi,yi,_i,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mn=[new O,new O,new O,new O,new O,new O,new O,new O],en=new O,Gs=new Tn,xi=new O,yi=new O,_i=new O,Pn=new O,In=new O,Kn=new O,os=new O,Vs=new O,Ws=new O,Jn=new O;function Fo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Jn.fromArray(i,r);let a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var td=new Tn,as=new O,Oo=new O,Vn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Oo)),this.expandByPoint(as.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new O,zo=new O,Xs=new O,Ln=new O,Bo=new O,Ys=new O,Ho=new O,Pr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(zo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),a=Ln.dot(this.direction),l=-Ln.dot(Xs),c=Ln.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zo).addScaledVector(Xs,f),p}intersectSphere(e,t){gn.subVectors(e.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,n,s,r){Bo.subVectors(t,e),Ys.subVectors(n,e),Ho.crossVectors(Bo,Ys);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ln.subVectors(this.origin,e);let l=a*this.direction.dot(Ys.crossVectors(Ln,Ys));if(l<0)return null;let c=a*this.direction.dot(Bo.cross(Ln));if(c<0||l+c>o)return null;let h=-a*Ln.dot(Ho);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bi.setFromMatrixColumn(e,0).length(),r=1/bi.setFromMatrixColumn(e,1).length(),o=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Dn.crossVectors(n,Xt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Dn.crossVectors(n,Xt)),Dn.normalize(),qs.crossVectors(Xt,Dn),s[0]=Dn.x,s[4]=qs.x,s[8]=Xt.x,s[1]=Dn.y,s[5]=qs.y,s[9]=Xt.y,s[2]=Dn.z,s[6]=qs.z,s[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],b=n[11],E=n[15],w=s[0],T=s[4],L=s[8],v=s[12],S=s[1],U=s[5],k=s[9],ie=s[13],I=s[2],N=s[6],W=s[10],J=s[14],ne=s[3],z=s[7],ee=s[11],F=s[15];return r[0]=o*w+a*S+l*I+c*ne,r[4]=o*T+a*U+l*N+c*z,r[8]=o*L+a*k+l*W+c*ee,r[12]=o*v+a*ie+l*J+c*F,r[1]=h*w+u*S+f*I+p*ne,r[5]=h*T+u*U+f*N+p*z,r[9]=h*L+u*k+f*W+p*ee,r[13]=h*v+u*ie+f*J+p*F,r[2]=g*w+x*S+m*I+d*ne,r[6]=g*T+x*U+m*N+d*z,r[10]=g*L+x*k+m*W+d*ee,r[14]=g*v+x*ie+m*J+d*F,r[3]=_*w+y*S+b*I+E*ne,r[7]=_*T+y*U+b*N+E*z,r[11]=_*L+y*k+b*W+E*ee,r[15]=_*v+y*ie+b*J+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,y=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,b=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,w=t*_+n*y+s*b+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*T,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*T,e[4]=y*T,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*T,e[8]=b*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*d+t*a*d)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*T,e[12]=E*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=l*c,y=l*h,b=l*u,E=n.x,w=n.y,T=n.z;return s[0]=(1-(x+d))*E,s[1]=(p+b)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-b)*w,s[5]=(1-(f+d))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*T,s[9]=(m-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bi.set(s[0],s[1],s[2]).length(),o=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],tn.copy(this);let c=1/r,h=1/o,u=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Sn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===Sn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,p=(n+s)*h,g,x;if(a===Sn)g=(o+r)*u,x=-2*u;else if(a===Ar)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new O,tn=new nt,nd=new O(0,0,0),id=new O(1,1,1),Dn=new O,qs=new O,Xt=new O,Cc=new nt,Rc=new hn,Yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,Pc=new O,vi=new hn,xn=new nt,Zs=new O,ls=new O,rd=new O,od=new hn,Ic=new O(1,0,0),Lc=new O(0,1,0),Dc=new O(0,0,1),ad={type:"added"},ld={type:"removed"},dt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Yi,n=new hn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Qe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ls,Zs,this.up):xn.lookAt(Zs,ls,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(xn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ad)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dt.DEFAULT_UP=new O(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new O,yn=new O,Go=new O,_n=new O,Mi=new O,Si=new O,Nc=new O,Vo=new O,Wo=new O,Xo=new O,Ks=!1,ti=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),nn.subVectors(e,t),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){nn.subVectors(s,t),yn.subVectors(n,t),Go.subVectors(e,t);let o=nn.dot(nn),a=nn.dot(yn),l=nn.dot(Go),c=yn.dot(yn),h=yn.dot(Go),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getUV(e,t,n,s,r,o,a,l){return Ks===!1&&(Ks=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static isFrontFacing(e,t,n,s){return nn.subVectors(n,t),yn.subVectors(e,t),nn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),nn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Ks===!1&&(Ks=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mi.subVectors(s,n),Si.subVectors(r,n),Vo.subVectors(e,n);let l=Mi.dot(Vo),c=Si.dot(Vo);if(l<=0&&c<=0)return t.copy(n);Wo.subVectors(e,s);let h=Mi.dot(Wo),u=Si.dot(Wo);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Mi,o);Xo.subVectors(e,r);let p=Mi.dot(Xo),g=Si.dot(Xo);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Si,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Nc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Nc,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(Mi,o).addScaledVector(Si,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Jf(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yo(o,r,e+1/3),this.g=Yo(o,r,e),this.b=Yo(o,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=et){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=Dh[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=No(e.r),this.g=No(e.g),this.b=No(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return rt.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Dt(Ot.r*255,0,255))*65536+Math.round(Dt(Ot.g*255,0,255))*256+Math.round(Dt(Ot.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=et){rt.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Js);let n=Lo(Nn.h,Js.h,t),s=Lo(Nn.s,Js.s,t),r=Lo(Nn.l,Js.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ue;Ue.NAMES=Dh;var cd=0,Cn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Bi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new O,$s=new Se,Ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ua,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ua&&(e.usage=this.usage),e}};var Lr=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}};var hd=0,Kt=new nt,qo=new dt,wi=new O,Yt=new Tn,cs=new Tn,Pt=new O,ot=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?Dr:Lr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(Yt.min,cs.min),Yt.expandByPoint(Pt),Pt.addVectors(Yt.max,cs.max),Yt.expandByPoint(Pt)):(Yt.expandByPoint(cs.min),Yt.expandByPoint(cs.max))}Yt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pt.fromBufferAttribute(a,c),l&&(wi.fromBufferAttribute(e,c),Pt.add(wi)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new O,h[S]=new O;let u=new O,f=new O,p=new O,g=new Se,x=new Se,m=new Se,d=new O,_=new O;function y(S,U,k){u.fromArray(s,S*3),f.fromArray(s,U*3),p.fromArray(s,k*3),g.fromArray(o,S*2),x.fromArray(o,U*2),m.fromArray(o,k*2),f.sub(u),p.sub(u),x.sub(g),m.sub(g);let ie=1/(x.x*m.y-m.x*x.y);isFinite(ie)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(ie),_.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(ie),c[S].add(d),c[U].add(d),c[k].add(d),h[S].add(_),h[U].add(_),h[k].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let S=0,U=b.length;S<U;++S){let k=b[S],ie=k.start,I=k.count;for(let N=ie,W=ie+I;N<W;N+=3)y(n[N+0],n[N+1],n[N+2])}let E=new O,w=new O,T=new O,L=new O;function v(S){T.fromArray(r,S*3),L.copy(T);let U=c[S];E.copy(U),E.sub(T.multiplyScalar(T.dot(U))).normalize(),w.crossVectors(L,U);let ie=w.dot(h[S])<0?-1:1;l[S*4]=E.x,l[S*4+1]=E.y,l[S*4+2]=E.z,l[S*4+3]=ie}for(let S=0,U=b.length;S<U;++S){let k=b[S],ie=k.start,I=k.count;for(let N=ie,W=ie+I;N<W;N+=3)v(n[N+0]),v(n[N+1]),v(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ke(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kc=new nt,$n=new Pr,js=new Vn,Uc=new O,Ai=new O,Ei=new O,Ti=new O,Zo=new O,Qs=new O,er=new Se,tr=new Se,nr=new Se,Fc=new O,Oc=new O,zc=new O,ir=new O,sr=new O,Be=class extends dt{constructor(e=new ot,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Zo.fromBufferAttribute(u,e),o?Qs.addScaledVector(Zo,h):Qs.addScaledVector(Zo.sub(t),h))}t.add(Qs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(js.containsPoint($n.origin)===!1&&($n.intersectSphere(js,Uc)===null||$n.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(kc.copy(r).invert(),$n.copy(e.ray).applyMatrix4(kc),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,E=y;b<E;b+=3){let w=a.getX(b),T=a.getX(b+1),L=a.getX(b+2);s=rr(this,d,e,n,c,h,u,w,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=rr(this,o,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,E=y;b<E;b+=3){let w=b,T=b+1,L=b+2;s=rr(this,d,e,n,c,h,u,w,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,b=m+2;s=rr(this,o,e,n,c,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ud(i,e,t,n,s,r,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bn,a),l===null)return null;sr.copy(a),sr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:i}}function rr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ai),i.getVertexPosition(l,Ei),i.getVertexPosition(c,Ti);let h=ud(i,e,t,n,Ai,Ei,Ti,ir);if(h){s&&(er.fromBufferAttribute(s,a),tr.fromBufferAttribute(s,l),nr.fromBufferAttribute(s,c),h.uv=ti.getInterpolation(ir,Ai,Ei,Ti,er,tr,nr,new Se)),r&&(er.fromBufferAttribute(r,a),tr.fromBufferAttribute(r,l),nr.fromBufferAttribute(r,c),h.uv1=ti.getInterpolation(ir,Ai,Ei,Ti,er,tr,nr,new Se),h.uv2=h.uv1),o&&(Fc.fromBufferAttribute(o,a),Oc.fromBufferAttribute(o,l),zc.fromBufferAttribute(o,c),h.normal=ti.getInterpolation(ir,Ai,Ei,Ti,Fc,Oc,zc,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};ti.getNormal(Ai,Ei,Ti,u.normal),h.face=u}return h}var ke=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(x,m,d,_,y,b,E,w,T,L,v){let S=b/T,U=E/L,k=b/2,ie=E/2,I=w/2,N=T+1,W=L+1,J=0,ne=0,z=new O;for(let ee=0;ee<W;ee++){let F=ee*U-ie;for(let j=0;j<N;j++){let X=j*S-k;z[x]=X*_,z[m]=F*y,z[d]=I,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[d]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/T),u.push(1-ee/L),J+=1}}for(let ee=0;ee<L;ee++)for(let F=0;F<T;F++){let j=f+F+N*ee,X=f+F+N*(ee+1),V=f+(F+1)+N*(ee+1),pe=f+(F+1)+N*ee;l.push(j,X,pe),l.push(X,V,pe),ne+=6}a.addGroup(p,ne,v),p+=ne,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function fd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){return i.getRenderTarget()===null?i.outputColorSpace:rt.workingColorSpace}var dd={clone:qi,merge:Ht},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ci=-90,Ri=1,xa=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Ci,Ri,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Ci,Ri,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Ci,Ri,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Ci,Ri,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Ci,Ri,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Ci,Ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends jt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ms("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===si?et:$t),this.texture=new kr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Fn});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=Jt),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ko=new O,gd=new O,xd=new Qe,vn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jn=new Vn,or=new O,Ms=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,m-p,b-d).normalize(),n[1].setComponents(l+r,f+c,m+p,b+d).normalize(),n[2].setComponents(l+o,f+h,m+g,b+_).normalize(),n[3].setComponents(l-o,f-h,m-g,b-_).normalize(),n[4].setComponents(l-a,f-u,m-x,b-y).normalize(),t===Sn)n[5].setComponents(l+a,f+u,m+x,b+y).normalize();else if(t===Ar)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(e){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(or.x=s.normal.x>0?e.max.x:e.min.x,or.y=s.normal.y>0?e.max.y:e.min.y,or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yd(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var bt=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let y=0;y<c;y++){let b=y*u-r;g.push(b,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let y=_+c*d,b=_+c*(d+1),E=_+1+c*(d+1),w=_+1+c*d;p.push(y,b,w),p.push(b,E,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`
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
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:_d,alphahash_pars_fragment:bd,alphamap_fragment:vd,alphamap_pars_fragment:Md,alphatest_fragment:Sd,alphatest_pars_fragment:wd,aomap_fragment:Ad,aomap_pars_fragment:Ed,batching_pars_vertex:Td,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:zd,color_pars_vertex:Bd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Vd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:Yd,emissivemap_fragment:qd,emissivemap_pars_fragment:Zd,colorspace_fragment:Kd,colorspace_pars_fragment:Jd,envmap_fragment:$d,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:tp,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_fragment:ap,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:dp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:xp,lights_physical_pars_fragment:yp,lights_fragment_begin:_p,lights_fragment_maps:bp,lights_fragment_end:vp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ap,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Cp,map_particle_pars_fragment:Rp,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Ip,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Np,morphtarget_vertex:kp,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:zp,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:Yp,packing:qp,premultiplied_alpha_fragment:Zp,project_vertex:Kp,dithering_fragment:Jp,dithering_pars_fragment:$p,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:f0,transmission_pars_fragment:d0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:y0,background_frag:_0,backgroundCube_vert:b0,backgroundCube_frag:v0,cube_vert:M0,cube_frag:S0,depth_vert:w0,depth_frag:A0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:k0,meshmatcap_vert:U0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:z0,meshphong_vert:B0,meshphong_frag:H0,meshphysical_vert:G0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:Y0,points_frag:q0,shadow_vert:Z0,shadow_frag:K0,sprite_vert:J0,sprite_frag:$0},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},cn={basic:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ht([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ht([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ht([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ht([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ht([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ht([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ht([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ht([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ht([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ht([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ht([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};cn.physical={uniforms:Ht([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var ar={r:0,b:0,g:0};function j0(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(m,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Qr)?(h===void 0&&(h=new Be(new ke(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:qi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=rt.getTransfer(y.colorSpace)!==ct,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Be(new bt(2,2),new Rn({name:"BackgroundMaterial",uniforms:qi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=rt.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,d){m.getRGB(ar,Nh(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Q0(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(I,N,W,J,ne){let z=!1;if(o){let ee=x(J,W,N);c!==ee&&(c=ee,p(c.object)),z=d(I,J,W,ne),z&&_(I,J,W,ne)}else{let ee=N.wireframe===!0;(c.geometry!==J.id||c.program!==W.id||c.wireframe!==ee)&&(c.geometry=J.id,c.program=W.id,c.wireframe=ee,z=!0)}ne!==null&&t.update(ne,i.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,L(I,N,W,J),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ne).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,N,W){let J=W.wireframe===!0,ne=a[I.id];ne===void 0&&(ne={},a[I.id]=ne);let z=ne[N.id];z===void 0&&(z={},ne[N.id]=z);let ee=z[J];return ee===void 0&&(ee=m(f()),z[J]=ee),ee}function m(I){let N=[],W=[],J=[];for(let ne=0;ne<s;ne++)N[ne]=0,W[ne]=0,J[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:J,object:I,attributes:{},index:null}}function d(I,N,W,J){let ne=c.attributes,z=N.attributes,ee=0,F=W.getAttributes();for(let j in F)if(F[j].location>=0){let V=ne[j],pe=z[j];if(pe===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),V===void 0||V.attribute!==pe||pe&&V.data!==pe.data)return!0;ee++}return c.attributesNum!==ee||c.index!==J}function _(I,N,W,J){let ne={},z=N.attributes,ee=0,F=W.getAttributes();for(let j in F)if(F[j].location>=0){let V=z[j];V===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));let pe={};pe.attribute=V,V&&V.data&&(pe.data=V.data),ne[j]=pe,ee++}c.attributes=ne,c.attributesNum=ee,c.index=J}function y(){let I=c.newAttributes;for(let N=0,W=I.length;N<W;N++)I[N]=0}function b(I){E(I,0)}function E(I,N){let W=c.newAttributes,J=c.enabledAttributes,ne=c.attributeDivisors;W[I]=1,J[I]===0&&(i.enableVertexAttribArray(I),J[I]=1),ne[I]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,N),ne[I]=N)}function w(){let I=c.newAttributes,N=c.enabledAttributes;for(let W=0,J=N.length;W<J;W++)N[W]!==I[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function T(I,N,W,J,ne,z,ee){ee===!0?i.vertexAttribIPointer(I,N,W,ne,z):i.vertexAttribPointer(I,N,W,J,ne,z)}function L(I,N,W,J){if(n.isWebGL2===!1&&(I.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ne=J.attributes,z=W.getAttributes(),ee=N.defaultAttributeValues;for(let F in z){let j=z[F];if(j.location>=0){let X=ne[F];if(X===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let V=X.normalized,pe=X.itemSize,ve=t.get(X);if(ve===void 0)continue;let de=ve.buffer,Le=ve.type,Ie=ve.bytesPerElement,Te=n.isWebGL2===!0&&(Le===i.INT||Le===i.UNSIGNED_INT||X.gpuType===Mh);if(X.isInterleavedBufferAttribute){let Oe=X.data,D=Oe.stride,_e=X.offset;if(Oe.isInstancedInterleavedBuffer){for(let oe=0;oe<j.locationSize;oe++)E(j.location+oe,Oe.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let oe=0;oe<j.locationSize;oe++)b(j.location+oe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let oe=0;oe<j.locationSize;oe++)T(j.location+oe,pe/j.locationSize,Le,V,D*Ie,(_e+pe/j.locationSize*oe)*Ie,Te)}else{if(X.isInstancedBufferAttribute){for(let Oe=0;Oe<j.locationSize;Oe++)E(j.location+Oe,X.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Oe=0;Oe<j.locationSize;Oe++)b(j.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Oe=0;Oe<j.locationSize;Oe++)T(j.location+Oe,pe/j.locationSize,Le,V,pe*Ie,pe/j.locationSize*Oe*Ie,Te)}}else if(ee!==void 0){let V=ee[F];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(j.location,V);break;case 3:i.vertexAttrib3fv(j.location,V);break;case 4:i.vertexAttrib4fv(j.location,V);break;default:i.vertexAttrib1fv(j.location,V)}}}}w()}function v(){k();for(let I in a){let N=a[I];for(let W in N){let J=N[W];for(let ne in J)g(J[ne].object),delete J[ne];delete N[W]}delete a[I]}}function S(I){if(a[I.id]===void 0)return;let N=a[I.id];for(let W in N){let J=N[W];for(let ne in J)g(J[ne].object),delete J[ne];delete N[W]}delete a[I.id]}function U(I){for(let N in a){let W=a[N];if(W[I.id]===void 0)continue;let J=W[I.id];for(let ne in J)g(J[ne].object),delete J[ne];delete W[I.id]}}function k(){ie(),h=!0,c!==l&&(c=l,p(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:ie,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:b,disableUnusedAttributes:w}}function em(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null)return;p[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function tm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||e.has("OES_texture_float"),E=y&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:E,maxSamples:w}}function nm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,b=d.clippingState||null;l.value=b,b=h(g,f,y,p);for(let E=0;E!==y;++E)b[E]=t[E];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function im(i){let e=new WeakMap;function t(o,a){return a===la?o.mapping=Vi:a===ca&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===la||a===ca)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ya(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ur=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ui=4,Bc=[.125,.215,.35,.446,.526,.582],Fi=20,Jo=new Ur,Hc=new Ue,$o=null,jo=0,Qo=0,Qn=(1+Math.sqrt(5))/2,Pi=1/Qn,Gc=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Qn,Pi),new O(0,Qn,-Pi),new O(Pi,0,Qn),new O(-Pi,0,Qn),new O(Qn,Pi,0),new O(-Qn,Pi,0)],Fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){$o=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($o,jo,Qo),e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$o=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:vs,format:sn,colorSpace:An,depthBuffer:!1},s=Vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,e,t)}return s}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,n,s){let a=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Hc),h.toneMapping=On,h.autoClear=!1;let p=new tt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new Be(new ke,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Hc),x=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;lr(s,_*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;lr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Jo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gc[(s-1)%Gc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,u=new Be(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Fi;m>Fi;let d=[],_=0;for(let T=0;T<Fi;++T){let L=T/x,v=Math.exp(-L*L/2);d.push(v),T===0?_+=v:T<m&&(_+=2*v)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],E=3*b*(s>y-Ui?s-y+Ui:0),w=4*(this._cubeSize-b);lr(t,E,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Jo)}};function sm(i){let e=[],t=[],n=[],s=i,r=i-Ui+1+Bc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ui?l=Bc[o-i+Ui-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,L=w>2?0:-1,v=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];_.set(v,x*g*w),y.set(f,m*g*w);let S=[w,w,w,w,w,w];b.set(S,d*g*w)}let E=new ot;E.setAttribute("position",new Ke(_,x)),E.setAttribute("uv",new Ke(y,m)),E.setAttribute("faceIndex",new Ke(b,d)),e.push(E),s>Ui&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vc(i,e,t){let n=new En(i,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rm(i,e,t){let n=new Float32Array(Fi),s=new O(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Wc(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Xc(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function om(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===la||l===ca,h=l===Vi||l===Wi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Fr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Fr(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function am(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function lm(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,b=_.length;y<b;y+=3){let E=_[y+0],w=_[y+1],T=_[y+2];f.push(E,w,w,T,T,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,b=_.length/3-1;y<b;y+=3){let E=y+0,w=y+1,T=y+2;f.push(E,w,w,T,T,E)}}else return;let m=new(Lh(f)?Dr:Lr)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cm(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){i.drawElements(r,g,a,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null)return;m[d](r,g,a,p*l,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let d=0;for(let _=0;_<x;_++)d+=g[_];t.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function hm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function um(i,e){return i[0]-e[0]}function fm(i,e){return Math.abs(e[1])-Math.abs(i[1])}function dm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new It,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],L=0;_===!0&&(L=1),y===!0&&(L=2),b===!0&&(L=3);let v=h.attributes.position.count*L,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let U=new Float32Array(v*S*4*g),k=new Rr(U,v,S,g);k.type=Un,k.needsUpdate=!0;let ie=L*4;for(let N=0;N<g;N++){let W=E[N],J=w[N],ne=T[N],z=v*S*4*N;for(let ee=0;ee<W.count;ee++){let F=ee*ie;_===!0&&(o.fromBufferAttribute(W,ee),U[z+F+0]=o.x,U[z+F+1]=o.y,U[z+F+2]=o.z,U[z+F+3]=0),y===!0&&(o.fromBufferAttribute(J,ee),U[z+F+4]=o.x,U[z+F+5]=o.y,U[z+F+6]=o.z,U[z+F+7]=0),b===!0&&(o.fromBufferAttribute(ne,ee),U[z+F+8]=o.x,U[z+F+9]=o.y,U[z+F+10]=o.z,U[z+F+11]=ne.itemSize===4?o.w:1)}}x={count:g,texture:k,size:new Se(v,S)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=f[y]}g.sort(fm);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(um);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=a[y],E=b[0],w=b[1];E!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+y)!==x[E]&&h.setAttribute("morphTarget"+y,x[E]),m&&h.getAttribute("morphNormal"+y)!==m[E]&&h.setAttribute("morphNormal"+y,m[E]),s[y]=w,d+=w):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function pm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Or=class extends jt{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:ii,h!==ii&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ii&&(n=kn),n===void 0&&h===Xi&&(n=ni),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gt,this.minFilter=l!==void 0?l:Gt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uh=new jt,Fh=new Or(1,1);Fh.compareFunction=Ih;var Oh=new Rr,zh=new ga,Bh=new kr,Yc=[],qc=[],Zc=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function Qi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=qc[e];t===void 0&&(t=new Int32Array(e),qc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),Tt(t,n)}}function bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Tt(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Tt(t,n)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Fh:Uh;t.setTexture2D(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zh,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bh,s)}function Dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Oh,s)}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return ym;case 35674:return _m;case 35675:return bm;case 35676:return vm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Am;case 5125:return Em;case 36294:return Tm;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}function km(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){let t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function Fm(i,e){let t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function Om(i,e){let t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function zm(i,e){let t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hm(i,e){let t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gm(i,e){i.uniform1iv(this.addr,e)}function Vm(i,e){i.uniform2iv(this.addr,e)}function Wm(i,e){i.uniform3iv(this.addr,e)}function Xm(i,e){i.uniform4iv(this.addr,e)}function Ym(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Zm(i,e){i.uniform3uiv(this.addr,e)}function Km(i,e){i.uniform4uiv(this.addr,e)}function Jm(i,e,t){let n=this.cache,s=e.length,r=to(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Uh,r[o])}function $m(i,e,t){let n=this.cache,s=e.length,r=to(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zh,r[o])}function jm(i,e,t){let n=this.cache,s=e.length,r=to(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bh,r[o])}function Qm(i,e,t){let n=this.cache,s=e.length,r=to(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Oh,r[o])}function eg(i){switch(i){case 5126:return km;case 35664:return Um;case 35665:return Fm;case 35666:return Om;case 35674:return zm;case 35675:return Bm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return qm;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var _a=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nm(t.type)}},ba=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},va=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ea=/(\w+)(\])?(\[|\.)?/g;function $c(i,e){i.seq.push(e),i.map[e.id]=e}function tg(i,e,t){let n=i.name,s=n.length;for(ea.lastIndex=0;;){let r=ea.exec(n),o=ea.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$c(t,c===void 0?new _a(a,i,e):new ba(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new va(a),$c(t,u)),t=u}}}var Gi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);tg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ng=37297,ig=0;function sg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function rg(i){let e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(i),n;switch(e===t?n="":e===wr&&t===Sr?n="LinearDisplayP3ToLinearSRGB":e===Sr&&t===wr&&(n="LinearSRGBToLinearDisplayP3"),i){case An:case eo:return[n,"LinearTransferOETF"];case et:case tl:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function Qc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sg(i.getShaderSource(e),o)}else return s}function og(i,e){let t=rg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ag(i,e){let t;switch(e){case Ef:t="Linear";break;case Tf:t="Reinhard";break;case Cf:t="OptimizedCineon";break;case Ls:t="ACESFilmic";break;case Pf:t="AgX";break;case Rf:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Oi).join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Oi).join(`
`)}function hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Oi(i){return i!==""}function eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(i){return i.replace(fg,pg)}var dg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function pg(i,e){let t=Ze[e];if(t===void 0){let n=dg.get(e);if(n!==void 0)t=Ze[n];else throw new Error("Can not resolve #include <"+e+">")}return Ma(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(i){return i.replace(mg,gg)}function gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function yg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _g(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wi&&(e="ENVMAP_MODE_REFRACTION"),e}function bg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bh:e="ENVMAP_BLENDING_MULTIPLY";break;case wf:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function vg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xg(t),c=yg(t),h=_g(t),u=bg(t),f=vg(t),p=t.isWebGL2?"":lg(t),g=cg(t),x=hg(r),m=s.createProgram(),d,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Oi).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Oi).join(`
`),_.length>0&&(_+=`
`)):(d=[ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),_=[p,ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Ze.tonemapping_pars_fragment:"",t.toneMapping!==On?ag("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),o=Ma(o),o=eh(o,t),o=th(o,t),a=Ma(a),a=eh(a,t),a=th(a,t),o=nh(o),a=nh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=y+d+o,E=y+_+a,w=jc(s,s.VERTEX_SHADER,b),T=jc(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(k){if(i.debug.checkShaderErrors){let ie=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(T).trim(),W=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,T);else{let ne=Qc(s,w,"vertex"),z=Qc(s,T,"fragment")}else ie!==""||(I===""||N==="")&&(J=!1);J&&(k.diagnostics={runnable:W,programLog:ie,vertexShader:{log:I,prefix:d},fragmentShader:{log:N,prefix:_}})}s.deleteShader(w),s.deleteShader(T),v=new Gi(s,m),S=ug(s,m)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,ng)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var Sg=0,Sa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wa(e),t.set(e,n)),n}},wa=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function wg(i,e,t,n,s,r,o){let a=new Ir,l=new Sa,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,S,U,k,ie){let I=k.fog,N=ie.geometry,W=v.isMeshStandardMaterial?k.environment:null,J=(v.isMeshStandardMaterial?t:e).get(v.envMap||W),ne=J&&J.mapping===Qr?J.image.height:null,z=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),v.precision);let ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,F=ee!==void 0?ee.length:0,j=0;N.morphAttributes.position!==void 0&&(j=1),N.morphAttributes.normal!==void 0&&(j=2),N.morphAttributes.color!==void 0&&(j=3);let X,V,pe,ve;if(z){let At=cn[z];X=At.vertexShader,V=At.fragmentShader}else X=v.vertexShader,V=v.fragmentShader,l.update(v),pe=l.getVertexShaderID(v),ve=l.getFragmentShaderID(v);let de=i.getRenderTarget(),Le=ie.isInstancedMesh===!0,Ie=ie.isBatchedMesh===!0,Te=!!v.map,Oe=!!v.matcap,D=!!J,_e=!!v.aoMap,oe=!!v.lightMap,be=!!v.bumpMap,ae=!!v.normalMap,Ne=!!v.displacementMap,H=!!v.emissiveMap,A=!!v.metalnessMap,M=!!v.roughnessMap,C=v.anisotropy>0,G=v.clearcoat>0,B=v.iridescence>0,$=v.sheen>0,ue=v.transmission>0,xe=C&&!!v.anisotropyMap,ye=G&&!!v.clearcoatMap,me=G&&!!v.clearcoatNormalMap,K=G&&!!v.clearcoatRoughnessMap,he=B&&!!v.iridescenceMap,ge=B&&!!v.iridescenceThicknessMap,Fe=$&&!!v.sheenColorMap,De=$&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,Me=!!v.specularColorMap,Re=!!v.specularIntensityMap,He=ue&&!!v.transmissionMap,$e=ue&&!!v.thicknessMap,Q=!!v.gradientMap,Y=!!v.alphaMap,P=v.alphaTest>0,q=!!v.alphaHash,ce=!!v.extensions,le=!!N.attributes.uv1,Ae=!!N.attributes.uv2,Xe=!!N.attributes.uv3,Ve=On;return v.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ve=i.toneMapping),{isWebGL2:h,shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:V,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ie,instancing:Le,instancingColor:Le&&ie.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:An,map:Te,matcap:Oe,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:ne,aoMap:_e,lightMap:oe,bumpMap:be,normalMap:ae,displacementMap:f&&Ne,emissiveMap:H,normalMapObjectSpace:ae&&v.normalMapType===Gf,normalMapTangentSpace:ae&&v.normalMapType===Ph,metalnessMap:A,roughnessMap:M,anisotropy:C,anisotropyMap:xe,clearcoat:G,clearcoatMap:ye,clearcoatNormalMap:me,clearcoatRoughnessMap:K,iridescence:B,iridescenceMap:he,iridescenceThicknessMap:ge,sheen:$,sheenColorMap:Fe,sheenRoughnessMap:De,specularMap:Ce,specularColorMap:Me,specularIntensityMap:Re,transmission:ue,transmissionMap:He,thicknessMap:$e,gradientMap:Q,opaque:v.transparent===!1&&v.blending===Bi,alphaMap:Y,alphaTest:P,alphaHash:q,combine:v.combine,mapUv:Te&&x(v.map.channel),aoMapUv:_e&&x(v.aoMap.channel),lightMapUv:oe&&x(v.lightMap.channel),bumpMapUv:be&&x(v.bumpMap.channel),normalMapUv:ae&&x(v.normalMap.channel),displacementMapUv:Ne&&x(v.displacementMap.channel),emissiveMapUv:H&&x(v.emissiveMap.channel),metalnessMapUv:A&&x(v.metalnessMap.channel),roughnessMapUv:M&&x(v.roughnessMap.channel),anisotropyMapUv:xe&&x(v.anisotropyMap.channel),clearcoatMapUv:ye&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(v.sheenRoughnessMap.channel),specularMapUv:Ce&&x(v.specularMap.channel),specularColorMapUv:Me&&x(v.specularColorMap.channel),specularIntensityMapUv:Re&&x(v.specularIntensityMap.channel),transmissionMapUv:He&&x(v.transmissionMap.channel),thicknessMapUv:$e&&x(v.thicknessMap.channel),alphaMapUv:Y&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ae||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:le,vertexUv2s:Ae,vertexUv3s:Xe,pointsUvs:ie.isPoints===!0&&!!N.attributes.uv&&(Te||Y),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ie.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kt,flipSided:v.side===zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ce&&v.extensions.derivatives===!0,extensionFragDepth:ce&&v.extensions.fragDepth===!0,extensionDrawBuffers:ce&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ce&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ce&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function d(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)S.push(U),S.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(_(S,v),y(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function y(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let S=g[v.type],U;if(S){let k=cn[S];U=dd.clone(k.uniforms)}else U=v.uniforms;return U}function E(v,S){let U;for(let k=0,ie=c.length;k<ie;k++){let I=c[k];if(I.cacheKey===S){U=I,++U.usedTimes;break}}return U===void 0&&(U=new Mg(i,S,v,r),c.push(U)),U}function w(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:L}}function Ag(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(f||sh),s.length>1&&s.sort(f||sh)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rh,i.set(n,[o])):s>=r.length?(o=new rh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ue};break;case"SpotLight":t={position:new O,direction:new O,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pg=0;function Ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lg(i,e){let t=new Cg,n=Rg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new O);let r=new O,o=new nt,a=new nt;function l(h,u){let f=0,p=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let x=0,m=0,d=0,_=0,y=0,b=0,E=0,w=0,T=0,L=0,v=0;h.sort(Ig);let S=u===!0?Math.PI:1;for(let k=0,ie=h.length;k<ie;k++){let I=h[k],N=I.color,W=I.intensity,J=I.distance,ne=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=N.r*W*S,p+=N.g*W*S,g+=N.b*W*S;else if(I.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(I.sh.coefficients[z],W);v++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity*S),I.castShadow){let ee=I.shadow,F=n.get(I);F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,s.directionalShadow[x]=F,s.directionalShadowMap[x]=ne,s.directionalShadowMatrix[x]=I.shadow.matrix,b++}s.directional[x]=z,x++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(N).multiplyScalar(W*S),z.distance=J,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,s.spot[d]=z;let ee=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,ee.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[d]=ee.matrix,I.castShadow){let F=n.get(I);F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,s.spotShadow[d]=F,s.spotShadowMap[d]=ne,w++}d++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(N).multiplyScalar(W),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),s.rectArea[_]=z,_++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity*S),z.distance=I.distance,z.decay=I.decay,I.castShadow){let ee=I.shadow,F=n.get(I);F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,F.shadowCameraNear=ee.camera.near,F.shadowCameraFar=ee.camera.far,s.pointShadow[m]=F,s.pointShadowMap[m]=ne,s.pointShadowMatrix[m]=I.shadow.matrix,E++}s.point[m]=z,m++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(W*S),z.groundColor.copy(I.groundColor).multiplyScalar(W*S),s.hemi[y]=z,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==_||U.hemiLength!==y||U.numDirectionalShadows!==b||U.numPointShadows!==E||U.numSpotShadows!==w||U.numSpotMaps!==T||U.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=w+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=v,U.directionalLength=x,U.pointLength=m,U.spotLength=d,U.rectAreaLength=_,U.hemiLength=y,U.numDirectionalShadows=b,U.numPointShadows=E,U.numSpotShadows=w,U.numSpotMaps=T,U.numLightProbes=v,s.version=Pg++)}function c(h,u){let f=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let b=h[_];if(b.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(b.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(b.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=s.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function oh(i,e){let t=new Lg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dg(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new oh(i,e),t.set(r,[l])):o>=a.length?(l=new oh(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Aa=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,e,t){let n=new Ms,s=new Se,r=new Se,o=new It,a=new Aa({depthPacking:Hf}),l=new Ea,c={},h=t.maxTextureSize,u={[Bn]:zt,[zt]:Bn,[kt]:kt},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Ng,fragmentShader:kg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let d=this.type;this.render=function(w,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Fn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let ie=d!==bn&&this.type===bn,I=d===bn&&this.type!==bn;for(let N=0,W=w.length;N<W;N++){let J=w[N],ne=J.shadow;if(ne===void 0||ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let z=ne.getFrameExtents();if(s.multiply(z),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,ne.mapSize.y=r.y)),ne.map===null||ie===!0||I===!0){let F=this.type!==bn?{minFilter:Gt,magFilter:Gt}:{};ne.map!==null&&ne.map.dispose(),ne.map=new En(s.x,s.y,F),ne.map.texture.name=J.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();let ee=ne.getViewportCount();for(let F=0;F<ee;F++){let j=ne.getViewport(F);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o),ne.updateMatrices(J,F),n=ne.getFrustum(),b(T,L,ne.camera,J,this.type)}ne.isPointLightShadow!==!0&&this.type===bn&&_(ne,L),ne.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,U)};function _(w,T){let L=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,L,p,x,null)}function y(w,T,L,v){let S=null,U=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)S=U;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=S.uuid,ie=T.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let N=I[ie];N===void 0&&(N=S.clone(),I[ie]=N,T.addEventListener("dispose",E)),S=N}if(S.visible=T.visible,S.wireframe=T.wireframe,v===bn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=i.properties.get(S);k.light=L}return S}function b(w,T,L,v,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let ie=e.update(w),I=w.material;if(Array.isArray(I)){let N=ie.groups;for(let W=0,J=N.length;W<J;W++){let ne=N[W],z=I[ne.materialIndex];if(z&&z.visible){let ee=y(w,z,v,S);w.onBeforeShadow(i,w,T,L,ie,ee,ne),i.renderBufferDirect(L,null,ie,ee,w,ne),w.onAfterShadow(i,w,T,L,ie,ee,ne)}}}else if(I.visible){let N=y(w,I,v,S);w.onBeforeShadow(i,w,T,L,ie,N,null),i.renderBufferDirect(L,null,ie,N,w,null),w.onAfterShadow(i,w,T,L,ie,N,null)}}let k=w.children;for(let ie=0,I=k.length;ie<I;ie++)b(k[ie],T,L,v,S)}function E(w){w.target.removeEventListener("dispose",E);for(let L in c){let v=c[L],S=w.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function Fg(i,e,t){let n=t.isWebGL2;function s(){let P=!1,q=new It,ce=null,le=new It(0,0,0,0);return{setMask:function(Ae){ce!==Ae&&!P&&(i.colorMask(Ae,Ae,Ae,Ae),ce=Ae)},setLocked:function(Ae){P=Ae},setClear:function(Ae,Xe,Ve,mt,At){At===!0&&(Ae*=mt,Xe*=mt,Ve*=mt),q.set(Ae,Xe,Ve,mt),le.equals(q)===!1&&(i.clearColor(Ae,Xe,Ve,mt),le.copy(q))},reset:function(){P=!1,ce=null,le.set(-1,0,0,0)}}}function r(){let P=!1,q=null,ce=null,le=null;return{setTest:function(Ae){Ae?Ie(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Ae){q!==Ae&&!P&&(i.depthMask(Ae),q=Ae)},setFunc:function(Ae){if(ce!==Ae){switch(Ae){case xf:i.depthFunc(i.NEVER);break;case yf:i.depthFunc(i.ALWAYS);break;case _f:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case bf:i.depthFunc(i.EQUAL);break;case vf:i.depthFunc(i.GEQUAL);break;case Mf:i.depthFunc(i.GREATER);break;case Sf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ae}},setLocked:function(Ae){P=Ae},setClear:function(Ae){le!==Ae&&(i.clearDepth(Ae),le=Ae)},reset:function(){P=!1,q=null,ce=null,le=null}}}function o(){let P=!1,q=null,ce=null,le=null,Ae=null,Xe=null,Ve=null,mt=null,At=null;return{setTest:function(it){P||(it?Ie(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(it){q!==it&&!P&&(i.stencilMask(it),q=it)},setFunc:function(it,yt,ln){(ce!==it||le!==yt||Ae!==ln)&&(i.stencilFunc(it,yt,ln),ce=it,le=yt,Ae=ln)},setOp:function(it,yt,ln){(Xe!==it||Ve!==yt||mt!==ln)&&(i.stencilOp(it,yt,ln),Xe=it,Ve=yt,mt=ln)},setLocked:function(it){P=it},setClear:function(it){At!==it&&(i.clearStencil(it),At=it)},reset:function(){P=!1,q=null,ce=null,le=null,Ae=null,Xe=null,Ve=null,mt=null,At=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,b=null,E=null,w=null,T=null,L=null,v=new Ue(0,0,0),S=0,U=!1,k=null,ie=null,I=null,N=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,z=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(ee)[1]),ne=z>=1):ee.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),ne=z>=2);let F=null,j={},X=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),pe=new It().fromArray(X),ve=new It().fromArray(V);function de(P,q,ce,le){let Ae=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(P,Xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ce;Ve++)n&&(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)?i.texImage3D(q,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(q+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Xe}let Le={};Le[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Le[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ie(i.DEPTH_TEST),l.setFunc(_r),H(!1),A(Hl),Ie(i.CULL_FACE),ae(Fn);function Ie(P){f[P]!==!0&&(i.enable(P),f[P]=!0)}function Te(P){f[P]!==!1&&(i.disable(P),f[P]=!1)}function Oe(P,q){return p[P]!==q?(i.bindFramebuffer(P,q),p[P]=q,n&&(P===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=q),P===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=q)),!0):!1}function D(P,q){let ce=x,le=!1;if(P)if(ce=g.get(q),ce===void 0&&(ce=[],g.set(q,ce)),P.isWebGLMultipleRenderTargets){let Ae=P.texture;if(ce.length!==Ae.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,Ve=Ae.length;Xe<Ve;Xe++)ce[Xe]=i.COLOR_ATTACHMENT0+Xe;ce.length=Ae.length,le=!0}}else ce[0]!==i.COLOR_ATTACHMENT0&&(ce[0]=i.COLOR_ATTACHMENT0,le=!0);else ce[0]!==i.BACK&&(ce[0]=i.BACK,le=!0);le&&(t.isWebGL2?i.drawBuffers(ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ce))}function _e(P){return m!==P?(i.useProgram(P),m=P,!0):!1}let oe={[ei]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};if(n)oe[Wl]=i.MIN,oe[Xl]=i.MAX;else{let P=e.get("EXT_blend_minmax");P!==null&&(oe[Wl]=P.MIN_EXT,oe[Xl]=P.MAX_EXT)}let be={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(P,q,ce,le,Ae,Xe,Ve,mt,At,it){if(P===Fn){d===!0&&(Te(i.BLEND),d=!1);return}if(d===!1&&(Ie(i.BLEND),d=!0),P!==ef){if(P!==_||it!==U){if((y!==ei||w!==ei)&&(i.blendEquation(i.FUNC_ADD),y=ei,w=ei),it)switch(P){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mt:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(P){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}b=null,E=null,T=null,L=null,v.set(0,0,0),S=0,_=P,U=it}return}Ae=Ae||q,Xe=Xe||ce,Ve=Ve||le,(q!==y||Ae!==w)&&(i.blendEquationSeparate(oe[q],oe[Ae]),y=q,w=Ae),(ce!==b||le!==E||Xe!==T||Ve!==L)&&(i.blendFuncSeparate(be[ce],be[le],be[Xe],be[Ve]),b=ce,E=le,T=Xe,L=Ve),(mt.equals(v)===!1||At!==S)&&(i.blendColor(mt.r,mt.g,mt.b,At),v.copy(mt),S=At),_=P,U=!1}function Ne(P,q){P.side===kt?Te(i.CULL_FACE):Ie(i.CULL_FACE);let ce=P.side===zt;q&&(ce=!ce),H(ce),P.blending===Bi&&P.transparent===!1?ae(Fn):ae(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),a.setMask(P.colorWrite);let le=P.stencilWrite;c.setTest(le),le&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),C(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(P){k!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),k=P)}function A(P){P!==ju?(Ie(i.CULL_FACE),P!==ie&&(P===Hl?i.cullFace(i.BACK):P===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),ie=P}function M(P){P!==I&&(ne&&i.lineWidth(P),I=P)}function C(P,q,ce){P?(Ie(i.POLYGON_OFFSET_FILL),(N!==q||W!==ce)&&(i.polygonOffset(q,ce),N=q,W=ce)):Te(i.POLYGON_OFFSET_FILL)}function G(P){P?Ie(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function B(P){P===void 0&&(P=i.TEXTURE0+J-1),F!==P&&(i.activeTexture(P),F=P)}function $(P,q,ce){ce===void 0&&(F===null?ce=i.TEXTURE0+J-1:ce=F);let le=j[ce];le===void 0&&(le={type:void 0,texture:void 0},j[ce]=le),(le.type!==P||le.texture!==q)&&(F!==ce&&(i.activeTexture(ce),F=ce),i.bindTexture(P,q||Le[P]),le.type=P,le.texture=q)}function ue(){let P=j[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xe(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function me(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function K(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Fe(){try{i.texStorage2D.apply(i,arguments)}catch{}}function De(){try{i.texStorage3D.apply(i,arguments)}catch{}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch{}}function Me(){try{i.texImage3D.apply(i,arguments)}catch{}}function Re(P){pe.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),pe.copy(P))}function He(P){ve.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ve.copy(P))}function $e(P,q){let ce=u.get(q);ce===void 0&&(ce=new WeakMap,u.set(q,ce));let le=ce.get(P);le===void 0&&(le=i.getUniformBlockIndex(q,P.name),ce.set(P,le))}function Q(P,q){let le=u.get(q).get(P);h.get(q)!==le&&(i.uniformBlockBinding(q,le,P.__bindingPointIndex),h.set(q,le))}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},F=null,j={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,b=null,E=null,w=null,T=null,L=null,v=new Ue(0,0,0),S=0,U=!1,k=null,ie=null,I=null,N=null,W=null,pe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ie,disable:Te,bindFramebuffer:Oe,drawBuffers:D,useProgram:_e,setBlending:ae,setMaterial:Ne,setFlipSided:H,setCullFace:A,setLineWidth:M,setPolygonOffset:C,setScissorTest:G,activeTexture:B,bindTexture:$,unbindTexture:ue,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:Ce,texImage3D:Me,updateUBOMapping:$e,uniformBlockBinding:Q,texStorage2D:Fe,texStorage3D:De,texSubImage2D:me,texSubImage3D:K,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Re,viewport:He,reset:Y}}function Og(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Er("canvas")}function x(A,M,C,G){let B=1;if((A.width>G||A.height>G)&&(B=G/Math.max(A.width,A.height)),B<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let $=M?pa:Math.floor,ue=$(B*A.width),xe=$(B*A.height);u===void 0&&(u=g(ue,xe));let ye=C?g(ue,xe):u;return ye.width=ue,ye.height=xe,ye.getContext("2d").drawImage(A,0,0,ue,xe),ye}else return"data"in A,A;return A}function m(A){return Sc(A.width)&&Sc(A.height)}function d(A){return a?!1:A.wrapS!==Vt||A.wrapT!==Vt||A.minFilter!==Gt&&A.minFilter!==Jt}function _(A,M){return A.generateMipmaps&&M&&A.minFilter!==Gt&&A.minFilter!==Jt}function y(A){i.generateMipmap(A)}function b(A,M,C,G,B=!1){if(a===!1)return M;if(A!==null&&i[A]!==void 0)return i[A];let $=M;if(M===i.RED&&(C===i.FLOAT&&($=i.R32F),C===i.HALF_FLOAT&&($=i.R16F),C===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&($=i.R8UI),C===i.UNSIGNED_SHORT&&($=i.R16UI),C===i.UNSIGNED_INT&&($=i.R32UI),C===i.BYTE&&($=i.R8I),C===i.SHORT&&($=i.R16I),C===i.INT&&($=i.R32I)),M===i.RG&&(C===i.FLOAT&&($=i.RG32F),C===i.HALF_FLOAT&&($=i.RG16F),C===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RGBA){let ue=B?Mr:rt.getTransfer(G);C===i.FLOAT&&($=i.RGBA32F),C===i.HALF_FLOAT&&($=i.RGBA16F),C===i.UNSIGNED_BYTE&&($=ue===ct?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function E(A,M,C){return _(A,C)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==Jt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){return A===Gt||A===Yl||A===wo?i.NEAREST:i.LINEAR}function T(A){let M=A.target;M.removeEventListener("dispose",T),v(M),M.isVideoTexture&&h.delete(M)}function L(A){let M=A.target;M.removeEventListener("dispose",L),U(M)}function v(A){let M=n.get(A);if(M.__webglInit===void 0)return;let C=A.source,G=f.get(C);if(G){let B=G[M.__cacheKey];B.usedTimes--,B.usedTimes===0&&S(A),Object.keys(G).length===0&&f.delete(C)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let C=A.source,G=f.get(C);delete G[M.__cacheKey],o.memory.textures--}function U(A){let M=A.texture,C=n.get(A),G=n.get(M);if(G.__webglTexture!==void 0&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(C.__webglFramebuffer[B]))for(let $=0;$<C.__webglFramebuffer[B].length;$++)i.deleteFramebuffer(C.__webglFramebuffer[B][$]);else i.deleteFramebuffer(C.__webglFramebuffer[B]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[B])}else{if(Array.isArray(C.__webglFramebuffer))for(let B=0;B<C.__webglFramebuffer.length;B++)i.deleteFramebuffer(C.__webglFramebuffer[B]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let B=0;B<C.__webglColorRenderbuffer.length;B++)C.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[B]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let B=0,$=M.length;B<$;B++){let ue=n.get(M[B]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(M[B])}n.remove(M),n.remove(A)}let k=0;function ie(){k=0}function I(){let A=k;return A>=s.maxTextures,k+=1,A}function N(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){let C=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.version>0&&C.__version!==A.version){let G=A.image;if(G!==null){if(G.complete!==!1){pe(C,A,M);return}}}t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+M)}function J(A,M){let C=n.get(A);if(A.version>0&&C.__version!==A.version){pe(C,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+M)}function ne(A,M){let C=n.get(A);if(A.version>0&&C.__version!==A.version){pe(C,A,M);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+M)}function z(A,M){let C=n.get(A);if(A.version>0&&C.__version!==A.version){ve(C,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+M)}let ee={[Hn]:i.REPEAT,[Vt]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},F={[Gt]:i.NEAREST,[Yl]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[If]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},j={[Vf]:i.NEVER,[Kf]:i.ALWAYS,[Wf]:i.LESS,[Ih]:i.LEQUAL,[Xf]:i.EQUAL,[Zf]:i.GEQUAL,[Yf]:i.GREATER,[qf]:i.NOTEQUAL};function X(A,M,C){if(C?(i.texParameteri(A,i.TEXTURE_WRAP_S,ee[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ee[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ee[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,F[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,F[M.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),M.wrapS!==Vt||M.wrapT,i.texParameteri(A,i.TEXTURE_MAG_FILTER,w(M.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==Gt&&M.minFilter),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,j[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Gt||M.minFilter!==wo&&M.minFilter!==bs||M.type===Un&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===vs&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function V(A,M){let C=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let G=M.source,B=f.get(G);B===void 0&&(B={},f.set(G,B));let $=N(M);if($!==A.__cacheKey){B[$]===void 0&&(B[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),B[$].usedTimes++;let ue=B[A.__cacheKey];ue!==void 0&&(B[A.__cacheKey].usedTimes--,ue.usedTimes===0&&S(M)),A.__cacheKey=$,A.__webglTexture=B[$].texture}return C}function pe(A,M,C){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);let B=V(A,M),$=M.source;t.bindTexture(G,A.__webglTexture,i.TEXTURE0+C);let ue=n.get($);if($.version!==ue.__version||B===!0){t.activeTexture(i.TEXTURE0+C);let xe=rt.getPrimaries(rt.workingColorSpace),ye=M.colorSpace===$t?null:rt.getPrimaries(M.colorSpace),me=M.colorSpace===$t||xe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let K=d(M)&&m(M.image)===!1,he=x(M.image,K,!1,s.maxTextureSize);he=H(M,he);let ge=m(he)||a,Fe=r.convert(M.format,M.colorSpace),De=r.convert(M.type),Ce=b(M.internalFormat,Fe,De,M.colorSpace,M.isVideoTexture);X(G,M,ge);let Me,Re=M.mipmaps,He=a&&M.isVideoTexture!==!0&&Ce!==Ch,$e=ue.__version===void 0||B===!0,Q=E(M,he,ge);if(M.isDepthTexture)Ce=i.DEPTH_COMPONENT,a?M.type===Un?Ce=i.DEPTH_COMPONENT32F:M.type===kn?Ce=i.DEPTH_COMPONENT24:M.type===ni?Ce=i.DEPTH24_STENCIL8:Ce=i.DEPTH_COMPONENT16:M.type,M.format===ii&&Ce===i.DEPTH_COMPONENT&&M.type!==el&&M.type!==kn&&(M.type=kn,De=r.convert(M.type)),M.format===Xi&&Ce===i.DEPTH_COMPONENT&&(Ce=i.DEPTH_STENCIL,M.type!==ni&&(M.type=ni,De=r.convert(M.type))),$e&&(He?t.texStorage2D(i.TEXTURE_2D,1,Ce,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ce,he.width,he.height,0,Fe,De,null));else if(M.isDataTexture)if(Re.length>0&&ge){He&&$e&&t.texStorage2D(i.TEXTURE_2D,Q,Ce,Re[0].width,Re[0].height);for(let Y=0,P=Re.length;Y<P;Y++)Me=Re[Y],He?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Me.width,Me.height,Fe,De,Me.data):t.texImage2D(i.TEXTURE_2D,Y,Ce,Me.width,Me.height,0,Fe,De,Me.data);M.generateMipmaps=!1}else He?($e&&t.texStorage2D(i.TEXTURE_2D,Q,Ce,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Fe,De,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,he.width,he.height,0,Fe,De,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,Ce,Re[0].width,Re[0].height,he.depth);for(let Y=0,P=Re.length;Y<P;Y++)Me=Re[Y],M.format!==sn?Fe!==null&&(He?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,he.depth,Fe,Me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ce,Me.width,Me.height,he.depth,0,Me.data,0,0)):He?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,he.depth,Fe,De,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ce,Me.width,Me.height,he.depth,0,Fe,De,Me.data)}else{He&&$e&&t.texStorage2D(i.TEXTURE_2D,Q,Ce,Re[0].width,Re[0].height);for(let Y=0,P=Re.length;Y<P;Y++)Me=Re[Y],M.format!==sn?Fe!==null&&(He?t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Me.width,Me.height,Fe,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Ce,Me.width,Me.height,0,Me.data)):He?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Me.width,Me.height,Fe,De,Me.data):t.texImage2D(i.TEXTURE_2D,Y,Ce,Me.width,Me.height,0,Fe,De,Me.data)}else if(M.isDataArrayTexture)He?($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,Ce,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Fe,De,he.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,he.width,he.height,he.depth,0,Fe,De,he.data);else if(M.isData3DTexture)He?($e&&t.texStorage3D(i.TEXTURE_3D,Q,Ce,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Fe,De,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,he.width,he.height,he.depth,0,Fe,De,he.data);else if(M.isFramebufferTexture){if($e)if(He)t.texStorage2D(i.TEXTURE_2D,Q,Ce,he.width,he.height);else{let Y=he.width,P=he.height;for(let q=0;q<Q;q++)t.texImage2D(i.TEXTURE_2D,q,Ce,Y,P,0,Fe,De,null),Y>>=1,P>>=1}}else if(Re.length>0&&ge){He&&$e&&t.texStorage2D(i.TEXTURE_2D,Q,Ce,Re[0].width,Re[0].height);for(let Y=0,P=Re.length;Y<P;Y++)Me=Re[Y],He?t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Fe,De,Me):t.texImage2D(i.TEXTURE_2D,Y,Ce,Fe,De,Me);M.generateMipmaps=!1}else He?($e&&t.texStorage2D(i.TEXTURE_2D,Q,Ce,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,De,he)):t.texImage2D(i.TEXTURE_2D,0,Ce,Fe,De,he);_(M,ge)&&y(G),ue.__version=$.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,C){if(M.image.length!==6)return;let G=V(A,M),B=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+C);let $=n.get(B);if(B.version!==$.__version||G===!0){t.activeTexture(i.TEXTURE0+C);let ue=rt.getPrimaries(rt.workingColorSpace),xe=M.colorSpace===$t?null:rt.getPrimaries(M.colorSpace),ye=M.colorSpace===$t||ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,K=M.image[0]&&M.image[0].isDataTexture,he=[];for(let Y=0;Y<6;Y++)!me&&!K?he[Y]=x(M.image[Y],!1,!0,s.maxCubemapSize):he[Y]=K?M.image[Y].image:M.image[Y],he[Y]=H(M,he[Y]);let ge=he[0],Fe=m(ge)||a,De=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),Me=b(M.internalFormat,De,Ce,M.colorSpace),Re=a&&M.isVideoTexture!==!0,He=$.__version===void 0||G===!0,$e=E(M,ge,Fe);X(i.TEXTURE_CUBE_MAP,M,Fe);let Q;if(me){Re&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Me,ge.width,ge.height);for(let Y=0;Y<6;Y++){Q=he[Y].mipmaps;for(let P=0;P<Q.length;P++){let q=Q[P];M.format!==sn?De!==null&&(Re?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P,0,0,q.width,q.height,De,q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P,Me,q.width,q.height,0,q.data)):Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P,0,0,q.width,q.height,De,Ce,q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P,Me,q.width,q.height,0,De,Ce,q.data)}}}else{Q=M.mipmaps,Re&&He&&(Q.length>0&&$e++,t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Me,he[0].width,he[0].height));for(let Y=0;Y<6;Y++)if(K){Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,he[Y].width,he[Y].height,De,Ce,he[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Me,he[Y].width,he[Y].height,0,De,Ce,he[Y].data);for(let P=0;P<Q.length;P++){let ce=Q[P].image[Y].image;Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P+1,0,0,ce.width,ce.height,De,Ce,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P+1,Me,ce.width,ce.height,0,De,Ce,ce.data)}}else{Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,De,Ce,he[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Me,De,Ce,he[Y]);for(let P=0;P<Q.length;P++){let q=Q[P];Re?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P+1,0,0,De,Ce,q.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,P+1,Me,De,Ce,q.image[Y])}}}_(M,Fe)&&y(i.TEXTURE_CUBE_MAP),$.__version=B.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function de(A,M,C,G,B,$){let ue=r.convert(C.format,C.colorSpace),xe=r.convert(C.type),ye=b(C.internalFormat,ue,xe,C.colorSpace);if(!n.get(M).__hasExternalTextures){let K=Math.max(1,M.width>>$),he=Math.max(1,M.height>>$);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,$,ye,K,he,M.depth,0,ue,xe,null):t.texImage2D(B,$,ye,K,he,0,ue,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ae(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,B,n.get(C).__webglTexture,0,be(M)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,B,n.get(C).__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(A,M,C){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let G=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(C||ae(M)){let B=M.depthTexture;B&&B.isDepthTexture&&(B.type===Un?G=i.DEPTH_COMPONENT32F:B.type===kn&&(G=i.DEPTH_COMPONENT24));let $=be(M);ae(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,G,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,$,G,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,G,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let G=be(M);C&&ae(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,i.DEPTH24_STENCIL8,M.width,M.height):ae(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let G=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let B=0;B<G.length;B++){let $=G[B],ue=r.convert($.format,$.colorSpace),xe=r.convert($.type),ye=b($.internalFormat,ue,xe,$.colorSpace),me=be(M);C&&ae(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ye,M.width,M.height):ae(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ye,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ye,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let G=n.get(M.depthTexture).__webglTexture,B=be(M);if(M.depthTexture.format===ii)ae(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(M.depthTexture.format===Xi)ae(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function Te(A){let M=n.get(A),C=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,A)}else if(C){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]=i.createRenderbuffer(),Le(M.__webglDepthbuffer[G],A,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Le(M.__webglDepthbuffer,A,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,M,C){let G=n.get(A);M!==void 0&&de(G.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Te(A)}function D(A){let M=A.texture,C=n.get(A),G=n.get(M);A.addEventListener("dispose",L),A.isWebGLMultipleRenderTargets!==!0&&(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,o.memory.textures++);let B=A.isWebGLCubeRenderTarget===!0,$=A.isWebGLMultipleRenderTargets===!0,ue=m(A)||a;if(B){C.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(a&&M.mipmaps&&M.mipmaps.length>0){C.__webglFramebuffer[xe]=[];for(let ye=0;ye<M.mipmaps.length;ye++)C.__webglFramebuffer[xe][ye]=i.createFramebuffer()}else C.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){C.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)C.__webglFramebuffer[xe]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if($&&s.drawBuffers){let xe=A.texture;for(let ye=0,me=xe.length;ye<me;ye++){let K=n.get(xe[ye]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&A.samples>0&&ae(A)===!1){let xe=$?M:[M];C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let ye=0;ye<xe.length;ye++){let me=xe[ye];C.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[ye]);let K=r.convert(me.format,me.colorSpace),he=r.convert(me.type),ge=b(me.internalFormat,K,he,me.colorSpace,A.isXRRenderTarget===!0),Fe=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,C.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(C.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),X(i.TEXTURE_CUBE_MAP,M,ue);for(let xe=0;xe<6;xe++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)de(C.__webglFramebuffer[xe][ye],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ye);else de(C.__webglFramebuffer[xe],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);_(M,ue)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){let xe=A.texture;for(let ye=0,me=xe.length;ye<me;ye++){let K=xe[ye],he=n.get(K);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),X(i.TEXTURE_2D,K,ue),de(C.__webglFramebuffer,A,K,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),_(K,ue)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&a&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,G.__webglTexture),X(xe,M,ue),a&&M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)de(C.__webglFramebuffer[ye],A,M,i.COLOR_ATTACHMENT0,xe,ye);else de(C.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,xe,0);_(M,ue)&&y(xe),t.unbindTexture()}A.depthBuffer&&Te(A)}function _e(A){let M=m(A)||a,C=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let G=0,B=C.length;G<B;G++){let $=C[G];if(_($,M)){let ue=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xe=n.get($).__webglTexture;t.bindTexture(ue,xe),y(ue),t.unbindTexture()}}}function oe(A){if(a&&A.samples>0&&ae(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],C=A.width,G=A.height,B=i.COLOR_BUFFER_BIT,$=[],ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(A),ye=A.isWebGLMultipleRenderTargets===!0;if(ye)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<M.length;me++){$.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&$.push(ue);let K=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(K===!1&&(A.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),ye&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]),K===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ue]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ue])),ye){let he=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,C,G,0,0,C,G,B,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let K=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function be(A){return Math.min(s.maxSamples,A.samples)}function ae(A){let M=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function H(A,M){let C=A.colorSpace,G=A.format,B=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===fa||C!==An&&C!==$t&&rt.getTransfer(C)===ct&&a===!1&&(e.has("EXT_sRGB")===!0&&G===sn?(A.format=fa,A.minFilter=Jt,A.generateMipmaps=!1):M=Tr.sRGBToLinear(M)),M}this.allocateTextureUnit=I,this.resetTextureUnits=ie,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=ne,this.setTextureCube=z,this.rebindTextures=Oe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ae}function zg(i,e,t){let n=t.isWebGL2;function s(r,o=$t){let a,l=rt.getTransfer(o);if(r===zn)return i.UNSIGNED_BYTE;if(r===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Lf)return i.BYTE;if(r===Df)return i.SHORT;if(r===el)return i.UNSIGNED_SHORT;if(r===Mh)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Un)return i.FLOAT;if(r===vs)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Nf)return i.ALPHA;if(r===sn)return i.RGBA;if(r===kf)return i.LUMINANCE;if(r===Uf)return i.LUMINANCE_ALPHA;if(r===ii)return i.DEPTH_COMPONENT;if(r===Xi)return i.DEPTH_STENCIL;if(r===fa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ff)return i.RED;if(r===Ah)return i.RED_INTEGER;if(r===Of)return i.RG;if(r===Eh)return i.RG_INTEGER;if(r===Th)return i.RGBA_INTEGER;if(r===Ao||r===Eo||r===To||r===Co)if(l===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ao)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ao)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Eo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Co)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ql||r===Zl||r===Kl||r===Jl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ql)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ch)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$l||r===jl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===$l)return l===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===jl)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ql||r===ec||r===tc||r===nc||r===ic||r===sc||r===rc||r===oc||r===ac||r===lc||r===cc||r===hc||r===uc||r===fc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ql)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ec)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===tc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===nc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ic)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===sc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===rc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ac)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===fc)return l===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ro||r===dc||r===pc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ro)return l===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===pc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zf||r===mc||r===gc||r===xc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ro)return a.COMPRESSED_RED_RGTC1_EXT;if(r===mc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===gc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ni?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ta=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ca=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,_=[],y=[],b=new Se,E=null,w=new Nt;w.layers.enable(1),w.viewport=new It;let T=new Nt;T.layers.enable(2),T.viewport=new It;let L=[w,T],v=new Ta;v.layers.enable(1),v.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let V=_[X];return V===void 0&&(V=new gs,_[X]=V),V.getTargetRaySpace()},this.getControllerGrip=function(X){let V=_[X];return V===void 0&&(V=new gs,_[X]=V),V.getGripSpace()},this.getHand=function(X){let V=_[X];return V===void 0&&(V=new gs,_[X]=V),V.getHandSpace()};function k(X){let V=y.indexOf(X.inputSource);if(V===-1)return;let pe=_[V];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||o),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function ie(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",I);for(let X=0;X<_.length;X++){let V=y[X];V!==null&&(y[X]=null,_[X].disconnect(V))}S=null,U=null,e.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting},this.setReferenceSpaceType=function(X){a=X,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new En(p.framebufferWidth,p.framebufferHeight,{format:sn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,pe=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=x.stencil?Xi:ii,pe=x.stencil?ni:kn);let de={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(de),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new En(f.textureWidth,f.textureHeight,{format:sn,type:zn,depthTexture:new Or(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Le=e.properties.get(d);Le.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(X){for(let V=0;V<X.removed.length;V++){let pe=X.removed[V],ve=y.indexOf(pe);ve>=0&&(y[ve]=null,_[ve].disconnect(pe))}for(let V=0;V<X.added.length;V++){let pe=X.added[V],ve=y.indexOf(pe);if(ve===-1){for(let Le=0;Le<_.length;Le++)if(Le>=y.length){y.push(pe),ve=Le;break}else if(y[Le]===null){y[Le]=pe,ve=Le;break}if(ve===-1)break}let de=_[ve];de&&de.connect(pe)}}let N=new O,W=new O;function J(X,V,pe){N.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(pe.matrixWorld);let ve=N.distanceTo(W),de=V.projectionMatrix.elements,Le=pe.projectionMatrix.elements,Ie=de[14]/(de[10]-1),Te=de[14]/(de[10]+1),Oe=(de[9]+1)/de[5],D=(de[9]-1)/de[5],_e=(de[8]-1)/de[0],oe=(Le[8]+1)/Le[0],be=Ie*_e,ae=Ie*oe,Ne=ve/(-_e+oe),H=Ne*-_e;V.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(H),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let A=Ie+Ne,M=Te+Ne,C=be-H,G=ae+(ve-H),B=Oe*Te/M*A,$=D*Te/M*A;X.projectionMatrix.makePerspective(C,G,B,$,A,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function ne(X,V){V===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(V.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;v.near=T.near=w.near=X.near,v.far=T.far=w.far=X.far,(S!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,U=v.far);let V=X.parent,pe=v.cameras;ne(v,V);for(let ve=0;ve<pe.length;ve++)ne(pe[ve],V);pe.length===2?J(v,w,T):v.projectionMatrix.copy(w.projectionMatrix),z(X,v,V)};function z(X,V,pe){pe===null?X.matrix.copy(V.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(V.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(V.projectionMatrix),X.projectionMatrixInverse.copy(V.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=da*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)};let ee=null;function F(X,V){if(h=V.getViewerPose(c||o),g=V,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ve=!1;pe.length!==v.cameras.length&&(v.cameras.length=0,ve=!0);for(let de=0;de<pe.length;de++){let Le=pe[de],Ie=null;if(p!==null)Ie=p.getViewport(Le);else{let Oe=u.getViewSubImage(f,Le);Ie=Oe.viewport,de===0&&(e.setRenderTargetTextures(d,Oe.colorTexture,f.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(d))}let Te=L[de];Te===void 0&&(Te=new Nt,Te.layers.enable(de),Te.viewport=new It,L[de]=Te),Te.matrix.fromArray(Le.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Le.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),de===0&&(v.matrix.copy(Te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ve===!0&&v.cameras.push(Te)}}for(let pe=0;pe<_.length;pe++){let ve=y[pe],de=_[pe];ve!==null&&de!==void 0&&de.update(ve,V,c||o)}ee&&ee(X,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let j=new kh;j.setAnimationLoop(F),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}};function Hg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Nh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zt&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let b=y.program;n.uniformBlockBinding(_,b)}function c(_,y){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let y=u();_.__bindingPointIndex=y;let b=i.createBuffer(),E=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return 0}function f(_){let y=s[_.id],b=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=b.length;w<T;w++){let L=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,S=L.length;v<S;v++){let U=L[v];if(p(U,w,v,E)===!0){let k=U.__offset,ie=Array.isArray(U.value)?U.value:[U.value],I=0;for(let N=0;N<ie.length;N++){let W=ie[N],J=x(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+I,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,b,E){let w=_.value,T=y+"_"+b;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{let L=E[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return E[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(_){let y=_.uniforms,b=0,E=16;for(let T=0,L=y.length;T<L;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,U=v.length;S<U;S++){let k=v[S],ie=Array.isArray(k.value)?k.value:[k.value];for(let I=0,N=ie.length;I<N;I++){let W=ie[I],J=x(W),ne=b%E;ne!==0&&E-ne<J.boundary&&(b+=E-ne),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=J.storage}}}let w=b%E;return w>0&&(b+=E-w),_.__size=b,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture,y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var ri=class{constructor(e={}){let{canvas:t=$f(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=et,this._useLegacyLights=!1,this.toneMapping=On,this.toneMappingExposure=1;let y=this,b=!1,E=0,w=0,T=null,L=-1,v=null,S=new It,U=new It,k=null,ie=new Ue(0),I=0,N=t.width,W=t.height,J=1,ne=null,z=null,ee=new It(0,0,N,W),F=new It(0,0,N,W),j=!1,X=new Ms,V=!1,pe=!1,ve=null,de=new nt,Le=new Se,Ie=new O,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Oe(){return T===null?J:1}let D=n;function _e(R,Z){for(let se=0;se<R.length;se++){let re=R[se],te=t.getContext(re,Z);if(te!==null)return te}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",P,!1),t.addEventListener("webglcontextcreationerror",q,!1),D===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),D=_e(Z,R),D===null)throw _e(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext,D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw R}let oe,be,ae,Ne,H,A,M,C,G,B,$,ue,xe,ye,me,K,he,ge,Fe,De,Ce,Me,Re,He;function $e(){oe=new am(D),be=new tm(D,oe,e),oe.init(be),Me=new zg(D,oe,be),ae=new Fg(D,oe,be),Ne=new hm(D),H=new Ag,A=new Og(D,oe,ae,H,be,Me,Ne),M=new im(y),C=new om(y),G=new yd(D,be),Re=new Q0(D,oe,G,be),B=new lm(D,G,Ne,Re),$=new pm(D,B,G,Ne),Fe=new dm(D,be,A),K=new nm(H),ue=new wg(y,M,C,oe,be,Re,K),xe=new Hg(y,H),ye=new Tg,me=new Dg(oe,be),ge=new j0(y,M,C,ae,$,f,l),he=new Ug(y,$,be),He=new Gg(D,Ne,be,ae),De=new em(D,oe,Ne,be),Ce=new cm(D,oe,Ne,be),Ne.programs=ue.programs,y.capabilities=be,y.extensions=oe,y.properties=H,y.renderLists=ye,y.shadowMap=he,y.state=ae,y.info=Ne}$e();let Q=new Ca(y,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,Z,se=!0){Q.isPresenting||(N=R,W=Z,t.width=Math.floor(R*J),t.height=Math.floor(Z*J),se===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z))},this.getDrawingBufferSize=function(R){return R.set(N*J,W*J).floor()},this.setDrawingBufferSize=function(R,Z,se){N=R,W=Z,J=se,t.width=Math.floor(R*se),t.height=Math.floor(Z*se),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(ee)},this.setViewport=function(R,Z,se,re){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,Z,se,re),ae.viewport(S.copy(ee).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(F)},this.setScissor=function(R,Z,se,re){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,Z,se,re),ae.scissor(U.copy(F).multiplyScalar(J).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){ae.setScissorTest(j=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){z=R},this.getClearColor=function(R){return R.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(R=!0,Z=!0,se=!0){let re=0;if(R){let te=!1;if(T!==null){let Pe=T.texture.format;te=Pe===Th||Pe===Eh||Pe===Ah}if(te){let Pe=T.texture.type,ze=Pe===zn||Pe===kn||Pe===el||Pe===ni||Pe===Sh||Pe===wh,Ge=ge.getClearColor(),We=ge.getClearAlpha(),Je=Ge.r,Ye=Ge.g,qe=Ge.b;ze?(p[0]=Je,p[1]=Ye,p[2]=qe,p[3]=We,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=Je,g[1]=Ye,g[2]=qe,g[3]=We,D.clearBufferiv(D.COLOR,0,g))}else re|=D.COLOR_BUFFER_BIT}Z&&(re|=D.DEPTH_BUFFER_BIT),se&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",P,!1),t.removeEventListener("webglcontextcreationerror",q,!1),ye.dispose(),me.dispose(),H.dispose(),M.dispose(),C.dispose(),$.dispose(),Re.dispose(),He.dispose(),ue.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",At),Q.removeEventListener("sessionend",it),ve&&(ve.dispose(),ve=null),yt.stop()};function Y(R){R.preventDefault(),b=!0}function P(){b=!1;let R=Ne.autoReset,Z=he.enabled,se=he.autoUpdate,re=he.needsUpdate,te=he.type;$e(),Ne.autoReset=R,he.enabled=Z,he.autoUpdate=se,he.needsUpdate=re,he.type=te}function q(R){}function ce(R){let Z=R.target;Z.removeEventListener("dispose",ce),le(Z)}function le(R){Ae(R),H.remove(R)}function Ae(R){let Z=H.get(R).programs;Z!==void 0&&(Z.forEach(function(se){ue.releaseProgram(se)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,se,re,te,Pe){Z===null&&(Z=Te);let ze=te.isMesh&&te.matrixWorld.determinant()<0,Ge=Zu(R,Z,se,re,te);ae.setMaterial(re,ze);let We=se.index,Je=1;if(re.wireframe===!0){if(We=B.getWireframeAttribute(se),We===void 0)return;Je=2}let Ye=se.drawRange,qe=se.attributes.position,vt=Ye.start*Je,Wt=(Ye.start+Ye.count)*Je;Pe!==null&&(vt=Math.max(vt,Pe.start*Je),Wt=Math.min(Wt,(Pe.start+Pe.count)*Je)),We!==null?(vt=Math.max(vt,0),Wt=Math.min(Wt,We.count)):qe!=null&&(vt=Math.max(vt,0),Wt=Math.min(Wt,qe.count));let Rt=Wt-vt;if(Rt<0||Rt===1/0)return;Re.setup(te,re,Ge,se,We);let pn,gt=De;if(We!==null&&(pn=G.get(We),gt=Ce,gt.setIndex(pn)),te.isMesh)re.wireframe===!0?(ae.setLineWidth(re.wireframeLinewidth*Oe()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(te.isLine){let je=re.linewidth;je===void 0&&(je=1),ae.setLineWidth(je*Oe()),te.isLineSegments?gt.setMode(D.LINES):te.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else te.isPoints?gt.setMode(D.POINTS):te.isSprite&&gt.setMode(D.TRIANGLES);if(te.isBatchedMesh)gt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)gt.renderInstances(vt,Rt,te.count);else if(se.isInstancedBufferGeometry){let je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,bo=Math.min(se.instanceCount,je);gt.renderInstances(vt,Rt,bo)}else gt.render(vt,Rt)};function Xe(R,Z,se){R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=zt,R.needsUpdate=!0,Bs(R,Z,se),R.side=Bn,R.needsUpdate=!0,Bs(R,Z,se),R.side=kt):Bs(R,Z,se)}this.compile=function(R,Z,se=null){se===null&&(se=R),m=me.get(se),m.init(),_.push(m),se.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),R!==se&&R.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights(y._useLegacyLights);let re=new Set;return R.traverse(function(te){let Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ge=Pe[ze];Xe(Ge,se,te),re.add(Ge)}else Xe(Pe,se,te),re.add(Pe)}),_.pop(),m=null,re},this.compileAsync=function(R,Z,se=null){let re=this.compile(R,Z,se);return new Promise(te=>{function Pe(){if(re.forEach(function(ze){H.get(ze).currentProgram.isReady()&&re.delete(ze)}),re.size===0){te(R);return}setTimeout(Pe,10)}oe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ve=null;function mt(R){Ve&&Ve(R)}function At(){yt.stop()}function it(){yt.start()}let yt=new kh;yt.setAnimationLoop(mt),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(R){Ve=R,Q.setAnimationLoop(R),R===null?yt.stop():yt.start()},Q.addEventListener("sessionstart",At),Q.addEventListener("sessionend",it),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0||b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Z),Z=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Z,T),m=me.get(R,_.length),m.init(),_.push(m),de.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X.setFromProjectionMatrix(de),pe=this.localClippingEnabled,V=K.init(this.clippingPlanes,pe),x=ye.get(R,d.length),x.init(),d.push(x),ln(R,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ne,z),this.info.render.frame++,V===!0&&K.beginShadows();let se=m.state.shadowsArray;if(he.render(se,R,Z),V===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset(),ge.render(x,R),m.setupLights(y._useLegacyLights),Z.isArrayCamera){let re=Z.cameras;for(let te=0,Pe=re.length;te<Pe;te++){let ze=re[te];kl(x,R,ze,ze.viewport)}}else kl(x,R,Z);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,Z),Re.resetDefaultState(),L=-1,v=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function ln(R,Z,se,re){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){re&&Ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let ze=$.update(R),Ge=R.material;Ge.visible&&x.push(R,ze,Ge,se,Ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let ze=$.update(R),Ge=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ie.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ie.copy(ze.boundingSphere.center)),Ie.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Ge)){let We=ze.groups;for(let Je=0,Ye=We.length;Je<Ye;Je++){let qe=We[Je],vt=Ge[qe.materialIndex];vt&&vt.visible&&x.push(R,ze,vt,se,Ie.z,qe)}}else Ge.visible&&x.push(R,ze,Ge,se,Ie.z,null)}}let Pe=R.children;for(let ze=0,Ge=Pe.length;ze<Ge;ze++)ln(Pe[ze],Z,se,re)}function kl(R,Z,se,re){let te=R.opaque,Pe=R.transmissive,ze=R.transparent;m.setupLightsView(se),V===!0&&K.setGlobalState(y.clippingPlanes,se),Pe.length>0&&qu(te,Pe,Z,se),re&&ae.viewport(S.copy(re)),te.length>0&&zs(te,Z,se),Pe.length>0&&zs(Pe,Z,se),ze.length>0&&zs(ze,Z,se),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function qu(R,Z,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;let Pe=be.isWebGL2;ve===null&&(ve=new En(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")?vs:zn,minFilter:bs,samples:Pe?4:0})),y.getDrawingBufferSize(Le),Pe?ve.setSize(Le.x,Le.y):ve.setSize(pa(Le.x),pa(Le.y));let ze=y.getRenderTarget();y.setRenderTarget(ve),y.getClearColor(ie),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Ge=y.toneMapping;y.toneMapping=On,zs(R,se,re),A.updateMultisampleRenderTarget(ve),A.updateRenderTargetMipmap(ve);let We=!1;for(let Je=0,Ye=Z.length;Je<Ye;Je++){let qe=Z[Je],vt=qe.object,Wt=qe.geometry,Rt=qe.material,pn=qe.group;if(Rt.side===kt&&vt.layers.test(re.layers)){let gt=Rt.side;Rt.side=zt,Rt.needsUpdate=!0,Ul(vt,se,re,Wt,Rt,pn),Rt.side=gt,Rt.needsUpdate=!0,We=!0}}We===!0&&(A.updateMultisampleRenderTarget(ve),A.updateRenderTargetMipmap(ve)),y.setRenderTarget(ze),y.setClearColor(ie,I),y.toneMapping=Ge}function zs(R,Z,se){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Pe=R.length;te<Pe;te++){let ze=R[te],Ge=ze.object,We=ze.geometry,Je=re===null?ze.material:re,Ye=ze.group;Ge.layers.test(se.layers)&&Ul(Ge,Z,se,We,Je,Ye)}}function Ul(R,Z,se,re,te,Pe){R.onBeforeRender(y,Z,se,re,te,Pe),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(y,Z,se,re,R,Pe),te.transparent===!0&&te.side===kt&&te.forceSinglePass===!1?(te.side=zt,te.needsUpdate=!0,y.renderBufferDirect(se,Z,re,te,R,Pe),te.side=Bn,te.needsUpdate=!0,y.renderBufferDirect(se,Z,re,te,R,Pe),te.side=kt):y.renderBufferDirect(se,Z,re,te,R,Pe),R.onAfterRender(y,Z,se,re,te,Pe)}function Bs(R,Z,se){Z.isScene!==!0&&(Z=Te);let re=H.get(R),te=m.state.lights,Pe=m.state.shadowsArray,ze=te.state.version,Ge=ue.getParameters(R,te.state,Pe,Z,se),We=ue.getProgramCacheKey(Ge),Je=re.programs;re.environment=R.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(R.isMeshStandardMaterial?C:M).get(R.envMap||re.environment),Je===void 0&&(R.addEventListener("dispose",ce),Je=new Map,re.programs=Je);let Ye=Je.get(We);if(Ye!==void 0){if(re.currentProgram===Ye&&re.lightsStateVersion===ze)return Ol(R,Ge),Ye}else Ge.uniforms=ue.getUniforms(R),R.onBuild(se,Ge,y),R.onBeforeCompile(Ge,y),Ye=ue.acquireProgram(Ge,We),Je.set(We,Ye),re.uniforms=Ge.uniforms;let qe=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=K.uniform),Ol(R,Ge),re.needsLights=Ju(R),re.lightsStateVersion=ze,re.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.lightProbe.value=te.state.probe,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.directionalShadowMap.value=te.state.directionalShadowMap,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotShadowMap.value=te.state.spotShadowMap,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMap.value=te.state.pointShadowMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),re.currentProgram=Ye,re.uniformsList=null,Ye}function Fl(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Gi.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Ol(R,Z){let se=H.get(R);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Zu(R,Z,se,re,te){Z.isScene!==!0&&(Z=Te),A.resetTextureUnits();let Pe=Z.fog,ze=re.isMeshStandardMaterial?Z.environment:null,Ge=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:An,We=(re.isMeshStandardMaterial?C:M).get(re.envMap||ze),Je=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ye=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),qe=!!se.morphAttributes.position,vt=!!se.morphAttributes.normal,Wt=!!se.morphAttributes.color,Rt=On;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let pn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,gt=pn!==void 0?pn.length:0,je=H.get(re),bo=m.state.lights;if(V===!0&&(pe===!0||R!==v)){let Zt=R===v&&re.id===L;K.setState(re,R,Zt)}let _t=!1;re.version===je.__version?(je.needsLights&&je.lightsStateVersion!==bo.state.version||je.outputColorSpace!==Ge||te.isBatchedMesh&&je.batching===!1||!te.isBatchedMesh&&je.batching===!0||te.isInstancedMesh&&je.instancing===!1||!te.isInstancedMesh&&je.instancing===!0||te.isSkinnedMesh&&je.skinning===!1||!te.isSkinnedMesh&&je.skinning===!0||te.isInstancedMesh&&je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&je.instancingColor===!1&&te.instanceColor!==null||je.envMap!==We||re.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==K.numPlanes||je.numIntersection!==K.numIntersection)||je.vertexAlphas!==Je||je.vertexTangents!==Ye||je.morphTargets!==qe||je.morphNormals!==vt||je.morphColors!==Wt||je.toneMapping!==Rt||be.isWebGL2===!0&&je.morphTargetsCount!==gt)&&(_t=!0):(_t=!0,je.__version=re.version);let qn=je.currentProgram;_t===!0&&(qn=Bs(re,Z,te));let zl=!1,rs=!1,vo=!1,Ut=qn.getUniforms(),Zn=je.uniforms;if(ae.useProgram(qn.program)&&(zl=!0,rs=!0,vo=!0),re.id!==L&&(L=re.id,rs=!0),zl||v!==R){Ut.setValue(D,"projectionMatrix",R.projectionMatrix),Ut.setValue(D,"viewMatrix",R.matrixWorldInverse);let Zt=Ut.map.cameraPosition;Zt!==void 0&&Zt.setValue(D,Ie.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&Ut.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ut.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,rs=!0,vo=!0)}if(te.isSkinnedMesh){Ut.setOptional(D,te,"bindMatrix"),Ut.setOptional(D,te,"bindMatrixInverse");let Zt=te.skeleton;Zt&&be.floatVertexTextures&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ut.setValue(D,"boneTexture",Zt.boneTexture,A))}te.isBatchedMesh&&(Ut.setOptional(D,te,"batchingTexture"),Ut.setValue(D,"batchingTexture",te._matricesTexture,A));let Mo=se.morphAttributes;if((Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0&&be.isWebGL2===!0)&&Fe.update(te,se,qn),(rs||je.receiveShadow!==te.receiveShadow)&&(je.receiveShadow=te.receiveShadow,Ut.setValue(D,"receiveShadow",te.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Zn.envMap.value=We,Zn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),rs&&(Ut.setValue(D,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&Ku(Zn,vo),Pe&&re.fog===!0&&xe.refreshFogUniforms(Zn,Pe),xe.refreshMaterialUniforms(Zn,re,J,W,ve),Gi.upload(D,Fl(je),Zn,A)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Gi.upload(D,Fl(je),Zn,A),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ut.setValue(D,"center",te.center),Ut.setValue(D,"modelViewMatrix",te.modelViewMatrix),Ut.setValue(D,"normalMatrix",te.normalMatrix),Ut.setValue(D,"modelMatrix",te.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Zt=re.uniformsGroups;for(let So=0,$u=Zt.length;So<$u;So++)if(be.isWebGL2){let Bl=Zt[So];He.update(Bl,qn),He.bind(Bl,qn)}}return qn}function Ku(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Ju(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Z,se){H.get(R.texture).__webglTexture=Z,H.get(R.depthTexture).__webglTexture=se;let re=H.get(R);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=se===void 0,re.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Z){let se=H.get(R);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,se=0){T=R,E=Z,w=se;let re=!0,te=null,Pe=!1,ze=!1;if(R){let We=H.get(R);We.__useDefaultFramebuffer!==void 0?(ae.bindFramebuffer(D.FRAMEBUFFER,null),re=!1):We.__webglFramebuffer===void 0?A.setupRenderTarget(R):We.__hasExternalTextures&&A.rebindTextures(R,H.get(R.texture).__webglTexture,H.get(R.depthTexture).__webglTexture);let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(ze=!0);let Ye=H.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[Z])?te=Ye[Z][se]:te=Ye[Z],Pe=!0):be.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?te=H.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?te=Ye[se]:te=Ye,S.copy(R.viewport),U.copy(R.scissor),k=R.scissorTest}else S.copy(ee).multiplyScalar(J).floor(),U.copy(F).multiplyScalar(J).floor(),k=j;if(ae.bindFramebuffer(D.FRAMEBUFFER,te)&&be.drawBuffers&&re&&ae.drawBuffers(R,te),ae.viewport(S),ae.scissor(U),ae.setScissorTest(k),Pe){let We=H.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,We.__webglTexture,se)}else if(ze){let We=H.get(R.texture),Je=Z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,We.__webglTexture,se||0,Je)}L=-1},this.readRenderTargetPixels=function(R,Z,se,re,te,Pe,ze){if(!(R&&R.isWebGLRenderTarget))return;let Ge=H.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ge=Ge[ze]),Ge){ae.bindFramebuffer(D.FRAMEBUFFER,Ge);try{let We=R.texture,Je=We.format,Ye=We.type;if(Je!==sn&&Me.convert(Je)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return;let qe=Ye===vs&&(oe.has("EXT_color_buffer_half_float")||be.isWebGL2&&oe.has("EXT_color_buffer_float"));if(Ye!==zn&&Me.convert(Ye)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===Un&&(be.isWebGL2||oe.has("OES_texture_float")||oe.has("WEBGL_color_buffer_float")))&&!qe)return;Z>=0&&Z<=R.width-re&&se>=0&&se<=R.height-te&&D.readPixels(Z,se,re,te,Me.convert(Je),Me.convert(Ye),Pe)}finally{let We=T!==null?H.get(T).__webglFramebuffer:null;ae.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(R,Z,se=0){let re=Math.pow(2,-se),te=Math.floor(Z.image.width*re),Pe=Math.floor(Z.image.height*re);A.setTexture2D(Z,0),D.copyTexSubImage2D(D.TEXTURE_2D,se,0,0,R.x,R.y,te,Pe),ae.unbindTexture()},this.copyTextureToTexture=function(R,Z,se,re=0){let te=Z.image.width,Pe=Z.image.height,ze=Me.convert(se.format),Ge=Me.convert(se.type);A.setTexture2D(se,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,se.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,se.unpackAlignment),Z.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,R.x,R.y,te,Pe,ze,Ge,Z.image.data):Z.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,R.x,R.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ze,Z.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,re,R.x,R.y,ze,Ge,Z.image),re===0&&se.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ae.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,se,re,te=0){if(y.isWebGL1Renderer)return;let Pe=R.max.x-R.min.x+1,ze=R.max.y-R.min.y+1,Ge=R.max.z-R.min.z+1,We=Me.convert(re.format),Je=Me.convert(re.type),Ye;if(re.isData3DTexture)A.setTexture3D(re,0),Ye=D.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)A.setTexture2DArray(re,0),Ye=D.TEXTURE_2D_ARRAY;else return;D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,re.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,re.unpackAlignment);let qe=D.getParameter(D.UNPACK_ROW_LENGTH),vt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wt=D.getParameter(D.UNPACK_SKIP_PIXELS),Rt=D.getParameter(D.UNPACK_SKIP_ROWS),pn=D.getParameter(D.UNPACK_SKIP_IMAGES),gt=se.isCompressedTexture?se.mipmaps[te]:se.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,gt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),se.isDataTexture||se.isData3DTexture?D.texSubImage3D(Ye,te,Z.x,Z.y,Z.z,Pe,ze,Ge,We,Je,gt.data):se.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,te,Z.x,Z.y,Z.z,Pe,ze,Ge,We,gt.data):D.texSubImage3D(Ye,te,Z.x,Z.y,Z.z,Pe,ze,Ge,We,Je,gt),D.pixelStorei(D.UNPACK_ROW_LENGTH,qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pn),te===0&&re.generateMipmaps&&D.generateMipmap(Ye),ae.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){E=0,w=0,T=null,ae.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===tl?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===eo?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===et?si:Rh}set outputEncoding(e){this.outputColorSpace=e===si?et:An}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Ra=class extends ri{};Ra.prototype.isWebGL1Renderer=!0;var Ss=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zi=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ua,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bt=new O,zr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),s=at(s,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oi=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ii,hs=new O,Li=new O,Di=new O,Ni=new Se,us=new Se,Hh=new nt,cr=new O,fs=new O,hr=new O,ah=new Se,ta=new Se,lh=new Se,Ki=class extends dt{constructor(e=new oi){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pa(t,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new zr(n,3,0,!1)),Ii.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Ii,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera,Li.setFromMatrixScale(this.matrixWorld),Hh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Di.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ur(cr.set(-.5,-.5,0),Di,o,Li,s,r),ur(fs.set(.5,-.5,0),Di,o,Li,s,r),ur(hr.set(.5,.5,0),Di,o,Li,s,r),ah.set(0,0),ta.set(1,0),lh.set(1,1);let a=e.ray.intersectTriangle(cr,fs,hr,!1,hs);if(a===null&&(ur(fs.set(-.5,.5,0),Di,o,Li,s,r),ta.set(0,1),a=e.ray.intersectTriangle(cr,hr,fs,!1,hs),a===null))return;let l=e.ray.origin.distanceTo(hs);l<e.near||l>e.far||t.push({distance:l,point:hs.clone(),uv:ti.getInterpolation(hs,cr,fs,hr,ah,ta,lh,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ur(i,e,t,n,s,r){Ni.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(us.x=r*Ni.x-s*Ni.y,us.y=s*Ni.x+r*Ni.y):us.copy(Ni),i.copy(e),i.x+=us.x,i.y+=us.y,i.applyMatrix4(Hh)}var Br=class extends Ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new nt,ch=new nt,fr=[],hh=new Tn,Vg=new nt,ds=new Be,ps=new Vn,rn=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),hh.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),ps.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ki),ch.multiplyMatrices(n,ki),ds.matrixWorld=ch,ds.raycast(e,fr);for(let o=0,a=fr.length;o<a;o++){let l=fr[o];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ji=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uh=new nt,Ia=new Pr,dr=new Vn,pr=new O,ws=class extends dt{constructor(e=new ot,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;uh.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(uh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);pr.fromBufferAttribute(u,m),fh(pr,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)pr.fromBufferAttribute(u,g),fh(pr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fh(i,e,t,n,s,r,o){let a=Ia.distanceSqToPoint(i);if(a<t){let l=new O;Ia.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Lt=class extends jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],o=[],a=new O,l=new nt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Dt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Dt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends Qt{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},La=class extends As{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function il(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var mr=new O,na=new il,ia=new il,sa=new il,Da=class extends Qt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),c=mr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),na.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ia.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),sa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ia.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),sa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(na.calc(l),ia.calc(l),sa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wg(i,e){let t=1-i;return t*t*e}function Xg(i,e){return 2*(1-i)*i*e}function Yg(i,e){return i*i*e}function xs(i,e,t,n){return Wg(i,e)+Xg(i,t)+Yg(i,n)}function qg(i,e){let t=1-i;return t*t*t*e}function Zg(i,e){let t=1-i;return 3*t*t*i*e}function Kg(i,e){return 3*(1-i)*i*i*e}function Jg(i,e){return i*i*i*e}function ys(i,e,t,n,s){return qg(i,e)+Zg(i,t)+Kg(i,n)+Jg(i,s)}var Hr=class extends Qt{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,s.x,r.x,o.x,a.x),ys(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends Qt{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,s.x,r.x,o.x,a.x),ys(e,s.y,r.y,o.y,a.y),ys(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends Qt{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Qt{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Qt{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(e,s.x,r.x,o.x),xs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Qt{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(e,s.x,r.x,o.x),xs(e,s.y,r.y,o.y),xs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(dh(a,l.x,c.x,h.x,u.x),dh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Fa=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:Hr,CubicBezierCurve3:Na,EllipseCurve:As,LineCurve:Gr,LineCurve3:ka,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Ua,SplineCurve:Wr}),Oa=class extends Qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}},Xr=class extends Oa{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Hr(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new As(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Yr=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pt=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function _(){let b=new O,E=new O,w=0,T=(t-e)/n;for(let L=0;L<=r;L++){let v=[],S=L/r,U=S*(t-e)+e;for(let k=0;k<=s;k++){let ie=k/s,I=ie*l+a,N=Math.sin(I),W=Math.cos(I);E.x=U*N,E.y=-S*n+m,E.z=U*W,u.push(E.x,E.y,E.z),b.set(N,T,W).normalize(),f.push(b.x,b.y,b.z),p.push(ie,1-S),v.push(g++)}x.push(v)}for(let L=0;L<s;L++)for(let v=0;v<r;v++){let S=x[v][L],U=x[v+1][L],k=x[v+1][L+1],ie=x[v][L+1];h.push(S,U,ie),h.push(U,k,ie),w+=6}c.addGroup(d,w,0),d+=w}function y(b){let E=g,w=new Se,T=new O,L=0,v=b===!0?e:t,S=b===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let k=0;k<=s;k++){let I=k/s*l+a,N=Math.cos(I),W=Math.sin(I);T.x=v*W,T.y=m*S,T.z=v*N,u.push(T.x,T.y,T.z),f.push(0,S,0),w.x=N*.5+.5,w.y=W*.5*S+.5,p.push(w.x,w.y),g++}for(let k=0;k<s;k++){let ie=E+k,I=U+k;b===!0?h.push(I,I+1,ie):h.push(I+1,I,ie),L+=3}c.addGroup(d,L,b===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wt=class i extends pt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new O,b=new O,E=new O;for(let w=0;w<t.length;w+=3)p(t[w+0],y),p(t[w+1],b),p(t[w+2],E),l(y,b,E,_)}function l(_,y,b,E){let w=E+1,T=[];for(let L=0;L<=w;L++){T[L]=[];let v=_.clone().lerp(b,L/w),S=y.clone().lerp(b,L/w),U=w-L;for(let k=0;k<=U;k++)k===0&&L===w?T[L][k]=v:T[L][k]=v.clone().lerp(S,k/U)}for(let L=0;L<w;L++)for(let v=0;v<2*(w-L)-1;v++){let S=Math.floor(v/2);v%2===0?(f(T[L][S+1]),f(T[L+1][S]),f(T[L][S])):(f(T[L][S+1]),f(T[L+1][S+1]),f(T[L+1][S]))}}function c(_){let y=new O;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let _=new O;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let b=m(_)/2/Math.PI+.5,E=d(_)/Math.PI+.5;o.push(b,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],b=o[_+2],E=o[_+4],w=Math.max(y,b,E),T=Math.min(y,b,E);w>.9&&T<.1&&(y<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){let b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let _=new O,y=new O,b=new O,E=new O,w=new Se,T=new Se,L=new Se;for(let v=0,S=0;v<r.length;v+=9,S+=6){_.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),E.copy(_).add(y).add(b).divideScalar(3);let U=m(E);x(w,S+0,_,U),x(T,S+2,y,U),x(L,S+4,b,U)}}function x(_,y,b,E){E<0&&_.x===1&&(o[y]=_.x-1),b.x===0&&b.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},un=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Es=class extends Xr{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}},$g={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(n&&(r=nx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ts(r,o,t,a,l,p,0),o}};function Gh(i,e,t,n,s){let r,o;if(s===dx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=ph(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=ph(r,i[r],i[r+1],o);return o&&no(o,o.next)&&(Rs(o),o=o.next),o}function ai(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(no(t,t.next)||xt(t.prev,t,t.next)===0)){if(Rs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Qg(i,n,s,r):jg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Rs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ex(ai(i),e,t),Ts(i,e,t,n,s,r,2)):o===2&&tx(i,e,t,n,s,r):Ts(ai(i),e,t,n,s,r,1);break}}}function jg(i){let e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&zi(s,a,r,l,o,c,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=za(p,g,e,t,n),_=za(x,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=d&&b&&b.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,h,l,u,c,f,y.x,y.y)&&xt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&zi(a,h,l,u,c,f,b.x,b.y)&&xt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,h,l,u,c,f,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&zi(a,h,l,u,c,f,b.x,b.y)&&xt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ex(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!no(s,r)&&Vh(s,n,n.next,r)&&Cs(s,r)&&Cs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Rs(n),Rs(n.next),n=i=r),n=n.next}while(n!==i);return ai(n)}function tx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hx(o,a)){let l=Wh(o,a);o=ai(o,o.next),l=ai(l,l.next),Ts(o,e,t,n,s,r,0),Ts(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Gh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(cx(c));for(s.sort(ix),r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){return i.x-e.x}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=Wh(t,i);return ai(n,n.next),ai(t,t.next)}function rx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Cs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&ox(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function ox(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function ax(i,e,t,n){let s=i;do s.z===0&&(s.z=za(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function za(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ux(i,e)&&(Cs(i,e)&&Cs(e,i)&&fx(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||no(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function no(i,e){return i.x===e.x&&i.y===e.y}function Vh(i,e,t,n){let s=xr(xt(i,e,t)),r=xr(xt(i,e,n)),o=xr(xt(t,n,i)),a=xr(xt(t,n,e));return!!(s!==r&&o!==a||s===0&&gr(i,t,e)||r===0&&gr(i,n,e)||o===0&&gr(t,i,n)||a===0&&gr(t,e,n))}function gr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xr(i){return i>0?1:i<0?-1:0}function ux(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cs(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wh(i,e){let t=new Ba(i.i,i.x,i.y),n=new Ba(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ph(i,e,t,n){let s=new Ba(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ba(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mh(e),gh(n,e);let o=e.length;t.forEach(mh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gh(n,t[l]);let a=$g.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zr=class i extends ot{constructor(e=new Es([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:px,y,b=!1,E,w,T,L;d&&(y=d.getSpacedPoints(h),b=!0,f=!1,E=d.computeFrenetFrames(h,!1),w=new O,T=new O,L=new O),f||(m=0,p=0,g=0,x=0);let v=a.extractPoints(c),S=v.shape,U=v.holes;if(!_s.isClockWise(S)){S=S.reverse();for(let D=0,_e=U.length;D<_e;D++){let oe=U[D];_s.isClockWise(oe)&&(U[D]=oe.reverse())}}let ie=_s.triangulateShape(S,U),I=S;for(let D=0,_e=U.length;D<_e;D++){let oe=U[D];S=S.concat(oe)}function N(D,_e,oe){return D.clone().addScaledVector(_e,oe)}let W=S.length,J=ie.length;function ne(D,_e,oe){let be,ae,Ne,H=D.x-_e.x,A=D.y-_e.y,M=oe.x-D.x,C=oe.y-D.y,G=H*H+A*A,B=H*C-A*M;if(Math.abs(B)>Number.EPSILON){let $=Math.sqrt(G),ue=Math.sqrt(M*M+C*C),xe=_e.x-A/$,ye=_e.y+H/$,me=oe.x-C/ue,K=oe.y+M/ue,he=((me-xe)*C-(K-ye)*M)/(H*C-A*M);be=xe+H*he-D.x,ae=ye+A*he-D.y;let ge=be*be+ae*ae;if(ge<=2)return new Se(be,ae);Ne=Math.sqrt(ge/2)}else{let $=!1;H>Number.EPSILON?M>Number.EPSILON&&($=!0):H<-Number.EPSILON?M<-Number.EPSILON&&($=!0):Math.sign(A)===Math.sign(C)&&($=!0),$?(be=-A,ae=H,Ne=Math.sqrt(G)):(be=H,ae=A,Ne=Math.sqrt(G/2))}return new Se(be/Ne,ae/Ne)}let z=[];for(let D=0,_e=I.length,oe=_e-1,be=D+1;D<_e;D++,oe++,be++)oe===_e&&(oe=0),be===_e&&(be=0),z[D]=ne(I[D],I[oe],I[be]);let ee=[],F,j=z.concat();for(let D=0,_e=U.length;D<_e;D++){let oe=U[D];F=[];for(let be=0,ae=oe.length,Ne=ae-1,H=be+1;be<ae;be++,Ne++,H++)Ne===ae&&(Ne=0),H===ae&&(H=0),F[be]=ne(oe[be],oe[Ne],oe[H]);ee.push(F),j=j.concat(F)}for(let D=0;D<m;D++){let _e=D/m,oe=p*Math.cos(_e*Math.PI/2),be=g*Math.sin(_e*Math.PI/2)+x;for(let ae=0,Ne=I.length;ae<Ne;ae++){let H=N(I[ae],z[ae],be);de(H.x,H.y,-oe)}for(let ae=0,Ne=U.length;ae<Ne;ae++){let H=U[ae];F=ee[ae];for(let A=0,M=H.length;A<M;A++){let C=N(H[A],F[A],be);de(C.x,C.y,-oe)}}}let X=g+x;for(let D=0;D<W;D++){let _e=f?N(S[D],j[D],X):S[D];b?(T.copy(E.normals[0]).multiplyScalar(_e.x),w.copy(E.binormals[0]).multiplyScalar(_e.y),L.copy(y[0]).add(T).add(w),de(L.x,L.y,L.z)):de(_e.x,_e.y,0)}for(let D=1;D<=h;D++)for(let _e=0;_e<W;_e++){let oe=f?N(S[_e],j[_e],X):S[_e];b?(T.copy(E.normals[D]).multiplyScalar(oe.x),w.copy(E.binormals[D]).multiplyScalar(oe.y),L.copy(y[D]).add(T).add(w),de(L.x,L.y,L.z)):de(oe.x,oe.y,u/h*D)}for(let D=m-1;D>=0;D--){let _e=D/m,oe=p*Math.cos(_e*Math.PI/2),be=g*Math.sin(_e*Math.PI/2)+x;for(let ae=0,Ne=I.length;ae<Ne;ae++){let H=N(I[ae],z[ae],be);de(H.x,H.y,u+oe)}for(let ae=0,Ne=U.length;ae<Ne;ae++){let H=U[ae];F=ee[ae];for(let A=0,M=H.length;A<M;A++){let C=N(H[A],F[A],be);b?de(C.x,C.y+y[h-1].y,y[h-1].x+oe):de(C.x,C.y,u+oe)}}}V(),pe();function V(){let D=s.length/3;if(f){let _e=0,oe=W*_e;for(let be=0;be<J;be++){let ae=ie[be];Le(ae[2]+oe,ae[1]+oe,ae[0]+oe)}_e=h+m*2,oe=W*_e;for(let be=0;be<J;be++){let ae=ie[be];Le(ae[0]+oe,ae[1]+oe,ae[2]+oe)}}else{for(let _e=0;_e<J;_e++){let oe=ie[_e];Le(oe[2],oe[1],oe[0])}for(let _e=0;_e<J;_e++){let oe=ie[_e];Le(oe[0]+W*h,oe[1]+W*h,oe[2]+W*h)}}n.addGroup(D,s.length/3-D,0)}function pe(){let D=s.length/3,_e=0;ve(I,_e),_e+=I.length;for(let oe=0,be=U.length;oe<be;oe++){let ae=U[oe];ve(ae,_e),_e+=ae.length}n.addGroup(D,s.length/3-D,1)}function ve(D,_e){let oe=D.length;for(;--oe>=0;){let be=oe,ae=oe-1;ae<0&&(ae=D.length-1);for(let Ne=0,H=h+m*2;Ne<H;Ne++){let A=W*Ne,M=W*(Ne+1),C=_e+be+A,G=_e+ae+A,B=_e+ae+M,$=_e+be+M;Ie(C,G,B,$)}}}function de(D,_e,oe){l.push(D),l.push(_e),l.push(oe)}function Le(D,_e,oe){Te(D),Te(_e),Te(oe);let be=s.length/3,ae=_.generateTopUV(n,s,be-3,be-2,be-1);Oe(ae[0]),Oe(ae[1]),Oe(ae[2])}function Ie(D,_e,oe,be){Te(D),Te(_e),Te(be),Te(_e),Te(oe),Te(be);let ae=s.length/3,Ne=_.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);Oe(Ne[0]),Oe(Ne[1]),Oe(Ne[3]),Oe(Ne[1]),Oe(Ne[2]),Oe(Ne[3])}function Te(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Oe(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fa[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-u),new Se(f,1-g),new Se(x,1-d)]:[new Se(a,1-l),new Se(h,1-u),new Se(p,1-g),new Se(m,1-d)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kr=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jr=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new O,g=new Se;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let _=d+m,y=_,b=_+n+1,E=_+n+2,w=_+1;a.push(y,b,w),a.push(b,E,w)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var li=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+b,1-y),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=h[d][_+1],b=h[d][_],E=h[d+1][_],w=h[d+1][_+1];(d!==0||o>0)&&p.push(y,b,w),(d!==n-1||l<Math.PI)&&p.push(b,E,w)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fe=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$r=class extends fe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=e,a=2*t-n;break;case bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=e,l=2*n-t;break;case bc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+_*o[c+E]+y*o[l+E]+b*o[u+E];return r}},Ga=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Va=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=vr;var ci=class extends on{};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=br;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends on{};Wa.prototype.ValueTypeName="color";var Xa=class extends on{};Xa.prototype.ValueTypeName="number";var Ya=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Is=class extends on{InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.DefaultInterpolation=vr;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends on{};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=br;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends on{};qa.prototype.ValueTypeName="vector";var Za=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},xx=new Za,Ka=class{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ji=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ra=new nt,xh=new O,yh=new O,Ja=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $a=class extends Ja{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new $a}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sl="\\[\\]\\.:\\/",yx=new RegExp("["+sl+"]","g"),rl="[^"+sl+"]",_x="[^"+sl.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",rl),vx=/(WCOD+)?/.source.replace("WCOD",_x),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),wx=new RegExp("^"+bx+vx+Mx+Sx+"$"),Ax=["material","materials","bones","map"],ja=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=ja;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function ol(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Xh=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.7,edgeBlur:0,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.45,edgeBlur:0,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.2,edgeBlur:0,carDetail:.35,shadows:!1,pixelRatio:1})]);function al(i){let e=Math.max(0,Math.min(Xh.length-1,Math.round(Number.isFinite(i)?i:0)));return Xh[e]}function Yh(i){return al(i).carDetail}function Ex(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function qh(i,e,t,n,s){let r=Ex(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(ol(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var es={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},Tx=1.35,Cx=4.6;function fn(i){return i<0?0:i>1?1:i}function Zh(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function Rx(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function lt(i,e,t){let n=Zh(i),s=Zh(e),r=fn(Number.isFinite(t)?t:0);return Rx({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function ll(i){return i?Cx:Tx}function Kh(i){return i?1.45:1}function Jh(i){return lt(es.tailDim,es.tail,i?1:.5)}var Px=62;var Ix=14;function Ds(i){let e=Number.isFinite(i)?i:0;return fn((e-8)/22)}function jh(i,e,t){let n=Number.isFinite(i)?i:0,s=fn((n-Ix)/14),r=e?1:0,o=t?1:0;return Px+s*14+r*(2+s*5)+o*(1.2+s*4.2)}function Qh(i,e,t){let n=Ds(i),s=e?1:0,r=fn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function eu(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:fn(1-t/7)*fn(n)}function tu(i,e){let t=Ds(i),n=e?1:0;return 6.75-t*2.1-n*.6}function nu(i,e){return 7.5+Ds(i)*2.4+(e?.9:0)}function iu(i,e,t){let n=fn(Number.isFinite(i)?i:0),s=fn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=fn(r/10);return s*.055-n*.036*(.25+o*.75)}function su(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var $h={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function io(i){let e=i&&i.props?i.props:"city",t=$h[e]||$h.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var cl={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var ru={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var Lx={city:[9500,12500,15e3],coast:[6500,9e3,11500],mountain:[1800,2600,3300],dock:[6500,8e3,9700],desert:[5200,6e3,7e3],harbor:[7500,9e3,10800],snow:[1800,2300,3200],motorway:[3e3,3600,4500],oldtown:[2400,3e3,3600],valley:[1900,2200,2700],canyon:[800,900,1050],quarry:[2600,3200,3800]};function Dx(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function Nx(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],u=i[(l+1)%t],f=i[(l+2)%t];for(let p=0;p<e;p+=1)n.push(Dx(c,h,u,f,p/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],u=h[0]-c[0],f=h[1]-c[1],p=Math.hypot(u,f)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=u/p,x=f/p;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function kx(i){let{samples:e,length:t}=Nx(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let m=0;m<n;m+=1)s=Math.min(s,e[m].x),r=Math.max(r,e[m].x),o=Math.min(o,e[m].z),a=Math.max(a,e[m].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let m=0;m<n;m+=1)if(e[m].s>=t-6){h=m;break}let u=e[h],f=e[0],p={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(m=>Math.floor(n*m));return{...i,starThresholds:Lx[i.id]||cl.starThresholds,samples:e,length:t,bounds:c,start:p,finish:g,checkpoints:x,startIndex:h}}var Ux=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:4e3,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9e3,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:16e3,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:24e3,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:34e3,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:46e3,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:6e4,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],ou=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:76e3,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"asphalt",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:92e3,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:108e3,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:116e3,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"asphalt",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function Fx(i){return{...i,extra:!0,pending:!0}}var $1=ou.map(function(i){return i.id}),hl=Ux.map(kx).concat(ou.map(Fx));var ey=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var ny=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var Ox=2;var ay=Object.freeze({version:Ox,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var zx=10,uy=1/zx;var Bx=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],au={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},Hx=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function ul(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function lu(i){let e=ul(Bx,i);if(e)return e;let t=Object.keys(au);for(let n=0;n<t.length;n+=1){let s=ul(au[t[n]],i);if(s)return s}return null}function fl(i){return ul(Hx,i)}var Gx=["asphalt","concrete","wet","sand","snow"];function oo(i){let e=i&&i.theme?i.theme:{};return e.surface&&Gx.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"?"sand":e.props==="snow"?"snow":"asphalt"}var cu={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function hu(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function uu(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function Vx(i,e){let{sample:t}=hu(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=uu(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function Wx(i){let e=i&&i.id;return(cu[e]||cu.city).map(n=>Object.assign({},n))}function fu(i){return Wx(i).map(e=>Vx(i,e))}function du(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,u=-c.tx;for(let f=-1;f<=1;f+=2)a.push({x:c.x+h*f*(r+t),z:c.z+u*f*(r+t),ry:c.heading,color:l%2===0?0:1,side:f,k:l})}return a}function pu(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function ts(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function dl(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var Xx=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function pl(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return Xx[e]}function Yx(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function mu(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=ro(i,e,r[a],o[l]);if(Yx(i,c.x,c.z)>=s)return c}return ro(i,e,t,n)}function gu(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>mu(i,e.s,e.side,e.offset))}function ml(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>mu(i,e.s,e.side,e.offset))}function ro(i,e,t,n){let{sample:s}=hu(i,e),r=uu(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}var qx=Object.freeze(["base","dusk","night","rain"]),Zx=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function ui(i){return qx.indexOf(i)>=0?i:"base"}function yu(i){return Zx[ui(i)].label}function ao(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function _u(i){return!!(i&&i.theme&&i.theme.props==="desert")}function xu(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function Kx(i,e){let t=ui(e);return t==="base"||t==="dusk"||t==="night"?ao(i)?"snow":xu(i)?"rain":null:ao(i)?"snow":_u(i)?"dust":"rain"}function bu(i,e){let t=Kx(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function vu(i,e){let t=ui(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:lt(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:lt(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:lt(n.fog||"#b9cfe0","#d98a5a",.5),ground:lt(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:lt(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:lt(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:lt(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:lt(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:lt(n.sky||"#9bbbd6","#05070f",.78),skyTop:lt(n.skyTop||"#3d6a96","#02030a",.82),fog:lt(n.fog||"#b9cfe0","#070b18",.72),ground:lt(n.ground||"#d7e2e8","#0e1218",.65),shoulder:lt(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:lt(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:lt(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:lt(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=ao(i),o=_u(i),a=!r&&!o;return{...n,sky:lt(n.sky||"#9bbbd6","#16232e",.72),skyTop:lt(n.skyTop||"#3d6a96","#070d16",.78),fog:lt(n.fog||"#b9cfe0","#1a2a36",.68),ground:lt(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:lt(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:lt(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:lt(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:lt(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}var Jx=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more and drive sharper. You need more points to win; cash stays the same."})]),Sy=Object.freeze(Jx.map(i=>i.id));var g_=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var lo=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{length:4.1,width:1.92,noseHeight:.58,beltHeight:.74,roofHeight:1.26,cabinFront:.72,cabinRear:-1.05,roofFront:.3,roofRear:-.66,spoiler:"wing",wheelRadius:.37,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{length:4.55,width:1.98,noseHeight:.66,beltHeight:.86,roofHeight:1.22,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.82,spoiler:"wing",wheelRadius:.41,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function xl(){return lo[0]}function Xn(i,e,t){return Math.max(e,Math.min(t,i))}function yl(i){let e=xl(),t={...ru,...i&&i.design||{}},n=Math.max(2.6,Number(t.bodyL)||e.shape.length),s=Math.max(1.4,Number(t.bodyW)||e.shape.width),r=n/2,o=Math.max(.28,t.noseY+t.noseH*.5),a=Math.max(o+.06,t.bodyY+t.bodyH*.5),l=Math.max(a+.18,t.roofY),c=Xn(t.cabinZ+t.cabinL*.5,-r+.35,r-.35),h=Xn(t.cabinZ-t.cabinL*.5,-r+.35,c-.35),u=Xn(t.cabinZ+t.roofL*.5,h+.2,c),f=Xn(t.cabinZ-t.roofL*.5,h,u-.2),p=t.wheelScale||1,g=Xn(t.wheelY*p,.24,.56),x=Xn(.32*p,.2,.45),m=Xn(t.wheelZ,.6,r-.3),d=-m,_=Xn(t.wheelX,s*.35,s*.58),y=t.spoilerOn===!1?"none":i&&i.carClass==="GRIP"?"lip":"wing";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,shape:{length:n,width:s,noseHeight:o,beltHeight:a,roofHeight:l,cabinFront:c,cabinRear:h,roofFront:u,roofRear:f,spoiler:y,wheelRadius:g,wheelWidth:x,wheelFront:m,wheelRear:d,wheelX:_}}}function _l(i){let e=yl(i).shape;return[e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return Number(t).toFixed(4)}).join("|")}function Su(i){return Number.isFinite(i.wheelX)?i.wheelX:i.width/2-i.wheelWidth/2+.08}function gl(i,e,t){let n=t.z-e.z,s=t.y-e.y;return{part:i,z:(e.z+t.z)/2,y:(e.y+t.y)/2+.012,length:Math.hypot(n,s),tilt:Math.atan2(-s,n)||0}}function wu(i){let e=i.length/2,t=[],n={z:i.cabinFront+.08,y:i.beltHeight},s={z:e-.1,y:i.noseHeight};s.z-n.z>.2&&t.push(gl("hood",n,s));let r={z:i.roofRear+.06,y:i.roofHeight+.04},o={z:i.roofFront-.06,y:i.roofHeight+.04};o.z-r.z>.2&&t.push(gl("roof",r,o));let a={z:i.cabinRear-.24,y:i.beltHeight+.005},l={z:-e+.12,y:i.beltHeight-.055};return a.z-l.z>.25&&t.push(gl("trunk",l,a)),t}function Au(i=lo.length-1){let e=[],t=Math.max(1,i);for(let n=0;n<t;n+=1)e.push({styleIndex:n+1,radius:61.8,angle:-.85+n/t*Math.PI*2});return e}var an=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function Eu(i){return i==="GRIP"?{kind:"lip",height:.07,chord:.22,width:.86,stand:.84,standX:.78}:i==="MUSCLE"?{kind:"ducktail",height:.22,chord:.36,width:.94,stand:.72,standX:.56}:{kind:"wing",height:.3,chord:.38,width:.9,stand:.56,standX:.62}}function ho(i){return i?{lamp:4.6,halo:.95,haloScale:1.5,beam:.4}:{lamp:2.5,halo:.6,haloScale:1.15,beam:.22}}function Tu(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var co=.45;function Cu(i,e=co){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:co,s=Math.PI*2,r=t*n%s;return r<0?r+s:r}function bl(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var jx=14,vl=1.1,Ru=.3,uo=null;function Sl(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Lt(t);return o.colorSpace=et,o}function Qx(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Lt(i);return n.colorSpace=et,n}function e1(){return Sl(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function wl(){return uo||(uo={glow:Sl(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:Sl(128,[[0,"rgba(0,0,0,0.9)"],[.6,"rgba(0,0,0,0.55)"],[1,"rgba(0,0,0,0)"]]),beam:Qx(),smoke:e1()},uo)}var fo=null;function t1(){if(fo)return fo;let i=wl();return fo={rubber:new fe({color:724241,roughness:.95}),blob:new tt({map:i.shadow,color:0,transparent:!0,opacity:.62,depthWrite:!1})},fo}function n1(i,e,t){let n=e.index?e.toNonIndexed():e.clone();n.applyMatrix4(t);let s=n.attributes.position.array,r=n.attributes.normal?n.attributes.normal.array:null,o=n.attributes.uv?n.attributes.uv.array:null,a=s.length/3;i.pos.push(s),i.nor.push(r||new Float32Array(s.length)),i.uv.push(o||new Float32Array(a*2)),i.vertices+=a,n.dispose()}function Ns(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new nt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let u=new nt().multiplyMatrices(s,a.matrixWorld);n1(h,a.geometry,u),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let p=0;p<o.pos.length;p+=1)a.set(o.pos[p],h*3),l.set(o.nor[p],h*3),c.set(o.uv[p],h*2),h+=o.pos[p].length/3;let u=new ot;u.setAttribute("position",new Ke(a,3)),u.setAttribute("normal",new Ke(l,3)),u.setAttribute("uv",new Ke(c,2)),u.computeBoundingSphere();let f=new Be(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function Ml(i,e,t){let n=new Es;n.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r+=1)n.lineTo(i[r][0],i[r][1]);n.closePath();let s=new Zr(n,{depth:e,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelSegments:1,steps:1,curveSegments:1});return s.translate(0,0,-e/2),s.rotateY(-Math.PI/2),s.computeVertexNormals(),s}function Ct(i,e,t,n,s,r,o,a,l){let c=new Be(new ke(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function po(i,e){let t=e||{},n=i.shape,s=n.length/2,r=wl(),o=t1(),a=new ft,l=[],c=new Set,h=t.simple?new fe({color:i.paint,roughness:.3,metalness:.62}):new $r({color:i.paint,roughness:.26,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),u=new fe({color:i.paintDark,roughness:.55,metalness:.35}),f=new fe({color:i.stripe,roughness:.4,metalness:.3,emissive:i.stripe,emissiveIntensity:.22}),p=new fe({color:i.glass,roughness:.12,metalness:.85}),g=o.rubber,x=new fe({color:i.rim,roughness:.3,metalness:.85}),m=new fe({color:i.rimDark,roughness:.6,metalness:.5}),d=new fe({color:i.headlight,emissive:i.headlight,emissiveIntensity:ho(!1).lamp,roughness:.3}),_=new fe({color:8369885,roughness:.06,metalness:.92,emissive:1584196,emissiveIntensity:.3}),y=new fe({color:12174282,roughness:.28,metalness:.88}),b=new fe({color:es.tailDim,emissive:i.taillight,emissiveIntensity:ll(!1),roughness:.35}),E=new fe({color:15265265,roughness:.6}),w=!!t.shadows,T=[[-s,.3],[s,.3],[s,n.noseHeight],[n.cabinFront+.06,n.beltHeight],[n.cabinRear-.18,n.beltHeight],[-s,n.beltHeight-.06]],L=new Be(Ml(T,n.width,.05),h);w&&(L.castShadow=!0),a.add(L);let v=[[n.cabinFront,n.beltHeight-.03],[n.roofFront,n.roofHeight],[n.roofRear,n.roofHeight],[n.cabinRear,n.beltHeight-.03]],S=new Be(Ml(v,n.width*.84,.03),p);w&&(S.castShadow=!0),a.add(S);function U(Q,Y,P,q,ce){let le=P-Q,Ae=q-Y,Xe=Math.hypot(le,Ae);if(!(Xe>.12))return;let Ve=new Be(new bt(n.width*.78,Xe),_);l.push({mesh:Ve,min:.75});let mt=0,At=-le/Xe,it=Ae/Xe;Ve.position.set(mt,(Y+q)/2+At*.035*ce,(Q+P)/2+it*.035*ce),Ve.rotation.x=Math.atan2(le,Ae)+(ce<0?Math.PI:0),a.add(Ve)}t.simple||(U(n.cabinFront,n.beltHeight-.02,n.roofFront,n.roofHeight,1),U(n.cabinRear,n.beltHeight-.02,n.roofRear,n.roofHeight,-1));let k=n.roofFront-.05,ie=n.roofRear+.05,I=[[ie,n.roofHeight-.04],[k,n.roofHeight-.04],[k-.02,n.roofHeight+.035],[ie+.02,n.roofHeight+.035]],N=new Be(Ml(I,n.width*.74,.02),h);w&&(N.castShadow=!0),a.add(N);let W=wu(n);for(let Q=0;Q<W.length;Q+=1){let Y=W[Q];for(let P=-1;P<=1;P+=2){let q=new Be(new ke(.16,.025,Y.length),f);q.position.set(P*n.width*.1,Y.y,Y.z),q.rotation.x=Y.tilt,l.push({mesh:q,min:.5}),a.add(q)}}let J=null,ne=null,z=null,ee=function(){return!1};if(!t.simple){ne=document.createElement("canvas"),ne.width=ne.height=256,z=new Lt(ne),z.colorSpace=et;let Q=new bt(1,1);Q.rotateX(-Math.PI/2);let Y=new fe({map:z,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});J=new Be(Q,Y),J.visible=!1,J.renderOrder=3,a.add(J),ee=function(P){let q=ne.getContext("2d");if(!q||typeof q.clearRect!="function"||(q.clearRect(0,0,256,256),!P||P==="none"))return z.needsUpdate=!0,!1;let ce="#f4f7f9";if(q.fillStyle=ce,q.strokeStyle=ce,P==="stripe")q.fillRect(22,0,24,256),q.fillRect(210,0,24,256);else if(P==="twin")q.fillRect(86,0,28,256),q.fillRect(142,0,28,256);else if(P==="racer"){q.font="bold 42px sans-serif",q.textAlign="center",q.textBaseline="middle";let le=[46,128,210];for(let Ae=0;Ae<le.length;Ae+=1){let Xe=le[Ae];q.fillStyle=ce,q.beginPath(),q.arc(128,Xe,42,0,Math.PI*2),q.fill(),q.fillStyle="#101418",q.fillText("07",128,Xe+4)}}else if(P==="chevron"){q.lineWidth=18,q.lineJoin="miter";for(let le=0;le<4;le+=1){let Ae=42+le*48;q.beginPath(),q.moveTo(Ae,32),q.lineTo(Ae+28,128),q.lineTo(Ae,224),q.stroke()}}else if(P==="checker")for(let le=0;le<8;le+=1)for(let Ae=0;Ae<8;Ae+=1)(Ae+le)%2===0&&q.fillRect(48+Ae*20,48+le*20,20,20);else return z.needsUpdate=!0,!1;return z.needsUpdate=!0,!0}}if(Ct(a,n.width*.94,.07,.34,u,0,.29,s-.06,w),Ct(a,n.width*.86,.1,.2,u,0,.33,-s+.02,w),!t.simple)for(let Q=-1;Q<=1;Q+=2)l.push({mesh:Ct(a,.08,.12,n.length*.46,u,Q*(n.width/2+.02),.37,0,!1),min:.75}),l.push({mesh:Ct(a,.16,.07,.14,u,Q*(n.width/2+.09),n.beltHeight+.08,n.cabinFront-.16,!1),min:.75});let F={wing:[],lip:[],ducktail:[]};{let Q=n.beltHeight+.28,Y=Ct(a,n.width*.9,.075,.4,u,0,Q,-s+.24,w);Y.castShadow=w,F.wing.push(Y);for(let ce=-1;ce<=1;ce+=2)F.wing.push(Ct(a,.08,.26,.12,u,ce*n.width*.32,Q-.14,-s+.28,!1)),F.wing.push(Ct(a,.045,.2,.44,u,ce*n.width*.46,Q+.05,-s+.24,!1));F.lip.push(Ct(a,n.width*.84,.065,.22,u,0,n.beltHeight+.02,-s+.08,w));let P=n.beltHeight+.17,q=Ct(a,n.width*.94,.08,.34,u,0,P,-s+.22,w);q.castShadow=w,F.ducktail.push(q),F.ducktail.push(Ct(a,n.width*.98,.12,.08,u,0,P+.09,-s+.08,w));for(let ce=-1;ce<=1;ce+=2)F.ducktail.push(Ct(a,.09,.18,.14,u,ce*n.width*.32,P-.11,-s+.26,!1))}Object.keys(F).forEach(function(Q){F[Q].forEach(function(Y){c.add(Y)})});let j=n.spoiler==="lip"?"lip":n.spoiler==="none"?"none":"wing";function X(Q){j=Q||"none";for(let Y of Object.keys(F)){let P=Y===j;F[Y].forEach(function(q){q.visible=P})}}X(j);let V=Ct(a,n.width*.88,.075,.24,u,0,n.beltHeight+.03,-s+.08,w);V.visible=!1;let pe=n.beltHeight+.42,ve=Ct(a,n.width*.96,.08,.44,u,0,pe,-s+.22,w);ve.visible=!1;let de=[];for(let Q=-1;Q<=1;Q+=2){let Y=Ct(a,.09,.3,.12,u,Q*n.width*.3,n.beltHeight+.27,-s+.26,!1);Y.visible=!1,de.push(Y)}c.add(V),c.add(ve),de.forEach(function(Q){c.add(Q)});let Le=ho(!1),Ie=new oi({map:r.glow,color:i.headlight,transparent:!0,opacity:Le.halo,blending:Mt,depthWrite:!1}),Te=[],Oe=n.noseHeight-.13;for(let Q=-1;Q<=1;Q+=2){Ct(a,.42,.1,.06,d,Q*n.width*.3,Oe,s+.012,!1);let Y=new Ki(Ie);Y.position.set(Q*n.width*.3,Oe,s+.24),Y.scale.set(Le.haloScale,Le.haloScale,1),a.add(Y),Te.push(Y)}let D=null;if(t.player){D=new tt({map:r.beam,color:i.headlight,transparent:!0,opacity:Le.beam,blending:Mt,depthWrite:!1});let Q=new bt(2.4,8.5);Q.rotateX(-Math.PI/2);for(let Y=-1;Y<=1;Y+=2){let P=new Be(Q,D);P.position.set(Y*n.width*.28,.035,s+4.25),P.renderOrder=2,a.add(P)}}let _e=n.beltHeight-.2,oe=Ct(a,n.width*.66,.075,.05,b,0,_e,-s-.018,!1);oe.renderOrder=1;for(let Q=-1;Q<=1;Q+=2)Ct(a,.34,.13,.05,b,Q*n.width*.31,_e,-s-.018,!1);t.simple||l.push({mesh:Ct(a,.46,.035,.04,b,0,n.roofHeight-.1,n.roofRear-.05,!1),min:.75});let be=new oi({map:r.glow,color:i.taillight,transparent:!0,opacity:.35,blending:Mt,depthWrite:!1}),ae=[],Ne=t.simple?[0]:[-n.width*.31,n.width*.31];for(let Q=0;Q<Ne.length;Q+=1){let Y=new Ki(be);Y.position.set(Ne[Q],_e,-s-.22),Y.scale.set(1.05,1.05,1),a.add(Y),ae.push(Y)}if(!t.simple){l.push({mesh:Ct(a,.48,.13,.03,E,0,n.beltHeight-.32,-s-.025,!1),min:.75});let Q=new pt(.078,.078,.22,10);Q.rotateX(Math.PI/2);let Y=[-n.width*.24,n.width*.24];for(let P=0;P<Y.length;P+=1){let q=new Be(Q,y);q.position.set(Y[P],.34,-s-.05),l.push({mesh:q,min:1}),a.add(q)}}let H=n.wheelRadius,A=n.wheelWidth,M=new pt(H,H,A,14);M.rotateZ(Math.PI/2);let C=new pt(H*.64,H*.64,A+.03,10);C.rotateZ(Math.PI/2);let G=new ke(A+.05,H*1.3,.1),B=Su(n),$=[],ue=[],xe=[],ye=[[-1,n.wheelFront],[1,n.wheelFront],[-1,n.wheelRear],[1,n.wheelRear]];for(let Q=0;Q<ye.length;Q+=1){let Y=ye[Q][0],P=ye[Q][1],q=new ft;q.userData.wheel=!0,q.position.set(Y*B,H,P);let ce=new ft,le=new Be(M,g);w&&(le.castShadow=!0),ce.add(le);let Ae=new Be(C,x);if(ce.add(Ae),xe.push(Ae),!t.simple){let Xe=new Be(G,m);l.push({mesh:Xe,min:1}),ce.add(Xe)}q.add(ce),a.add(q),$.push(ce),Q<2&&ue.push(q)}let me=new bt(n.width*1.75,n.length*1.28);me.rotateX(-Math.PI/2);let K=new Be(me,o.blob);if(K.position.y=.022,K.renderOrder=1,a.add(K),t.player&&i.underglow){let Q=new tt({map:r.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Mt,depthWrite:!1}),Y=new bt(n.width*1.55,n.length*1.3);Y.rotateX(-Math.PI/2);let P=new Be(Y,Q);P.position.y=.03,P.renderOrder=2,a.add(P)}function he(){if(t.simple){let le=[];a.traverseVisible(function(Ae){Ae.isMesh&&le.push(Ae)}),Ns(a,le,null);return}let Q=new Map;for(let le=0;le<l.length;le+=1)Q.set(l[le].mesh,l[le].min);let Y=[],P=[];a.updateMatrixWorld(!0),a.traverseVisible(function(le){if(!le.isMesh||le===J||c.has(le))return;let Ae=le.parent,Xe=!1;for(;Ae&&Ae!==a;){if(Ae.userData&&Ae.userData.wheel){Xe=!0;break}Ae=Ae.parent}if(Xe){Q.has(le)&&P.push({mesh:le,min:Q.get(le)});return}Y.push(le)});let q=Ns(a,Y,function(le){return Q.get(le)||0});l.length=0;for(let le=0;le<P.length;le+=1)l.push(P[le]);for(let le=0;le<q.length;le+=1)q[le].min>0&&l.push(q[le]);for(let le of Object.keys(F)){let Ae=Ns(a,F[le],null);F[le]=Ae.map(function(Xe){return Xe.mesh})}V=Ns(a,[V],null)[0].mesh,ve=Ns(a,[ve].concat(de),null)[0].mesh,de.length=0,V.visible=!1,ve.visible=!1,X(j)}he();let ge=0;function Fe(Q){ge=Math.max(0,Math.min(3,Math.round(Number.isFinite(Q)?Q:0)));let Y=Yh(ge);for(let P=0;P<l.length;P+=1){let q=l[P];q.mesh.visible=Y>=q.min-1e-9}}function De(Q,Y){let P=Y&&Y.paint?lu(Y.paint):null;P&&P.color?(h.color.set(P.color),u.color.set(P.dark||P.color)):Q&&Q.color?(h.color.set(Q.color),u.color.set(Q.dark||i.paintDark)):(h.color.set(i.paint),u.color.set(i.paintDark));let q=Y&&fl(Y.rims)||fl("stock");if(q){x.color.set(q.color),q.metalness!=null&&(x.metalness=q.metalness),q.roughness!=null&&(x.roughness=q.roughness);let le=q.radius||1;xe.forEach(function(Ae){Ae.scale.set(1,le,le)})}let ce=Y&&Y.spoiler||"stock";if(ce==="stock"?Q&&Q.design&&Q.design.spoilerOn===!1?X("none"):Q&&Q.carClass?X(Eu(Q.carClass).kind):X(n.spoiler==="lip"?"lip":n.spoiler==="none"?"none":"wing"):X("none"),V.visible=ce==="lip",ve.visible=ce==="wing",de.forEach(function(le){le.visible=ce==="wing"}),J){let le=ee(Y&&Y.decal||"none");J.visible=le,le&&(J.position.set(0,n.beltHeight+.012,0),J.scale.set(n.width*.86,1,n.length*.72))}}let Ce=!1;function Me(Q){let Y=!!Q;if(Y===Ce)return;Ce=Y,b.emissiveIntensity=ll(Y),b.emissive.set(Jh(Y)),be.opacity=Y?.85:.35;let P=Kh(Y);for(let q=0;q<ae.length;q+=1)ae[q].scale.set(1.05*P,1.05*P,1)}function Re(){a.parent&&a.parent.remove(a);let Q=new Set,Y=new Set;a.traverse(function(P){P.geometry&&!Q.has(P.geometry)&&(Q.add(P.geometry),typeof P.geometry.dispose=="function"&&P.geometry.dispose());let q=P.material?Array.isArray(P.material)?P.material:[P.material]:[];for(let ce=0;ce<q.length;ce+=1){let le=q[ce];!le||Y.has(le)||(Y.add(le),!(le===o.rubber||le===o.blob)&&typeof le.dispose=="function"&&le.dispose())}}),z&&typeof z.dispose=="function"&&z.dispose()}let He=!1;function $e(Q){let Y=!!Q;if(Y===He)return;He=Y;let P=ho(He);d.emissiveIntensity=P.lamp,Ie.opacity=P.halo;for(let q=0;q<Te.length;q+=1)Te[q].scale.set(P.haloScale,P.haloScale,1);D&&(D.opacity=P.beam)}return{group:a,wheels:$,steerPivots:ue,setBrake:Me,setNight:$e,setDetail:Fe,radius:H,paintMat:h,darkMat:u,applyLook:De,dispose:Re}}function Pu(i){return po(i,{shadows:!1,player:!1,simple:!0}).group}function Al(i,e){let t=xl(),n=po(t,{shadows:!0,player:!0}),s=n.group;s.rotation.order="YXZ",i.add(s);let r=new wt(.22,1.8,10,1,!0);r.rotateX(-Math.PI/2),r.translate(0,0,-.9);let o=new tt({color:16742938,transparent:!0,opacity:.85,blending:Mt,depthWrite:!1}),a=new tt({color:16773808,transparent:!0,opacity:.95,blending:Mt,depthWrite:!1}),l=new ft;[-.55,.55].forEach(H=>{let A=new Be(r,o);A.position.set(H,.58,-2),l.add(A);let M=new Be(r,a);M.position.set(H,.58,-2),M.scale.set(.45,.45,.62),l.add(M)}),l.visible=!1,s.add(l);let c=null,h=1,u=0,f=0,p=0,g=1,x=0;function m(H){c=H||null}function d(){if(!c){h=1,u=0,f=0,p=0,g=0,x=1;return}c.updateMatrixWorld();let H=c.matrixWorld.elements;h=H[0],u=H[1],f=H[2],p=H[4],g=H[5],x=H[6]}function _(H,A,M){let C=new Float32Array(H*18),G=new Float32Array(H*24),B=M?new Float32Array(H*12):null,$=new ot;$.setAttribute("position",new Ke(C,3)),$.setAttribute("color",new Ke(G,4)),B&&$.setAttribute("uv",new Ke(B,2)),$.setDrawRange(0,0);let ue=new Be($,A);return ue.frustumCulled=!1,ue.visible=!1,i.add(ue),{geo:$,mesh:ue,pos:C,col:G,uv:B,count:0,shown:0}}function y(H,A,M,C,G,B,$,ue,xe,ye,me,K,he,ge,Fe,De,Ce,Me,Re,He,$e,Q){let Y=H.pos,P=H.col,q=A*18,ce=A*24,le=[M,B,xe,M,xe,K],Ae=[C,$,ye,C,ye,he],Xe=[G,ue,me,G,me,ge];for(let Ve=0;Ve<6;Ve+=1)Y[q+Ve*3]=le[Ve],Y[q+Ve*3+1]=Ae[Ve],Y[q+Ve*3+2]=Xe[Ve],P[ce+Ve*4]=Fe,P[ce+Ve*4+1]=De,P[ce+Ve*4+2]=Ce,P[ce+Ve*4+3]=Me;if(H.uv){let Ve=H.uv,mt=A*12,At=[Re,$e,$e,Re,$e,Re],it=[He,He,Q,He,Q,Q];for(let yt=0;yt<6;yt+=1)Ve[mt+yt*2]=At[yt],Ve[mt+yt*2+1]=it[yt]}}function b(H,A){if(H.count=A,H.geo.attributes.position&&(H.geo.attributes.position.needsUpdate=!0,H.geo.attributes.color.needsUpdate=!0,H.geo.attributes.uv&&(H.geo.attributes.uv.needsUpdate=!0)),A<=0){H.shown=0,H.geo.setDrawRange(0,0),H.mesh.visible=!1;return}H.shown=A,H.geo.setDrawRange(0,A*6),H.mesh.visible=!0}let E=_(an.skidMarks,new tt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);E.mesh.renderOrder=1;let w=[];for(let H=0;H<an.skidMarks;H+=1)w.push({x:0,z:0,heading:0,life:0,alpha:.55});let T=0,L=0;function v(H,A,M,C){let G=w[T];T=(T+1)%w.length,G.x=H,G.z=A,G.heading=M,G.life=jx,G.alpha=C??.55,L+=1}let S=_(an.smokePuffs,new tt({map:wl().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);S.mesh.renderOrder=3;let U=[];for(let H=0;H<an.smokePuffs;H+=1)U.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:vl,drift:0});let k=0,ie=0;function I(H,A,M){let C=M||{},G=U[k];k=(k+1)%U.length,G.x=H,G.y=C.y!=null?C.y:.45,G.z=A,G.size=C.size!=null?C.size:1.5,G.alpha=C.alpha!=null?C.alpha:.3,G.life=vl,G.lifeMax=vl,G.drift=(Math.random()-.5)*.5,ie+=1}let N=an.sparks!=null?an.sparks:36,W=_(an.trailGhosts+N,new tt({color:16777215,vertexColors:!0,transparent:!0,blending:Mt,depthWrite:!1}),!1);W.mesh.renderOrder=4;let J=[];for(let H=0;H<an.trailGhosts;H+=1)J.push({x:0,z:0,heading:0,life:0});let ne=0,z=0;function ee(H,A,M){let C=J[ne];ne=(ne+1)%J.length,C.x=H,C.z=A,C.heading=M,C.life=Ru}let F=[];for(let H=0;H<N;H+=1)F.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let j=0;function X(H,A,M,C,G,B){let $=Math.max(1,Math.min(C!=null?C|0:12,F.length)),ue=Math.max(.2,G??1);for(let xe=0;xe<$;xe+=1){let ye=F[j];j=(j+1)%F.length;let me=M+(Math.random()-.5)*3,K=2.4+Math.random()*4.2+ue*2.4;ye.x=H+(Math.random()-.5)*.5,ye.y=.35+Math.random()*.5,ye.z=A+(Math.random()-.5)*.5,ye.vx=Math.sin(me)*K,ye.vy=1.4+Math.random()*3.2*ue,ye.vz=Math.cos(me)*K,ye.lifeMax=.26+Math.random()*.36+ue*.08,ye.life=ye.lifeMax,ye.size=.075+Math.random()*.075,ye.warm=B??.75}}function V(H,A){s.position.set(H.x,0,H.z),s.rotation.y=H.heading,Le=su(H.driftAngle,A);for(let M=0;M<n.steerPivots.length;M+=1)n.steerPivots[M].rotation.y=A*.42}let pe=0,ve=0,de=0,Le=0;function Ie(H,A,M){let C=M&&typeof M=="object"?M:{braking:!!M};if(pe+=H,n.setBrake(!!C.braking),A&&H>0){let me=Tu(A.speed,H,n.radius);for(let K=0;K<n.wheels.length;K+=1)n.wheels[K].rotation.x+=me}let G=iu(C.throttle||0,C.braking?1:0,A?A.speed:0);H>0&&(ve+=(G-ve)*Math.min(1,H*9),de+=(Le-de)*Math.min(1,H*10)),s.rotation.x=ve,s.rotation.z=de;for(let me=0;me<w.length;me+=1){let K=w[me];K.life<=0||(K.life-=H,K.life<0&&(K.life=0))}for(let me=0;me<U.length;me+=1){let K=U[me];K.life<=0||(K.life-=H,K.life<0&&(K.life=0),K.y+=H*1.55,K.x+=K.drift*H)}let B=!!(C.feel&&A);B&&A.speed>10&&!C.nitro?(z-=H,z<=0&&(z=.045,ee(A.x,A.z,A.heading))):z=0;for(let me=0;me<J.length;me+=1){let K=J[me];if(!(K.life<=0)&&(K.life-=H,K.life<=0||!B)){K.life=0;continue}}for(let me=0;me<F.length;me+=1){let K=F[me];K.life<=0||(K.life-=H,K.life<0&&(K.life=0),K.vy-=11*H,K.x+=K.vx*H,K.y+=K.vy*H,K.z+=K.vz*H,K.y<.05&&(K.y=.05,K.vy*=-.35,K.vx*=.55,K.vz*=.55))}d();let $=0;for(let me=0;me<w.length;me+=1){let K=w[me];if(K.life<=0)continue;let he=Math.min(1,K.life/1.4),ge=Math.cos(K.heading),Fe=-Math.sin(K.heading),De=Math.sin(K.heading),Ce=Math.cos(K.heading),Me=.17,Re=.9,He=K.x-ge*Me+De*Re,$e=K.z-Fe*Me+Ce*Re,Q=K.x+ge*Me+De*Re,Y=K.z+Fe*Me+Ce*Re,P=K.x+ge*Me-De*Re,q=K.z+Fe*Me-Ce*Re,ce=K.x-ge*Me-De*Re,le=K.z-Fe*Me-Ce*Re;y(E,$,He,.048,$e,Q,.048,Y,P,.048,q,ce,.048,le,.025,.031,.045,.66*K.alpha*he),$+=1}b(E,$);let ue=0;for(let me=0;me<U.length;me+=1){let K=U[me];if(K.life<=0)continue;let he=K.life/K.lifeMax,ge=K.size*(1+(1-he)*1.85)*.5,Fe=K.x-h*ge-p*ge,De=K.y-u*ge-g*ge,Ce=K.z-f*ge-x*ge,Me=K.x+h*ge-p*ge,Re=K.y+u*ge-g*ge,He=K.z+f*ge-x*ge,$e=K.x+h*ge+p*ge,Q=K.y+u*ge+g*ge,Y=K.z+f*ge+x*ge,P=K.x-h*ge+p*ge,q=K.y-u*ge+g*ge,ce=K.z-f*ge+x*ge,le=K.alpha*Math.pow(Math.max(0,he),1.2);y(S,ue,Fe,De,Ce,Me,Re,He,$e,Q,Y,P,q,ce,.8,.86,.94,le,0,0,1,1),ue+=1}b(S,ue);let xe=0;for(let me=0;me<J.length;me+=1){let K=J[me];if(K.life<=0||!B)continue;let he=K.life/Ru,ge=Math.cos(K.heading),Fe=-Math.sin(K.heading),De=Math.sin(K.heading),Ce=Math.cos(K.heading),Me=.95,Re=1.9,He=K.x-ge*Me+De*Re,$e=K.z-Fe*Me+Ce*Re,Q=K.x+ge*Me+De*Re,Y=K.z+Fe*Me+Ce*Re,P=K.x+ge*Me-De*Re,q=K.z+Fe*Me-Ce*Re,ce=K.x-ge*Me-De*Re,le=K.z-Fe*Me-Ce*Re;y(W,xe,He,.05,$e,Q,.05,Y,P,.05,q,ce,.05,le,1,.4,.2,.2*he),xe+=1}for(let me=0;me<F.length;me+=1){let K=F[me];if(K.life<=0)continue;let he=K.life/K.lifeMax,ge=K.size*(.35+he*.65)*.5,Fe=K.x-h*ge-p*ge,De=K.y-u*ge-g*ge,Ce=K.z-f*ge-x*ge,Me=K.x+h*ge-p*ge,Re=K.y+u*ge-g*ge,He=K.z+f*ge-x*ge,$e=K.x+h*ge+p*ge,Q=K.y+u*ge+g*ge,Y=K.z+f*ge+x*ge,P=K.x-h*ge+p*ge,q=K.y-u*ge+g*ge,ce=K.z-f*ge+x*ge;y(W,xe,Fe,De,Ce,Me,Re,He,$e,Q,Y,P,q,ce,1,.55+K.warm*.35,.18+K.warm*.3,he),xe+=1}b(W,xe);let ye=!!C.nitro;if(l.visible=ye,ye){let me=.9+Math.sin(pe*47)*.16+Math.random()*.25;l.scale.set(1.12,1.12,me*1.45),B&&(z-=H,z<=0&&(z=.03,ee(A.x,A.z,A.heading)))}}function Te(H,A){n.applyLook(H,A)}function Oe(H){n.setNight(H)}function D(H){n.setDetail(H)}Te(null,null);let _e=e||{};(_e.color||_e.dark)&&Te({color:_e.color||t.paint,dark:_e.dark||t.paintDark},null);let oe=null;function be(H,A){if(!H){oe&&(oe.visible=!1);return}let M=document.createElement("canvas");M.width=256,M.height=64;let C=M.getContext("2d"),G=A||"#f4f7fb";C.clearRect(0,0,256,64),C.fillStyle="rgba(6,9,17,0.82)",C.fillRect(6,8,244,48),C.strokeStyle=G,C.lineWidth=4,C.strokeRect(8,10,240,44),C.font="bold 32px system-ui, sans-serif",C.textAlign="center",C.textBaseline="middle",C.fillStyle=G,C.fillText(String(H).toUpperCase(),128,34);let B=new Lt(M);if(B.colorSpace=et,!oe)oe=new Ki(new oi({map:B,transparent:!0,depthWrite:!1})),oe.position.set(0,2.4,0),oe.scale.set(2.4,.6,1),oe.renderOrder=6,s.add(oe);else{let $=oe.material.map;oe.material.map=B,oe.material.needsUpdate=!0,$&&$!==B&&$.dispose(),oe.visible=!0}}function ae(){for(let H=0;H<w.length;H+=1)w[H].life=0;for(let H=0;H<U.length;H+=1)U[H].life=0;for(let H=0;H<J.length;H+=1)J[H].life=0;for(let H=0;H<F.length;H+=1)F[H].life=0}function Ne(){let H=0;for(let C=0;C<w.length;C+=1)w[C].life>0&&(H+=1);let A=0;for(let C=0;C<U.length;C+=1)U[C].life>0&&(A+=1);let M=0;for(let C=0;C<F.length;C+=1)F[C].life>0&&(M+=1);return{skids:{pooled:w.length,active:H,cap:an.skids,dropped:L},smoke:{pooled:U.length,active:A,cap:an.smoke,puffed:ie},sparks:{pooled:F.length,active:M,cap:N},batches:3,sceneChildren:i.children.length}}return{group:s,setPose:V,setCamera:m,setDesign:Te,setNight:Oe,setDetail:D,setLabel:be,dropSkid:v,puff:I,burst:X,clearEffects:ae,update:Ie,stats:Ne}}function Iu(i){let e=new ke(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],u=h.color||[1,1,1],f=c*s,p=c*t.length;for(let g=0;g<s;g+=1){let x=g*3;r[p+x]=t[x]*h.w+h.x,r[p+x+1]=t[x+1]*h.h+h.y,r[p+x+2]=t[x+2]*h.d+h.z,o[p+x]=n[x],o[p+x+1]=n[x+1],o[p+x+2]=n[x+2];let m=(f+g)*3;a[m]=u[0],a[m+1]=u[1],a[m+2]=u[2]}}e.dispose();let l=new ot;return l.setAttribute("position",new Ke(r,3)),l.setAttribute("normal",new Ke(o,3)),l.setAttribute("color",new Ke(a,3)),l.computeBoundingSphere(),l}function Lu(i){let e=new ft;e.visible=!1,i.add(e);let t=Iu([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new tt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new Be(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function Du(i,e=20){let t=Math.max(1,Math.floor(e)),n=new ft;n.visible=!1,i.add(n);let s=Iu([{w:1.9,h:.5,d:4,x:0,y:.6,z:0,color:[1,1,1]},{w:1.5,h:.45,d:1.7,x:0,y:1.03,z:-.18,color:[.56,.56,.56]}]),r=new tt({vertexColors:!0}),o=new rn(s,r,t);o.count=0,o.frustumCulled=!1,o.renderOrder=2,n.add(o);let a={position:{x:0,y:0,z:0},rotation:{y:0},matrix:new nt},l=new nt,c=new Ue;function h(f){let p=Array.isArray(f)?f:[],g=Math.min(t,p.length);if(g<=0){o.count=0,n.visible=!1;return}o.count=g,n.visible=!0;for(let x=0;x<g;x+=1){let m=p[x];a.position.x=Number.isFinite(m.x)?m.x:0,a.position.y=0,a.position.z=Number.isFinite(m.z)?m.z:0,a.rotation.y=Number.isFinite(m.heading)?m.heading:0,l.makeRotationY(a.rotation.y),l.setPosition(a.position.x,0,a.position.z),o.setMatrixAt(x,l);let d=typeof m.color=="string"&&m.color?m.color:"#3a8fd0";try{c.set(d)}catch{c.set("#3a8fd0")}o.setColorAt(x,c)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}function u(){n.visible=!1}return{group:n,mesh:o,setCars:h,hide:u}}var Nu=new fe({vertexColors:!0,roughness:.72,metalness:.12}),ku=new tt({vertexColors:!0,toneMapped:!1}),Uu=new tt({vertexColors:!0,toneMapped:!1});for(let i of[Nu,ku,Uu])i.userData.shared=!0;function Fu(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function mo(){let i=[],e=[];function t(s,r,o,a,l,c,h,u,f){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,l,c,h,u=0,f=0,p=0){return t(i,new ke(r,o,a),s,l,c,h,u,f,p),n},glowBox(s,r,o,a,l,c,h,u=0,f=0,p=0){return t(e,new ke(r,o,a),s,l,c,h,u,f,p),n},cyl(s,r,o,a,l,c,h,u,f=0,p=0,g=0){return t(i,new pt(r,o,a,l),s,c,h,u,g,f,p),n},glowCyl(s,r,o,a,l,c,h,u,f=0,p=0,g=0){return t(e,new pt(r,o,a,l),s,c,h,u,g,f,p),n},cone(s,r,o,a,l,c,h,u=0,f=0,p=0){return t(i,new wt(r,o,a),s,l,c,h,u,f,p),n},glowCone(s,r,o,a,l,c,h,u=0,f=0,p=0){return t(e,new wt(r,o,a),s,l,c,h,u,f,p),n},sphere(s,r,o,a,l,c,h=1,u=1,f=1){let p={geo:new li(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(p),(h!==1||u!==1||f!==1)&&p.geo.applyMatrix4(new nt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,l,c){return t(e,new li(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,u,f,p=0,g=0,x=0){return t(i,new Ps(r,o,a,l,c),s,h,u,f,g,p,x),n},glowTorus(s,r,o,a,l,c,h,u,f,p=0,g=0,x=0){return t(e,new Ps(r,o,a,l,c),s,h,u,f,g,p,x),n},build(s){let r=new ft;if(s){let l=El(i.concat(e),Uu);return l&&r.add(l),r}let o=El(i,Nu);o&&r.add(o);let a=El(e,ku);return a&&r.add(a),r}};return n}function El(i,e){if(!i.length)return null;let t=[],n=new O,s=new hn,r=new Yi,o=new O(1,1,1),a=new nt,l=0;for(let x=0;x<i.length;x+=1){let m=i[x],d=m.geo.index?m.geo.toNonIndexed():m.geo.clone();r.set(m.rx||0,m.ry||0,m.rz||0),s.setFromEuler(r),a.compose(n.set(m.x||0,m.y||0,m.z||0),s,o),d.applyMatrix4(a);let _=d.attributes.position.array,y=d.attributes.normal?d.attributes.normal.array:new Float32Array(_.length),b=d.attributes.uv?d.attributes.uv.array:new Float32Array(_.length/3*2),E=new Ue(m.color),w=_.length/3;t.push({pos:_,nor:y,uv:b,color:E,vc:w}),l+=w,m.geo.dispose(),d.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*3),p=0;for(let x=0;x<t.length;x+=1){let m=t[x];c.set(m.pos,p*3),h.set(m.nor,p*3),u.set(m.uv,p*2);for(let d=0;d<m.vc;d+=1){let _=(p+d)*3;f[_]=m.color.r,f[_+1]=m.color.g,f[_+2]=m.color.b}p+=m.vc}let g=new ot;return g.setAttribute("position",new Ke(c,3)),g.setAttribute("normal",new Ke(h,3)),g.setAttribute("uv",new Ke(u,2)),g.setAttribute("color",new Ke(f,3)),g.computeBoundingSphere(),new Be(g,e)}var Tl=null,ks=null,dn=null;function i1(i,e,t){let n=ui(t);if(dn&&dn.track===i&&dn.atmosphere===n)return dn;dn&&(dn.mat.dispose(),dn.tex&&dn.tex.dispose());let s=s1(i,e,n);s.userData.shared=!0;let r=new tt({map:s,toneMapped:!1,side:kt});return r.userData.shared=!0,dn={track:i,atmosphere:n,tex:s,mat:r},dn}function s1(i,e,t){let n=Fu(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let p=0;p<2;p+=1)(f+p)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+p*16,16,16),s.fillRect(496-(f+1)*16,22+p*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=ui(t),l=a==="base"?"":" \xB7 "+yu(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let u=new Lt(n);return u.colorSpace=et,u}function r1(){if(Tl)return Tl;let i=Fu(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Lt(i);return t.colorSpace=et,t.userData.shared=!0,Tl=t,t}function o1(){return ks||(ks=new tt({map:r1(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),ks.userData.shared=!0,ks)}function Ou(i,e,t,n){let s=new bt(e,t);return new Be(s,n)}function a1(i,e,t){let n=mo(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(p=>{n.box(h,1.1,l,1.1,p*a,l/2,0),n.glowBox(u,.22,l*.55,.25,p*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,p*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,p*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?u:f,.75,.9,.18,-2.2+p*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+p*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let p=0;p<5;p+=1)n.cone("#b5663c",.5+p%2*.25,1.6,5,-a+1+p*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let p=0;p<7;p+=1)n.box(p%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+p*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",10,8,2.4,0,4,0),n.box("#10151c",4.6,5.6,.3,0,2.9,1.25),n.torus("#58626b",2.4,.45,5,12,Math.PI,0,5.7,1.35),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,a*3,3.2,1.35),n.glowSphere("#ffd58a",.35,6,a*1.9,4.6,1.7)}),n.box("#5b3a24",7.2,.55,.6,0,6.35,1.35),n.cone("#eef5fa",3,2.4,4,0,9.1,0,Math.PI/4);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,c,.85,h*6.2,c/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let u=a[(l+h+c)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function l1(i,e,t,n){let s=mo(),o=i.width/2+1.35;[-1,1].forEach(c=>{s.box("#2b333d",.75,7,.75,c*o,3.5,0),s.box(e.accent||"#ffb703",.85,.5,.85,c*o,.35,0)}),s.box("#2b333d",o*2+1.2,.85,.7,0,7,0),s.glowBox(e.accent||"#ffb703",o*2-.6,.16,.78,0,6.72,0);let a=s.build(!0),l=Ou(t,Math.min(i.width*.86,10.5),2.1,n);return l.position.set(0,5.45,.38),l.rotation.y=Math.PI,a.add(l),a}function c1(i){let e=new bt(i.width,1.6);e.rotateX(-Math.PI/2);let t=new Be(e,o1());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function h1(i,e){let t=mo(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function u1(i,e,t,n){let s=mo(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=Ou(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function f1(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let u=t(o,a),f=c.index?c.toNonIndexed():c.clone();f.applyMatrix4(h);let p=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(p.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(p.length/3*2),m=f.attributes.color?f.attributes.color.array:null,d=p.length/3;u.pos.push(p),u.nor.push(g),u.uv.push(x),u.col.push(m),u.chunks.push({index:l,start:u.vertices,count:d}),u.vertices+=d,f.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let u=0;u<h.length;u+=1)n(h[u],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),u=new Float32Array(l.vertices*2),f=new Float32Array(l.vertices*3);f.fill(1);let p=0;for(let m=0;m<l.pos.length;m+=1)c.set(l.pos[m],p*3),h.set(l.nor[m],p*3),u.set(l.uv[m],p*2),l.col[m]&&f.set(l.col[m],p*3),p+=l.pos[m].length/3;let g=new ot;g.setAttribute("position",new Ke(c,3)),g.setAttribute("normal",new Ke(h,3)),g.setAttribute("uv",new Ke(u,2)),g.setAttribute("color",new Ke(f,3)),g.computeBoundingSphere();let x=new Be(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function Cl(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function d1(i,e){let t=new ft,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(z=>new Ue(z));function o(z,ee,F){let j=Math.cos(z.ry),X=Math.sin(z.ry);return{x:z.x+ee*j+F*X,z:z.z-ee*X+F*j}}ml(i).forEach(function(z,ee){for(let F=0;F<3;F+=1)for(let j=0;j<14;j+=1){if((j+F+ee)%2===0)continue;let X=o(z,-1.2+F*1.05,-6+j*.92);n.push({x:X.x,y:1.49+F*.42,z:X.z,phase:(j*.7+F*1.3+ee)%6.28})}[-1,1].forEach(function(F,j){let X=o(z,2.25,F*6.1);s.push({x:X.x,y:2.35,z:X.z,ry:z.ry,phase:(ee+j)*1.7})})}),[.18,.38,.58,.78].forEach(function(z,ee){let F=ee%2===0?1:-1,j=ro(i,z,F,4.6);for(let V=0;V<5;V+=1){let pe=o(j,-1.2+V*.6,V%2*.7);n.push({x:pe.x,y:.02,z:pe.z,phase:(V*1.1+ee)%6.28})}let X=o(j,1.9,.2);s.push({x:X.x,y:2.35,z:X.z,ry:j.ry,phase:ee*1.9})});let a=new ke(.26,.5,.26).toNonIndexed(),l=new ke(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,u=a.attributes.normal.array,f=l.attributes.normal.array,p=new Float32Array(c.length+h.length),g=new Float32Array(u.length+f.length);p.set(c,0),p.set(h,c.length),g.set(u,0),g.set(f,u.length);let x=new ot;x.setAttribute("position",new Ke(p,3)),x.setAttribute("normal",new Ke(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let m=new fe({color:16777215,roughness:.9}),d=new rn(x,m,n.length),_=new dt;for(let z=0;z<n.length;z+=1){let ee=n[z];_.position.set(ee.x,ee.y+.25,ee.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(z,_.matrix),d.setColorAt(z,r[z%r.length])}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere(),d.userData.lux=!0,t.add(d);let y=new bt(.9,.55),b=new tt({color:16777215,side:kt,toneMapped:!1}),E=new rn(y,b,s.length);for(let z=0;z<s.length;z+=1){let ee=s[z];_.position.set(ee.x,ee.y,ee.z),_.rotation.set(0,ee.ry,0),_.updateMatrix(),E.setMatrixAt(z,_.matrix),E.setColorAt(z,r[(z+2)%r.length])}E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),E.computeBoundingSphere(),E.userData.lux=!0,t.add(E);let w=new ke(.34,.34,.14),T=new tt({color:16777215,toneMapped:!1}),L=new rn(w,T,5),v=i.finish,S=Math.cos(v.heading),U=-Math.sin(v.heading),k=Math.sin(v.heading),ie=Math.cos(v.heading);for(let z=0;z<5;z+=1){let ee=-3.2+z*1.6;_.position.set(v.x+S*ee+k*.46,6.3,v.z+U*ee+ie*.46),_.rotation.set(0,v.heading,0),_.updateMatrix(),L.setMatrixAt(z,_.matrix),L.setColorAt(z,new Ue("#3a1111"))}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.computeBoundingSphere(),t.add(L);let I=new Ue("#ff2f3f"),N=new Ue("#4dff88"),W=new Ue("#3a1111"),J=new dt;function ne(z,ee){for(let F=0;F<n.length;F+=1){let j=n[F],X=Math.sin(z*2.2+j.phase)*.035;_.position.set(j.x,j.y+.25+X,j.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(F,_.matrix)}d.instanceMatrix.needsUpdate=!0;for(let F=0;F<s.length;F+=1){let j=s[F];J.position.set(j.x,j.y,j.z),J.rotation.set(0,j.ry+Math.sin(z*1.7+j.phase)*.12,Math.sin(z*3.1+j.phase)*.18),J.updateMatrix(),E.setMatrixAt(F,J.matrix)}if(E.instanceMatrix.needsUpdate=!0,ee){let F=Math.max(0,Math.min(5,ee.lit|0));for(let j=0;j<5;j+=1)L.setColorAt(j,ee.green?N:j<F?I:W)}else{let F=z%5,j=F<3?Math.min(5,Math.floor(F/.6)):5;for(let X=0;X<5;X+=1)L.setColorAt(X,X<j?j===5?N:I:W)}L.instanceColor&&(L.instanceColor.needsUpdate=!0)}return{group:t,animate:ne}}function zu(i,e,t){let n=new ft,s=i1(i,e,t),r=new fe({color:16777215,roughness:.72}),o=du(i),a=ts(o.length),l=o.map((E,w)=>o[a[w]]),c=new rn(new ke(.36,.14,1.7),r,l.length),h=new dt,u=pu(e).map(E=>new Ue(E));for(let E=0;E<l.length;E+=1){let w=l[E];h.position.set(w.x,.075,w.z),h.rotation.set(0,w.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(E,h.matrix),c.setColorAt(E,u[w.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let f=f1(),p=c1(i);f.addGroup(p,"line",null);let g=l1(i,e,s.tex,s.mat);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),gu(i).forEach(function(E,w){let T=u1(E,e,s.tex,s.mat);T.position.set(E.x,0,E.z),T.rotation.y=E.ry,f.addGroup(T,"sign",w)}),ml(i).forEach(function(E,w){let T=h1(E,e);T.position.set(E.x,0,E.z),T.rotation.y=E.ry,f.addGroup(T,"stand",w)}),fu(i).forEach(function(E,w){let T=a1(E,i,e);T.position.set(E.x,0,E.z),T.rotation.y=E.ry,E.scale&&E.scale!==1&&T.scale.setScalar(E.scale),f.addGroup(T,"landmark",w)});let x=d1(i,e);n.add(x.group),n.userData.animate=x.animate;let m=f.build(n),d=m.filter(function(E){return E.category==="landmark"}),_=m.filter(function(E){return E.category==="sign"}),y=m.filter(function(E){return E.category==="stand"});function b(E){for(let w=0;w<d.length;w+=1){let T=d[w];Cl(T.mesh,T.chunks,E.landmarkCount)}for(let w=0;w<_.length;w+=1){let T=_[w];Cl(T.mesh,T.chunks,E.signCount)}for(let w=0;w<y.length;w+=1){let T=y[w];Cl(T.mesh,T.chunks,E.standCount)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*E.kerbKeep))),x.group.visible=E.standCount>0}return{group:n,kerbMesh:c,landmarks:d.map(function(E){return E.mesh}),signs:_.map(function(E){return E.mesh}),stands:y.map(function(E){return E.mesh}),applyProfile:b}}var Bu=900,p1=Math.PI*2;function m1(i,e){return{x:Math.sin(e)*i,z:Math.cos(e)*i}}function fi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var ns={},Hu=null,go=null,xo=null;function Dl(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Os(i,e,t){if(i!==Hu){for(let n of Object.keys(ns)){let s=ns[n];s&&typeof s.dispose=="function"&&s.dispose(),delete ns[n]}Hu=i}return ns[e]||(ns[e]=Dl(t())),ns[e]}function is(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Yn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function Rl(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function yo(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,is(e.sunGlow,.95)),o.addColorStop(.3,is(e.sunGlow,.5)),o.addColorStop(1,is(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function g1(i,e,t){let n=e||io(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=fi(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,l,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,l);let f=h.createLinearGradient(0,l,0,l*.42);if(f.addColorStop(0,is(n.skyGlow,.85)),f.addColorStop(.3,is(n.skyGlow,.26)),f.addColorStop(1,is(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,l*.42,a,l*.58),s==="night"){Rl(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){Rl(h,o,a,l);let g=s==="sunset"?360:120,x=172,m=h.createRadialGradient(g,x,8,g,x,150);m.addColorStop(0,"rgba(255,235,180,0.85)"),m.addColorStop(.35,"rgba(255,170,90,0.35)"),m.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=m,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let d=0;d<6;d+=1)h.fillRect(0,118+d*14,512,5)}else if(s==="rain"){Rl(h,o,a,l);let g=Yn(23);for(let m=0;m<28;m+=1){let d=g()*512,_=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(d,_,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Yn(41);for(let x=0;x<24;x+=1){let m=g()*512,d=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(m,d,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),yo(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){yo(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Yn(67);for(let m=0;m<9;m+=1){let d=x()*512,_=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(d,_,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){yo(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let m=0;m<7;m+=1)h.fillRect(0,128+m*16,512,5);let x=Yn(71);for(let m=0;m<12;m+=1){let d=x()*512,_=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(d,_,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){yo(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let m=0;m<6;m+=1)h.fillRect(0,138+m*13,512,4+m%2);let x=Yn(83);for(let m=0;m<7;m+=1){let d=x()*512,_=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(d,_,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Yn(97);for(let m=0;m<30;m+=1){let d=g()*512,_=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(d,_,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let m=h.createRadialGradient(356,176,6,356,176,146);m.addColorStop(0,"rgba(255,244,214,0.75)"),m.addColorStop(.34,"rgba(255,216,164,0.28)"),m.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=m,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let d=Yn(59);for(let _=0;_<12;_+=1){let y=d()*512,b=40+d()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,b,46+d()*70,7+d()*6,0,0,Math.PI*2),h.fill()}}let p=new Lt(c);return p.colorSpace=et,p}function Gu(i,e,t){return Os(i,t!=null&&t<1?"skyLow":"sky",function(){return g1(i,e,t)})}function x1(i){let e=fi(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Lt(e);return n.colorSpace=et,n.wrapS=n.wrapT=Hn,n.repeat.set(9,9),n.anisotropy=4,n}function y1(i){return Os(i,"ground",function(){return x1(i)})}function _1(i,e){let s=fi(256,512),r=s.getContext("2d"),o=Yn(101),a=e||oo({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let p=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,p,256*.875,2)}let c=a==="wet"?700:1500;for(let f=0;f<c;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let p=30+f*78;r.beginPath(),r.moveTo(p,0);for(let g=0;g<=512;g+=64)r.lineTo(p+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let p=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(p,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(p-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let p=o()*256;r.beginPath(),r.ellipse(p,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let p=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=p+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let p=r.createLinearGradient(256,0,186,0);p.addColorStop(0,"rgba(244,251,255,0.92)"),p.addColorStop(.45,"rgba(228,242,250,0.55)"),p.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=p,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new Lt(s);return u.colorSpace=et,u.wrapS=Vt,u.wrapT=Hn,u.anisotropy=8,u}function b1(i,e){return Os(i,"road",function(){return _1(i,e)})}function v1(i,e){let t=fi(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Lt(t);return s.colorSpace=et,s.wrapS=Vt,s.wrapT=Hn,s.anisotropy=8,s}function M1(i,e){return Os(i,"kerb",function(){return v1(i,e)})}function Vu(){if(xo)return xo;let i=fi(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Lt(i);return n.colorSpace=et,n.wrapS=Vt,n.wrapT=Hn,xo=Dl(n),xo}function S1(i){let e=fi(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Lt(e);return n.colorSpace=et,n}function Nl(i){return Os(i,"window",function(){return S1(i)})}function ss(){if(go)return go;let i=fi(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Lt(i);return n.colorSpace=et,go=Dl(n),go}function Us(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let u=0;u<r;u+=1){let f=i[u],p=f.tz,g=-f.tx;o[u*6]=f.x+p*(c+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(c+e),o[u*6+3]=f.x+p*(c-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(c-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,p=u*2,g=u*2+1,x=f*2,m=f*2+1;l.push(p,g,x,g,m,x)}let h=new ot;return h.setAttribute("position",new Ke(o,3)),h.setAttribute("uv",new Ke(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function ht(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function di(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Fs=null,_o=null,Il=null,Pl=4;function w1(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<Pl;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/p1+.5)*Pl)%Pl;n[a].push(s)}return n.filter(function(s){return s.length>0})}function we(i,e,t,n,s,r){return n.length?Xu(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Ll(i,e,t,n,s,r,o){return n.length?Xu(i,e,t,n,s,s,r,o):null}function Xu(i,e,t,n,s,r,o,a){let l=w1(n,Il),c=null;for(let h=0;h<l.length;h+=1){let u=l[h],f=a&&Fs?ts(u.length):u.map(function(m,d){return d}),p=f.map(function(m){return n[u[m]]}),g=new rn(e,t,p.length),x=new dt;for(let m=0;m<p.length;m+=1){let d=p[m];x.position.set(d.x,d.y||0,d.z),x.rotation.set(d.rx||0,d.ry||0,d.rz||0);let _=d.scale||1;x.scale.set(d.sx||_,d.sy||_,d.sz||_),x.updateMatrix(),g.setMatrixAt(m,x.matrix);let y=r[u[f[m]]];y&&g.setColorAt(m,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),_o&&_o.push(g),a&&Fs&&Fs.push({mesh:g,total:p.length,key:a}),c||(c=g)}return c}function pi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new ot;o.setAttribute("position",new Ke(r,3));let a=new Ji({map:ss(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Mt,depthWrite:!1,sizeAttenuation:!0}),l=new ws(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function A1(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],m=g%2===0?-1:1,d=ht(x,m,s+1.25),_={x:d.x,y:2.8+g%3*.8,z:d.z,ry:d.ry};(g%2===0?l:c).push(_)}let h=new ke(.12,.32,2.4),u=new fe({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new fe({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),p=i.children.length;we(i,h,u,l,!1),we(i,h,f,c,!1);for(let g=p;g<i.children.length;g+=1)i.children[g].userData.lux=!0;pi(i,l.concat(c),n.secondary,2.4,.38)}function E1(i,e,t){let n=new ft,s=i.width/2,r=!!e.wet||oo(i)==="wet",o=oo(i),a=t||io(e),l=new Be(Us(i.samples,s+2.4,.012,10),new fe({color:e.shoulder,roughness:r?.38:.98,metalness:r?.3:.02,side:kt,map:null}));l.receiveShadow=!0,n.add(l);let c=new Be(Us(i.samples,s,.03,5.5),new fe({map:b1(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:kt}));c.receiveShadow=!0,n.add(c);let h=new fe({map:M1(e,a),roughness:.5,metalness:.05,side:kt});for(let u=-1;u<=1;u+=2){let f=new Be(Us(i.samples,.28,.046,1.8,u*(s-.3)),h);n.add(f)}if(r){let u=new Be(Us(i.samples,s*.96,.04,8),new tt({map:Vu(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Mt,depthWrite:!1}));u.userData.lux=!0,n.add(u);let f=new tt({map:ss(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Mt,depthWrite:!1,side:kt}),p=new bt(1,1);p.rotateX(-Math.PI/2);let g=i.samples.length,x=[];for(let d=0;d<14;d+=1){let _=i.samples[Math.floor(d/14*g)],y=_.tz,b=-_.tx,w=(d%2===0?1:-1)*(s*.35+d*7%3*.8);x.push({x:_.x+y*w,y:.052,z:_.z+b*w,ry:_.heading,sx:2.4+d%3,sz:5+d%4})}let m=n.children.length;we(n,p,f,x,!1,"keep");for(let d=m;d<n.children.length;d+=1)n.children[d].userData.lux=!0}else{let u=new Be(Us(i.samples,s*.92,.041,7),new tt({map:Vu(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Mt,depthWrite:!1}));u.userData.lux=!0,n.add(u)}return n}function qt(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],u=ht(h,l,t);(l<0?o:a).push(Object.assign(u,{k:c}))}return{left:o,right:a,count:r}}function T1(i,e,t){let n=i.width/2,s=qt(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(S=>{S.k%4===0?o.push({x:S.x,y:.4,z:S.z,ry:S.ry}):r.push({x:S.x,y:.4,z:S.z,ry:S.ry})});let a=new ke(.55,.8,3.2);we(t,a,new fe({color:3422786,roughness:.9}),r,!0,"keep"),we(t,a,new fe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new ke(.22,7.2,.22),c=new ke(1.5,.26,.6),h=new fe({color:2764598,roughness:.8}),u=new fe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new bt(1,1);f.rotateX(-Math.PI/2);let p=new tt({map:ss(),color:e.windowColor,transparent:!0,opacity:.24,blending:Mt,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],m=[],d=[];for(let S=0;S<g;S+=1){let U=S%2===0?-1:1,k=i.samples[Math.floor(S/g*i.samples.length)],ie=ht(k,U,n+2.3);x.push({x:ie.x,y:3.6,z:ie.z,ry:ie.ry}),m.push({x:ie.x,y:7.35,z:ie.z,ry:ie.ry}),d.push({x:ie.x,y:.05,z:ie.z,ry:0,scale:15})}we(t,l,h,x,!1,"lampKeep"),we(t,c,u,m,!1,"lampKeep"),we(t,f,p,d,!1,"lampKeep"),pi(t,m.map(S=>({x:S.x,y:S.y-.2,z:S.z})),e.windowColor,3.4,.6);let _=Nl(e),y=new fe({color:790551,roughness:.95}),b=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],E=b.map(S=>new fe({color:S,roughness:.85,emissive:16777215,emissiveMap:_,emissiveIntensity:1.25})),w=b.map(()=>[]),T=[],L=Math.max(14,Math.round(i.length/17));for(let S=0;S<L;S+=1){let U=i.samples[Math.floor(S/L*i.samples.length)],k=di(i,U),ie=n+14+S*7%12,I=8+S*5%6,N=8+S*3%5,W=10+S*13%19,J=U.x+k.x*ie,ne=U.z+k.z*ie,z=U.heading+(S%3-1)*.14;w[S%b.length].push({x:J,y:W/2,z:ne,ry:z,sx:I,sy:W,sz:N}),T.push({x:J,y:W+.16,z:ne,ry:z,sx:I+.5,sy:.32,sz:N+.5})}let v=new ke(1,1,1);for(let S=0;S<w.length;S+=1)we(t,v,E[S],w[S],!1,"keep");we(t,v,y,T,!1,"keep")}function C1(i,e,t){let n=i.width/2,s=qt(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(d=>{d.k%2===0?r.push({x:d.x,y:.35,z:d.z,ry:d.ry}):o.push({x:d.x,y:.35,z:d.z,ry:d.ry})});let a=new ke(.35,.7,2.6);we(t,a,new fe({color:15789540,roughness:.65}),r,!0,"keep"),we(t,a,new fe({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let d=0;d<c;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/c*i.samples.length)],b=ht(y,_,n+6+d*11%16),E=1.2+d*7%18/10;l.push({x:b.x,y:E*.35,z:b.z,ry:d*1.7,scale:E})}we(t,new un(1,0),new fe({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let d=0;d<h;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/h*i.samples.length)],b=ht(y,_,n+4+d*7%10),E=.8+d*5%7/10;u.push({x:b.x,y:2.3*E,z:b.z,ry:d*.7,rz:(d%5-2)*.04,scale:E}),f.push({x:b.x+(d%3-1)*.2,y:5.1*E,z:b.z,ry:d*.9,scale:E})}we(t,new pt(.16,.28,4.8,6),new fe({color:7031344,roughness:.95}),u,!1,"keep");let p=new fe({color:3111492,roughness:.9});we(t,new wt(1.7,1.2,6),p,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],m=[];for(let d=0;d<g;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/g*i.samples.length)],b=ht(y,_,n+2.2);x.push({x:b.x,y:3.3,z:b.z,ry:b.ry}),m.push({x:b.x,y:6.75,z:b.z,ry:b.ry})}we(t,new pt(.1,.14,6.6,6),new fe({color:4931640,roughness:.7}),x,!1,"lampKeep"),we(t,new ke(1.1,.24,.5),new fe({color:16769704,emissive:16766346,emissiveIntensity:1.8}),m,!1,"lampKeep")}function R1(i,e,t){let n=i.width/2,s=qt(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),we(t,new ke(.2,1.3,.2),new fe({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new wt(1.15,4.6,6),a=new fe({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=ts(l),h=[],u=[],f=[new Ue("#1f4a36"),new Ue("#2a5d42"),new Ue("#1b4030")];for(let y=0;y<c.length;y+=1){let b=c[y],E=b%2===0?-1:1,w=i.samples[Math.floor(b/l*i.samples.length)],T=ht(w,E,n+4.5+b*13%20),L=.75+b*7%10/10;h.push({x:T.x,y:2.2*L,z:T.z,ry:b*.9,scale:L}),u.push(f[b%f.length])}h.length&&Ll(t,o,a,h,u,!1,"keep");let p=[];for(let y=0;y<28;y+=1){let b=y%2===0?1:-1,E=i.samples[Math.floor(y/28*i.samples.length)],w=ht(E,b,n+5+y*17%18),T=.8+y*5%14/10;p.push({x:w.x,y:T*.3,z:w.z,ry:y*1.3,scale:T})}we(t,new un(1,0),new fe({color:7766667,roughness:1}),p,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],m=[];for(let y=0;y<g;y+=1){let b=y%2===0?-1:1,E=i.samples[Math.floor(y/g*i.samples.length)],w=ht(E,b,n+2.1);x.push({x:w.x,y:2.9,z:w.z,ry:w.ry}),m.push({x:w.x,y:5.85,z:w.z,ry:w.ry})}we(t,new pt(.1,.14,5.8,6),new fe({color:4936796,roughness:.7}),x,!1,"lampKeep"),we(t,new ke(.8,.26,.5),new fe({color:16774358,emissive:16769704,emissiveIntensity:2}),m,!1,"lampKeep");let d=new wt(52,70,6),_=[];for(let y=0;y<9;y+=1){let b=y/9*Math.PI*2+.3,E=190+y%3*28,w=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(b)*E,y:30*w,z:i.bounds.cz+Math.cos(b)*E,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}we(t,d,new fe({color:10467273,roughness:1}),_,!1)}function Wu(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new ke(2.5,2.6,6.2);a.translate(0,1.3,0);let l=qt(i,10,n+.9),c=l.left.concat(l.right).map(k=>({x:k.x,y:.45,z:k.z,ry:k.ry}));we(t,new ke(.5,.9,2.6),new fe({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let k=-1;k<=1;k+=2)for(let ie=0;ie<u;ie+=1){let I=r[Math.floor(ie/u*o)],N=ht(I,k,n+3.4),W=h[(ie+(k>0?2:0))%h.length];W.push({x:N.x,y:0,z:N.z,ry:N.ry+(ie%2*.18-.09)}),ie%4===1&&W.push({x:N.x,y:2.6,z:N.z,ry:N.ry+.12})}for(let k=0;k<s.length;k+=1)h[k].length&&we(t,a,new fe({color:s[k],roughness:.75,metalness:.2}),h[k],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],p=new ke(1,1,1),g=new fe({color:1317150,roughness:.9}),x=f.map(()=>[]),m=[],d=Math.max(6,Math.round(i.length/55));for(let k=0;k<d;k+=1){let ie=r[Math.floor((k+.4)/d*o)],I=di(i,ie),N=n+20+k*7%9,W=12+k%3*3,J=8+k%2*3,ne=5+k%3*2,z=ie.x+I.x*N,ee=ie.z+I.z*N,F=ie.heading+(k%3-1)*.1;x[k%f.length].push({x:z,y:ne/2,z:ee,ry:F,sx:W,sy:ne,sz:J}),m.push({x:z,y:ne+.22,z:ee,ry:F,sx:W+.5,sy:.44,sz:J+.5})}for(let k=0;k<x.length;k+=1)we(t,p,new fe({color:f[k],roughness:.85,metalness:.15}),x[k],!1,"keep");we(t,p,g,m,!1,"keep");let _=new fe({color:2763565,roughness:.85}),y=new fe({color:16765578,emissive:16757575,emissiveIntensity:2.2}),b=new ke(.24,8,.24),E=new ke(1.4,.28,.7),w=new bt(1,1);w.rotateX(-Math.PI/2);let T=new tt({map:ss(),color:16757575,transparent:!0,opacity:.18,blending:Mt,depthWrite:!1}),L=[],v=[],S=[],U=Math.max(5,Math.round(i.length/62));for(let k=0;k<U;k+=1){let ie=k%2===0?-1:1,I=r[Math.floor(k/U*o)],N=ht(I,ie,n+2.2);L.push({x:N.x,y:4,z:N.z,ry:N.ry}),v.push({x:N.x,y:8.15,z:N.z,ry:N.ry}),S.push({x:N.x,y:.05,z:N.z,ry:0,scale:15})}we(t,b,_,L,!1,"lampKeep"),we(t,E,y,v,!1,"lampKeep"),we(t,w,T,S,!1,"lampKeep"),pi(t,v.map(k=>({x:k.x,y:k.y-.15,z:k.z})),"#ffb347",3.2,.55)}function P1(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,l=n.maxZ+s,c=t.height||26,h=t.count||320,u=new Float32Array(h*3);for(let x=0;x<h;x+=1)u[x*3]=r+Math.random()*(o-r),u[x*3+1]=Math.random()*c,u[x*3+2]=a+Math.random()*(l-a);let f=new ot;f.setAttribute("position",new Ke(u,3));let p=new Ji({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new ws(f,p);f.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:l,height:c,speed:t.speed,driftX:t.driftX||0}}function I1(i,e,t){let n=i.width/2,s=qt(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(L=>{r.push({x:L.x,y:.55,z:L.z,ry:L.ry}),L.k%3===0&&o.push({x:L.x,y:1.12,z:L.z,ry:L.ry})}),we(t,new ke(.28,1.1,2.8),new fe({color:7031350,roughness:.9}),r,!0,"keep"),we(t,new ke(.3,.16,.5),new fe({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new pt(.3,.38,3.6,6),l=new pt(.16,.18,1.5,6),c=new fe({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let L=0;L<f;L+=1){let v=L%2===0?-1:1,S=i.samples[Math.floor(L/f*i.samples.length)],U=ht(S,v,n+4+L*11%18),k=.8+L*7%10/10;h.push({x:U.x,y:1.8*k,z:U.z,ry:L*1.1,scale:k}),u.push({x:U.x+v*.42*k,y:2.3*k,z:U.z,ry:0,scale:k}),L%3===0&&u.push({x:U.x-v*.38*k,y:2.7*k,z:U.z+.2,ry:0,scale:k})}we(t,a,c,h,!0,"keep"),we(t,l,c,u,!0,"keep");let p=[],g=Math.max(20,Math.round(i.length/11));for(let L=0;L<g;L+=1){let v=L%2===0?1:-1,S=i.samples[Math.floor(L/g*i.samples.length)],U=ht(S,v,n+7+L*17%22),k=1.1+L*5%16/10;p.push({x:U.x,y:k*.4,z:U.z,ry:L*1.4,scale:k})}we(t,new un(1,0),new fe({color:11034426,roughness:1}),p,!0,"keep");let x=new fe({color:9063480,roughness:1}),m=new pt(18,26,34,7),d=[];for(let L=0;L<7;L+=1){let v=L/7*Math.PI*2+.4,S=190+L%3*30,U=.6+L%3*.25;d.push({x:i.bounds.cx+Math.sin(v)*S,y:16*U,z:i.bounds.cz+Math.cos(v)*S,ry:0,sx:.8+L%2*.4,sy:U,sz:.8+(L+1)%2*.4})}we(t,m,x,d,!1);let _=new fe({color:3813163,roughness:.8}),y=new fe({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),b=Math.max(4,Math.round(i.length/110)),E=[],w=[];for(let L=0;L<b;L+=1){let v=i.samples[Math.floor((L+.5)/b*i.samples.length)],S=ht(v,L%2===0?-1:1,n+3.2);E.push({x:S.x,y:2.7,z:S.z,ry:S.ry}),w.push({x:S.x,y:5.1,z:S.z,ry:S.ry})}we(t,new ke(.22,5.4,.22),_,E,!1,"keep"),we(t,new ke(3.2,1.3,.14),y,w,!1,"keep");let T=new Be(new Yr(24,24),new tt({color:16761466,fog:!1}));T.position.set(i.bounds.cx-130,42,i.bounds.cz-150),T.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(T)}function L1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=qt(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(V=>{V.k%3===0?c.push({x:V.x,y:.45,z:V.z,ry:V.ry}):l.push({x:V.x,y:.45,z:V.z,ry:V.ry})});let h=new ke(.4,.9,2.4);we(t,h,new fe({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),we(t,h,new fe({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new ke(2.5,2.6,6.2);f.translate(0,1.3,0);let p=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let V=-1;V<=1;V+=2)for(let pe=0;pe<g;pe+=1){let ve=s[Math.floor(pe/g*r)],de=ht(ve,V,n+3.6),Le=p[(pe+(V>0?2:0))%p.length];Le.push({x:de.x,y:0,z:de.z,ry:de.ry+(pe%2*.16-.08)}),pe%5===2&&Le.push({x:de.x,y:2.6,z:de.z,ry:de.ry+.1})}for(let V=0;V<u.length;V+=1)p[V].length&&we(t,f,new fe({color:u[V],roughness:.45,metalness:.35}),p[V],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],m=new ke(1,1,1),d=new fe({color:1120801,roughness:.9}),_=x.map(()=>[]),y=[],b=Math.max(6,Math.round(i.length/55));for(let V=0;V<b;V+=1){let pe=s[Math.floor((V+.4)/b*r)],ve=di(i,pe),de=n+20+V*7%9,Le=12+V%3*3,Ie=8+V%2*3,Te=5+V%3*2,Oe=pe.x+ve.x*de,D=pe.z+ve.z*de,_e=pe.heading+(V%3-1)*.1;_[V%x.length].push({x:Oe,y:Te/2,z:D,ry:_e,sx:Le,sy:Te,sz:Ie}),y.push({x:Oe,y:Te+.24,z:D,ry:_e,sx:Le+.6,sy:.48,sz:Ie+.6})}for(let V=0;V<_.length;V+=1)we(t,m,new fe({color:x[V],roughness:.75,metalness:.15}),_[V],!1,"keep");we(t,m,d,y,!1,"keep");let E=i.bounds,w=new fe({color:531240,roughness:.12,metalness:.78}),T=new bt(160,Math.max(220,E.maxZ-E.minZ+220));T.rotateX(-Math.PI/2),[-1,1].forEach(V=>{let pe=new Be(T,w);pe.position.set(V<0?E.minX-84:E.maxX+84,.008,E.cz),t.add(pe)});let L=new bt(1,1);L.rotateX(-Math.PI/2);let v=new tt({color:o,transparent:!0,opacity:.3,blending:Mt,depthWrite:!1}),S=[];for(let V=0;V<16;V+=1){let pe=V%2===0?-1:1,ve=E.minZ+V*37%Math.max(1,E.maxZ-E.minZ),de=pe<0?E.minX-84+(V%5*18-36):E.maxX+84+(V%5*18-36);S.push({x:de,y:.02,z:ve,ry:0,sx:2.2,sz:26})}we(t,L,v,S,!1,"keep");let U=new ke(.24,8.4,.24),k=new ke(1.5,.28,.72),ie=new fe({color:2765627,roughness:.7,metalness:.4}),I=new fe({color:o,emissive:o,emissiveIntensity:2.6}),N=ss(),W=new bt(1,1);W.rotateX(-Math.PI/2);let J=new tt({map:N,color:o,transparent:!0,opacity:.26,blending:Mt,depthWrite:!1}),ne=new tt({map:N,color:o,transparent:!0,opacity:.35,blending:Mt,depthWrite:!1}),z=Math.max(6,Math.round(i.length/40)),ee=[],F=[],j=[],X=[];for(let V=0;V<z;V+=1){let pe=V%2===0?-1:1,ve=s[Math.floor(V/z*r)],de=ht(ve,pe,n+2.3);ee.push({x:de.x,y:4.2,z:de.z,ry:de.ry}),F.push({x:de.x,y:8.55,z:de.z,ry:de.ry}),j.push({x:de.x,y:.06,z:de.z,ry:0,scale:16}),X.push({x:ve.x,y:.062,z:ve.z,ry:ve.heading,sx:2.6,sz:16})}we(t,U,ie,ee,!1,"lampKeep"),we(t,k,I,F,!1,"lampKeep"),we(t,W,J,j,!1,"lampKeep"),we(t,W,ne,X,!1,"lampKeep"),pi(t,F.map(V=>({x:V.x,y:V.y-.2,z:V.z})),o,3.6,.65)}function D1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=qt(i,8,n+1.5);a.left.concat(a.right).forEach((y,b)=>{let E=1.4+b*7%10/10;o.push({x:y.x,y:.35*E,z:y.z,ry:b*1.1,scale:E})}),we(t,new Kr(1,1),new fe({color:15397624,roughness:.95}),o,!0,"keep");let l=qt(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));we(t,new ke(.16,3,.16),new fe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=ts(h),f=[],p=[],g=[],x=[new Ue("#1c4034"),new Ue("#245244"),new Ue("#18362c")];for(let y=0;y<u.length;y+=1){let b=u[y],E=b%2===0?-1:1,w=s[Math.floor(b/h*r)],T=ht(w,E,n+5+b*13%22),L=.75+b*7%10/10;f.push({x:T.x,y:2.3*L,z:T.z,ry:b*.9,scale:L}),p.push({x:T.x,y:3.7*L,z:T.z,ry:b*.9,scale:L}),g.push(x[b%x.length])}if(f.length){let y=new wt(1.15,4.8,7),b=new fe({color:16777215,roughness:.95}),E=new wt(.78,2.4,7),w=new fe({color:15923452,roughness:.9});Ll(t,y,b,f,g,!1,"keep"),Ll(t,E,w,p,p.map(function(){return null}),!1,"keep")}let m=[];for(let y=0;y<26;y+=1){let b=y%2===0?1:-1,E=s[Math.floor(y/26*r)],w=ht(E,b,n+6+y*17%20),T=.8+y*5%14/10;m.push({x:w.x,y:T*.3,z:w.z,ry:y*1.3,scale:T})}we(t,new un(1,0),new fe({color:10465987,roughness:1}),m,!0,"keep");let d=new wt(50,76,6),_=[];for(let y=0;y<8;y+=1){let b=y/8*Math.PI*2+.2,E=190+y%3*26,w=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(b)*E,y:32*w,z:i.bounds.cz+Math.cos(b)*E,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}we(t,d,new fe({color:15003382,roughness:1}),_,!1)}function N1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=qt(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(F=>{l.push({x:F.x,y:.55,z:F.z,ry:F.ry}),F.k%3===0&&c.push({x:F.x,y:.15,z:F.z,ry:F.ry})}),we(t,new ke(.3,.55,2.2),new fe({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),we(t,new ke(.3,.18,.6),new fe({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new ke(.24,9,.24),u=new ke(1.8,.28,.7),f=new fe({color:2830908,roughness:.7,metalness:.4}),p=new fe({color:o,emissive:o,emissiveIntensity:2.8}),g=ss(),x=new bt(1,1);x.rotateX(-Math.PI/2);let m=new tt({map:g,color:o,transparent:!0,opacity:.2,blending:Mt,depthWrite:!1}),d=Math.max(8,Math.round(i.length/38)),_=[],y=[],b=[];for(let F=0;F<d;F+=1){let j=F%2===0?-1:1,X=s[Math.floor(F/d*r)],V=ht(X,j,n+2.4);_.push({x:V.x,y:4.5,z:V.z,ry:V.ry}),y.push({x:V.x,y:9.15,z:V.z,ry:V.ry}),b.push({x:V.x,y:.055,z:V.z,ry:0,scale:19})}we(t,h,f,_,!1,"lampKeep"),we(t,u,p,y,!1,"lampKeep"),we(t,x,m,b,!1,"lampKeep"),pi(t,y.map(F=>({x:F.x,y:F.y-.2,z:F.z})),o,3.8,.65);let E=new fe({color:4871523,roughness:.55,metalness:.5}),w=new fe({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),T=new fe({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),L=Math.max(3,Math.round(i.length/170)),v=[],S=[],U=[],k=[];for(let F=0;F<L;F+=1){let j=s[Math.floor((F+.5)/L*r)],X=Math.sin(j.heading),V=Math.cos(j.heading),pe=Math.cos(j.heading),ve=-Math.sin(j.heading);[-1,1].forEach(de=>{v.push({x:j.x+pe*de*(n+1.2),y:4.1,z:j.z+ve*de*(n+1.2),ry:j.heading})}),S.push({x:j.x,y:8,z:j.z,ry:j.heading}),U.push({x:j.x,y:6.4,z:j.z,ry:j.heading}),k.push({x:j.x+X*.02,y:5.55,z:j.z+V*.02,ry:j.heading})}we(t,new ke(.45,8.2,.45),E,v,!1,"keep"),we(t,new ke(i.width+3.2,.7,.7),E,S,!1,"keep"),we(t,new ke(6.2,2.1,.18),w,U,!1,"keep"),we(t,new ke(5.4,.16,.22),T,k,!1,"keep");let ie=Nl(e),I=new fe({color:527122,roughness:.95}),N=e.buildingColors||["#101626","#151b2a","#0b101d"],W=N.map(F=>new fe({color:F,roughness:.85,emissive:16777215,emissiveMap:ie,emissiveIntensity:1.35})),J=new ke(1,1,1),ne=N.map(()=>[]),z=[],ee=Math.max(18,Math.round(i.length/19));for(let F=0;F<ee;F+=1){let j=s[Math.floor(F/ee*r)],X=di(i,j),V=n+22+F*11%18,pe=9+F*5%7,ve=9+F*3%6,de=16+F*13%28,Le=j.x+X.x*V,Ie=j.z+X.z*V,Te=j.heading+(F%3-1)*.12;ne[F%N.length].push({x:Le,y:de/2,z:Ie,ry:Te,sx:pe,sy:de,sz:ve}),z.push({x:Le,y:de+.2,z:Ie,ry:Te,sx:pe+.6,sy:.4,sz:ve+.6})}for(let F=0;F<ne.length;F+=1)we(t,J,W[F],ne[F],!1,"keep");we(t,J,I,z,!1,"keep")}function k1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=qt(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));we(t,new ke(.55,.76,1.8),new fe({color:10127984,roughness:.95}),a,!0,"keep");let l=Nl(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new fe({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),u=c.map(()=>[]),f=[],p=Math.max(14,Math.round(i.length/12)),g=new ke(1,1,1);for(let v=0;v<p;v+=1){let S=s[Math.floor(v/p*r)],U=di(i,S),k=n+9+v*5%7,ie=7+v*5%5,I=7+v*3%4,N=8+v*11%13,W=S.x+U.x*k,J=S.z+U.z*k,ne=S.heading+(v%3-1)*.08;u[v%c.length].push({x:W,y:N/2,z:J,ry:ne,sx:ie,sy:N,sz:I}),f.push({x:W,y:N+.15+N*.14,z:J,ry:ne+Math.PI/4,sx:ie*.78,sy:N*.32,sz:I*.78})}for(let v=0;v<u.length;v+=1)we(t,g,h[v],u[v],!1,"keep");we(t,new wt(1,1,4),new fe({color:7028528,roughness:.95}),f,!1,"keep");let x=[],m=[],d=Math.max(8,Math.round(i.length/26));for(let v=0;v<d;v+=1){let S=v%2===0?-1:1,U=s[Math.floor(v/d*r)],k=ht(U,S,n+5.2+v%3*1.1),ie=2.4+v%3*.5;x.push({x:k.x,y:ie*.42,z:k.z,ry:0,sx:1,sy:ie*.85,sz:1}),m.push({x:k.x,y:ie+1,z:k.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}we(t,new pt(.18,.26,1,5),new fe({color:5980464,roughness:.95}),x,!1,"keep"),we(t,new wt(1,1,6),new fe({color:5208634,roughness:.95}),m,!1,"keep");let _=new ke(.18,4.8,.18),y=new ke(1,.24,.5),b=new fe({color:3090982,roughness:.8}),E=new fe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),w=Math.max(6,Math.round(i.length/46)),T=[],L=[];for(let v=0;v<w;v+=1){let S=v%2===0?-1:1,U=s[Math.floor(v/w*r)],k=ht(U,S,n+2.1);T.push({x:k.x,y:2.4,z:k.z,ry:k.ry}),L.push({x:k.x,y:4.85,z:k.z,ry:k.ry})}we(t,_,b,T,!1,"lampKeep"),we(t,y,E,L,!1,"lampKeep"),pi(t,L.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function U1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=qt(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.55,z:d.z,ry:d.ry}),d.k%2===0&&l.push({x:d.x,y:.72,z:d.z,ry:d.ry})}),we(t,new ke(.2,1.1,.2),new fe({color:8018490,roughness:.95}),a,!0,"keep"),we(t,new ke(.14,.18,3.6),new fe({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let d=0;d<u;d+=1){let _=d%2===0?-1:1,y=s[Math.floor(d/u*r)],b=ht(y,_,n+8+d*7%16),E=3.2+d%4*.8;c.push({x:b.x,y:E*.4,z:b.z,ry:0,sx:1,sy:E*.8,sz:1}),h.push({x:b.x,y:E+1.7,z:b.z,ry:d*.6,sx:2.7,sy:4.6,sz:2.7})}we(t,new pt(.24,.34,1,5),new fe({color:5915184,roughness:.95}),c,!1,"keep"),we(t,new wt(1,1,6),new fe({color:4157496,roughness:.95}),h,!1,"keep");let f=new wt(1,1,7),p=[];for(let d=0;d<12;d+=1){let _=d/12*Math.PI*2+.2,y=245+d%3*34;p.push({x:i.bounds.cx+Math.sin(_)*y,y:0,z:i.bounds.cz+Math.cos(_)*y,ry:0,sx:70+d%4*18,sy:24+d%5*9,sz:70+(d+1)%4*18})}we(t,f,new fe({color:7182946,roughness:1}),p,!1);let g=[],x=[],m=7;for(let d=0;d<m;d+=1){let _=s[Math.floor((d+.5)/m*r)],y=di(i,_),b=n+26+d*11%22,E=6+d%3*2,w=8+d%2*3,T=4.2+d%3,L=_.x+y.x*b,v=_.z+y.z*b;g.push({x:L,y:T/2,z:v,ry:_.heading,sx:E,sy:T,sz:w}),x.push({x:L,y:T+1.2,z:v,ry:_.heading+Math.PI/4,sx:E*.78,sy:2.4,sz:w*.78})}we(t,new ke(1,1,1),new fe({color:10701370,roughness:.95}),g,!1,"keep"),we(t,new wt(1,1,4),new fe({color:4865332,roughness:.95}),x,!1,"keep")}function F1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=qt(i,10,n+1),a=[];o.left.concat(o.right).forEach(p=>{a.push({x:p.x,y:.65,z:p.z,ry:p.ry})}),we(t,new ke(.3,1.3,.3),new fe({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let p=0;p<c;p+=1){let g=p%2===0?-1:1,x=s[Math.floor(p/c*r)],m=ht(x,g,n+7+p*7%14),d=1.2+p%4*.55;l.push({x:m.x,y:d*.7,z:m.z,ry:p*.7,sx:d,sy:d*1.1,sz:d*.9})}we(t,new un(1,0),new fe({color:11033654,roughness:1}),l,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let p=0;p<u;p+=1){let g=p%2===0?1:-1,x=s[Math.floor((p+.5)/u*r)],m=ht(x,g,n+4+p*5%9);h.push({x:m.x,y:.55,z:m.z,ry:p*.9,sx:1.3,sy:1,sz:1.3})}we(t,new un(1,0),new fe({color:7305794,roughness:1}),h,!1);let f=[];for(let p=0;p<12;p+=1){let g=p/12*Math.PI*2+.35,x=225+p%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+p%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:p*.5,sx:36+p%4*12,sy:38+p%5*10,sz:32+(p+1)%4*10})}we(t,new pt(.8,1,1,6),new fe({color:10245684,roughness:1}),f,!1)}function O1(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=qt(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),we(t,new ke(.7,.9,2.4),new fe({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let m=x%2===0?-1:1,d=s[Math.floor(x/c*r)],_=ht(d,m,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:_.x,y:y*.55,z:_.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}we(t,new un(1,0),new fe({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let m=x/10*Math.PI*2+.15,d=58+x%3*22,_=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(m)*d,y:_*.32,z:i.bounds.cz+Math.cos(m)*d,ry:x,sx:_,sy:_*.65,sz:_})}we(t,new wt(1,1,7),new fe({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let m=x/12*Math.PI*2+.4,d=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(m)*d,y:12+x%3*5,z:i.bounds.cz+Math.cos(m)*d,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}we(t,new pt(.76,1,1,7),new fe({color:8420466,roughness:1}),u,!1);let f=[],p=[],g=8;for(let x=0;x<g;x+=1){let m=s[Math.floor((x+.5)/g*r)],d=di(i,m),_=n+5,y=m.x+d.x*_,b=m.z+d.z*_;f.push({x:y,y:4.5,z:b,ry:m.heading}),p.push({x:y,y:9.2,z:b,ry:m.heading})}we(t,new pt(.16,.24,9,5),new fe({color:5065541,roughness:.7,metalness:.3}),f,!1),we(t,new ke(1.8,.45,.7),new fe({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),p,!1),pi(t,p.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function z1(i,e,t,n,s){e.props==="city"?T1(i,e,t):e.props==="coast"?C1(i,e,t):e.props==="mountain"?R1(i,e,t):e.props==="dock"?Wu(i,e,t):e.props==="desert"?I1(i,e,t):e.props==="harbor"?L1(i,e,t):e.props==="snow"?D1(i,e,t):e.props==="motorway"?N1(i,e,t):e.props==="oldtown"?k1(i,e,t):e.props==="valley"?U1(i,e,t):e.props==="canyon"?F1(i,e,t):e.props==="quarry"?O1(i,e,t):Wu(i,e,t),A1(t,i,e,n);let r=bu(i,s);r&&P1(t,i,r)}function B1(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function Yu(i){let e=new ri({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=ol(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=et,e.toneMapping=Ls,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=Qa;let s=new Zi;s.background=new Ue(es.night),s.fog=new Ss("#0c1426",110,240);let r=new Be(new li(500,32,16),new tt({color:659219,side:zt,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Nt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new ji(13229292,1316634,1.05);s.add(a);let l=new Wn(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Wn(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let u=new dt;s.add(u),l.target=u;let f=new O(38,62,26),p=NaN,g=NaN;function x(C,G){C===p&&G===g||(p=C,g=G,u.position.set(C,0,G),l.position.set(C+f.x,f.y,G+f.z),u.updateMatrixWorld(),l.updateMatrixWorld())}let m=new fe({color:2830131,roughness:.96,metalness:.02}),d=new Be(new bt(Bu,Bu),m);d.rotation.x=-Math.PI/2,d.receiveShadow=!0,s.add(d);let _=null,y=null,b=null,E=0,w=null,T=null,L=0,v=!1,S=.5,U=[],k=null,ie=0,I=pl(0),N=[],W=null,J=null,ne=1;function z(){let C=!v&&L<1;y&&y.traverse(function(G){G.userData&&G.userData.lux&&(G.visible=C)}),c.intensity=C?S:0}let ee=new ft,F=Au();for(let C=0;C<F.length;C+=1){let G=F[C],B=Pu(lo[G.styleIndex]),$=m1(G.radius,G.angle);B.position.set($.x,0,$.z),B.rotation.y=G.angle+Math.PI/2+(C%2===0?.12:-.14),ee.add(B)}s.add(ee);function j(){I=pl(ie);for(let C=0;C<U.length;C+=1){let G=U[C],B=I[G.key]!=null?I[G.key]:I.keep;G.mesh.count=dl(G.total,B)}if(k&&k.applyProfile(I),b){let C=b.points.geometry.attributes.position.count;b.points.geometry.setDrawRange(0,dl(C,I.weatherKeep))}}function X(C,G){if(!C||!C.theme)return;let B=vu(C,G),$=io(B);b=null,w=null,T=null,U=[],k=null,N=[],W=B,J=$,ne=1,y&&(s.remove(y),B1(y)),r.material.map=Gu(B,$,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Ue(B.sky),s.fog=new Ss(B.fog,B.fogNear,B.fogFar),e.toneMappingExposure=$.exposure,a.color.set(B.hemiSky),a.groundColor.set(B.hemiGround),a.intensity=B.hemiInt,l.color.set(B.sunColor),l.intensity=B.sunInt,f.set(B.sunPos[0],B.sunPos[1],B.sunPos[2]),p=NaN,g=NaN,x(C.start?C.start.x:C.bounds.cx,C.start?C.start.z:C.bounds.cz),S=$.fill,c.color.set($.secondary),c.intensity=S,c.position.set(-B.sunPos[0],42,-B.sunPos[2]),_=y1(B),m.map=_,m.color.set("#ffffff"),m.needsUpdate=!0,y=new ft,y.userData={},y.add(E1(C,B,$)),Fs=U,_o=N,Il=C.bounds,z1(C,B,y,$,G),Fs=null,k=zu(C,B,G),y.add(k.group),w=k.group.userData.animate||null,_o=null,Il=null,k.group.traverse(function(ue){!ue.isMesh&&!ue.isPoints||(ue.isInstancedMesh?ue.boundingSphere||ue.computeBoundingSphere():ue.geometry&&!ue.geometry.boundingSphere&&ue.geometry.computeBoundingSphere(),N.push(ue))}),s.add(y),b=y.userData.weather||null,E=performance.now(),z(),j()}function V(){let C=window.innerWidth,G=window.innerHeight;e.setSize(C,G,!1),o.aspect=C/G,o.updateProjectionMatrix()}function pe(C){L=Math.max(0,C||0),z(),ie=Math.max(0,Math.min(3,Math.round(Number.isFinite(C)?C:0))),j();let G=al(ie);W&&G.skyDetail!==ne&&(ne=G.skyDetail,r.material.map=Gu(W,J,ne),r.material.needsUpdate=!0);let B=G.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-B)>1e-6&&(e.setPixelRatio(B),V());let $=G.shadows&&A;e.shadowMap.enabled!==$&&(e.shadowMap.enabled=$,l.castShadow=$,s.traverse(function(ue){if(!ue.material)return;let xe=Array.isArray(ue.material)?ue.material:[ue.material];for(let ye=0;ye<xe.length;ye+=1)xe[ye].needsUpdate=!0}))}let ve=0,de=.5;function Le(C,G){ve=Math.max(ve,C),G!=null&&(de=Math.max(de,G))}let Ie=new O,Te=!1,Oe=0;function D(C,G,B,$){let ue=$||{},xe=Math.sin(C.heading),ye=Math.cos(C.heading),me=B&&!!ue.nitro,K=ue.throttle||0,he=G>0?G:0;if(B&&he>0){let Q=eu(C.speed,K),Y=Q>Oe?9:3.2;Oe+=(Q-Oe)*(1-Math.exp(-Y*he))}else B||(Oe=0);let ge=me?1.15:0,Fe=9.5+(B?Qh(C.speed,me,Oe)+ge:0),De=B?tu(C.speed,me):6.75,Ce=he>0?1-Math.exp(-De*he):1;o.position.x+=(C.x-xe*Fe-o.position.x)*Ce,o.position.z+=(C.z-ye*Fe-o.position.z)*Ce,o.position.y+=(4.7+(B?Ds(C.speed)*.28:0)-o.position.y)*Ce;let Me=B?nu(C.speed,me):7.5,Re=C.x+xe*Me,He=C.z+ye*Me;if(!Te)Ie.set(Re,1.15,He),Te=!0;else{let Q=he>0?1-Math.exp(-12*he):1;Ie.x+=(Re-Ie.x)*Q,Ie.y+=(1.15-Ie.y)*Q,Ie.z+=(He-Ie.z)*Q}o.lookAt(Ie),x(Ie.x,Ie.z);let $e=B?jh(C.speed,me,!!ue.rush)+(me?9:0):62;if(o.fov+=($e-o.fov)*Ce,o.updateProjectionMatrix(),B&&ve>0){ve-=G;let Q=Math.min(.5,ve)*de;o.position.x+=(Math.random()-.5)*Q,o.position.y+=(Math.random()-.5)*Q}else B||(ve=0)}function _e(C,G,B){o.position.set(C.x,C.y,C.z),Ie.set(G.x,G.y,G.z),Te=!0,o.lookAt(Ie),x(G.x,G.z),B!=null&&o.fov!==B&&(o.fov=B,o.updateProjectionMatrix())}function oe(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function be(){let C=s.fog&&s.fog.far?s.fog.far:240;for(let G=0;G<N.length;G+=1){let B=N[G];if(B.userData&&B.userData.lux)continue;if(!B.isInstancedMesh&&B.geometry&&B.geometry.drawRange&&B.geometry.drawRange.count===0){B.visible=!1;continue}let $=B.isInstancedMesh?B.boundingSphere:B.geometry&&B.geometry.boundingSphere;if(!$)continue;let ue=C+$.radius,xe=$.center.x-o.position.x,ye=$.center.z-o.position.z;B.visible=xe*xe+ye*ye<=ue*ue}}function ae(C){T=C?{lit:Math.max(0,Math.min(5,C.lit|0)),green:!!C.green}:null,w&&w(performance.now()/1e3,T)}function Ne(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),E=performance.now()}function H(){be();let C=performance.now(),G=Math.min(.05,(C-E)/1e3);if(E=C,w&&w(C/1e3,T),b&&G>0){let B=b.points.geometry.attributes.position,$=B.array;for(let ue=0;ue<$.length;ue+=3)$[ue]+=b.driftX*G,$[ue+1]-=b.speed*G,$[ue+1]<0&&($[ue+1]=b.height,$[ue]=b.minX+Math.random()*(b.maxX-b.minX),$[ue+2]=b.minZ+Math.random()*(b.maxZ-b.minZ)),$[ue]>b.maxX&&($[ue]=b.minX);B.needsUpdate=!0}e.render(s,o)}let A=!0;function M(C){v=C==="low";let G=qh(e,l,C,window.devicePixelRatio||1,t);return z(),G.shadows!==A&&(s.traverse(function(B){if(!B||!B.material)return;(Array.isArray(B.material)?B.material:[B.material]).forEach(function(ue){ue.needsUpdate=!0})}),A=G.shadows),G}return V(),{renderer:e,scene:s,camera:o,resize:V,follow:D,shake:Le,render:H,setTrack:X,setStartLights:ae,setQuality:M,setEffectsLevel:pe,prewarm:Ne,setCameraPose:_e,getCameraPose:oe}}function H1(i){if(!i)return null;let e=new ri({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=et,e.toneMapping=Ls,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Zi,n=new Nt(34,1,.1,40),s=new ji(15004159,1909804,.95);t.add(s);let r=new Wn(16777215,2.7);r.position.set(4.5,7.5,6),t.add(r);let o=new Wn(9426175,1.9);o.position.set(-6,4.5,-5),t.add(o);let a=new ft,l=new Be(new pt(2.35,2.5,.14,48),new fe({color:1778219,roughness:.32,metalness:.6}));l.position.y=-.07,a.add(l);let c=new Jr(2.28,2.36,64);c.rotateX(-Math.PI/2);let h=new Be(c,new tt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let u=new ft;t.add(u);let f="high",p=bl(f),g=!1,x=0,m=0,d=-1,_=!1,y=null,b="";function E(){p=bl(f);let I=window.devicePixelRatio||1,N=Math.min(I,p.pixelRatioCap);e.getPixelRatio()!==N&&e.setPixelRatio(N),o.visible=p.lights>=3,d=-1}function w(){let I=Math.max(1,i.clientWidth||i.width||320),N=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(I*e.getPixelRatio())||i.height!==Math.round(N*e.getPixelRatio()))&&e.setSize(I,N,!1);let W=I/N;n.aspect!==W&&(n.aspect=W,n.updateProjectionMatrix());let J=Math.max(1,.96/W);n.position.set(4.4*J,3.15*J,5.4*J),n.lookAt(0,.62,0)}function T(I){let N=I==="low"?"low":"high";N!==f&&(f=N,E())}function L(I){let N=y,W=yl(I||null),J=po(W,{shadows:!1,player:!1});J.group.position.y=.02,J.setNight(_),J.setBrake(!1),y=J,b=_l(I||null),u.add(J.group),N&&typeof N.dispose=="function"&&N.dispose()}function v(I,N){let W=_l(I||null);(!y||W!==b)&&L(I||null),y.applyLook(I||null,N||null),g&&(d=-1)}function S(I){_=!!I,y&&y.setNight(_)}function U(I){g=!!I,m=0,d=-1,g&&(y||L(null),w(),y.setBrake(!1))}function k(I){if(!g||!y||(m===0&&(m=I),d>=0&&I-d<1e3/p.fpsCap-.5))return!1;let N=Math.min(.1,Math.max(0,(I-m)/1e3));return m=I,d=I,x+=N,u.rotation.y=Cu(x,co),y.setBrake(!1),w(),e.render(t,n),!0}function ie(){g&&(w(),d=-1)}return E(),v(null,null),{setActive:U,setQuality:T,setCar:v,setNight:S,render:k,resize:ie}}function mb(i){let e=Yu(i),t=Al(e.scene);t.setCamera(e.camera);let n=Lu(e.scene),s=Du(e.scene,20);s.hide();let r=Al(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{H1 as createShowroom,mb as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
