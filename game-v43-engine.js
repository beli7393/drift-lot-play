var Wf=0,Pl=1,Xf=2;var cu=1,Vc=2,qn=3,xi=0,nn=1,kt=2;var pi=0,Ms=1,Ut=2,Il=3,Ll=4,Yf=5,Li=100,qf=101,Zf=102,Dl=103,Nl=104,Kf=200,Jf=201,$f=202,jf=203,Ja=204,$a=205,Qf=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,cd=0,ld=1,hd=2,ho=3,ud=4,fd=5,dd=6,pd=7,lu=0,md=1,gd=2,mi=0,xd=1,yd=2,_d=3,Mr=4,bd=5,vd=6;var hu=300,As=301,Ts=302,ja=303,Qa=304,Vo=306,yi=1e3,hn=1001,ec=1002,ln=1003,kl=1004;var pa=1005;var _n=1006,Md=1007;var hr=1008;var gi=1009,Sd=1010,wd=1011,Wc=1012,uu=1013,fi=1014,di=1015,ur=1016,fu=1017,du=1018,Ni=1020,Ad=1021,Cn=1023,Td=1024,Ed=1025,ki=1026,Es=1027,Cd=1028,pu=1029,Rd=1030,mu=1031,gu=1033,ma=33776,ga=33777,xa=33778,ya=33779,Ul=35840,Fl=35841,Ol=35842,zl=35843,xu=36196,Bl=37492,Gl=37496,Hl=37808,Vl=37809,Wl=37810,Xl=37811,Yl=37812,ql=37813,Zl=37814,Kl=37815,Jl=37816,$l=37817,jl=37818,Ql=37819,eh=37820,th=37821,_a=36492,nh=36494,ih=36495,Pd=36283,sh=36284,rh=36285,oh=36286;var uo=2300,fo=2301,ba=2302,ah=2400,ch=2401,lh=2402;var yu=3e3,Ui=3001,Id=3200,Ld=3201,_u=0,Dd=1,bn="",ct="srgb",jn="srgb-linear",Xc="display-p3",Wo="display-p3-linear",po="linear",wt="srgb",mo="rec709",go="p3";var $i=7680;var hh=519,Nd=512,kd=513,Ud=514,bu=515,Fd=516,Od=517,zd=518,Bd=519,tc=35044;var uh="300 es",nc=1035,Jn=2e3,xo=2001,_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var va=Math.PI/180,ic=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function Gd(i,e){return(i%e+e)%e}function Ma(i,e,t){return(1-t)*i+t*e}function fh(i){return(i&i-1)===0&&i!==0}function sc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],v=s[7],A=s[2],T=s[5],E=s[8];return r[0]=o*x+a*_+c*A,r[3]=o*m+a*y+c*T,r[6]=o*d+a*v+c*E,r[1]=l*x+h*_+f*A,r[4]=l*m+h*y+f*T,r[7]=l*d+h*v+f*E,r[2]=u*x+p*_+g*A,r[5]=u*m+p*y+g*T,r[8]=u*d+p*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new at;function vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=yo("canvas");return i.style.display="block",i}var dh={};function rr(i){i in dh||(dh[i]=!0)}var ph=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lr={[jn]:{transfer:po,primaries:mo,toReference:i=>i,fromReference:i=>i},[ct]:{transfer:wt,primaries:mo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wo]:{transfer:po,primaries:go,toReference:i=>i.applyMatrix3(mh),fromReference:i=>i.applyMatrix3(ph)},[Xc]:{transfer:wt,primaries:go,toReference:i=>i.convertSRGBToLinear().applyMatrix3(mh),fromReference:i=>i.applyMatrix3(ph).convertLinearToSRGB()}},Vd=new Set([jn,Wo]),xt={enabled:!0,_workingColorSpace:jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Lr[e].toReference,s=Lr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Lr[i].primaries},getTransfer:function(i){return i===bn?po:Lr[i].transfer}};function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,_o=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=yo("canvas")),ji.width=e.width,ji.height=e.height;let n=ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},Wd=0,bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=$n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var Xd=0,vn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,s=hn,r=_n,o=hr,a=Cn,c=gi,l=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=$n(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?ct:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ct?Ui:yu}set encoding(e){rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ui?ct:bn}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=hu;vn.DEFAULT_ANISOTROPY=1;var Zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(p+1)/2,A=(d+1)/2,T=(h+u)/4,E=(f+x)/4,I=(g+m)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=E/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=I/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends _i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ui?ct:bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oc=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==u||l!==p||h!==g){let m=1-a,d=c*u+l*p+h*g+f*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),T=Math.atan2(A,d*_);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}let v=a*_;if(c=c*m+u*v,l=l*m+p*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-a*p,e[t+2]=l*g+h*p+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new z,gh=new Fn,ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Nr.subVectors(this.max,Js),Qi.subVectors(e.a,Js),es.subVectors(e.b,Js),ts.subVectors(e.c,Js),ai.subVectors(es,Qi),ci.subVectors(ts,es),Ei.subVectors(Qi,ts);let t=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!Ea(t,Qi,es,ts,Nr)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,Qi,es,ts,Nr))?!1:(kr.crossVectors(ai,ci),t=[kr.x,kr.y,kr.z],Ea(t,Qi,es,ts,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hn=[new z,new z,new z,new z,new z,new z,new z,new z],An=new z,Dr=new ei,Qi=new z,es=new z,ts=new z,ai=new z,ci=new z,Ei=new z,Js=new z,Nr=new z,kr=new z,Ci=new z;function Ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Yd=new ei,$s=new z,Ca=new z,bi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Ca)),this.expandByPoint($s.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new z,Ra=new z,Ur=new z,li=new z,Pa=new z,Fr=new z,Ia=new z,Mo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ra.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Ra);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ur),a=li.dot(this.direction),c=-li.dot(Ur),l=li.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ra).addScaledVector(Ur,u),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){Pa.subVectors(t,e),Fr.subVectors(n,e),Ia.crossVectors(Pa,Fr);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);let c=a*this.direction.dot(Fr.crossVectors(li,Fr));if(c<0)return null;let l=a*this.direction.dot(Pa.cross(li));if(l<0||c+l>o)return null;let h=-a*li.dot(Ia);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,x=l*f;t[0]=u+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,x=l*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+x,t[1]=c*f,t[5]=x*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-u*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+x,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Zd)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),hi.crossVectors(n,pn),hi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),hi.crossVectors(n,pn)),hi.normalize(),Or.crossVectors(pn,hi),s[0]=hi.x,s[4]=Or.x,s[8]=pn.x,s[1]=hi.y,s[5]=Or.y,s[9]=pn.y,s[2]=hi.z,s[6]=Or.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],A=n[15],T=s[0],E=s[4],I=s[8],b=s[12],M=s[1],N=s[5],D=s[9],ee=s[13],P=s[2],k=s[6],X=s[10],j=s[14],K=s[3],H=s[7],J=s[11],V=s[15];return r[0]=o*T+a*M+c*P+l*K,r[4]=o*E+a*N+c*k+l*H,r[8]=o*I+a*D+c*X+l*J,r[12]=o*b+a*ee+c*j+l*V,r[1]=h*T+f*M+u*P+p*K,r[5]=h*E+f*N+u*k+p*H,r[9]=h*I+f*D+u*X+p*J,r[13]=h*b+f*ee+u*j+p*V,r[2]=g*T+x*M+m*P+d*K,r[6]=g*E+x*N+m*k+d*H,r[10]=g*I+x*D+m*X+d*J,r[14]=g*b+x*ee+m*j+d*V,r[3]=_*T+y*M+v*P+A*K,r[7]=_*E+y*N+v*k+A*H,r[11]=_*I+y*D+v*X+A*J,r[15]=_*b+y*ee+v*j+A*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*p-n*c*p)+x*(+t*c*p-t*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*f+t*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=f*m*l-x*u*l+x*c*p-a*m*p-f*c*d+a*u*d,y=g*u*l-h*m*l-g*c*p+o*m*p+h*c*d-o*u*d,v=h*x*l-g*f*l+g*a*p-o*x*p-h*a*d+o*f*d,A=g*f*c-h*x*c-g*a*u+o*x*u+h*a*m-o*f*m,T=t*_+n*y+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=_*E,e[1]=(x*u*r-f*m*r-x*s*p+n*m*p+f*s*d-n*u*d)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*E,e[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*p-n*c*p)*E,e[4]=y*E,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*d+t*u*d)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*E,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*p+t*c*p)*E,e[8]=v*E,e[9]=(g*f*r-h*x*r-g*n*p+t*x*p+h*n*d-t*f*d)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*E,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*p-t*a*p)*E,e[12]=A*E,e[13]=(h*x*s-g*f*s+g*n*u-t*x*u-h*n*m+t*f*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*u+t*a*u)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,g=r*f,x=o*h,m=o*f,d=a*f,_=c*l,y=c*h,v=c*f,A=n.x,T=n.y,E=n.z;return s[0]=(1-(x+d))*A,s[1]=(p+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(u+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*E,s[9]=(m-_)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);let l=1/r,h=1/o,f=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,t.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Jn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),p,g;if(a===Jn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(o-r),u=(t+e)*l,p=(n+s)*h,g,x;if(a===Jn)g=(o+r)*f,x=-2*f;else if(a===xo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new z,Tn=new ft,qd=new z(0,0,0),Zd=new z(1,1,1),hi=new z,Or=new z,pn=new z,xh=new ft,yh=new Fn,Cs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yh.setFromEuler(this),this.setFromQuaternion(yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kd=0,_h=new z,is=new Fn,Wn=new ft,zr=new z,js=new z,Jd=new z,$d=new Fn,bh=new z(1,0,0),vh=new z(0,1,0),Mh=new z(0,0,1),jd={type:"added"},Qd={type:"removed"},Ct=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Cs,n=new Fn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new at}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(bh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(js,zr,this.up):Wn.lookAt(zr,js,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Wn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jd)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new z(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new z,Xn=new z,La=new z,Yn=new z,ss=new z,rs=new z,Sh=new z,Da=new z,Na=new z,ka=new z,Br=!1,Di=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Xn.subVectors(n,t),La.subVectors(e,t);let o=En.dot(En),a=En.dot(Xn),c=En.dot(La),l=Xn.dot(Xn),h=Xn.dot(La),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,s,r,o,a,c){return Br===!1&&(Br=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Xn.subVectors(e,t),En.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),En.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Br===!1&&(Br=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,n),rs.subVectors(r,n),Da.subVectors(e,n);let c=ss.dot(Da),l=rs.dot(Da);if(c<=0&&l<=0)return t.copy(n);Na.subVectors(e,s);let h=ss.dot(Na),f=rs.dot(Na);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ss,o);ka.subVectors(e,r);let p=ss.dot(ka),g=rs.dot(ka);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(rs,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Sh.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Sh,a);let d=1/(m+x+u);return o=x*d,a=u*d,t.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Gd(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ua(o,r,e+1/3),this.g=Ua(o,r,e),this.b=Ua(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=ct){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let n=Mu[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return xt.fromWorkingColorSpace(tn.copy(this),e),Math.round($t(tn.r*255,0,255))*65536+Math.round($t(tn.g*255,0,255))*256+Math.round($t(tn.b*255,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=ct){xt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Gr);let n=Ma(ui.h,Gr.h,t),s=Ma(ui.s,Gr.s,t),r=Ma(ui.l,Gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ve;Ve.NAMES=Mu;var ep=0,ti=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ms,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new z,Hr=new Se,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var wo=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}};var tp=0,yn=new ft,Fa=new Ct,os=new z,mn=new ei,Qs=new ei,qt=new z,dt=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?Ao:wo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(mn.min,Qs.min),mn.expandByPoint(qt),qt.addVectors(mn.max,Qs.max),mn.expandByPoint(qt)):(mn.expandByPoint(Qs.min),mn.expandByPoint(Qs.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(e,l),qt.add(os)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new z,h[M]=new z;let f=new z,u=new z,p=new z,g=new Se,x=new Se,m=new Se,d=new z,_=new z;function y(M,N,D){f.fromArray(s,M*3),u.fromArray(s,N*3),p.fromArray(s,D*3),g.fromArray(o,M*2),x.fromArray(o,N*2),m.fromArray(o,D*2),u.sub(f),p.sub(f),x.sub(g),m.sub(g);let ee=1/(x.x*m.y-m.x*x.y);isFinite(ee)&&(d.copy(u).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(ee),_.copy(p).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(ee),l[M].add(d),l[N].add(d),l[D].add(d),h[M].add(_),h[N].add(_),h[D].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let M=0,N=v.length;M<N;++M){let D=v[M],ee=D.start,P=D.count;for(let k=ee,X=ee+P;k<X;k+=3)y(n[k+0],n[k+1],n[k+2])}let A=new z,T=new z,E=new z,I=new z;function b(M){E.fromArray(r,M*3),I.copy(E);let N=l[M];A.copy(N),A.sub(E.multiplyScalar(E.dot(N))).normalize(),T.crossVectors(I,N);let ee=T.dot(h[M])<0?-1:1;c[M*4]=A.x,c[M*4+1]=A.y,c[M*4+2]=A.z,c[M*4+3]=ee}for(let M=0,N=v.length;M<N;++M){let D=v[M],ee=D.start,P=D.count;for(let k=ee,X=ee+P;k<X;k+=3)b(n[k+0]),b(n[k+1]),b(n[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new et(u,h,f)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new ft,Ri=new Mo,Vr=new bi,Ah=new z,as=new z,cs=new z,ls=new z,Oa=new z,Wr=new z,Xr=new Se,Yr=new Se,qr=new Se,Th=new z,Eh=new z,Ch=new z,Zr=new z,Kr=new z,qe=class extends Ct{constructor(e=new dt,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Oa.fromBufferAttribute(f,e),o?Wr.addScaledVector(Oa,h):Wr.addScaledVector(Oa.sub(t),h))}t.add(Wr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Vr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Vr,Ah)===null||Ri.origin.distanceToSquared(Ah)>(e.far-e.near)**2))&&(wh.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=y;v<A;v+=3){let T=a.getX(v),E=a.getX(v+1),I=a.getX(v+2);s=Jr(this,d,e,n,l,h,f,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Jr(this,o,e,n,l,h,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=y;v<A;v+=3){let T=v,E=v+1,I=v+2;s=Jr(this,d,e,n,l,h,f,T,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,v=m+2;s=Jr(this,o,e,n,l,h,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function np(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===xi,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Kr);return l<t.near||l>t.far?null:{distance:l,point:Kr.clone(),object:i}}function Jr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,as),i.getVertexPosition(c,cs),i.getVertexPosition(l,ls);let h=np(i,e,t,n,as,cs,ls,Zr);if(h){s&&(Xr.fromBufferAttribute(s,a),Yr.fromBufferAttribute(s,c),qr.fromBufferAttribute(s,l),h.uv=Di.getInterpolation(Zr,as,cs,ls,Xr,Yr,qr,new Se)),r&&(Xr.fromBufferAttribute(r,a),Yr.fromBufferAttribute(r,c),qr.fromBufferAttribute(r,l),h.uv1=Di.getInterpolation(Zr,as,cs,ls,Xr,Yr,qr,new Se),h.uv2=h.uv1),o&&(Th.fromBufferAttribute(o,a),Eh.fromBufferAttribute(o,c),Ch.fromBufferAttribute(o,l),h.normal=Di.getInterpolation(Zr,as,cs,ls,Th,Eh,Ch,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Di.getNormal(as,cs,ls,f.normal),h.face=f}return h}var He=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function g(x,m,d,_,y,v,A,T,E,I,b){let M=v/E,N=A/I,D=v/2,ee=A/2,P=T/2,k=E+1,X=I+1,j=0,K=0,H=new z;for(let J=0;J<X;J++){let V=J*N-ee;for(let $=0;$<k;$++){let q=$*M-D;H[x]=q*_,H[m]=V*y,H[d]=P,l.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[d]=T>0?1:-1,h.push(H.x,H.y,H.z),f.push($/E),f.push(1-J/I),j+=1}}for(let J=0;J<I;J++)for(let V=0;V<E;V++){let $=u+V+k*J,q=u+V+k*(J+1),W=u+(V+1)+k*(J+1),fe=u+(V+1)+k*J;c.push($,q,fe),c.push(q,W,fe),K+=6}a.addGroup(p,K,b),p+=K,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Su(i){return i.getRenderTarget()===null?i.outputColorSpace:xt.workingColorSpace}var sp={clone:Rs,merge:cn},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jt=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,ac=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(hs,us,e,t);s.layers=this.layers,this.add(s);let r=new jt(hs,us,e,t);r.layers=this.layers,this.add(r);let o=new jt(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new jt(hs,us,e,t);a.layers=this.layers,this.add(a);let c=new jt(hs,us,e,t);c.layers=this.layers,this.add(c);let l=new jt(hs,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends vn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:As,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ui?ct:bn),this.texture=new Eo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:pi});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===hr&&(t.minFilter=_n),new ac(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},za=new z,ap=new z,cp=new at,Zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=za.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cp.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new bi,$r=new z,fr=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,m-p,v-d).normalize(),n[1].setComponents(c+r,u+l,m+p,v+d).normalize(),n[2].setComponents(c+o,u+h,m+g,v+_).normalize(),n[3].setComponents(c-o,u-h,m-g,v-_).normalize(),n[4].setComponents(c-a,u-f,m-x,v-y).normalize(),t===Jn)n[5].setComponents(c+a,u+f,m+x,v+y).normalize();else if(t===xo)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let f=l.array,u=l.usage,p=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,u),l.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,f){let u=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(f,l),p.count===-1&&g.length===0&&i.bufferSubData(f,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count):i.bufferSubData(f,d.start*u.BYTES_PER_ELEMENT,u.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):i.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var Ft=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*u-o;for(let y=0;y<l;y++){let v=y*f-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+l*d,v=_+l*(d+1),A=_+1+l*(d+1),T=_+1+l*d;p.push(y,v,T),p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`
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
}`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Um=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:fp,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:xp,batching_pars_vertex:yp,batching_vertex:_p,begin_vertex:bp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Ip,color_vertex:Lp,common:Dp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:kp,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:zp,colorspace_fragment:Bp,colorspace_pars_fragment:Gp,envmap_fragment:Hp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:i0,envmap_vertex:Yp,fog_vertex:qp,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:$p,lightmap_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:y0,map_particle_fragment:_0,map_particle_pars_fragment:b0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:T0,normal_fragment_begin:E0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:z0,project_vertex:B0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:Y0,shadowmap_vertex:q0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:fm,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:xm,distanceRGBA_frag:ym,equirect_vert:_m,equirect_frag:bm,linedashed_vert:vm,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:wm,meshlambert_vert:Am,meshlambert_frag:Tm,meshmatcap_vert:Em,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Pm,meshphong_vert:Im,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Nm,meshtoon_vert:km,meshtoon_frag:Um,points_vert:Fm,points_frag:Om,shadow_vert:zm,shadow_frag:Bm,sprite_vert:Gm,sprite_frag:Hm},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Un={basic:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:cn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:cn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:cn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:cn([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:cn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:cn([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:cn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:cn([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:cn([Ce.common,Ce.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:cn([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Un.physical={uniforms:cn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var jr={r:0,b:0,g:0};function Vm(i,e,t,n,s,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(m,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Vo)?(h===void 0&&(h=new qe(new He(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Rs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=xt.getTransfer(y.colorSpace)!==wt,(f!==y||u!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qe(new Ft(2,2),new ni({name:"BackgroundMaterial",uniforms:Rs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=xt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,d){m.getRGB(jr,Su(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function Wm(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function f(P,k,X,j,K){let H=!1;if(o){let J=x(j,X,k);l!==J&&(l=J,p(l.object)),H=d(P,j,X,K),H&&_(P,j,X,K)}else{let J=k.wireframe===!0;(l.geometry!==j.id||l.program!==X.id||l.wireframe!==J)&&(l.geometry=j.id,l.program=X.id,l.wireframe=J,H=!0)}K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,I(P,k,X,j),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,k,X){let j=X.wireframe===!0,K=a[P.id];K===void 0&&(K={},a[P.id]=K);let H=K[k.id];H===void 0&&(H={},K[k.id]=H);let J=H[j];return J===void 0&&(J=m(u()),H[j]=J),J}function m(P){let k=[],X=[],j=[];for(let K=0;K<s;K++)k[K]=0,X[K]=0,j[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:j,object:P,attributes:{},index:null}}function d(P,k,X,j){let K=l.attributes,H=k.attributes,J=0,V=X.getAttributes();for(let $ in V)if(V[$].location>=0){let W=K[$],fe=H[$];if(fe===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),W===void 0||W.attribute!==fe||fe&&W.data!==fe.data)return!0;J++}return l.attributesNum!==J||l.index!==j}function _(P,k,X,j){let K={},H=k.attributes,J=0,V=X.getAttributes();for(let $ in V)if(V[$].location>=0){let W=H[$];W===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let fe={};fe.attribute=W,W&&W.data&&(fe.data=W.data),K[$]=fe,J++}l.attributes=K,l.attributesNum=J,l.index=j}function y(){let P=l.newAttributes;for(let k=0,X=P.length;k<X;k++)P[k]=0}function v(P){A(P,0)}function A(P,k){let X=l.newAttributes,j=l.enabledAttributes,K=l.attributeDivisors;X[P]=1,j[P]===0&&(i.enableVertexAttribArray(P),j[P]=1),K[P]!==k&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,k),K[P]=k)}function T(){let P=l.newAttributes,k=l.enabledAttributes;for(let X=0,j=k.length;X<j;X++)k[X]!==P[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function E(P,k,X,j,K,H,J){J===!0?i.vertexAttribIPointer(P,k,X,K,H):i.vertexAttribPointer(P,k,X,j,K,H)}function I(P,k,X,j){if(n.isWebGL2===!1&&(P.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let K=j.attributes,H=X.getAttributes(),J=k.defaultAttributeValues;for(let V in H){let $=H[V];if($.location>=0){let q=K[V];if(q===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let W=q.normalized,fe=q.itemSize,ve=t.get(q);if(ve===void 0)continue;let he=ve.buffer,Ie=ve.type,Ue=ve.bytesPerElement,Ne=n.isWebGL2===!0&&(Ie===i.INT||Ie===i.UNSIGNED_INT||q.gpuType===uu);if(q.isInterleavedBufferAttribute){let Be=q.data,L=Be.stride,pe=q.offset;if(Be.isInstancedInterleavedBuffer){for(let le=0;le<$.locationSize;le++)A($.location+le,Be.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let le=0;le<$.locationSize;le++)v($.location+le);i.bindBuffer(i.ARRAY_BUFFER,he);for(let le=0;le<$.locationSize;le++)E($.location+le,fe/$.locationSize,Ie,W,L*Ue,(pe+fe/$.locationSize*le)*Ue,Ne)}else{if(q.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)A($.location+Be,q.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Be=0;Be<$.locationSize;Be++)v($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Be=0;Be<$.locationSize;Be++)E($.location+Be,fe/$.locationSize,Ie,W,fe*Ue,fe/$.locationSize*Be*Ue,Ne)}}else if(J!==void 0){let W=J[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv($.location,W);break;case 3:i.vertexAttrib3fv($.location,W);break;case 4:i.vertexAttrib4fv($.location,W);break;default:i.vertexAttrib1fv($.location,W)}}}}T()}function b(){D();for(let P in a){let k=a[P];for(let X in k){let j=k[X];for(let K in j)g(j[K].object),delete j[K];delete k[X]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let k=a[P.id];for(let X in k){let j=k[X];for(let K in j)g(j[K].object),delete j[K];delete k[X]}delete a[P.id]}function N(P){for(let k in a){let X=a[k];if(X[P.id]===void 0)continue;let j=X[P.id];for(let K in j)g(j[K].object),delete j[K];delete X[P.id]}}function D(){ee(),h=!0,l!==c&&(l=c,p(l.object))}function ee(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:D,resetDefaultState:ee,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:v,disableUnusedAttributes:T}}function Xm(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,f){i.drawArrays(r,h,f),t.update(f,r,1)}function c(h,f,u){if(u===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null)return;p[g](r,h,f,u),t.update(f,r,u)}function l(h,f,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{p.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Ym(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,v=o||e.has("OES_texture_float"),A=y&&v,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:A,maxSamples:T}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,y=_*4,v=d.clippingState||null;c.value=v,v=h(g,u,y,p);for(let A=0;A!==y;++A)v[A]=t[A];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Zm(i){let e=new WeakMap;function t(o,a){return a===ja?o.mapping=As:a===Qa&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===Qa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cc(c.height/2);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Co=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=4,Rh=[.125,.215,.35,.446,.526,.582],_s=20,Ba=new Co,Ph=new Ve,Ga=null,Ha=0,Va=0,Ii=(1+Math.sqrt(5))/2,fs=1/Ii,Ih=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Ii,fs),new z(0,Ii,-fs),new z(fs,0,Ii),new z(-fs,0,Ii),new z(Ii,fs,0),new z(-Ii,fs,0)],Ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,Ha,Va),e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:ur,format:Cn,colorSpace:jn,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=Jm(r,e,t)}return s}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,n,s){let a=new jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Ph),h.toneMapping=mi,h.autoClear=!1;let p=new lt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new qe(new He,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Ph),x=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;Qr(s,_*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Qr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ba)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ih[(s-1)%Ih.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial,h=3,f=new qe(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_s-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):_s;m>_s;let d=[],_=0;for(let E=0;E<_s;++E){let I=E/x,b=Math.exp(-I*I/2);d.push(b),E===0?_+=b:E<m&&(_+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let v=this._sizeLods[s],A=3*v*(s>y-ys?s-y+ys:0),T=4*(this._cubeSize-v);Qr(t,A,T,3*v,2*v),c.setRenderTarget(t),c.render(f,Ba)}};function Km(i){let e=[],t=[],n=[],s=i,r=i-ys+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ys?c=Rh[o-i+ys-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){let E=T%3*2/3-1,I=T>2?0:-1,b=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];_.set(b,x*g*T),y.set(u,m*g*T);let M=[T,T,T,T,T,T];v.set(M,d*g*T)}let A=new dt;A.setAttribute("position",new et(_,x)),A.setAttribute("uv",new et(y,m)),A.setAttribute("faceIndex",new et(v,d)),e.push(A),s>ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jm(i,e,t){let n=new Float32Array(_s),s=new z(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Dh(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Nh(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function $m(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===Qa,h=c===As||c===Ts;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new Ro(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){t===null&&(t=new Ro(i));let u=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function Qm(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],T=_[y+1],E=_[y+2];u.push(A,T,T,E,E,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,T=y+1,E=y+2;u.push(A,T,T,E,E,A)}}else return;let m=new(vu(u)?Ao:wo)(u,1);m.version=x;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function eg(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,g){i.drawElements(r,g,a,p*c),t.update(g,r,1)}function f(p,g,x){if(x===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null)return;m[d](r,g,a,p*c,x),t.update(g,r,x)}function u(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let d=0;for(let _=0;_<x;_++)d+=g[_];t.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,e){return i[0]-e[0]}function ig(i,e){return Math.abs(e[1])-Math.abs(i[1])}function sg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new Zt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let P=function(){D.dispose(),r.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],I=0;_===!0&&(I=1),y===!0&&(I=2),v===!0&&(I=3);let b=h.attributes.position.count*I,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let N=new Float32Array(b*M*4*g),D=new vo(N,b,M,g);D.type=di,D.needsUpdate=!0;let ee=I*4;for(let k=0;k<g;k++){let X=A[k],j=T[k],K=E[k],H=b*M*4*k;for(let J=0;J<X.count;J++){let V=J*ee;_===!0&&(o.fromBufferAttribute(X,J),N[H+V+0]=o.x,N[H+V+1]=o.y,N[H+V+2]=o.z,N[H+V+3]=0),y===!0&&(o.fromBufferAttribute(j,J),N[H+V+4]=o.x,N[H+V+5]=o.y,N[H+V+6]=o.z,N[H+V+7]=0),v===!0&&(o.fromBufferAttribute(K,J),N[H+V+8]=o.x,N[H+V+9]=o.y,N[H+V+10]=o.z,N[H+V+11]=K.itemSize===4?o.w:1)}}x={count:g,texture:D,size:new Se(b,M)},r.set(h,x),h.addEventListener("dispose",P)}let m=0;for(let _=0;_<u.length;_++)m+=u[_];let d=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<p;y++){let v=g[y];v[0]=y,v[1]=u[y]}g.sort(ig);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(ng);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let v=a[y],A=v[0],T=v[1];A!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),m&&h.getAttribute("morphNormal"+y)!==m[A]&&h.setAttribute("morphNormal"+y,m[A]),s[y]=T,d+=T):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",_),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function rg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Po=class extends vn{constructor(e,t,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ki,h!==ki&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=fi),n===void 0&&h===Es&&(n=Ni),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Au=new vn,Tu=new Po(1,1);Tu.compareFunction=bu;var Eu=new vo,Cu=new oc,Ru=new Eo,kh=[],Uh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),zh=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Vt(t,n)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Vt(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Vt(t,n)}}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Tu:Au;t.setTexture2D(e||r,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cu,s)}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ru,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eu,s)}function Ag(i){switch(i){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return yg;case 36295:return _g;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}function Tg(i,e){i.uniform1fv(this.addr,e)}function Eg(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function Rg(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ig(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lg(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function kg(i,e){i.uniform3iv(this.addr,e)}function Ug(i,e){i.uniform4iv(this.addr,e)}function Fg(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function zg(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Au,r[o])}function Hg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cu,r[o])}function Vg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ru,r[o])}function Wg(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Eu,r[o])}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return kg;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return zg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}var lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function Bh(i,e){i.seq.push(e),i.map[e.id]=e}function Yg(i,e,t){let n=i.name,s=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bh(t,l===void 0?new lc(a,i,e):new hc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new uc(a),Bh(t,f)),t=f}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=37297,Zg=0;function Kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Jg(i){let e=xt.getPrimaries(xt.workingColorSpace),t=xt.getPrimaries(i),n;switch(e===t?n="":e===go&&t===mo?n="LinearDisplayP3ToLinearSRGB":e===mo&&t===go&&(n="LinearSRGBToLinearDisplayP3"),i){case jn:case Wo:return[n,"LinearTransferOETF"];case ct:case Xc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kg(i.getShaderSource(e),o)}else return s}function $g(i,e){let t=Jg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function jg(i,e){let t;switch(e){case xd:t="Linear";break;case yd:t="Reinhard";break;case _d:t="OptimizedCineon";break;case Mr:t="ACESFilmic";break;case vd:t="AgX";break;case bd:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bs).join(`
`)}function e1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bs).join(`
`)}function t1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bs(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(i1,r1)}var s1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function r1(i,e){let t=ot[e];if(t===void 0){let n=s1.get(e);if(n!==void 0)t=ot[n];else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(o1,a1)}function a1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function c1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function l1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Ts:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function u1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:e="ENVMAP_BLENDING_MULTIPLY";break;case md:e="ENVMAP_BLENDING_MIX";break;case gd:e="ENVMAP_BLENDING_ADD";break}return e}function f1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=c1(t),l=l1(t),h=h1(t),f=u1(t),u=f1(t),p=t.isWebGL2?"":Qg(t),g=e1(t),x=t1(r),m=s.createProgram(),d,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bs).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bs).join(`
`),_.length>0&&(_+=`
`)):(d=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),_=[p,Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?ot.tonemapping_pars_fragment:"",t.toneMapping!==mi?jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=fc(o),o=Vh(o,t),o=Wh(o,t),a=fc(a),a=Vh(a,t),a=Wh(a,t),o=Xh(o),a=Xh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=y+d+o,A=y+_+a,T=Gh(s,s.VERTEX_SHADER,v),E=Gh(s,s.FRAGMENT_SHADER,A);s.attachShader(m,T),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(D){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(E).trim(),X=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,E);else{let K=Hh(s,T,"vertex"),H=Hh(s,E,"fragment")}else ee!==""||(P===""||k==="")&&(j=!1);j&&(D.diagnostics={runnable:X,programLog:ee,vertexShader:{log:P,prefix:d},fragmentShader:{log:k,prefix:_}})}s.deleteShader(T),s.deleteShader(E),b=new ws(s,m),M=n1(s,m)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,qg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=E,this}var p1=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pc(e),t.set(e,n)),n}},pc=class{constructor(e){this.id=p1++,this.code=e,this.usedTimes=0}};function m1(i,e,t,n,s,r,o){let a=new So,c=new dc,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,M,N,D,ee){let P=D.fog,k=ee.geometry,X=b.isMeshStandardMaterial?D.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),K=j&&j.mapping===Vo?j.image.height:null,H=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),b.precision);let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,V=J!==void 0?J.length:0,$=0;k.morphAttributes.position!==void 0&&($=1),k.morphAttributes.normal!==void 0&&($=2),k.morphAttributes.color!==void 0&&($=3);let q,W,fe,ve;if(H){let Nt=Un[H];q=Nt.vertexShader,W=Nt.fragmentShader}else q=b.vertexShader,W=b.fragmentShader,c.update(b),fe=c.getVertexShaderID(b),ve=c.getFragmentShaderID(b);let he=i.getRenderTarget(),Ie=ee.isInstancedMesh===!0,Ue=ee.isBatchedMesh===!0,Ne=!!b.map,Be=!!b.matcap,L=!!j,pe=!!b.aoMap,le=!!b.lightMap,be=!!b.bumpMap,oe=!!b.normalMap,Le=!!b.displacementMap,Re=!!b.emissiveMap,C=!!b.metalnessMap,S=!!b.roughnessMap,w=b.anisotropy>0,O=b.clearcoat>0,U=b.iridescence>0,G=b.sheen>0,re=b.transmission>0,me=w&&!!b.anisotropyMap,_e=O&&!!b.clearcoatMap,De=O&&!!b.clearcoatNormalMap,We=O&&!!b.clearcoatRoughnessMap,ae=U&&!!b.iridescenceMap,Te=U&&!!b.iridescenceThicknessMap,Q=G&&!!b.sheenColorMap,ze=G&&!!b.sheenRoughnessMap,ce=!!b.specularMap,Ae=!!b.specularColorMap,Ge=!!b.specularIntensityMap,Je=re&&!!b.transmissionMap,Ze=re&&!!b.thicknessMap,Pe=!!b.gradientMap,ge=!!b.alphaMap,F=b.alphaTest>0,xe=!!b.alphaHash,Me=!!b.extensions,Fe=!!k.attributes.uv1,Oe=!!k.attributes.uv2,je=!!k.attributes.uv3,st=mi;return b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(st=i.toneMapping),{isWebGL2:h,shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:W,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ue,instancing:Ie,instancingColor:Ie&&ee.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:jn,map:Ne,matcap:Be,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:K,aoMap:pe,lightMap:le,bumpMap:be,normalMap:oe,displacementMap:u&&Le,emissiveMap:Re,normalMapObjectSpace:oe&&b.normalMapType===Dd,normalMapTangentSpace:oe&&b.normalMapType===_u,metalnessMap:C,roughnessMap:S,anisotropy:w,anisotropyMap:me,clearcoat:O,clearcoatMap:_e,clearcoatNormalMap:De,clearcoatRoughnessMap:We,iridescence:U,iridescenceMap:ae,iridescenceThicknessMap:Te,sheen:G,sheenColorMap:Q,sheenRoughnessMap:ze,specularMap:ce,specularColorMap:Ae,specularIntensityMap:Ge,transmission:re,transmissionMap:Je,thicknessMap:Ze,gradientMap:Pe,opaque:b.transparent===!1&&b.blending===Ms,alphaMap:ge,alphaTest:F,alphaHash:xe,combine:b.combine,mapUv:Ne&&x(b.map.channel),aoMapUv:pe&&x(b.aoMap.channel),lightMapUv:le&&x(b.lightMap.channel),bumpMapUv:be&&x(b.bumpMap.channel),normalMapUv:oe&&x(b.normalMap.channel),displacementMapUv:Le&&x(b.displacementMap.channel),emissiveMapUv:Re&&x(b.emissiveMap.channel),metalnessMapUv:C&&x(b.metalnessMap.channel),roughnessMapUv:S&&x(b.roughnessMap.channel),anisotropyMapUv:me&&x(b.anisotropyMap.channel),clearcoatMapUv:_e&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:De&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(b.sheenRoughnessMap.channel),specularMapUv:ce&&x(b.specularMap.channel),specularColorMapUv:Ae&&x(b.specularColorMap.channel),specularIntensityMapUv:Ge&&x(b.specularIntensityMap.channel),transmissionMapUv:Je&&x(b.transmissionMap.channel),thicknessMapUv:Ze&&x(b.thicknessMap.channel),alphaMapUv:ge&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Fe,vertexUv2s:Oe,vertexUv3s:je,pointsUvs:ee.isPoints===!0&&!!k.attributes.uv&&(Ne||ge),fog:!!P,useFog:b.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ee.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ne&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kt,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Me&&b.extensions.derivatives===!0,extensionFragDepth:Me&&b.extensions.fragDepth===!0,extensionDrawBuffers:Me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)M.push(N),M.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function v(b){let M=g[b.type],N;if(M){let D=Un[M];N=sp.clone(D.uniforms)}else N=b.uniforms;return N}function A(b,M){let N;for(let D=0,ee=l.length;D<ee;D++){let P=l[D];if(P.cacheKey===M){N=P,++N.usedTimes;break}}return N===void 0&&(N=new d1(i,M,b,r),l.push(N)),N}function T(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),b.destroy()}}function E(b){c.remove(b)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:I}}function g1(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function x1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,p,g,x,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function a(f,u,p,g,x,m){let d=o(f,u,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(f,u,p,g,x,m){let d=o(f,u,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||x1),n.length>1&&n.sort(u||qh),s.length>1&&s.sort(u||qh)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function y1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ve};break;case"SpotLight":t={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v1=0;function M1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S1(i,e){let t=new _1,n=b1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,o=new ft,a=new ft;function c(h,f){let u=0,p=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,m=0,d=0,_=0,y=0,v=0,A=0,T=0,E=0,I=0,b=0;h.sort(M1);let M=f===!0?Math.PI:1;for(let D=0,ee=h.length;D<ee;D++){let P=h[D],k=P.color,X=P.intensity,j=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=k.r*X*M,p+=k.g*X*M,g+=k.b*X*M;else if(P.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(P.sh.coefficients[H],X);b++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let J=P.shadow,V=n.get(P);V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,s.directionalShadow[x]=V,s.directionalShadowMap[x]=K,s.directionalShadowMatrix[x]=P.shadow.matrix,v++}s.directional[x]=H,x++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(k).multiplyScalar(X*M),H.distance=j,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,s.spot[d]=H;let J=P.shadow;if(P.map&&(s.spotLightMap[E]=P.map,E++,J.updateMatrices(P),P.castShadow&&I++),s.spotLightMatrix[d]=J.matrix,P.castShadow){let V=n.get(P);V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,s.spotShadow[d]=V,s.spotShadowMap[d]=K,T++}d++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(k).multiplyScalar(X),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),s.rectArea[_]=H,_++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity*M),H.distance=P.distance,H.decay=P.decay,P.castShadow){let J=P.shadow,V=n.get(P);V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,s.pointShadow[m]=V,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=P.shadow.matrix,A++}s.point[m]=H,m++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(X*M),H.groundColor.copy(P.groundColor).multiplyScalar(X*M),s.hemi[y]=H,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2)),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==x||N.pointLength!==m||N.spotLength!==d||N.rectAreaLength!==_||N.hemiLength!==y||N.numDirectionalShadows!==v||N.numPointShadows!==A||N.numSpotShadows!==T||N.numSpotMaps!==E||N.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=T+E-I,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=b,N.directionalLength=x,N.pointLength=m,N.spotLength=d,N.rectAreaLength=_,N.hemiLength=y,N.numDirectionalShadows=v,N.numPointShadows=A,N.numSpotShadows=T,N.numSpotMaps=E,N.numLightProbes=b,s.version=v1++)}function l(h,f){let u=0,p=0,g=0,x=0,m=0,d=f.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let v=h[_];if(v.isDirectionalLight){let A=s.directional[u];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),u++}else if(v.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),a.identity(),o.copy(v.matrixWorld),o.premultiply(d),a.extractRotation(o),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let A=s.point[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Kh(i,e){let t=new S1(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function c(f){t.setup(n,f)}function l(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function w1(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Kh(i,e),t.set(r,[c])):o>=a.length?(c=new Kh(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var mc=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`;function E1(i,e,t){let n=new fr,s=new Se,r=new Se,o=new Zt,a=new mc({depthPacking:Ld}),c=new gc,l={},h=t.maxTextureSize,f={[xi]:nn,[nn]:xi,[kt]:kt},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:A1,fragmentShader:T1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let d=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(pi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let ee=d!==qn&&this.type===qn,P=d===qn&&this.type!==qn;for(let k=0,X=T.length;k<X;k++){let j=T[k],K=j.shadow;if(K===void 0||K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let H=K.getFrameExtents();if(s.multiply(H),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,K.mapSize.y=r.y)),K.map===null||ee===!0||P===!0){let V=this.type!==qn?{minFilter:ln,magFilter:ln}:{};K.map!==null&&K.map.dispose(),K.map=new Qn(s.x,s.y,V),K.map.texture.name=j.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let J=K.getViewportCount();for(let V=0;V<J;V++){let $=K.getViewport(V);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(o),K.updateMatrices(j,V),n=K.getFrustum(),v(E,I,K.camera,j,this.type)}K.isPointLightShadow!==!0&&this.type===qn&&_(K,I),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,N)};function _(T,E){let I=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,I,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,I,p,x,null)}function y(T,E,I,b){let M=null,N=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)M=N;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=M.uuid,ee=E.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let k=P[ee];k===void 0&&(k=M.clone(),P[ee]=k,E.addEventListener("dispose",A)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,b===qn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=I}return M}function v(T,E,I,b,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let ee=e.update(T),P=T.material;if(Array.isArray(P)){let k=ee.groups;for(let X=0,j=k.length;X<j;X++){let K=k[X],H=P[K.materialIndex];if(H&&H.visible){let J=y(T,H,b,M);T.onBeforeShadow(i,T,E,I,ee,J,K),i.renderBufferDirect(I,null,ee,J,T,K),T.onAfterShadow(i,T,E,I,ee,J,K)}}}else if(P.visible){let k=y(T,P,b,M);T.onBeforeShadow(i,T,E,I,ee,k,null),i.renderBufferDirect(I,null,ee,k,T,null),T.onAfterShadow(i,T,E,I,ee,k,null)}}let D=T.children;for(let ee=0,P=D.length;ee<P;ee++)v(D[ee],E,I,b,M)}function A(T){T.target.removeEventListener("dispose",A);for(let I in l){let b=l[I],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function C1(i,e,t){let n=t.isWebGL2;function s(){let F=!1,xe=new Zt,Me=null,Fe=new Zt(0,0,0,0);return{setMask:function(Oe){Me!==Oe&&!F&&(i.colorMask(Oe,Oe,Oe,Oe),Me=Oe)},setLocked:function(Oe){F=Oe},setClear:function(Oe,je,st,_t,Nt){Nt===!0&&(Oe*=_t,je*=_t,st*=_t),xe.set(Oe,je,st,_t),Fe.equals(xe)===!1&&(i.clearColor(Oe,je,st,_t),Fe.copy(xe))},reset:function(){F=!1,Me=null,Fe.set(-1,0,0,0)}}}function r(){let F=!1,xe=null,Me=null,Fe=null;return{setTest:function(Oe){Oe?Ue(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Oe){xe!==Oe&&!F&&(i.depthMask(Oe),xe=Oe)},setFunc:function(Oe){if(Me!==Oe){switch(Oe){case cd:i.depthFunc(i.NEVER);break;case ld:i.depthFunc(i.ALWAYS);break;case hd:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case ud:i.depthFunc(i.EQUAL);break;case fd:i.depthFunc(i.GEQUAL);break;case dd:i.depthFunc(i.GREATER);break;case pd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Oe}},setLocked:function(Oe){F=Oe},setClear:function(Oe){Fe!==Oe&&(i.clearDepth(Oe),Fe=Oe)},reset:function(){F=!1,xe=null,Me=null,Fe=null}}}function o(){let F=!1,xe=null,Me=null,Fe=null,Oe=null,je=null,st=null,_t=null,Nt=null;return{setTest:function(Qe){F||(Qe?Ue(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Qe){xe!==Qe&&!F&&(i.stencilMask(Qe),xe=Qe)},setFunc:function(Qe,It,Qt){(Me!==Qe||Fe!==It||Oe!==Qt)&&(i.stencilFunc(Qe,It,Qt),Me=Qe,Fe=It,Oe=Qt)},setOp:function(Qe,It,Qt){(je!==Qe||st!==It||_t!==Qt)&&(i.stencilOp(Qe,It,Qt),je=Qe,st=It,_t=Qt)},setLocked:function(Qe){F=Qe},setClear:function(Qe){Nt!==Qe&&(i.clearStencil(Qe),Nt=Qe)},reset:function(){F=!1,xe=null,Me=null,Fe=null,Oe=null,je=null,st=null,_t=null,Nt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap,u={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,v=null,A=null,T=null,E=null,I=null,b=new Ve(0,0,0),M=0,N=!1,D=null,ee=null,P=null,k=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,H=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=H>=1):J.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=H>=2);let V=null,$={},q=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),fe=new Zt().fromArray(q),ve=new Zt().fromArray(W);function he(F,xe,Me,Fe){let Oe=new Uint8Array(4),je=i.createTexture();i.bindTexture(F,je),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<Me;st++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(xe,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(xe+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return je}let Ie={};Ie[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ie[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ue(i.DEPTH_TEST),c.setFunc(ho),Re(!1),C(Pl),Ue(i.CULL_FACE),oe(pi);function Ue(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Ne(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Be(F,xe){return p[F]!==xe?(i.bindFramebuffer(F,xe),p[F]=xe,n&&(F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=xe),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=xe)),!0):!1}function L(F,xe){let Me=x,Fe=!1;if(F)if(Me=g.get(xe),Me===void 0&&(Me=[],g.set(xe,Me)),F.isWebGLMultipleRenderTargets){let Oe=F.texture;if(Me.length!==Oe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let je=0,st=Oe.length;je<st;je++)Me[je]=i.COLOR_ATTACHMENT0+je;Me.length=Oe.length,Fe=!0}}else Me[0]!==i.COLOR_ATTACHMENT0&&(Me[0]=i.COLOR_ATTACHMENT0,Fe=!0);else Me[0]!==i.BACK&&(Me[0]=i.BACK,Fe=!0);Fe&&(t.isWebGL2?i.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function pe(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let le={[Li]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};if(n)le[Dl]=i.MIN,le[Nl]=i.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(le[Dl]=F.MIN_EXT,le[Nl]=F.MAX_EXT)}let be={[Kf]:i.ZERO,[Jf]:i.ONE,[$f]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[od]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(F,xe,Me,Fe,Oe,je,st,_t,Nt,Qe){if(F===pi){d===!0&&(Ne(i.BLEND),d=!1);return}if(d===!1&&(Ue(i.BLEND),d=!0),F!==Yf){if(F!==_||Qe!==N){if((y!==Li||T!==Li)&&(i.blendEquation(i.FUNC_ADD),y=Li,T=Li),Qe)switch(F){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(F){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}v=null,A=null,E=null,I=null,b.set(0,0,0),M=0,_=F,N=Qe}return}Oe=Oe||xe,je=je||Me,st=st||Fe,(xe!==y||Oe!==T)&&(i.blendEquationSeparate(le[xe],le[Oe]),y=xe,T=Oe),(Me!==v||Fe!==A||je!==E||st!==I)&&(i.blendFuncSeparate(be[Me],be[Fe],be[je],be[st]),v=Me,A=Fe,E=je,I=st),(_t.equals(b)===!1||Nt!==M)&&(i.blendColor(_t.r,_t.g,_t.b,Nt),b.copy(_t),M=Nt),_=F,N=!1}function Le(F,xe){F.side===kt?Ne(i.CULL_FACE):Ue(i.CULL_FACE);let Me=F.side===nn;xe&&(Me=!Me),Re(Me),F.blending===Ms&&F.transparent===!1?oe(pi):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let Fe=F.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),w(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(F){D!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),D=F)}function C(F){F!==Wf?(Ue(i.CULL_FACE),F!==ee&&(F===Pl?i.cullFace(i.BACK):F===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),ee=F}function S(F){F!==P&&(K&&i.lineWidth(F),P=F)}function w(F,xe,Me){F?(Ue(i.POLYGON_OFFSET_FILL),(k!==xe||X!==Me)&&(i.polygonOffset(xe,Me),k=xe,X=Me)):Ne(i.POLYGON_OFFSET_FILL)}function O(F){F?Ue(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function U(F){F===void 0&&(F=i.TEXTURE0+j-1),V!==F&&(i.activeTexture(F),V=F)}function G(F,xe,Me){Me===void 0&&(V===null?Me=i.TEXTURE0+j-1:Me=V);let Fe=$[Me];Fe===void 0&&(Fe={type:void 0,texture:void 0},$[Me]=Fe),(Fe.type!==F||Fe.texture!==xe)&&(V!==Me&&(i.activeTexture(Me),V=Me),i.bindTexture(F,xe||Ie[F]),Fe.type=F,Fe.texture=xe)}function re(){let F=$[V];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function _e(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function De(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function We(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch{}}function ze(){try{i.texStorage3D.apply(i,arguments)}catch{}}function ce(){try{i.texImage2D.apply(i,arguments)}catch{}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch{}}function Ge(F){fe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function Je(F){ve.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function Ze(F,xe){let Me=f.get(xe);Me===void 0&&(Me=new WeakMap,f.set(xe,Me));let Fe=Me.get(F);Fe===void 0&&(Fe=i.getUniformBlockIndex(xe,F.name),Me.set(F,Fe))}function Pe(F,xe){let Fe=f.get(xe).get(F);h.get(xe)!==Fe&&(i.uniformBlockBinding(xe,Fe,F.__bindingPointIndex),h.set(xe,Fe))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},V=null,$={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,v=null,A=null,T=null,E=null,I=null,b=new Ve(0,0,0),M=0,N=!1,D=null,ee=null,P=null,k=null,X=null,fe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ue,disable:Ne,bindFramebuffer:Be,drawBuffers:L,useProgram:pe,setBlending:oe,setMaterial:Le,setFlipSided:Re,setCullFace:C,setLineWidth:S,setPolygonOffset:w,setScissorTest:O,activeTexture:U,bindTexture:G,unbindTexture:re,compressedTexImage2D:me,compressedTexImage3D:_e,texImage2D:ce,texImage3D:Ae,updateUBOMapping:Ze,uniformBlockBinding:Pe,texStorage2D:Q,texStorage3D:ze,texSubImage2D:De,texSubImage3D:We,compressedTexSubImage2D:ae,compressedTexSubImage3D:Te,scissor:Ge,viewport:Je,reset:ge}}function R1(i,e,t,n,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):yo("canvas")}function x(C,S,w,O){let U=1;if((C.width>O||C.height>O)&&(U=O/Math.max(C.width,C.height)),U<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let G=S?sc:Math.floor,re=G(U*C.width),me=G(U*C.height);f===void 0&&(f=g(re,me));let _e=w?g(re,me):f;return _e.width=re,_e.height=me,_e.getContext("2d").drawImage(C,0,0,re,me),_e}else return"data"in C,C;return C}function m(C){return fh(C.width)&&fh(C.height)}function d(C){return a?!1:C.wrapS!==hn||C.wrapT!==hn||C.minFilter!==ln&&C.minFilter!==_n}function _(C,S){return C.generateMipmaps&&S&&C.minFilter!==ln&&C.minFilter!==_n}function y(C){i.generateMipmap(C)}function v(C,S,w,O,U=!1){if(a===!1)return S;if(C!==null&&i[C]!==void 0)return i[C];let G=S;if(S===i.RED&&(w===i.FLOAT&&(G=i.R32F),w===i.HALF_FLOAT&&(G=i.R16F),w===i.UNSIGNED_BYTE&&(G=i.R8)),S===i.RED_INTEGER&&(w===i.UNSIGNED_BYTE&&(G=i.R8UI),w===i.UNSIGNED_SHORT&&(G=i.R16UI),w===i.UNSIGNED_INT&&(G=i.R32UI),w===i.BYTE&&(G=i.R8I),w===i.SHORT&&(G=i.R16I),w===i.INT&&(G=i.R32I)),S===i.RG&&(w===i.FLOAT&&(G=i.RG32F),w===i.HALF_FLOAT&&(G=i.RG16F),w===i.UNSIGNED_BYTE&&(G=i.RG8)),S===i.RGBA){let re=U?po:xt.getTransfer(O);w===i.FLOAT&&(G=i.RGBA32F),w===i.HALF_FLOAT&&(G=i.RGBA16F),w===i.UNSIGNED_BYTE&&(G=re===wt?i.SRGB8_ALPHA8:i.RGBA8),w===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),w===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function A(C,S,w){return _(C,w)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){return C===ln||C===kl||C===pa?i.NEAREST:i.LINEAR}function E(C){let S=C.target;S.removeEventListener("dispose",E),b(S),S.isVideoTexture&&h.delete(S)}function I(C){let S=C.target;S.removeEventListener("dispose",I),N(S)}function b(C){let S=n.get(C);if(S.__webglInit===void 0)return;let w=C.source,O=u.get(w);if(O){let U=O[S.__cacheKey];U.usedTimes--,U.usedTimes===0&&M(C),Object.keys(O).length===0&&u.delete(w)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let w=C.source,O=u.get(w);delete O[S.__cacheKey],o.memory.textures--}function N(C){let S=C.texture,w=n.get(C),O=n.get(S);if(O.__webglTexture!==void 0&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(w.__webglFramebuffer[U]))for(let G=0;G<w.__webglFramebuffer[U].length;G++)i.deleteFramebuffer(w.__webglFramebuffer[U][G]);else i.deleteFramebuffer(w.__webglFramebuffer[U]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[U])}else{if(Array.isArray(w.__webglFramebuffer))for(let U=0;U<w.__webglFramebuffer.length;U++)i.deleteFramebuffer(w.__webglFramebuffer[U]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let U=0;U<w.__webglColorRenderbuffer.length;U++)w.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[U]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let U=0,G=S.length;U<G;U++){let re=n.get(S[U]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(S[U])}n.remove(S),n.remove(C)}let D=0;function ee(){D=0}function P(){let C=D;return C>=s.maxTextures,D+=1,C}function k(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function X(C,S){let w=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.version>0&&w.__version!==C.version){let O=C.image;if(O!==null){if(O.complete!==!1){fe(w,C,S);return}}}t.bindTexture(i.TEXTURE_2D,w.__webglTexture,i.TEXTURE0+S)}function j(C,S){let w=n.get(C);if(C.version>0&&w.__version!==C.version){fe(w,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,w.__webglTexture,i.TEXTURE0+S)}function K(C,S){let w=n.get(C);if(C.version>0&&w.__version!==C.version){fe(w,C,S);return}t.bindTexture(i.TEXTURE_3D,w.__webglTexture,i.TEXTURE0+S)}function H(C,S){let w=n.get(C);if(C.version>0&&w.__version!==C.version){ve(w,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+S)}let J={[yi]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},V={[ln]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Md]:i.LINEAR_MIPMAP_NEAREST,[hr]:i.LINEAR_MIPMAP_LINEAR},$={[Nd]:i.NEVER,[Bd]:i.ALWAYS,[kd]:i.LESS,[bu]:i.LEQUAL,[Ud]:i.EQUAL,[zd]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function q(C,S,w){if(w?(i.texParameteri(C,i.TEXTURE_WRAP_S,J[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,J[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,J[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,V[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,V[S.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),S.wrapS!==hn||S.wrapT,i.texParameteri(C,i.TEXTURE_MAG_FILTER,T(S.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==ln&&S.minFilter),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===ln||S.minFilter!==pa&&S.minFilter!==hr||S.type===di&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===ur&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function W(C,S){let w=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let O=S.source,U=u.get(O);U===void 0&&(U={},u.set(O,U));let G=k(S);if(G!==C.__cacheKey){U[G]===void 0&&(U[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,w=!0),U[G].usedTimes++;let re=U[C.__cacheKey];re!==void 0&&(U[C.__cacheKey].usedTimes--,re.usedTimes===0&&M(S)),C.__cacheKey=G,C.__webglTexture=U[G].texture}return w}function fe(C,S,w){let O=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(O=i.TEXTURE_3D);let U=W(C,S),G=S.source;t.bindTexture(O,C.__webglTexture,i.TEXTURE0+w);let re=n.get(G);if(G.version!==re.__version||U===!0){t.activeTexture(i.TEXTURE0+w);let me=xt.getPrimaries(xt.workingColorSpace),_e=S.colorSpace===bn?null:xt.getPrimaries(S.colorSpace),De=S.colorSpace===bn||me===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let We=d(S)&&m(S.image)===!1,ae=x(S.image,We,!1,s.maxTextureSize);ae=Re(S,ae);let Te=m(ae)||a,Q=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),ce=v(S.internalFormat,Q,ze,S.colorSpace,S.isVideoTexture);q(O,S,Te);let Ae,Ge=S.mipmaps,Je=a&&S.isVideoTexture!==!0&&ce!==xu,Ze=re.__version===void 0||U===!0,Pe=A(S,ae,Te);if(S.isDepthTexture)ce=i.DEPTH_COMPONENT,a?S.type===di?ce=i.DEPTH_COMPONENT32F:S.type===fi?ce=i.DEPTH_COMPONENT24:S.type===Ni?ce=i.DEPTH24_STENCIL8:ce=i.DEPTH_COMPONENT16:S.type,S.format===ki&&ce===i.DEPTH_COMPONENT&&S.type!==Wc&&S.type!==fi&&(S.type=fi,ze=r.convert(S.type)),S.format===Es&&ce===i.DEPTH_COMPONENT&&(ce=i.DEPTH_STENCIL,S.type!==Ni&&(S.type=Ni,ze=r.convert(S.type))),Ze&&(Je?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Q,ze,null));else if(S.isDataTexture)if(Ge.length>0&&Te){Je&&Ze&&t.texStorage2D(i.TEXTURE_2D,Pe,ce,Ge[0].width,Ge[0].height);for(let ge=0,F=Ge.length;ge<F;ge++)Ae=Ge[ge],Je?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Q,ze,Ae.data):t.texImage2D(i.TEXTURE_2D,ge,ce,Ae.width,Ae.height,0,Q,ze,Ae.data);S.generateMipmaps=!1}else Je?(Ze&&t.texStorage2D(i.TEXTURE_2D,Pe,ce,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Q,ze,ae.data)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Q,ze,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Je&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ce,Ge[0].width,Ge[0].height,ae.depth);for(let ge=0,F=Ge.length;ge<F;ge++)Ae=Ge[ge],S.format!==Cn?Q!==null&&(Je?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,ae.depth,Q,Ae.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ce,Ae.width,Ae.height,ae.depth,0,Ae.data,0,0)):Je?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,ae.depth,Q,ze,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ce,Ae.width,Ae.height,ae.depth,0,Q,ze,Ae.data)}else{Je&&Ze&&t.texStorage2D(i.TEXTURE_2D,Pe,ce,Ge[0].width,Ge[0].height);for(let ge=0,F=Ge.length;ge<F;ge++)Ae=Ge[ge],S.format!==Cn?Q!==null&&(Je?t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Q,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ce,Ae.width,Ae.height,0,Ae.data)):Je?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,Q,ze,Ae.data):t.texImage2D(i.TEXTURE_2D,ge,ce,Ae.width,Ae.height,0,Q,ze,Ae.data)}else if(S.isDataArrayTexture)Je?(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ce,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Q,ze,ae.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Q,ze,ae.data);else if(S.isData3DTexture)Je?(Ze&&t.texStorage3D(i.TEXTURE_3D,Pe,ce,ae.width,ae.height,ae.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Q,ze,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Q,ze,ae.data);else if(S.isFramebufferTexture){if(Ze)if(Je)t.texStorage2D(i.TEXTURE_2D,Pe,ce,ae.width,ae.height);else{let ge=ae.width,F=ae.height;for(let xe=0;xe<Pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,ce,ge,F,0,Q,ze,null),ge>>=1,F>>=1}}else if(Ge.length>0&&Te){Je&&Ze&&t.texStorage2D(i.TEXTURE_2D,Pe,ce,Ge[0].width,Ge[0].height);for(let ge=0,F=Ge.length;ge<F;ge++)Ae=Ge[ge],Je?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Q,ze,Ae):t.texImage2D(i.TEXTURE_2D,ge,ce,Q,ze,Ae);S.generateMipmaps=!1}else Je?(Ze&&t.texStorage2D(i.TEXTURE_2D,Pe,ce,ae.width,ae.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,ze,ae)):t.texImage2D(i.TEXTURE_2D,0,ce,Q,ze,ae);_(S,Te)&&y(O),re.__version=G.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ve(C,S,w){if(S.image.length!==6)return;let O=W(C,S),U=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+w);let G=n.get(U);if(U.version!==G.__version||O===!0){t.activeTexture(i.TEXTURE0+w);let re=xt.getPrimaries(xt.workingColorSpace),me=S.colorSpace===bn?null:xt.getPrimaries(S.colorSpace),_e=S.colorSpace===bn||re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,We=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let ge=0;ge<6;ge++)!De&&!We?ae[ge]=x(S.image[ge],!1,!0,s.maxCubemapSize):ae[ge]=We?S.image[ge].image:S.image[ge],ae[ge]=Re(S,ae[ge]);let Te=ae[0],Q=m(Te)||a,ze=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),Ae=v(S.internalFormat,ze,ce,S.colorSpace),Ge=a&&S.isVideoTexture!==!0,Je=G.__version===void 0||O===!0,Ze=A(S,Te,Q);q(i.TEXTURE_CUBE_MAP,S,Q);let Pe;if(De){Ge&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ae,Te.width,Te.height);for(let ge=0;ge<6;ge++){Pe=ae[ge].mipmaps;for(let F=0;F<Pe.length;F++){let xe=Pe[F];S.format!==Cn?ze!==null&&(Ge?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F,0,0,xe.width,xe.height,ze,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F,Ae,xe.width,xe.height,0,xe.data)):Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F,0,0,xe.width,xe.height,ze,ce,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F,Ae,xe.width,xe.height,0,ze,ce,xe.data)}}}else{Pe=S.mipmaps,Ge&&Je&&(Pe.length>0&&Ze++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ae,ae[0].width,ae[0].height));for(let ge=0;ge<6;ge++)if(We){Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ae[ge].width,ae[ge].height,ze,ce,ae[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ae,ae[ge].width,ae[ge].height,0,ze,ce,ae[ge].data);for(let F=0;F<Pe.length;F++){let Me=Pe[F].image[ge].image;Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F+1,0,0,Me.width,Me.height,ze,ce,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F+1,Ae,Me.width,Me.height,0,ze,ce,Me.data)}}else{Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze,ce,ae[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ae,ze,ce,ae[ge]);for(let F=0;F<Pe.length;F++){let xe=Pe[F];Ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F+1,0,0,ze,ce,xe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,F+1,Ae,ze,ce,xe.image[ge])}}}_(S,Q)&&y(i.TEXTURE_CUBE_MAP),G.__version=U.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function he(C,S,w,O,U,G){let re=r.convert(w.format,w.colorSpace),me=r.convert(w.type),_e=v(w.internalFormat,re,me,w.colorSpace);if(!n.get(S).__hasExternalTextures){let We=Math.max(1,S.width>>G),ae=Math.max(1,S.height>>G);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,G,_e,We,ae,S.depth,0,re,me,null):t.texImage2D(U,G,_e,We,ae,0,re,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,U,n.get(w).__webglTexture,0,be(S)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,U,n.get(w).__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,S,w){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let O=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(w||oe(S)){let U=S.depthTexture;U&&U.isDepthTexture&&(U.type===di?O=i.DEPTH_COMPONENT32F:U.type===fi&&(O=i.DEPTH_COMPONENT24));let G=be(S);oe(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,O,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,G,O,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let O=be(S);w&&oe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,i.DEPTH24_STENCIL8,S.width,S.height):oe(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let O=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let U=0;U<O.length;U++){let G=O[U],re=r.convert(G.format,G.colorSpace),me=r.convert(G.type),_e=v(G.internalFormat,re,me,G.colorSpace),De=be(S);w&&oe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,_e,S.width,S.height):oe(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let O=n.get(S.depthTexture).__webglTexture,U=be(S);if(S.depthTexture.format===ki)oe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(S.depthTexture.format===Es)oe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Ne(C){let S=n.get(C),w=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(w)throw new Error("target.depthTexture not supported in Cube render targets");Ue(S.__webglFramebuffer,C)}else if(w){S.__webglDepthbuffer=[];for(let O=0;O<6;O++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[O]),S.__webglDepthbuffer[O]=i.createRenderbuffer(),Ie(S.__webglDepthbuffer[O],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Ie(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(C,S,w){let O=n.get(C);S!==void 0&&he(O.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),w!==void 0&&Ne(C)}function L(C){let S=C.texture,w=n.get(C),O=n.get(S);C.addEventListener("dispose",I),C.isWebGLMultipleRenderTargets!==!0&&(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=S.version,o.memory.textures++);let U=C.isWebGLCubeRenderTarget===!0,G=C.isWebGLMultipleRenderTargets===!0,re=m(C)||a;if(U){w.__webglFramebuffer=[];for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0){w.__webglFramebuffer[me]=[];for(let _e=0;_e<S.mipmaps.length;_e++)w.__webglFramebuffer[me][_e]=i.createFramebuffer()}else w.__webglFramebuffer[me]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){w.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)w.__webglFramebuffer[me]=i.createFramebuffer()}else w.__webglFramebuffer=i.createFramebuffer();if(G&&s.drawBuffers){let me=C.texture;for(let _e=0,De=me.length;_e<De;_e++){let We=n.get(me[_e]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&C.samples>0&&oe(C)===!1){let me=G?S:[S];w.__webglMultisampledFramebuffer=i.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let _e=0;_e<me.length;_e++){let De=me[_e];w.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,w.__webglColorRenderbuffer[_e]);let We=r.convert(De.format,De.colorSpace),ae=r.convert(De.type),Te=v(De.internalFormat,We,ae,De.colorSpace,C.isXRRenderTarget===!0),Q=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,w.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(w.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(w.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),q(i.TEXTURE_CUBE_MAP,S,re);for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)he(w.__webglFramebuffer[me][_e],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,_e);else he(w.__webglFramebuffer[me],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);_(S,re)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){let me=C.texture;for(let _e=0,De=me.length;_e<De;_e++){let We=me[_e],ae=n.get(We);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),q(i.TEXTURE_2D,We,re),he(w.__webglFramebuffer,C,We,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),_(We,re)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&a&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,O.__webglTexture),q(me,S,re),a&&S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)he(w.__webglFramebuffer[_e],C,S,i.COLOR_ATTACHMENT0,me,_e);else he(w.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,me,0);_(S,re)&&y(me),t.unbindTexture()}C.depthBuffer&&Ne(C)}function pe(C){let S=m(C)||a,w=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let O=0,U=w.length;O<U;O++){let G=w[O];if(_(G,S)){let re=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,me=n.get(G).__webglTexture;t.bindTexture(re,me),y(re),t.unbindTexture()}}}function le(C){if(a&&C.samples>0&&oe(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],w=C.width,O=C.height,U=i.COLOR_BUFFER_BIT,G=[],re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),_e=C.isWebGLMultipleRenderTargets===!0;if(_e)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let De=0;De<S.length;De++){G.push(i.COLOR_ATTACHMENT0+De),C.depthBuffer&&G.push(re);let We=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(We===!1&&(C.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),_e&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[De]),We===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[re]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[re])),_e){let ae=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,w,O,0,0,w,O,U,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,me.__webglColorRenderbuffer[De]);let We=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function be(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Re(C,S){let w=C.colorSpace,O=C.format,U=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===nc||w!==jn&&w!==bn&&xt.getTransfer(w)===wt&&a===!1&&(e.has("EXT_sRGB")===!0&&O===Cn?(C.format=nc,C.minFilter=_n,C.generateMipmaps=!1):S=_o.sRGBToLinear(S)),S}this.allocateTextureUnit=P,this.resetTextureUnits=ee,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=he,this.useMultisampledRTT=oe}function P1(i,e,t){let n=t.isWebGL2;function s(r,o=bn){let a,c=xt.getTransfer(o);if(r===gi)return i.UNSIGNED_BYTE;if(r===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===du)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Sd)return i.BYTE;if(r===wd)return i.SHORT;if(r===Wc)return i.UNSIGNED_SHORT;if(r===uu)return i.INT;if(r===fi)return i.UNSIGNED_INT;if(r===di)return i.FLOAT;if(r===ur)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ad)return i.ALPHA;if(r===Cn)return i.RGBA;if(r===Td)return i.LUMINANCE;if(r===Ed)return i.LUMINANCE_ALPHA;if(r===ki)return i.DEPTH_COMPONENT;if(r===Es)return i.DEPTH_STENCIL;if(r===nc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Cd)return i.RED;if(r===pu)return i.RED_INTEGER;if(r===Rd)return i.RG;if(r===mu)return i.RG_INTEGER;if(r===gu)return i.RGBA_INTEGER;if(r===ma||r===ga||r===xa||r===ya)if(c===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ma)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ma)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ga)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ul||r===Fl||r===Ol||r===zl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ul)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Bl||r===Gl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Bl)return c===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Gl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hl||r===Vl||r===Wl||r===Xl||r===Yl||r===ql||r===Zl||r===Kl||r===Jl||r===$l||r===jl||r===Ql||r===eh||r===th)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Hl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ql)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Jl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$l)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jl)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ql)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===th)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_a||r===nh||r===ih)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===_a)return c===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pd||r===sh||r===rh||r===oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===_a)return a.COMPRESSED_RED_RGTC1_EXT;if(r===sh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ni?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var xc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},I1={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yc=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,_=[],y=[],v=new Se,A=null,T=new jt;T.layers.enable(1),T.viewport=new Zt;let E=new jt;E.layers.enable(2),E.viewport=new Zt;let I=[T,E],b=new xc;b.layers.enable(1),b.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=_[q];return W===void 0&&(W=new or,_[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=_[q];return W===void 0&&(W=new or,_[q]=W),W.getGripSpace()},this.getHand=function(q){let W=_[q];return W===void 0&&(W=new or,_[q]=W),W.getHandSpace()};function D(q){let W=y.indexOf(q.inputSource);if(W===-1)return;let fe=_[W];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||o),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function ee(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",P);for(let q=0;q<_.length;q++){let W=y[q];W!==null&&(y[q]=null,_[q].disconnect(W))}M=null,N=null,e.setRenderTarget(m),p=null,u=null,f=null,s=null,d=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting},this.setReferenceSpaceType=function(q){a=q,n.isPresenting},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let W={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let W=null,fe=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=x.stencil?Es:ki,fe=x.stencil?Ni:fi);let he={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(he),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Qn(u.textureWidth,u.textureHeight,{format:Cn,type:gi,depthTexture:new Po(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ie=e.properties.get(d);Ie.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(q){for(let W=0;W<q.removed.length;W++){let fe=q.removed[W],ve=y.indexOf(fe);ve>=0&&(y[ve]=null,_[ve].disconnect(fe))}for(let W=0;W<q.added.length;W++){let fe=q.added[W],ve=y.indexOf(fe);if(ve===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=y.length){y.push(fe),ve=Ie;break}else if(y[Ie]===null){y[Ie]=fe,ve=Ie;break}if(ve===-1)break}let he=_[ve];he&&he.connect(fe)}}let k=new z,X=new z;function j(q,W,fe){k.setFromMatrixPosition(W.matrixWorld),X.setFromMatrixPosition(fe.matrixWorld);let ve=k.distanceTo(X),he=W.projectionMatrix.elements,Ie=fe.projectionMatrix.elements,Ue=he[14]/(he[10]-1),Ne=he[14]/(he[10]+1),Be=(he[9]+1)/he[5],L=(he[9]-1)/he[5],pe=(he[8]-1)/he[0],le=(Ie[8]+1)/Ie[0],be=Ue*pe,oe=Ue*le,Le=ve/(-pe+le),Re=Le*-pe;W.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Re),q.translateZ(Le),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let C=Ue+Le,S=Ne+Le,w=be-Re,O=oe+(ve-Re),U=Be*Ne/S*C,G=L*Ne/S*C;q.projectionMatrix.makePerspective(w,O,U,G,C,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function K(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=E.near=T.near=q.near,b.far=E.far=T.far=q.far,(M!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,N=b.far);let W=q.parent,fe=b.cameras;K(b,W);for(let ve=0;ve<fe.length;ve++)K(fe[ve],W);fe.length===2?j(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),H(q,b,W)};function H(q,W,fe){fe===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ic*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let J=null;function V(q,W){if(h=W.getViewerPose(l||o),g=W,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ve=!1;fe.length!==b.cameras.length&&(b.cameras.length=0,ve=!0);for(let he=0;he<fe.length;he++){let Ie=fe[he],Ue=null;if(p!==null)Ue=p.getViewport(Ie);else{let Be=f.getViewSubImage(u,Ie);Ue=Be.viewport,he===0&&(e.setRenderTargetTextures(d,Be.colorTexture,u.ignoreDepthValues?void 0:Be.depthStencilTexture),e.setRenderTarget(d))}let Ne=I[he];Ne===void 0&&(Ne=new jt,Ne.layers.enable(he),Ne.viewport=new Zt,I[he]=Ne),Ne.matrix.fromArray(Ie.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ie.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),he===0&&(b.matrix.copy(Ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ve===!0&&b.cameras.push(Ne)}}for(let fe=0;fe<_.length;fe++){let ve=y[fe],he=_[fe];ve!==null&&he!==void 0&&he.update(ve,W,l||o)}J&&J(q,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let $=new wu;$.setAnimationLoop(V),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}};function L1(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Su(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D1(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(u(_),r[_.id]=T)}function h(_){let y=f();_.__bindingPointIndex=y;let v=i.createBuffer(),A=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return 0}function u(_){let y=s[_.id],v=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=v.length;T<E;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,M=I.length;b<M;b++){let N=I[b];if(p(N,T,b,A)===!0){let D=N.__offset,ee=Array.isArray(N.value)?N.value:[N.value],P=0;for(let k=0;k<ee.length;k++){let X=ee[k],j=x(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,D+P,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,P),P+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,A){let T=_.value,E=y+"_"+v;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let I=A[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,A=16;for(let E=0,I=y.length;E<I;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,N=b.length;M<N;M++){let D=b[M],ee=Array.isArray(D.value)?D.value:[D.value];for(let P=0,k=ee.length;P<k;P++){let X=ee[P],j=x(X),K=v%A;K!==0&&A-K<j.boundary&&(v+=A-K),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}let T=v%A;return T>0&&(v+=A-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture,y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Fi=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let y=this,v=!1,A=0,T=0,E=null,I=-1,b=null,M=new Zt,N=new Zt,D=null,ee=new Ve(0),P=0,k=t.width,X=t.height,j=1,K=null,H=null,J=new Zt(0,0,k,X),V=new Zt(0,0,k,X),$=!1,q=new fr,W=!1,fe=!1,ve=null,he=new ft,Ie=new Se,Ue=new z,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Be(){return E===null?j:1}let L=n;function pe(R,Z){for(let ne=0;ne<R.length;ne++){let ie=R[ne],te=t.getContext(ie,Z);if(te!==null)return te}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",xe,!1),L===null){let Z=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Z.shift(),L=pe(Z,R),L===null)throw pe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext,L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw R}let le,be,oe,Le,Re,C,S,w,O,U,G,re,me,_e,De,We,ae,Te,Q,ze,ce,Ae,Ge,Je;function Ze(){le=new jm(L),be=new Ym(L,le,e),le.init(be),Ae=new P1(L,le,be),oe=new C1(L,le,be),Le=new tg(L),Re=new g1,C=new R1(L,le,oe,Re,be,Ae,Le),S=new Zm(y),w=new $m(y),O=new lp(L,be),Ge=new Wm(L,le,O,be),U=new Qm(L,O,Le,Ge),G=new rg(L,U,O,Le),Q=new sg(L,be,C),We=new qm(Re),re=new m1(y,S,w,le,be,Ge,We),me=new L1(y,Re),_e=new y1,De=new w1(le,be),Te=new Vm(y,S,w,oe,G,u,c),ae=new E1(y,G,be),Je=new D1(L,Le,be,oe),ze=new Xm(L,le,Le,be),ce=new eg(L,le,Le,be),Le.programs=re.programs,y.capabilities=be,y.extensions=le,y.properties=Re,y.renderLists=_e,y.shadowMap=ae,y.state=oe,y.info=Le}Ze();let Pe=new yc(y,L);this.xr=Pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(k,X,!1))},this.getSize=function(R){return R.set(k,X)},this.setSize=function(R,Z,ne=!0){Pe.isPresenting||(k=R,X=Z,t.width=Math.floor(R*j),t.height=Math.floor(Z*j),ne===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z))},this.getDrawingBufferSize=function(R){return R.set(k*j,X*j).floor()},this.setDrawingBufferSize=function(R,Z,ne){k=R,X=Z,j=ne,t.width=Math.floor(R*ne),t.height=Math.floor(Z*ne),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,Z,ne,ie){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,Z,ne,ie),oe.viewport(M.copy(J).multiplyScalar(j).floor())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,Z,ne,ie){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,Z,ne,ie),oe.scissor(N.copy(V).multiplyScalar(j).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(R){oe.setScissorTest($=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(R=!0,Z=!0,ne=!0){let ie=0;if(R){let te=!1;if(E!==null){let ke=E.texture.format;te=ke===gu||ke===mu||ke===pu}if(te){let ke=E.texture.type,Xe=ke===gi||ke===fi||ke===Wc||ke===Ni||ke===fu||ke===du,Ke=Te.getClearColor(),$e=Te.getClearAlpha(),rt=Ke.r,tt=Ke.g,nt=Ke.b;Xe?(p[0]=rt,p[1]=tt,p[2]=nt,p[3]=$e,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=rt,g[1]=tt,g[2]=nt,g[3]=$e,L.clearBufferiv(L.COLOR,0,g))}else ie|=L.COLOR_BUFFER_BIT}Z&&(ie|=L.DEPTH_BUFFER_BIT),ne&&(ie|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),_e.dispose(),De.dispose(),Re.dispose(),S.dispose(),w.dispose(),G.dispose(),Ge.dispose(),Je.dispose(),re.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Nt),Pe.removeEventListener("sessionend",Qe),ve&&(ve.dispose(),ve=null),It.stop()};function ge(R){R.preventDefault(),v=!0}function F(){v=!1;let R=Le.autoReset,Z=ae.enabled,ne=ae.autoUpdate,ie=ae.needsUpdate,te=ae.type;Ze(),Le.autoReset=R,ae.enabled=Z,ae.autoUpdate=ne,ae.needsUpdate=ie,ae.type=te}function xe(R){}function Me(R){let Z=R.target;Z.removeEventListener("dispose",Me),Fe(Z)}function Fe(R){Oe(R),Re.remove(R)}function Oe(R){let Z=Re.get(R).programs;Z!==void 0&&(Z.forEach(function(ne){re.releaseProgram(ne)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ne,ie,te,ke){Z===null&&(Z=Ne);let Xe=te.isMesh&&te.matrixWorld.determinant()<0,Ke=Ys(R,Z,ne,ie,te);oe.setMaterial(ie,Xe);let $e=ne.index,rt=1;if(ie.wireframe===!0){if($e=U.getWireframeAttribute(ne),$e===void 0)return;rt=2}let tt=ne.drawRange,nt=ne.attributes.position,Rt=tt.start*rt,sn=(tt.start+tt.count)*rt;ke!==null&&(Rt=Math.max(Rt,ke.start*rt),sn=Math.min(sn,(ke.start+ke.count)*rt)),$e!==null?(Rt=Math.max(Rt,0),sn=Math.min(sn,$e.count)):nt!=null&&(Rt=Math.max(Rt,0),sn=Math.min(sn,nt.count));let Ot=sn-Rt;if(Ot<0||Ot===1/0)return;Ge.setup(te,ie,Ke,ne,$e);let un,Mt=ze;if($e!==null&&(un=O.get($e),Mt=ce,Mt.setIndex(un)),te.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*Be()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(te.isLine){let it=ie.linewidth;it===void 0&&(it=1),oe.setLineWidth(it*Be()),te.isLineSegments?Mt.setMode(L.LINES):te.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else te.isPoints?Mt.setMode(L.POINTS):te.isSprite&&Mt.setMode(L.TRIANGLES);if(te.isBatchedMesh)Mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)Mt.renderInstances(Rt,Ot,te.count);else if(ne.isInstancedBufferGeometry){let it=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ii=Math.min(ne.instanceCount,it);Mt.renderInstances(Rt,Ot,ii)}else Mt.render(Rt,Ot)};function je(R,Z,ne){R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Ti(R,Z,ne),R.side=xi,R.needsUpdate=!0,Ti(R,Z,ne),R.side=kt):Ti(R,Z,ne)}this.compile=function(R,Z,ne=null){ne===null&&(ne=R),m=De.get(ne),m.init(),_.push(m),ne.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),R!==ne&&R.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights(y._useLegacyLights);let ie=new Set;return R.traverse(function(te){let ke=te.material;if(ke)if(Array.isArray(ke))for(let Xe=0;Xe<ke.length;Xe++){let Ke=ke[Xe];je(Ke,ne,te),ie.add(Ke)}else je(ke,ne,te),ie.add(ke)}),_.pop(),m=null,ie},this.compileAsync=function(R,Z,ne=null){let ie=this.compile(R,Z,ne);return new Promise(te=>{function ke(){if(ie.forEach(function(Xe){Re.get(Xe).currentProgram.isReady()&&ie.delete(Xe)}),ie.size===0){te(R);return}setTimeout(ke,10)}le.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let st=null;function _t(R){st&&st(R)}function Nt(){It.stop()}function Qe(){It.start()}let It=new wu;It.setAnimationLoop(_t),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(R){st=R,Pe.setAnimationLoop(R),R===null?It.stop():It.start()},Pe.addEventListener("sessionstart",Nt),Pe.addEventListener("sessionend",Qe),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0||v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(Z),Z=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Z,E),m=De.get(R,_.length),m.init(),_.push(m),he.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q.setFromProjectionMatrix(he),fe=this.localClippingEnabled,W=We.init(this.clippingPlanes,fe),x=_e.get(R,d.length),x.init(),d.push(x),Qt(R,Z,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(K,H),this.info.render.frame++,W===!0&&We.beginShadows();let ne=m.state.shadowsArray;if(ae.render(ne,R,Z),W===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(x,R),m.setupLights(y._useLegacyLights),Z.isArrayCamera){let ie=Z.cameras;for(let te=0,ke=ie.length;te<ke;te++){let Xe=ie[te];Ai(x,R,Xe,Xe.viewport)}}else Ai(x,R,Z);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(y,R,Z),Ge.resetDefaultState(),I=-1,b=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Qt(R,Z,ne,ie){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){ie&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(he);let Xe=G.update(R),Ke=R.material;Ke.visible&&x.push(R,Xe,Ke,ne,Ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let Xe=G.update(R),Ke=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Ue.copy(Xe.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(he)),Array.isArray(Ke)){let $e=Xe.groups;for(let rt=0,tt=$e.length;rt<tt;rt++){let nt=$e[rt],Rt=Ke[nt.materialIndex];Rt&&Rt.visible&&x.push(R,Xe,Rt,ne,Ue.z,nt)}}else Ke.visible&&x.push(R,Xe,Ke,ne,Ue.z,null)}}let ke=R.children;for(let Xe=0,Ke=ke.length;Xe<Ke;Xe++)Qt(ke[Xe],Z,ne,ie)}function Ai(R,Z,ne,ie){let te=R.opaque,ke=R.transmissive,Xe=R.transparent;m.setupLightsView(ne),W===!0&&We.setGlobalState(y.clippingPlanes,ne),ke.length>0&&Wt(te,ke,Z,ne),ie&&oe.viewport(M.copy(ie)),te.length>0&&Ln(te,Z,ne),ke.length>0&&Ln(ke,Z,ne),Xe.length>0&&Ln(Xe,Z,ne),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wt(R,Z,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;let ke=be.isWebGL2;ve===null&&(ve=new Qn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?ur:gi,minFilter:hr,samples:ke?4:0})),y.getDrawingBufferSize(Ie),ke?ve.setSize(Ie.x,Ie.y):ve.setSize(sc(Ie.x),sc(Ie.y));let Xe=y.getRenderTarget();y.setRenderTarget(ve),y.getClearColor(ee),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let Ke=y.toneMapping;y.toneMapping=mi,Ln(R,ne,ie),C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve);let $e=!1;for(let rt=0,tt=Z.length;rt<tt;rt++){let nt=Z[rt],Rt=nt.object,sn=nt.geometry,Ot=nt.material,un=nt.group;if(Ot.side===kt&&Rt.layers.test(ie.layers)){let Mt=Ot.side;Ot.side=nn,Ot.needsUpdate=!0,dn(Rt,ne,ie,sn,Ot,un),Ot.side=Mt,Ot.needsUpdate=!0,$e=!0}}$e===!0&&(C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve)),y.setRenderTarget(Xe),y.setClearColor(ee,P),y.toneMapping=Ke}function Ln(R,Z,ne){let ie=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,ke=R.length;te<ke;te++){let Xe=R[te],Ke=Xe.object,$e=Xe.geometry,rt=ie===null?Xe.material:ie,tt=Xe.group;Ke.layers.test(ne.layers)&&dn(Ke,Z,ne,$e,rt,tt)}}function dn(R,Z,ne,ie,te,ke){R.onBeforeRender(y,Z,ne,ie,te,ke),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(y,Z,ne,ie,R,ke),te.transparent===!0&&te.side===kt&&te.forceSinglePass===!1?(te.side=nn,te.needsUpdate=!0,y.renderBufferDirect(ne,Z,ie,te,R,ke),te.side=xi,te.needsUpdate=!0,y.renderBufferDirect(ne,Z,ie,te,R,ke),te.side=kt):y.renderBufferDirect(ne,Z,ie,te,R,ke),R.onAfterRender(y,Z,ne,ie,te,ke)}function Ti(R,Z,ne){Z.isScene!==!0&&(Z=Ne);let ie=Re.get(R),te=m.state.lights,ke=m.state.shadowsArray,Xe=te.state.version,Ke=re.getParameters(R,te.state,ke,Z,ne),$e=re.getProgramCacheKey(Ke),rt=ie.programs;ie.environment=R.isMeshStandardMaterial?Z.environment:null,ie.fog=Z.fog,ie.envMap=(R.isMeshStandardMaterial?w:S).get(R.envMap||ie.environment),rt===void 0&&(R.addEventListener("dispose",Me),rt=new Map,ie.programs=rt);let tt=rt.get($e);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===Xe)return Gn(R,Ke),tt}else Ke.uniforms=re.getUniforms(R),R.onBuild(ne,Ke,y),R.onBeforeCompile(Ke,y),tt=re.acquireProgram(Ke,$e),rt.set($e,tt),ie.uniforms=Ke.uniforms;let nt=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=We.uniform),Gn(R,Ke),ie.needsLights=Nn(R),ie.lightsStateVersion=Xe,ie.needsLights&&(nt.ambientLightColor.value=te.state.ambient,nt.lightProbe.value=te.state.probe,nt.directionalLights.value=te.state.directional,nt.directionalLightShadows.value=te.state.directionalShadow,nt.spotLights.value=te.state.spot,nt.spotLightShadows.value=te.state.spotShadow,nt.rectAreaLights.value=te.state.rectArea,nt.ltc_1.value=te.state.rectAreaLTC1,nt.ltc_2.value=te.state.rectAreaLTC2,nt.pointLights.value=te.state.point,nt.pointLightShadows.value=te.state.pointShadow,nt.hemisphereLights.value=te.state.hemi,nt.directionalShadowMap.value=te.state.directionalShadowMap,nt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,nt.spotShadowMap.value=te.state.spotShadowMap,nt.spotLightMatrix.value=te.state.spotLightMatrix,nt.spotLightMap.value=te.state.spotLightMap,nt.pointShadowMap.value=te.state.pointShadowMap,nt.pointShadowMatrix.value=te.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function Dn(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=ws.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Gn(R,Z){let ne=Re.get(R);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function Ys(R,Z,ne,ie,te){Z.isScene!==!0&&(Z=Ne),C.resetTextureUnits();let ke=Z.fog,Xe=ie.isMeshStandardMaterial?Z.environment:null,Ke=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:jn,$e=(ie.isMeshStandardMaterial?w:S).get(ie.envMap||Xe),rt=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),nt=!!ne.morphAttributes.position,Rt=!!ne.morphAttributes.normal,sn=!!ne.morphAttributes.color,Ot=mi;ie.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=y.toneMapping);let un=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Mt=un!==void 0?un.length:0,it=Re.get(ie),ii=m.state.lights;if(W===!0&&(fe===!0||R!==b)){let rn=R===b&&ie.id===I;We.setState(ie,R,rn)}let ht=!1;ie.version===it.__version?(it.needsLights&&it.lightsStateVersion!==ii.state.version||it.outputColorSpace!==Ke||te.isBatchedMesh&&it.batching===!1||!te.isBatchedMesh&&it.batching===!0||te.isInstancedMesh&&it.instancing===!1||!te.isInstancedMesh&&it.instancing===!0||te.isSkinnedMesh&&it.skinning===!1||!te.isSkinnedMesh&&it.skinning===!0||te.isInstancedMesh&&it.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&it.instancingColor===!1&&te.instanceColor!==null||it.envMap!==$e||ie.fog===!0&&it.fog!==ke||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==We.numPlanes||it.numIntersection!==We.numIntersection)||it.vertexAlphas!==rt||it.vertexTangents!==tt||it.morphTargets!==nt||it.morphNormals!==Rt||it.morphColors!==sn||it.toneMapping!==Ot||be.isWebGL2===!0&&it.morphTargetsCount!==Mt)&&(ht=!0):(ht=!0,it.__version=ie.version);let kn=it.currentProgram;ht===!0&&(kn=Ti(ie,Z,te));let si=!1,Sn=!1,ri=!1,Gt=kn.getUniforms(),wn=it.uniforms;if(oe.useProgram(kn.program)&&(si=!0,Sn=!0,ri=!0),ie.id!==I&&(I=ie.id,Sn=!0),si||b!==R){Gt.setValue(L,"projectionMatrix",R.projectionMatrix),Gt.setValue(L,"viewMatrix",R.matrixWorldInverse);let rn=Gt.map.cameraPosition;rn!==void 0&&rn.setValue(L,Ue.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&Gt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Gt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Sn=!0,ri=!0)}if(te.isSkinnedMesh){Gt.setOptional(L,te,"bindMatrix"),Gt.setOptional(L,te,"bindMatrixInverse");let rn=te.skeleton;rn&&be.floatVertexTextures&&(rn.boneTexture===null&&rn.computeBoneTexture(),Gt.setValue(L,"boneTexture",rn.boneTexture,C))}te.isBatchedMesh&&(Gt.setOptional(L,te,"batchingTexture"),Gt.setValue(L,"batchingTexture",te._matricesTexture,C));let qi=ne.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0&&be.isWebGL2===!0)&&Q.update(te,ne,kn),(Sn||it.receiveShadow!==te.receiveShadow)&&(it.receiveShadow=te.receiveShadow,Gt.setValue(L,"receiveShadow",te.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(wn.envMap.value=$e,wn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),Sn&&(Gt.setValue(L,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&ca(wn,ri),ke&&ie.fog===!0&&me.refreshFogUniforms(wn,ke),me.refreshMaterialUniforms(wn,ie,j,X,ve),ws.upload(L,Dn(it),wn,C)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ws.upload(L,Dn(it),wn,C),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Gt.setValue(L,"center",te.center),Gt.setValue(L,"modelViewMatrix",te.modelViewMatrix),Gt.setValue(L,"normalMatrix",te.normalMatrix),Gt.setValue(L,"modelMatrix",te.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let rn=ie.uniformsGroups;for(let qs=0,la=rn.length;qs<la;qs++)if(be.isWebGL2){let Rr=rn[qs];Je.update(Rr,kn),Je.bind(Rr,kn)}}return kn}function ca(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Nn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,Z,ne){Re.get(R.texture).__webglTexture=Z,Re.get(R.depthTexture).__webglTexture=ne;let ie=Re.get(R);ie.__hasExternalTextures=!0,ie.__hasExternalTextures&&(ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(ie.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Z){let ne=Re.get(R);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ne=0){E=R,A=Z,T=ne;let ie=!0,te=null,ke=!1,Xe=!1;if(R){let $e=Re.get(R);$e.__useDefaultFramebuffer!==void 0?(oe.bindFramebuffer(L.FRAMEBUFFER,null),ie=!1):$e.__webglFramebuffer===void 0?C.setupRenderTarget(R):$e.__hasExternalTextures&&C.rebindTextures(R,Re.get(R.texture).__webglTexture,Re.get(R.depthTexture).__webglTexture);let rt=R.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Xe=!0);let tt=Re.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[Z])?te=tt[Z][ne]:te=tt[Z],ke=!0):be.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?te=Re.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?te=tt[ne]:te=tt,M.copy(R.viewport),N.copy(R.scissor),D=R.scissorTest}else M.copy(J).multiplyScalar(j).floor(),N.copy(V).multiplyScalar(j).floor(),D=$;if(oe.bindFramebuffer(L.FRAMEBUFFER,te)&&be.drawBuffers&&ie&&oe.drawBuffers(R,te),oe.viewport(M),oe.scissor(N),oe.setScissorTest(D),ke){let $e=Re.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$e.__webglTexture,ne)}else if(Xe){let $e=Re.get(R.texture),rt=Z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,ne||0,rt)}I=-1},this.readRenderTargetPixels=function(R,Z,ne,ie,te,ke,Xe){if(!(R&&R.isWebGLRenderTarget))return;let Ke=Re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ke=Ke[Xe]),Ke){oe.bindFramebuffer(L.FRAMEBUFFER,Ke);try{let $e=R.texture,rt=$e.format,tt=$e.type;if(rt!==Cn&&Ae.convert(rt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT))return;let nt=tt===ur&&(le.has("EXT_color_buffer_half_float")||be.isWebGL2&&le.has("EXT_color_buffer_float"));if(tt!==gi&&Ae.convert(tt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(tt===di&&(be.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!nt)return;Z>=0&&Z<=R.width-ie&&ne>=0&&ne<=R.height-te&&L.readPixels(Z,ne,ie,te,Ae.convert(rt),Ae.convert(tt),ke)}finally{let $e=E!==null?Re.get(E).__webglFramebuffer:null;oe.bindFramebuffer(L.FRAMEBUFFER,$e)}}},this.copyFramebufferToTexture=function(R,Z,ne=0){let ie=Math.pow(2,-ne),te=Math.floor(Z.image.width*ie),ke=Math.floor(Z.image.height*ie);C.setTexture2D(Z,0),L.copyTexSubImage2D(L.TEXTURE_2D,ne,0,0,R.x,R.y,te,ke),oe.unbindTexture()},this.copyTextureToTexture=function(R,Z,ne,ie=0){let te=Z.image.width,ke=Z.image.height,Xe=Ae.convert(ne.format),Ke=Ae.convert(ne.type);C.setTexture2D(ne,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ne.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ne.unpackAlignment),Z.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,R.x,R.y,te,ke,Xe,Ke,Z.image.data):Z.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,R.x,R.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Xe,Z.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,ie,R.x,R.y,Xe,Ke,Z.image),ie===0&&ne.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),oe.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,ne,ie,te=0){if(y.isWebGL1Renderer)return;let ke=R.max.x-R.min.x+1,Xe=R.max.y-R.min.y+1,Ke=R.max.z-R.min.z+1,$e=Ae.convert(ie.format),rt=Ae.convert(ie.type),tt;if(ie.isData3DTexture)C.setTexture3D(ie,0),tt=L.TEXTURE_3D;else if(ie.isDataArrayTexture||ie.isCompressedArrayTexture)C.setTexture2DArray(ie,0),tt=L.TEXTURE_2D_ARRAY;else return;L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ie.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ie.unpackAlignment);let nt=L.getParameter(L.UNPACK_ROW_LENGTH),Rt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),sn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ot=L.getParameter(L.UNPACK_SKIP_ROWS),un=L.getParameter(L.UNPACK_SKIP_IMAGES),Mt=ne.isCompressedTexture?ne.mipmaps[te]:ne.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),ne.isDataTexture||ne.isData3DTexture?L.texSubImage3D(tt,te,Z.x,Z.y,Z.z,ke,Xe,Ke,$e,rt,Mt.data):ne.isCompressedArrayTexture?L.compressedTexSubImage3D(tt,te,Z.x,Z.y,Z.z,ke,Xe,Ke,$e,Mt.data):L.texSubImage3D(tt,te,Z.x,Z.y,Z.z,ke,Xe,Ke,$e,rt,Mt),L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,sn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,un),te===0&&ie.generateMipmaps&&L.generateMipmap(tt),oe.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,oe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Xc?"display-p3":"srgb",t.unpackColorSpace=xt.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ct?Ui:yu}set outputEncoding(e){this.outputColorSpace=e===Ui?ct:jn}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},_c=class extends Fi{};_c.prototype.isWebGL1Renderer=!0;var dr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new z,Io=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ds,er=new z,ps=new z,ms=new z,gs=new Se,tr=new Se,Pu=new ft,eo=new z,nr=new z,to=new z,Jh=new Se,Xa=new Se,$h=new Se,Is=class extends Ct{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bc(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Io(n,3,0,!1)),ds.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=ds,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera,ps.setFromMatrixScale(this.matrixWorld),Pu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;no(eo.set(-.5,-.5,0),ms,o,ps,s,r),no(nr.set(.5,-.5,0),ms,o,ps,s,r),no(to.set(.5,.5,0),ms,o,ps,s,r),Jh.set(0,0),Xa.set(1,0),$h.set(1,1);let a=e.ray.intersectTriangle(eo,nr,to,!1,er);if(a===null&&(no(nr.set(-.5,.5,0),ms,o,ps,s,r),Xa.set(0,1),a=e.ray.intersectTriangle(eo,to,nr,!1,er),a===null))return;let c=e.ray.origin.distanceTo(er);c<e.near||c>e.far||t.push({distance:c,point:er.clone(),uv:Di.getInterpolation(er,eo,nr,to,Jh,Xa,$h,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(i,e,t,n,s,r){gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*gs.x-s*gs.y,tr.y=s*gs.x+r*gs.y):tr.copy(gs),i.copy(e),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(Pu)}var Lo=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new ft,jh=new ft,io=[],Qh=new ei,N1=new ft,ir=new qe,sr=new bi,Rn=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Qh.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),sr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),e.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),jh.multiplyMatrices(n,xs),ir.matrixWorld=jh,ir.raycast(e,io);for(let o=0,a=io.length;o<a;o++){let c=io[o];c.instanceId=r,c.object=this,t.push(c)}io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ls=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new ft,vc=new Mo,so=new bi,ro=new z,pr=class extends Ct{constructor(e=new dt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;eu.copy(s).invert(),vc.copy(e.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let m=l.getX(g);ro.fromBufferAttribute(f,m),tu(ro,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,x=p;g<x;g++)ro.fromBufferAttribute(f,g),tu(ro,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tu(i,e,t,n,s,r,o){let a=vc.distanceSqToPoint(i);if(a<t){let c=new z;vc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var Kt=class extends vn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Se:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,s=[],r=[],o=[],a=new z,c=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos($t(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){let n=t||new Se,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var oo=new z,Ya=new qc,qa=new qc,Za=new qc,Sc=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),l=oo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ya.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,x,m),qa.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,x,m),Za.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),qa.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Za.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Ya.calc(c),qa.calc(c),Za.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function k1(i,e){let t=1-i;return t*t*e}function U1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function ar(i,e,t,n){return k1(i,e)+U1(i,t)+F1(i,n)}function O1(i,e){let t=1-i;return t*t*t*e}function z1(i,e){let t=1-i;return 3*t*t*i*e}function B1(i,e){return 3*(1-i)*i*i*e}function G1(i,e){return i*i*i*e}function cr(i,e,t,n,s){return O1(i,e)+z1(i,t)+B1(i,n)+G1(i,s)}var Do=class extends Mn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends Mn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Mn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Mn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Mn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Mn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(nu(a,c.x,l.x,h.x,f.x),nu(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Sc,CubicBezierCurve:Do,CubicBezierCurve3:wc,EllipseCurve:mr,LineCurve:No,LineCurve3:Ac,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Tc,SplineCurve:Uo}),Cc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ec[s.type]().fromJSON(s))}return this}},Fo=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ko(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Do(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new mr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ds=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new Se;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yt=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(p,2));function _(){let v=new z,A=new z,T=0,E=(t-e)/n;for(let I=0;I<=r;I++){let b=[],M=I/r,N=M*(t-e)+e;for(let D=0;D<=s;D++){let ee=D/s,P=ee*c+a,k=Math.sin(P),X=Math.cos(P);A.x=N*k,A.y=-M*n+m,A.z=N*X,f.push(A.x,A.y,A.z),v.set(k,E,X).normalize(),u.push(v.x,v.y,v.z),p.push(ee,1-M),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let M=x[b][I],N=x[b+1][I],D=x[b+1][I+1],ee=x[b][I+1];h.push(M,N,ee),h.push(N,D,ee),T+=6}l.addGroup(d,T,0),d+=T}function y(v){let A=g,T=new Se,E=new z,I=0,b=v===!0?e:t,M=v===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;let N=g;for(let D=0;D<=s;D++){let P=D/s*c+a,k=Math.cos(P),X=Math.sin(P);E.x=b*X,E.y=m*M,E.z=b*k,f.push(E.x,E.y,E.z),u.push(0,M,0),T.x=k*.5+.5,T.y=X*.5*M+.5,p.push(T.x,T.y),g++}for(let D=0;D<s;D++){let ee=A+D,P=N+D;v===!0?h.push(P,P+1,ee):h.push(P+1,P,ee),I+=3}l.addGroup(d,I,v===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class i extends yt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new z,v=new z,A=new z;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],v),p(t[T+2],A),c(y,v,A,_)}function c(_,y,v,A){let T=A+1,E=[];for(let I=0;I<=T;I++){E[I]=[];let b=_.clone().lerp(v,I/T),M=y.clone().lerp(v,I/T),N=T-I;for(let D=0;D<=N;D++)D===0&&I===T?E[I][D]=b:E[I][D]=b.clone().lerp(M,D/N)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){let M=Math.floor(b/2);b%2===0?(u(E[I][M+1]),u(E[I+1][M]),u(E[I][M])):(u(E[I][M+1]),u(E[I+1][M+1]),u(E[I+1][M]))}}function l(_){let y=new z;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;o.push(v,1-A)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],A=o[_+4],T=Math.max(y,v,A),E=Math.min(y,v,A);T>.9&&E<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new z,y=new z,v=new z,A=new z,T=new Se,E=new Se,I=new Se;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),A.copy(_).add(y).add(v).divideScalar(3);let N=m(A);x(T,M+0,_,N),x(E,M+2,y,N),x(I,M+4,v,N)}}function x(_,y,v,A){A<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},On=class i extends Oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gr=class extends Fo{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fo().fromJSON(s))}return this}},H1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Iu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,p;if(n&&(r=q1(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return xr(r,o,t,a,c,p,0),o}};function Iu(i,e,t,n,s){let r,o;if(s===sx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=iu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=iu(r,i[r],i[r+1],o);return o&&Yo(o,o.next)&&(_r(o),o=o.next),o}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yo(t,t.next)||Pt(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&j1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?W1(i,n,s,r):V1(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),_r(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=X1(zi(i),e,t),xr(i,e,t,n,s,r,2)):o===2&&Y1(i,e,t,n,s,r):xr(zi(i),e,t,n,s,r,1);break}}}function V1(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&vs(s,a,r,c,o,l,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,x=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,d=Rc(p,g,e,t,n),_=Rc(x,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&vs(a,h,c,f,l,u,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vs(a,h,c,f,l,u,v.x,v.y)&&Pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&vs(a,h,c,f,l,u,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vs(a,h,c,f,l,u,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function X1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Yo(s,r)&&Lu(s,n,n.next,r)&&yr(s,r)&&yr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),_r(n),_r(n.next),n=i=r),n=n.next}while(n!==i);return zi(n)}function Y1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tx(o,a)){let c=Du(o,a);o=zi(o,o.next),c=zi(c,c.next),xr(o,e,t,n,s,r,0),xr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function q1(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Iu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(ex(l));for(s.sort(Z1),r=0;r<s.length;r++)t=K1(s[r],t);return t}function Z1(i,e){return i.x-e.x}function K1(i,e){let t=J1(i,e);if(!t)return e;let n=Du(t,i);return zi(n,n.next),zi(t,t.next)}function J1(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&vs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),yr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&$1(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function $1(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function j1(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q1(s)}function Q1(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ex(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function tx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nx(i,e)&&(yr(i,e)&&yr(e,i)&&ix(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Yo(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yo(i,e){return i.x===e.x&&i.y===e.y}function Lu(i,e,t,n){let s=co(Pt(i,e,t)),r=co(Pt(i,e,n)),o=co(Pt(t,n,i)),a=co(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&ao(i,t,e)||r===0&&ao(i,n,e)||o===0&&ao(t,i,n)||a===0&&ao(t,e,n))}function ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function nx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yr(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function ix(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Du(i,e){let t=new Pc(i.i,i.x,i.y),n=new Pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function iu(i,e,t,n){let s=new Pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];su(e),ru(n,e);let o=e.length;t.forEach(su);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,ru(n,t[c]);let a=H1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zo=class i extends dt{constructor(e=new gr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:rx,y,v=!1,A,T,E,I;d&&(y=d.getSpacedPoints(h),v=!0,u=!1,A=d.computeFrenetFrames(h,!1),T=new z,E=new z,I=new z),u||(m=0,p=0,g=0,x=0);let b=a.extractPoints(l),M=b.shape,N=b.holes;if(!lr.isClockWise(M)){M=M.reverse();for(let L=0,pe=N.length;L<pe;L++){let le=N[L];lr.isClockWise(le)&&(N[L]=le.reverse())}}let ee=lr.triangulateShape(M,N),P=M;for(let L=0,pe=N.length;L<pe;L++){let le=N[L];M=M.concat(le)}function k(L,pe,le){return L.clone().addScaledVector(pe,le)}let X=M.length,j=ee.length;function K(L,pe,le){let be,oe,Le,Re=L.x-pe.x,C=L.y-pe.y,S=le.x-L.x,w=le.y-L.y,O=Re*Re+C*C,U=Re*w-C*S;if(Math.abs(U)>Number.EPSILON){let G=Math.sqrt(O),re=Math.sqrt(S*S+w*w),me=pe.x-C/G,_e=pe.y+Re/G,De=le.x-w/re,We=le.y+S/re,ae=((De-me)*w-(We-_e)*S)/(Re*w-C*S);be=me+Re*ae-L.x,oe=_e+C*ae-L.y;let Te=be*be+oe*oe;if(Te<=2)return new Se(be,oe);Le=Math.sqrt(Te/2)}else{let G=!1;Re>Number.EPSILON?S>Number.EPSILON&&(G=!0):Re<-Number.EPSILON?S<-Number.EPSILON&&(G=!0):Math.sign(C)===Math.sign(w)&&(G=!0),G?(be=-C,oe=Re,Le=Math.sqrt(O)):(be=Re,oe=C,Le=Math.sqrt(O/2))}return new Se(be/Le,oe/Le)}let H=[];for(let L=0,pe=P.length,le=pe-1,be=L+1;L<pe;L++,le++,be++)le===pe&&(le=0),be===pe&&(be=0),H[L]=K(P[L],P[le],P[be]);let J=[],V,$=H.concat();for(let L=0,pe=N.length;L<pe;L++){let le=N[L];V=[];for(let be=0,oe=le.length,Le=oe-1,Re=be+1;be<oe;be++,Le++,Re++)Le===oe&&(Le=0),Re===oe&&(Re=0),V[be]=K(le[be],le[Le],le[Re]);J.push(V),$=$.concat(V)}for(let L=0;L<m;L++){let pe=L/m,le=p*Math.cos(pe*Math.PI/2),be=g*Math.sin(pe*Math.PI/2)+x;for(let oe=0,Le=P.length;oe<Le;oe++){let Re=k(P[oe],H[oe],be);he(Re.x,Re.y,-le)}for(let oe=0,Le=N.length;oe<Le;oe++){let Re=N[oe];V=J[oe];for(let C=0,S=Re.length;C<S;C++){let w=k(Re[C],V[C],be);he(w.x,w.y,-le)}}}let q=g+x;for(let L=0;L<X;L++){let pe=u?k(M[L],$[L],q):M[L];v?(E.copy(A.normals[0]).multiplyScalar(pe.x),T.copy(A.binormals[0]).multiplyScalar(pe.y),I.copy(y[0]).add(E).add(T),he(I.x,I.y,I.z)):he(pe.x,pe.y,0)}for(let L=1;L<=h;L++)for(let pe=0;pe<X;pe++){let le=u?k(M[pe],$[pe],q):M[pe];v?(E.copy(A.normals[L]).multiplyScalar(le.x),T.copy(A.binormals[L]).multiplyScalar(le.y),I.copy(y[L]).add(E).add(T),he(I.x,I.y,I.z)):he(le.x,le.y,f/h*L)}for(let L=m-1;L>=0;L--){let pe=L/m,le=p*Math.cos(pe*Math.PI/2),be=g*Math.sin(pe*Math.PI/2)+x;for(let oe=0,Le=P.length;oe<Le;oe++){let Re=k(P[oe],H[oe],be);he(Re.x,Re.y,f+le)}for(let oe=0,Le=N.length;oe<Le;oe++){let Re=N[oe];V=J[oe];for(let C=0,S=Re.length;C<S;C++){let w=k(Re[C],V[C],be);v?he(w.x,w.y+y[h-1].y,y[h-1].x+le):he(w.x,w.y,f+le)}}}W(),fe();function W(){let L=s.length/3;if(u){let pe=0,le=X*pe;for(let be=0;be<j;be++){let oe=ee[be];Ie(oe[2]+le,oe[1]+le,oe[0]+le)}pe=h+m*2,le=X*pe;for(let be=0;be<j;be++){let oe=ee[be];Ie(oe[0]+le,oe[1]+le,oe[2]+le)}}else{for(let pe=0;pe<j;pe++){let le=ee[pe];Ie(le[2],le[1],le[0])}for(let pe=0;pe<j;pe++){let le=ee[pe];Ie(le[0]+X*h,le[1]+X*h,le[2]+X*h)}}n.addGroup(L,s.length/3-L,0)}function fe(){let L=s.length/3,pe=0;ve(P,pe),pe+=P.length;for(let le=0,be=N.length;le<be;le++){let oe=N[le];ve(oe,pe),pe+=oe.length}n.addGroup(L,s.length/3-L,1)}function ve(L,pe){let le=L.length;for(;--le>=0;){let be=le,oe=le-1;oe<0&&(oe=L.length-1);for(let Le=0,Re=h+m*2;Le<Re;Le++){let C=X*Le,S=X*(Le+1),w=pe+be+C,O=pe+oe+C,U=pe+oe+S,G=pe+be+S;Ue(w,O,U,G)}}}function he(L,pe,le){c.push(L),c.push(pe),c.push(le)}function Ie(L,pe,le){Ne(L),Ne(pe),Ne(le);let be=s.length/3,oe=_.generateTopUV(n,s,be-3,be-2,be-1);Be(oe[0]),Be(oe[1]),Be(oe[2])}function Ue(L,pe,le,be){Ne(L),Ne(pe),Ne(be),Ne(pe),Ne(le),Ne(be);let oe=s.length/3,Le=_.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Be(Le[0]),Be(Le[1]),Be(Le[3]),Be(Le[1]),Be(Le[2]),Be(Le[3])}function Ne(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function Be(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ox(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ec[s.type]().fromJSON(s)),new i(n,e.options)}},rx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Se(r,o),new Se(a,c),new Se(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Se(o,1-c),new Se(l,1-f),new Se(u,1-g),new Se(x,1-d)]:[new Se(a,1-c),new Se(h,1-f),new Se(p,1-g),new Se(m,1-d)]}};function ox(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bo=class i extends Oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Go=class i extends dt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,p=new z,g=new Se;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let _=d+m,y=_,v=_+n+1,A=_+n+2,T=_+1;a.push(y,v,T),a.push(v,A,T)}}this.setIndex(a),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bi=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new z,u=new z,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let T=A/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+v,1-y),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=h[d][_+1],v=h[d][_],A=h[d+1][_],T=h[d+1][_+1];(d!==0||o>0)&&p.push(y,v,T),(d!==n-1||c<Math.PI)&&p.push(v,A,T)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,f=new z,u=new z;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var de=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends de{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function lo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=e,a=2*t-n;break;case lh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:o=e,c=2*n-t;break;case lh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+_*o[l+A]+y*o[c+A]+v*o[f+A];return r}},Lc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Dc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){e=!1;break}if(o!==null&&o>c){e=!1;break}o=c}if(s!==void 0&&ax(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fo;var Gi=class extends Pn{};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=uo;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Pn{};Nc.prototype.ValueTypeName="color";var kc=class extends Pn{};kc.prototype.ValueTypeName="number";var Uc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends Pn{InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.DefaultInterpolation=fo;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Pn{};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=uo;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Pn{};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},cx=new Oc,zc=class{constructor(e){this.manager=e!==void 0?e:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ks=class extends Ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ka=new ft,ou=new z,au=new z,Bc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(ou),au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(au),t.updateMatrixWorld(),Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gc=class extends Bc{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zc="\\[\\]\\.:\\/",lx=new RegExp("["+Zc+"]","g"),Kc="[^"+Zc+"]",hx="[^"+Zc.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",Kc),fx=/(WCOD+)?/.source.replace("WCOD",hx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),mx=new RegExp("^"+ux+fx+dx+px+"$"),gx=["material","materials","bones","map"],Hc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(l!==void 0){if(e[l]===void 0)return;e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Hc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function Jc(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Nu=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.7,edgeBlur:0,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.45,edgeBlur:0,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.2,edgeBlur:0,carDetail:.35,shadows:!1,pixelRatio:1})]);function $c(i){let e=Math.max(0,Math.min(Nu.length-1,Math.round(Number.isFinite(i)?i:0)));return Nu[e]}function ku(i){return $c(i).carDetail}function xx(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function Uu(i,e,t,n,s){let r=xx(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(Jc(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Fs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},yx=1.35,_x=4.6;function zn(i){return i<0?0:i>1?1:i}function Fu(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function bx(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function St(i,e,t){let n=Fu(i),s=Fu(e),r=zn(Number.isFinite(t)?t:0);return bx({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function jc(i){return i?_x:yx}function Ou(i){return i?1.45:1}function zu(i){return St(Fs.tailDim,Fs.tail,i?1:.5)}var vx=62;var Mx=14;function Sr(i){let e=Number.isFinite(i)?i:0;return zn((e-8)/22)}function Gu(i,e,t){let n=Number.isFinite(i)?i:0,s=zn((n-Mx)/14),r=e?1:0,o=t?1:0;return vx+s*14+r*(2+s*5)+o*(1.2+s*4.2)}function Hu(i,e,t){let n=Sr(i),s=e?1:0,r=zn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function Vu(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:zn(1-t/7)*zn(n)}function Wu(i,e){let t=Sr(i),n=e?1:0;return 6.75-t*2.1-n*.6}function Xu(i,e){return 7.5+Sr(i)*2.4+(e?.9:0)}function Yu(i,e,t){let n=zn(Number.isFinite(i)?i:0),s=zn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=zn(r/10);return s*.055-n*.036*(.25+o*.75)}function qu(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var Bu={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function qo(i){let e=i&&i.props?i.props:"city",t=Bu[e]||Bu.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var Qc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var Zu={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var Sx={city:[9500,12500,15e3],coast:[6500,9e3,11500],mountain:[1800,2600,3300],dock:[6500,8e3,9700],desert:[5200,6e3,7e3],harbor:[7500,9e3,10800],snow:[1800,2300,3200],motorway:[3e3,3600,4500],oldtown:[2400,3e3,3600],valley:[1900,2200,2700],canyon:[800,900,1050],quarry:[2600,3200,3800]};function wx(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),c=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,c]}function Ax(i,e=16){let t=i.length,n=[];for(let c=0;c<t;c+=1){let l=i[(c-1+t)%t],h=i[c],f=i[(c+1)%t],u=i[(c+2)%t];for(let p=0;p<e;p+=1)n.push(wx(l,h,f,u,p/e))}let s=n.length,r=[],o=0;for(let c=0;c<s;c+=1){let l=n[(c-1+s)%s],h=n[(c+1)%s],f=h[0]-l[0],u=h[1]-l[1],p=Math.hypot(f,u)||1;c>0&&(o+=Math.hypot(n[c][0]-n[c-1][0],n[c][1]-n[c-1][1]));let g=f/p,x=u/p;r.push({x:n[c][0],z:n[c][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function Tx(i){let{samples:e,length:t}=Ax(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let m=0;m<n;m+=1)s=Math.min(s,e[m].x),r=Math.max(r,e[m].x),o=Math.min(o,e[m].z),a=Math.max(a,e[m].z);let c=i.width/2,l={minX:s-c,maxX:r+c,minZ:o-c,maxZ:a+c,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let m=0;m<n;m+=1)if(e[m].s>=t-6){h=m;break}let f=e[h],u=e[0],p={x:f.x,z:f.z,heading:f.heading},g={x:u.x,z:u.z,heading:u.heading,index:0},x=[.25,.5,.75].map(m=>Math.floor(n*m));return{...i,starThresholds:Sx[i.id]||Qc.starThresholds,samples:e,length:t,bounds:l,start:p,finish:g,checkpoints:x,startIndex:h}}var Ex=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:4e3,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9e3,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:16e3,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:24e3,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:34e3,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:46e3,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:6e4,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],Ku=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:76e3,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"asphalt",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:92e3,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:108e3,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:116e3,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"asphalt",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function Cx(i){return{...i,extra:!0,pending:!0}}var Xy=Ku.map(function(i){return i.id}),el=Ex.map(Tx).concat(Ku.map(Cx));var Zy=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var Jy=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var Rx=2;var t_=Object.freeze({version:Rx,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var Px=10,r_=1/Px;var Ix=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],Ju={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},Lx=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function tl(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function $u(i){let e=tl(Ix,i);if(e)return e;let t=Object.keys(Ju);for(let n=0;n<t.length;n+=1){let s=tl(Ju[t[n]],i);if(s)return s}return null}function ju(i){return tl(Lx,i)}var Dx=["asphalt","concrete","wet","sand","snow"];function Jo(i){let e=i&&i.theme?i.theme:{};return e.surface&&Dx.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"?"sand":e.props==="snow"?"snow":"asphalt"}var Qu={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function ef(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function tf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function Nx(i,e){let{sample:t}=ef(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=tf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function kx(i){let e=i&&i.id;return(Qu[e]||Qu.city).map(n=>Object.assign({},n))}function nf(i){return kx(i).map(e=>Nx(i,e))}function sf(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let c=0;c<o;c+=1){let l=n[Math.floor(c/o*s)],h=l.tz,f=-l.tx;for(let u=-1;u<=1;u+=2)a.push({x:l.x+h*u*(r+t),z:l.z+f*u*(r+t),ry:l.heading,color:c%2===0?0:1,side:u,k:c})}return a}function rf(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Os(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function nl(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var Ux=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function il(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return Ux[e]}function Fx(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function of(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let c=0;c<o.length;c+=1){let l=Ko(i,e,r[a],o[c]);if(Fx(i,l.x,l.z)>=s)return l}return Ko(i,e,t,n)}function af(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>of(i,e.s,e.side,e.offset))}function sl(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>of(i,e.s,e.side,e.offset))}function Ko(i,e,t,n){let{sample:s}=ef(i,e),r=tf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}var Ox=Object.freeze(["base","dusk","night","rain"]),zx=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function Vi(i){return Ox.indexOf(i)>=0?i:"base"}function lf(i){return zx[Vi(i)].label}function $o(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function hf(i){return!!(i&&i.theme&&i.theme.props==="desert")}function cf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function Bx(i,e){let t=Vi(e);return t==="base"||t==="dusk"||t==="night"?$o(i)?"snow":cf(i)?"rain":null:$o(i)?"snow":hf(i)?"dust":"rain"}function uf(i,e){let t=Bx(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function ff(i,e){let t=Vi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:St(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:St(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:St(n.fog||"#b9cfe0","#d98a5a",.5),ground:St(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:St(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:St(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:St(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:St(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:St(n.sky||"#9bbbd6","#05070f",.78),skyTop:St(n.skyTop||"#3d6a96","#02030a",.82),fog:St(n.fog||"#b9cfe0","#070b18",.72),ground:St(n.ground||"#d7e2e8","#0e1218",.65),shoulder:St(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:St(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:St(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:St(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=$o(i),o=hf(i),a=!r&&!o;return{...n,sky:St(n.sky||"#9bbbd6","#16232e",.72),skyTop:St(n.skyTop||"#3d6a96","#070d16",.78),fog:St(n.fog||"#b9cfe0","#1a2a36",.68),ground:St(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:St(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:St(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:St(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:St(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}var Gx=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more and drive sharper. You need more points to win; cash stays the same."})]),x_=Object.freeze(Gx.map(i=>i.id));var hb=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var jo=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function Vx(){return jo[0]}function gn(i,e,t){return Math.max(e,Math.min(t,i))}function zs(i){let e=Vx(),t={...Zu,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),c=Math.max(a+.16,t.bodyY+t.bodyH*.5),l=Math.max(c+.24,t.roofY),h=t.wheelScale||1,f=gn(.32*h,.22,.4),u=Math.max(.26,(c-.1)/2),p=gn(Math.min(t.wheelY*h,u),.26,.47),g=gn(t.wheelZ,.6,o-.35),x=-g,m=gn(t.wheelX,r*.35,r*.58),d=gn(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),_=gn(t.cabinZ-t.cabinL*.5,-o+.35,d-.35),y={hatch:[.95,.42],rally:[.9,.45],sprint:[1,.45],coupe:[1.15,1.15],classic:[.95,.85],muscle:[1,.8],bull:[1,.8],sedan:[1.05,.95],pickup:[.72,.22],van:[.62,.1],roadster:[1.35,1.25],hyper:[1.5,1.45],super:[1.5,1.4],hypercar:[1.55,1.45]},v={hatch:[.84,.7],rally:[.84,.7],sprint:[.82,.68],coupe:[.82,.64],classic:[.8,.62],muscle:[.8,.62],bull:[.8,.62],sedan:[.84,.7],pickup:[.82,.74],van:[.9,.85],roadster:[.8,.62],hyper:[.8,.62],super:[.8,.62],hypercar:[.8,.6]};n==="van"?(d=Math.min(o-.5,Math.max(g+.2,d+.35)),_=-o+.07):n==="pickup"?(d=Math.min(o-.62,Math.max(g+.16,d)),_=gn(_,-o+.35,d-.6)):n==="hatch"||n==="rally"||n==="sprint"?_=-o+(n==="sprint"?.26:n==="rally"?.34:.32):n==="sedan"?_=Math.min(_,-o+.92):n==="coupe"&&(_=Math.min(_,-o+.68)),d=gn(d,-o+.55,o-.42),_=gn(_,-o+.07,d-.85);let A=Math.max(.2,l-c),T=y[n]||[1,.8],E=Math.max(.18,(d-_)*.48),I=d-gn(A*T[0],.12,E),b=_+gn(A*T[1],.06,E);if(I-b<.28){let P=(I+b)/2;I=P+.14,b=P-.14}I=gn(I,_+.26,d-.06),b=gn(b,_+.02,I-.26);let M=v[n]||v.hatch,N=r*M[0],D=Math.min(N*.94,r*M[1]),ee=t.spoilerOn===!1?"none":i&&i.carClass==="GRIP"?"lip":"wing";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,shape:{kind:n,length:s,width:r,noseHeight:a,beltHeight:c,roofHeight:l,cabinFront:d,cabinRear:_,roofFront:I,roofRear:b,cabinWidth:N,roofWidth:D,spoiler:ee,wheelRadius:p,wheelWidth:f,wheelFront:g,wheelRear:x,wheelX:m}}}function Bs(i){let e=zs(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}function pf(i){let e=Number.isFinite(i.wheelX)?i.wheelX:i.width/2-i.wheelWidth/2+.08,t=i.width/2-i.wheelWidth/2-.015;return Math.max(.4,Math.min(e,t))}function mf(i=jo.length-1){let e=[],t=Math.max(1,i);for(let n=0;n<t;n+=1)e.push({styleIndex:n+1,radius:61.8,angle:-.85+n/t*Math.PI*2});return e}var In=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function gf(i){return i==="GRIP"?{kind:"lip",height:.07,chord:.22,width:.86,stand:.84,standX:.78}:i==="MUSCLE"?{kind:"ducktail",height:.22,chord:.36,width:.94,stand:.72,standX:.56}:{kind:"wing",height:.3,chord:.38,width:.9,stand:.56,standX:.62}}function ea(i){return i?{lamp:4.6,halo:.95,haloScale:1.5,beam:.4}:{lamp:2.5,halo:.6,haloScale:1.15,beam:.22}}function xf(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var Qo=.45;function yf(i,e=Qo){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:Qo,s=Math.PI*2,r=t*n%s;return r<0?r+s:r}function rl(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var Wx=14,ol=1.1,_f=.3,ta=null;function al(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,c]of e)r.addColorStop(a,c);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Kt(t);return o.colorSpace=ct,o}function Xx(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Kt(i);return n.colorSpace=ct,n}function Yx(){return al(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function cl(){return ta||(ta={glow:al(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:al(128,[[0,"rgba(0,0,0,0.9)"],[.6,"rgba(0,0,0,0.55)"],[1,"rgba(0,0,0,0)"]]),beam:Xx(),smoke:Yx()},ta)}var na=null;function qx(){if(na)return na;let i=cl();return na={rubber:new de({color:724241,roughness:.95}),trim:new de({color:1119515,roughness:.62,metalness:.18}),chrome:new de({color:13095128,roughness:.22,metalness:.92}),plate:new de({color:15265265,roughness:.6}),blob:new lt({map:i.shadow,color:0,transparent:!0,opacity:.62,depthWrite:!1})},na}function Zx(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,c=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(c*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let l=new Float32Array(c*3);l.fill(1),i.col.push(l)}i.vertices+=c,s.dispose()}function Gs(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new ft().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let c=t?t(a):0,l=a.material.uuid+"|"+c,h=n.get(l);h||(h={material:a.material,min:c,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(l,h));let f=new ft().multiplyMatrices(s,a.matrixWorld);Zx(h,a.geometry,f,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*2),h=0;for(let p=0;p<o.pos.length;p+=1)a.set(o.pos[p],h*3),c.set(o.nor[p],h*3),l.set(o.uv[p],h*2),h+=o.pos[p].length/3;let f=new dt;if(f.setAttribute("position",new et(a,3)),f.setAttribute("normal",new et(c,3)),f.setAttribute("uv",new et(l,2)),o.wantColor){let p=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)p.set(o.col[x],g*3),g+=o.col[x].length/3;f.setAttribute("color",new et(p,3))}f.computeBoundingSphere();let u=new qe(f,o.material);u.castShadow=o.castShadow,u.receiveShadow=o.receiveShadow,u.renderOrder=o.renderOrder,i.add(u),r.push({mesh:u,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function Lt(i,e,t,n,s,r,o,a,c){let l=new qe(new He(e,t,n),s);return l.position.set(r,o,a),c&&(l.castShadow=!0),i.add(l),l}function Si(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Dt(i,e,t){return i+(e-i)*t}function Hs(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new gr;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let c=new zo(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return c.translate(0,0,-t/2),c.computeVertexNormals(),c}function bf(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let f=i[h],u=n[h];for(let p=0;p<s;p+=1){let g=u[p][0],x=u[p][1];if(r.push(g,x,f.z),o){let m=t(g,x,f.z,f);o.push(m[0],m[1],m[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let f=0;f<s;f+=1){let u=(f+1)%s,p=h*s+f,g=h*s+u,x=(h+1)*s+f,m=(h+1)*s+u;a.push(p,g,x,g,m,x)}function c(h,f,u){let p=r.length/3,g=0,x=0;for(let d=0;d<s;d+=1)g+=f[d][0],x+=f[d][1];g/=s,x/=s;let m=h.z;if(r.push(g,x,m),o){let d=t(g,x,m,h);o.push(d[0],d[1],d[2])}for(let d=0;d<s;d+=1){let _=f[d],y=f[(d+1)%s],v=r.length/3;if(r.push(_[0],_[1],m),o){let A=t(_[0],_[1],m,h);o.push(A[0],A[1],A[2])}if(r.push(y[0],y[1],m),o){let A=t(y[0],y[1],m,h);o.push(A[0],A[1],A[2])}u?a.push(p,v,v+1):a.push(p,v+1,v)}}c(i[0],n[0],!1),c(i[i.length-1],n[n.length-1],!0);let l=new dt;return l.setAttribute("position",new et(new Float32Array(r),3)),o&&l.setAttribute("color",new et(new Float32Array(o),3)),l.setIndex(a),l.computeVertexNormals(),l}function Kx(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let c=i[o][a];n.push(c[0],c[1],c[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let c=o*t+a,l=c+1,h=c+t,f=h+1;s.push(c,h,l,l,h,f)}let r=new dt;return r.setAttribute("position",new et(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function Jx(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let c=i[a],l=c.y+n;s.push(e-t,l,c.z,e+t,l,c.z)}for(let a=0;a<i.length-1;a+=1){let c=a*2,l=c+1,h=c+2,f=c+3;r.push(c,h,l,l,h,f)}let o=new dt;return o.setAttribute("position",new et(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function wr(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=cl(),a=qx(),c=new At,l=[],h=new Set,f=t.simple?new de({color:i.paint,roughness:.3,metalness:.58,vertexColors:!0}):new br({color:i.paint,roughness:.25,metalness:.52,clearcoat:1,clearcoatRoughness:.07,vertexColors:!0}),u=new de({color:i.paintDark,roughness:.5,metalness:.35}),p=new de({color:i.stripe,roughness:.38,metalness:.28,emissive:i.stripe,emissiveIntensity:.2,side:kt}),g=t.simple?new de({color:i.glass,roughness:.1,metalness:.62,side:kt}):new br({color:i.glass,roughness:.055,metalness:.55,clearcoat:1,clearcoatRoughness:.03,side:kt}),x=a.rubber,m=a.trim,d=a.chrome,_=a.plate,y=new de({color:i.rim,roughness:.34,metalness:.45}),v=new de({color:i.rimDark,roughness:.55,metalness:.4}),A=new de({color:i.headlight,emissive:i.headlight,emissiveIntensity:ea(!1).lamp,roughness:.26,metalness:.1}),T=new de({color:Fs.tailDim,emissive:i.taillight,emissiveIntensity:jc(!1),roughness:.32}),E=!!t.shadows,I=n.wheelRadius,b=n.wheelWidth,M=pf(n),N=Math.max(.2,Math.min(.27,I*.55)),D=Math.max(.035,I*.13),ee=Math.max(I*.96,Math.min(I+D,Math.max(I+D*.6,n.beltHeight-.035-I))),P=n.beltHeight,k=n.noseHeight,X=n.roofHeight,j=Math.min(n.cabinFront,r-.15),K=Math.max(n.cabinRear,-r+.03),H=n.roofFront,J=n.roofRear,V=(n.cabinWidth||n.width*.42)/2,$=Math.min(V*.95,(n.roofWidth||V*1.64)/2),q=n.wheelFront,W=n.wheelRear,fe=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster"||s==="sprint"||s==="coupe",ve=s==="muscle"||s==="classic"||s==="bull",he=s==="van",Ie=s==="pickup",Ue=s==="rally",Ne=Math.max(N+.28,P-.3),Be=P-.055;function L(B,Y){return Y!=null&&l.push({mesh:B,min:Y}),B}function pe(B,Y,se,ue,Ee,ye,Ye,ut,pt,bt){let gt=new qe(Hs(B,Y,se,ue),Ee);return gt.position.set(ye,Ye,ut),pt&&(gt.castShadow=!0),bt!=null&&l.push({mesh:gt,min:bt}),c.add(gt),gt}function le(B){if(B>=j){let Y=Math.max(0,Math.min(1,(B-j)/Math.max(.05,r-j))),se=Dt(P-.025,k-.025,Si(Y)),ue=ve?.034:fe?.016:0;return se+=Math.sin(Math.PI*Y)*ue,se}if(B<=K){if(Ie){if(B<=K-.18)return Ne;let se=Math.max(0,Math.min(1,(K-B)/.18));return Dt(P-.025,Ne,Si(se))}let Y=Math.max(0,Math.min(1,(K-B)/Math.max(.05,K+r)));return Dt(P-.025,P-.035,Si(Y))}return P-.025}function be(B){let Y=N,se=[q,W];for(let ue=0;ue<se.length;ue+=1){let Ee=Math.abs(B-se[ue]);if(Ee<ee){let ye=I+Math.sqrt(Math.max(0,ee*ee-Ee*Ee));ye>Y&&(Y=ye)}}return Y}function oe(B){let Y=n.width/2,se=Y,ue=Si((B-(r-.55))/.55),Ee=Si((-r+.42-B)/.42);se*=1-.1*ue-.08*Ee;let ye=0,Ye=[q,W];for(let pt=0;pt<Ye.length;pt+=1){let bt=(B-Ye[pt])/(I*1.15),gt=Math.exp(-bt*bt);gt>ye&&(ye=gt)}return se+=ye*(fe?.038:Ue||Ie?.034:.024)*Math.min(1,Y*.6),se}function Le(B){let Y=be(B),se=Math.max(le(B),Y+.055);return{z:B,yb:Y,yt:se,w:oe(B)}}let Re=[q,W],C=[];function S(B){B>=-r&&B<=r&&C.push(B)}S(-r),S(r);for(let B=0;B<=12;B+=1)S(-r+B/12*2*r);for(let B=0;B<Re.length;B+=1){let Y=Re[B],se=[-1,-.82,-.55,-.25,0,.25,.55,.82,1];for(let ue=0;ue<se.length;ue+=1)S(Y+se[ue]*ee);S(Y-ee-.035),S(Y+ee+.035)}S(j),S(K),S(H),S(J),C.sort(function(B,Y){return B-Y});let w=[];for(let B=0;B<C.length;B+=1){let Y=C[B];w.length&&Y-w[w.length-1].z<.022||w.push(Le(Y))}w[w.length-1].z<r-.001&&w.push(Le(r)),w[0].z>-r+.001&&w.unshift(Le(-r));function O(B,Y,se,ue){let Ee=Math.max(.12,P-N),Ye=.56+.44*Math.pow(Math.max(0,Math.min(1,(Y-N)/Ee)),.55);return[Ye*.965,Ye*.985,Ye]}function U(B){let Y=B.w,se=B.yb,ue=B.yt,Ee=Math.max(.04,ue-se),ye=Y*.8,Ye=Y*.86,ut=Ee*.04,pt=[[ye*.55,se],[ye*.92,se+Ee*.055],[ye,se+Ee*.17],[Y*.94,se+Ee*.37],[Y,se+Ee*.58],[Y*.965,se+Ee*.8],[Ye,ue-Math.min(.065,Ee*.12)],[Ye*.6,ue]],bt=pt.slice().reverse().map(function(gt){return[-gt[0],gt[1]]});return[[0,se]].concat(pt,[[0,ue+ut]],bt)}let G=bf(w,U,O),re=new qe(G,f);E&&(re.castShadow=!0),c.add(re);function me(B){let Y=be(B),se=Math.max(le(B),Y+.045);return se+(se-Y)*.04}function _e(B){if(B>=H){let Y=Math.max(0,Math.min(1,(B-H)/Math.max(.001,j-H)));return Dt(X,P+.022,Si(Y))}if(B<=J){let Y=Math.max(0,Math.min(1,(J-B)/Math.max(.001,J-K)));return Dt(X,P+.022,Si(Y))}return X}function De(B){if(B>=H){let Y=Math.max(0,Math.min(1,(B-H)/Math.max(.001,j-H)));return Dt($,V*.95,Y)}if(B<=J){let Y=Math.max(0,Math.min(1,(J-B)/Math.max(.001,J-K)));return Dt($,V*.96,Y)}return $}let We=j-.012,ae=K+.016,Te=[],Q=10;for(let B=0;B<=Q;B+=1)Te.push(Dt(ae,We,B/Q));Te.push(H-.06,H,H+.06,J-.06,J,J+.06),Te.sort(function(B,Y){return B-Y});let ze=[];for(let B=0;B<Te.length;B+=1){let Y=Math.max(ae,Math.min(We,Te[B]));ze.length&&Y-ze[ze.length-1].z<.02||ze.push({z:Y})}let ce=P-.028;function Ae(B,Y,se){let ue=Math.max(0,Math.min(1,(Y-ce)/Math.max(.12,X-ce))),Ee=.78+.22*Si(ue);return[Ee,Ee*.995,Ee]}function Ge(B){let Y=ce,se=Math.max(Y+.04,_e(B.z)),ue=se-Y,Ee=De(B.z),ye=Math.max(Ee*.74,$*.97),Ye=ue*.045,ut=[[Ee*.74,Y],[Ee*.94,Y+ue*.08],[Ee,Y+ue*.24],[Ee*.955,Y+ue*.48],[Ee*.86,Y+ue*.72],[ye,Y+ue*.9],[ye*.58,se]],pt=ut.slice().reverse().map(function(bt){return[-bt[0],bt[1]]});return[[0,Y]].concat(ut,[[0,se+Ye]],pt)}let Je=bf(ze,Ge,Ae),Ze=new qe(Je,f);E&&(Ze.castShadow=!0),c.add(Ze);function Pe(B){let Y=new qe(Kx(B),g);return c.add(Y),Y}let ge=Math.max(.1,j-H),F=Math.max(.08,J-K),xe=Math.max(.2,X-P),Me=.1,Fe=.07;(function(){let Y=j-ge*Me,se=P+xe*Me,ue=j-ge*(1-Fe),Ee=P+xe*(1-Fe),ye=V*.78,Ye=Dt($,V,Fe)*.8,ut=Math.hypot(xe,ge),pt=.018*xe/ut,bt=.018*ge/ut,gt=[];for(let Jt=0;Jt<2;Jt+=1){let Xt=[];for(let Yt=0;Yt<=4;Yt+=1){let on=-1+Yt*.5,oi=.018*(1-on*on)*(1-.35*Jt);Xt.push([on*Dt(ye,Ye,Jt),Dt(se,Ee,Jt)+bt,Dt(Y,ue,Jt)+pt+oi])}gt.push(Xt)}Pe(gt)})(),(function(){let Y=K+F*Me,se=P+xe*Me,ue=K+F*(1-Fe),Ee=P+xe*(1-Fe),ye=Ie?.72:he?.82:.76,Ye=V*.72*ye,ut=Dt($,V,Fe)*ye,pt=Math.hypot(xe,F),bt=-.018*xe/pt,gt=.018*F/pt,Jt=[];for(let Xt=0;Xt<2;Xt+=1){let Yt=[];for(let on=0;on<=4;on+=1){let oi=-1+on*.5,Ir=.014*(1-oi*oi)*(1-.35*Xt);Yt.push([oi*Dt(Ye,ut,Xt),Dt(se,Ee,Xt)+gt,Dt(Y,ue,Xt)+bt-Ir])}Jt.push(Yt)}Pe(Jt)})();function Oe(B){let Y=P+Math.max(.045,xe*.14),se=X-Math.max(.04,xe*.12);if(se<=Y+.05)return;let ue=(Y-P)/xe,Ee=Math.max(0,Math.min(1,(se-P)/xe)),ye=function(Yt){let on=Math.max(0,Math.min(1,(Yt-P)/xe));return Dt(V,$,on)},Ye=B*(ye(Y)+.016),ut=B*(ye(se)+.016),pt=j-ge*ue-.1,bt=j-ge*Ee-.09,gt=K+F*ue+.085,Jt=K+F*Ee+.09;if(pt-gt<.24)return;function Xt(Yt,on,oi,Ir){on-Yt<.05||Ir-oi<.05||Pe([[[Ye,Y,Yt],[Ye,Y,on]],[[ut,se,oi],[ut,se,Ir]]])}if(he)Xt(Dt(gt,pt,.24),pt,Dt(Jt,bt,.24),bt);else if(s==="hatch"||s==="rally"||s==="sedan"){let Yt=Dt(gt,pt,.46),on=Dt(Jt,bt,.46);Xt(gt,Yt-.035,Jt,on-.045),Xt(Yt+.035,pt,on+.045,bt)}else Xt(gt,pt,Jt,bt)}Oe(-1),Oe(1);function je(B,Y,se,ue,Ee,ye){if(Y-B<.12)return;let Ye=7,ut=[];for(let bt=0;bt<=Ye;bt+=1){let gt=Dt(B,Y,bt/Ye);ut.push({z:gt,y:Ee(gt)})}let pt=new qe(Jx(ut,se,ue,.018),p);ye!=null&&l.push({mesh:pt,min:ye}),c.add(pt)}let st=ve?.075:.055,_t=n.width*.105,Nt=Math.min(j+.05,r-.16),Qe=r-.11;Qe-Nt>.2&&(je(Nt,Qe,_t,st,me,.5),je(Nt,Qe,-_t,st,me,.5));let It=H-.07,Qt=J+.07,Ai=function(){return X+(X-P)*.045};if(It-Qt>.2&&(je(Qt,It,_t*.85,st,Ai,.5),je(Qt,It,-_t*.85,st,Ai,.5)),!Ie&&!he){let B=-r+.13,Y=K-.18;Y-B>.2&&(je(B,Y,_t,st,me,.5),je(B,Y,-_t,st,me,.5))}let Wt=null,Ln=null,dn=null,Ti=function(){return!1};if(!t.simple){Ln=document.createElement("canvas"),Ln.width=Ln.height=256,dn=new Kt(Ln),dn.colorSpace=ct;let B=new Ft(1,1);B.rotateX(-Math.PI/2);let Y=new de({map:dn,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Wt=new qe(B,Y),Wt.visible=!1,Wt.renderOrder=3,c.add(Wt),Ti=function(se){let ue=Ln.getContext("2d");if(!ue||typeof ue.clearRect!="function"||(ue.clearRect(0,0,256,256),!se||se==="none"))return dn.needsUpdate=!0,!1;let Ee="#f4f7f9";if(ue.fillStyle=Ee,ue.strokeStyle=Ee,se==="stripe")ue.fillRect(22,0,24,256),ue.fillRect(210,0,24,256);else if(se==="twin")ue.fillRect(86,0,28,256),ue.fillRect(142,0,28,256);else if(se==="racer"){ue.font="bold 42px sans-serif",ue.textAlign="center",ue.textBaseline="middle";let ye=[46,128,210];for(let Ye=0;Ye<ye.length;Ye+=1){let ut=ye[Ye];ue.fillStyle=Ee,ue.beginPath(),ue.arc(128,ut,42,0,Math.PI*2),ue.fill(),ue.fillStyle="#101418",ue.fillText("07",128,ut+4)}}else if(se==="chevron"){ue.lineWidth=18,ue.lineJoin="miter";for(let ye=0;ye<4;ye+=1){let Ye=42+ye*48;ue.beginPath(),ue.moveTo(Ye,32),ue.lineTo(Ye+28,128),ue.lineTo(Ye,224),ue.stroke()}}else if(se==="checker")for(let ye=0;ye<8;ye+=1)for(let Ye=0;Ye<8;Ye+=1)(Ye+ye)%2===0&&ue.fillRect(48+Ye*20,48+ye*20,20,20);else return dn.needsUpdate=!0,!1;return dn.needsUpdate=!0,!0}}let Dn=N,Gn=Math.max(k,N+.3),Ys=Math.max(.2,Gn-Dn-.035),ca=(Gn+Dn)*.5-.01;pe(n.width*.9,Ys,.22,.085,f,0,ca,r-.055,E),pe(n.width*.94,.06,.3,.045,u,0,N*.96,r-.025,E,.75);let Nn=r+.062,R=n.width*(he?.42:ve?.44:fe?.46:.34),Z=Math.min(.18,Math.max(.09,(Gn-Dn)*.3)),ne=Dn+(Gn-Dn)*.5;if(pe(R,Z,.035,.03,m,0,ne,Nn+.008,!1),!t.simple){let B=ve||he?d:v;for(let Y=-1;Y<=1;Y+=1)L(Lt(c,R*.82,.018,.018,B,0,ne+Y*Z*.25,Nn+.03,!1),.75);pe(R+.03,.02,.04,.009,ve||he?d:v,0,ne+Z*.5+.012,Nn+.012,!1,.75)}pe(n.width*.46,Math.max(.055,Ys*.2),.035,.025,m,0,Dn+Ys*.18,Nn+.006,!1);let ie=s==="classic"||s==="hatch"||s==="rally"||s==="sprint",te=Gn-Math.min(.12,(Gn-Dn)*.26),ke=n.width*(he?.34:.31),Xe=new yt(.105,.105,.055,12);Xe.rotateX(Math.PI/2);let Ke=new yt(.125,.125,.045,12);Ke.rotateX(Math.PI/2);let $e=Hs(.3,.075,.055,.03),rt=Hs(.33,.105,.04,.035),tt=Hs(.28,.135,.055,.055),nt=Hs(.31,.17,.04,.06),Rt=ie?Xe:he?tt:$e,sn=ie?Ke:he?nt:rt,Ot=Nn+(ie?.03:.045),un=ea(!1),Mt=new Oi({map:o.glow,color:i.headlight,transparent:!0,opacity:un.halo*.72,blending:Ut,depthWrite:!1}),it=[];for(let B=-1;B<=1;B+=2){let Y=B*ke,se=new qe(sn,m);se.position.set(Y,te,Nn+.02),L(se,.75),c.add(se);let ue=new qe(Rt,A);ue.position.set(Y,te,Ot),c.add(ue);let Ee=new Is(Mt);Ee.position.set(Y,te,Nn+.24),Ee.scale.set(un.haloScale*.78,un.haloScale*.78,1),c.add(Ee),it.push(Ee)}i.id==="electric-sedan"&&L(Lt(c,n.width*.42,.045,.03,A,0,te,Nn+.05,!1),.75);let ii=null;if(t.player){ii=new lt({map:o.beam,color:i.headlight,transparent:!0,opacity:un.beam,blending:Ut,depthWrite:!1});let B=new Ft(2.4,8.5);B.rotateX(-Math.PI/2);for(let Y=-1;Y<=1;Y+=2){let se=new qe(B,ii);se.position.set(Y*n.width*.28,.035,r+4.28),se.renderOrder=2,c.add(se)}}let ht=Ie?Be:P-.04,kn=N+.16;pe(n.width*.9,Math.min(.3,Math.max(.22,ht-N-.22)),.22,.085,f,0,kn,-r+.055,E),pe(n.width*.82,.075,.18,.035,u,0,N+.035,-r+.02,E,.75);let si=-r-.024,Sn=Math.max(N+.3,Ie?Be-.16:P-.16),ri=n.width*.31;if(ve)for(let B=-1;B<=1;B+=2)for(let Y=0;Y<2;Y+=1){let se=B*(ri+(Y===0?-.085:.085));L(Lt(c,.145,.12,.055,T,se,Sn,si,!1),.75)}else if(he||Ie)for(let B=-1;B<=1;B+=2)L(Lt(c,.095,.27,.055,T,B*n.width*.36,Sn+.02,si,!1),.75);else for(let B=-1;B<=1;B+=2)L(Lt(c,fe?.34:.3,fe?.07:.115,.055,T,B*ri,Sn,si,!1),.75);L(Lt(c,n.width*.46,fe?.032:.05,.04,T,0,Sn,si-.004,!1),.75),!t.simple&&he&&L(Lt(c,.035,.46,.035,u,0,P+.28,K-.025,!1),1);let Gt=new Oi({map:o.glow,color:i.taillight,transparent:!0,opacity:.35,blending:Ut,depthWrite:!1}),wn=[],qi=t.simple?[0]:[-ri,ri];for(let B=0;B<qi.length;B+=1){let Y=new Is(Gt);Y.position.set(qi[B],Sn,si-.2),Y.scale.set(1.05,1.05,1),c.add(Y),wn.push(Y)}if(L(pe(.46,.13,.03,.012,_,0,kn+.01,-r-.082,!1),.75),!t.simple&&i.id!=="electric-sedan"){let B=new yt(.062,.062,.2,10);B.rotateX(Math.PI/2);let Y=he||Ie?[n.width*.24]:[-n.width*.24,n.width*.24];for(let se=0;se<Y.length;se+=1){let ue=new qe(B,d);ue.position.set(Y[se],N+.075,-r-.085),L(ue,.75),c.add(ue)}}for(let B=-1;B<=1;B+=2){let Y=W+ee+.06,se=q-ee-.06;se-Y>.5&&L(Lt(c,.07,.1,se-Y,u,B*(n.width*.475),N+.07,(Y+se)*.5,!1),.75);let ue=B*(V+.075),Ee=P+.065,ye=j-.12;L(pe(he?.17:.14,.085,.16,.04,f,ue,Ee,ye,!1),.75),L(Lt(c,.05,.03,.11,m,B*(V+.025),P+.025,ye,!1),.75);let Ye=s==="van"||Ie?j-.32:(j+K)*.5-.08,ut=B*(oe(Ye)*.965+.012);L(pe(.035,.028,.13,.012,ve||he?d:v,ut,P-.11,Ye,!1),1)}let rn=new vi(ee+.014,.034,4,16,Math.PI);rn.rotateY(Math.PI/2);let qs=new Ds(ee*.975,14),la=M-b/2-.02,Rr=Ue||Ie?m:f;for(let B=0;B<Re.length;B+=1){let Y=Re[B];for(let se=-1;se<=1;se+=2){let ue=new qe(rn,Rr);ue.position.set(se*(n.width/2-.01),I,Y),E&&(ue.castShadow=!0),c.add(ue);let Ee=new qe(qs,m);Ee.position.set(se*la,I,Y),Ee.rotation.y=se>0?Math.PI/2:-Math.PI/2,c.add(Ee)}}if(!t.simple){if(ve){let B=j+(r-j)*.45,Y=me(B)-.012;L(pe(.4,.055,.5,.04,u,0,Y+.025,B,E),.75),L(Lt(c,.3,.028,.04,m,0,Y+.035,B+.24,!1),.75)}if(Ue){let B=Hs(.26,.06,.24,.025),Y=new qe(B,u);Y.position.set(0,X+.055,H-.22),L(Y,.75),c.add(Y);for(let se=-1;se<=1;se+=2)L(Lt(c,.05,.06,H-J-.28,u,se*$*.74,X+.055,(H+J)*.5,!1),1),L(Lt(c,.11,.22,.035,m,se*(M+b*.05),I-.02,-q-ee-.04,!1),1)}if(he)for(let B=-1;B<=1;B+=2)L(Lt(c,.055,.06,H-J-.24,u,B*$*.72,X+.055,(H+J)*.5,!1),.75),L(Lt(c,.035,.035,j-K-.5,m,B*(V*.97),P-.045,(j+K)*.5-.2,!1),1);if(Ie){for(let B=-1;B<=1;B+=2)L(Lt(c,.1,.08,r-.08-(K-.1),u,B*(n.width*.425),Be,(-r+.08+K-.1)*.5,!1),.75),L(Lt(c,.08,.3,.1,m,B*(n.width*.42),Be-.17,-r+.1,!1),.75);L(Lt(c,n.width*.86,.1,r-.08-(K-.1),u,0,Be,(-r+.08+K-.1)*.5,!1),.75)}if(fe&&s!=="sprint")for(let B=-1;B<=1;B+=2){let Y=W+ee+.18;L(Lt(c,.04,.14,.3,m,B*(oe(Y)*.97),N+.22,Y,!1),1)}}let _l=new yt(I,I,b,20,1);_l.rotateZ(Math.PI/2);let bl=new yt(I*.52,I*.52,b*.92,16,1);bl.rotateZ(Math.PI/2);let vl=new yt(I*.66,I*.66,b+.035,16,1);vl.rotateZ(Math.PI/2);let Ml=new vi(I*.66,I*.075,4,16);Ml.rotateY(Math.PI/2);let Sl=new yt(I*.16,I*.16,b+.045,10,1);Sl.rotateZ(Math.PI/2);let wl=new He(.036,I*.58,I*.1);wl.translate(0,I*.38,0);let Al=[],Tl=[],ha=[],ua=[[-1,q],[1,q],[-1,W],[1,W]];for(let B=0;B<ua.length;B+=1){let Y=ua[B][0],se=ua[B][1],ue=new At;ue.userData.wheel=!0,ue.position.set(Y*M,I,se);let Ee=new At,ye=new qe(_l,x);if(E&&(ye.castShadow=!0),Ee.add(ye),t.simple){let Ye=new qe(vl,y);Ee.add(Ye),ha.push(Ye)}else{let Ye=new qe(bl,v);Ee.add(Ye);let ut=Y*(b/2+.008),pt=[],bt=new qe(Ml,y);bt.position.set(ut,0,0),pt.push(bt);let gt=new qe(Sl,y);gt.position.set(ut,0,0),pt.push(gt);for(let Xt=0;Xt<5;Xt+=1){let Yt=new qe(wl,y);Yt.position.set(ut,0,0),Yt.rotation.x=Xt/5*Math.PI*2,pt.push(Yt)}let Jt=Gs(Ee,pt,null);Jt.length&&ha.push(Jt[0].mesh)}ue.add(Ee),c.add(ue),Al.push(Ee),B<2&&Tl.push(ue)}let fn={wing:[],lip:[],ducktail:[]};{let B=Math.max(P+.26,ht+.12),Y=pe(n.width*.88,.06,.36,.04,u,0,B,-r+.24,E);fn.wing.push(Y);for(let Ee=-1;Ee<=1;Ee+=2)fn.wing.push(Lt(c,.07,Math.max(.18,B-ht),.11,u,Ee*n.width*.31,(B+ht)*.5-.04,-r+.28,!1)),fn.wing.push(Lt(c,.04,.17,.42,u,Ee*n.width*.46,B+.035,-r+.24,!1));fn.lip.push(pe(n.width*.82,.06,.22,.04,u,0,Math.max(P+.02,ht+.005),-r+.09,E));let se=ht+.15,ue=pe(n.width*.92,.075,.34,.045,u,0,se,-r+.2,E);fn.ducktail.push(ue),fn.ducktail.push(pe(n.width*.96,.1,.08,.03,u,0,se+.085,-r+.07,E));for(let Ee=-1;Ee<=1;Ee+=2)fn.ducktail.push(Lt(c,.08,.16,.13,u,Ee*n.width*.32,se-.1,-r+.25,!1))}Object.keys(fn).forEach(function(B){fn[B].forEach(function(Y){h.add(Y)})});let Pr=n.spoiler==="lip"?"lip":n.spoiler==="none"?"none":"wing";function Zi(B){Pr=B||"none";for(let Y of Object.keys(fn)){let se=Y===Pr;fn[Y].forEach(function(ue){ue.visible=se})}}Zi(Pr);let Ki=pe(n.width*.86,.075,.24,.04,u,0,Math.max(P+.03,ht+.02),-r+.09,E);Ki.visible=!1;let fa=Math.max(P+.42,ht+.26),Ji=pe(n.width*.96,.08,.44,.045,u,0,fa,-r+.23,E);Ji.visible=!1;let Zs=[];for(let B=-1;B<=1;B+=2){let Y=Lt(c,.085,Math.max(.24,fa-ht-.06),.12,u,B*n.width*.3,(fa+ht)*.5-.03,-r+.27,!1);Y.visible=!1,Zs.push(Y)}h.add(Ki),h.add(Ji),Zs.forEach(function(B){h.add(B)});let El=new Ft(n.width*1.62,n.length*1.12);El.rotateX(-Math.PI/2);let da=new qe(El,a.blob);if(da.position.y=.022,da.renderOrder=1,c.add(da),t.player&&i.underglow){let B=new lt({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ut,depthWrite:!1}),Y=new Ft(n.width*1.5,n.length*1.24);Y.rotateX(-Math.PI/2);let se=new qe(Y,B);se.position.y=.03,se.renderOrder=2,c.add(se)}function Of(){if(t.simple){let ye=[];c.traverseVisible(function(Ye){Ye.isMesh&&ye.push(Ye)}),Gs(c,ye,null);return}let B=new Map;for(let ye=0;ye<l.length;ye+=1)B.set(l[ye].mesh,l[ye].min);let Y=[],se=[];c.updateMatrixWorld(!0),c.traverseVisible(function(ye){if(!ye.isMesh||ye===Wt||h.has(ye))return;let Ye=ye.parent,ut=!1;for(;Ye&&Ye!==c;){if(Ye.userData&&Ye.userData.wheel){ut=!0;break}Ye=Ye.parent}if(ut){B.has(ye)&&se.push({mesh:ye,min:B.get(ye)});return}Y.push(ye)});let ue=Gs(c,Y,function(ye){return B.get(ye)||0});l.length=0;for(let ye=0;ye<se.length;ye+=1)l.push(se[ye]);for(let ye=0;ye<ue.length;ye+=1)ue[ye].min>0&&l.push(ue[ye]);for(let ye of Object.keys(fn)){let Ye=Gs(c,fn[ye],null);fn[ye]=Ye.map(function(ut){return ut.mesh})}Ki=Gs(c,[Ki],null)[0].mesh,Ji=Gs(c,[Ji].concat(Zs),null)[0].mesh,Zs.length=0,Ki.visible=!1,Ji.visible=!1,Zi(Pr)}Of();let Cl=0;function zf(B){Cl=Math.max(0,Math.min(3,Math.round(Number.isFinite(B)?B:0)));let Y=ku(Cl);for(let se=0;se<l.length;se+=1){let ue=l[se];ue.mesh.visible=Y>=ue.min-1e-9}}function Bf(B,Y){let se=Y&&Y.paint?$u(Y.paint):null;se&&se.color?(f.color.set(se.color),u.color.set(se.dark||se.color)):B&&B.color?(f.color.set(B.color),u.color.set(B.dark||i.paintDark)):(f.color.set(i.paint),u.color.set(i.paintDark));let ue=Y&&Y.rims||ju("stock");if(ue){y.color.set(ue.color),ue.metalness!=null&&(y.metalness=ue.metalness),ue.roughness!=null&&(y.roughness=ue.roughness);let ye=ue.radius||1;ha.forEach(function(Ye){Ye.scale.set(1,ye,ye)})}let Ee=Y&&Y.spoiler||"stock";if(Ee==="stock"?B&&B.design&&B.design.spoilerOn===!1?Zi("none"):B&&B.carClass?Zi(gf(B.carClass).kind):Zi(n.spoiler==="lip"?"lip":n.spoiler==="none"?"none":"wing"):Zi("none"),Ki.visible=Ee==="lip",Ji.visible=Ee==="wing",Zs.forEach(function(ye){ye.visible=Ee==="wing"}),Wt){let ye=Ti(Y&&Y.decal||"none");Wt.visible=ye,ye&&(Wt.position.set(0,X+(X-P)*.05,(H+J)*.5),Wt.scale.set($*1.34,1,Math.max(.4,(H-J)*.84)))}}let Rl=!1;function Gf(B){let Y=!!B;if(Y===Rl)return;Rl=Y,T.emissiveIntensity=jc(Y),T.emissive.set(zu(Y)),Gt.opacity=Y?.85:.35;let se=Ou(Y);for(let ue=0;ue<wn.length;ue+=1)wn[ue].scale.set(1.05*se,1.05*se,1)}function Hf(){c.parent&&c.parent.remove(c);let B=new Set,Y=new Set;c.traverse(function(se){se.geometry&&!B.has(se.geometry)&&(B.add(se.geometry),typeof se.geometry.dispose=="function"&&se.geometry.dispose());let ue=se.material?Array.isArray(se.material)?se.material:[se.material]:[];for(let Ee=0;Ee<ue.length;Ee+=1){let ye=ue[Ee];!ye||Y.has(ye)||(Y.add(ye),!(ye===a.rubber||ye===a.blob||ye===a.trim||ye===a.chrome||ye===a.plate)&&typeof ye.dispose=="function"&&ye.dispose())}}),dn&&typeof dn.dispose=="function"&&dn.dispose()}let Ks=!1;function Vf(B){let Y=!!B;if(Y===Ks)return;Ks=Y;let se=ea(Ks);A.emissiveIntensity=se.lamp;let ue=Ks?1:.72,Ee=Ks?1:.78;Mt.opacity=se.halo*ue;for(let ye=0;ye<it.length;ye+=1)it[ye].scale.set(se.haloScale*Ee,se.haloScale*Ee,1);ii&&(ii.opacity=se.beam)}return{group:c,wheels:Al,steerPivots:Tl,setBrake:Gf,setNight:Vf,setDetail:zf,radius:I,paintMat:f,darkMat:u,applyLook:Bf,dispose:Hf}}function vf(i){return wr(i,{shadows:!1,player:!1,simple:!0}).group}function ll(i,e){let t=zs(null),n=wr(t,{shadows:!0,player:!0}),s=Bs(null),r=new At;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new Bt(.22,1.8,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.9);let a=new lt({color:16742938,transparent:!0,opacity:.85,blending:Ut,depthWrite:!1}),c=new lt({color:16773808,transparent:!0,opacity:.95,blending:Ut,depthWrite:!1}),l=new At;[-.45,.45].forEach(w=>{let O=new qe(o,a);O.position.set(w,.42,0),l.add(O);let U=new qe(o,c);U.position.set(w,.42,0),U.scale.set(.45,.45,.62),l.add(U)}),l.position.z=-t.shape.length/2-.06,l.visible=!1,r.add(l);let h=null,f=1,u=0,p=0,g=0,x=1,m=0;function d(w){h=w||null}function _(){if(!h){f=1,u=0,p=0,g=0,x=0,m=1;return}h.updateMatrixWorld();let w=h.matrixWorld.elements;f=w[0],u=w[1],p=w[2],g=w[4],x=w[5],m=w[6]}function y(w,O,U){let G=new Float32Array(w*18),re=new Float32Array(w*24),me=U?new Float32Array(w*12):null,_e=new dt;_e.setAttribute("position",new et(G,3)),_e.setAttribute("color",new et(re,4)),me&&_e.setAttribute("uv",new et(me,2)),_e.setDrawRange(0,0);let De=new qe(_e,O);return De.frustumCulled=!1,De.visible=!1,i.add(De),{geo:_e,mesh:De,pos:G,col:re,uv:me,count:0,shown:0}}function v(w,O,U,G,re,me,_e,De,We,ae,Te,Q,ze,ce,Ae,Ge,Je,Ze,Pe,ge,F,xe){let Me=w.pos,Fe=w.col,Oe=O*18,je=O*24,st=[U,me,We,U,We,Q],_t=[G,_e,ae,G,ae,ze],Nt=[re,De,Te,re,Te,ce];for(let Qe=0;Qe<6;Qe+=1)Me[Oe+Qe*3]=st[Qe],Me[Oe+Qe*3+1]=_t[Qe],Me[Oe+Qe*3+2]=Nt[Qe],Fe[je+Qe*4]=Ae,Fe[je+Qe*4+1]=Ge,Fe[je+Qe*4+2]=Je,Fe[je+Qe*4+3]=Ze;if(w.uv){let Qe=w.uv,It=O*12,Qt=[Pe,F,F,Pe,F,Pe],Ai=[ge,ge,xe,ge,xe,xe];for(let Wt=0;Wt<6;Wt+=1)Qe[It+Wt*2]=Qt[Wt],Qe[It+Wt*2+1]=Ai[Wt]}}function A(w,O){if(w.count=O,w.geo.attributes.position&&(w.geo.attributes.position.needsUpdate=!0,w.geo.attributes.color.needsUpdate=!0,w.geo.attributes.uv&&(w.geo.attributes.uv.needsUpdate=!0)),O<=0){w.shown=0,w.geo.setDrawRange(0,0),w.mesh.visible=!1;return}w.shown=O,w.geo.setDrawRange(0,O*6),w.mesh.visible=!0}let T=y(In.skidMarks,new lt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);T.mesh.renderOrder=1;let E=[];for(let w=0;w<In.skidMarks;w+=1)E.push({x:0,z:0,heading:0,life:0,alpha:.55});let I=0,b=0;function M(w,O,U,G){let re=E[I];I=(I+1)%E.length,re.x=w,re.z=O,re.heading=U,re.life=Wx,re.alpha=G??.55,b+=1}let N=y(In.smokePuffs,new lt({map:cl().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);N.mesh.renderOrder=3;let D=[];for(let w=0;w<In.smokePuffs;w+=1)D.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:ol,drift:0});let ee=0,P=0;function k(w,O,U){let G=U||{},re=D[ee];ee=(ee+1)%D.length,re.x=w,re.y=G.y!=null?G.y:.45,re.z=O,re.size=G.size!=null?G.size:1.5,re.alpha=G.alpha!=null?G.alpha:.3,re.life=ol,re.lifeMax=ol,re.drift=(Math.random()-.5)*.5,P+=1}let X=In.sparks!=null?In.sparks:36,j=y(In.trailGhosts+X,new lt({color:16777215,vertexColors:!0,transparent:!0,blending:Ut,depthWrite:!1}),!1);j.mesh.renderOrder=4;let K=[];for(let w=0;w<In.trailGhosts;w+=1)K.push({x:0,z:0,heading:0,life:0});let H=0,J=0;function V(w,O,U){let G=K[H];H=(H+1)%K.length,G.x=w,G.z=O,G.heading=U,G.life=_f}let $=[];for(let w=0;w<X;w+=1)$.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let q=0;function W(w,O,U,G,re,me){let _e=Math.max(1,Math.min(G!=null?G|0:12,$.length)),De=Math.max(.2,re??1);for(let We=0;We<_e;We+=1){let ae=$[q];q=(q+1)%$.length;let Te=U+(Math.random()-.5)*3,Q=2.4+Math.random()*4.2+De*2.4;ae.x=w+(Math.random()-.5)*.5,ae.y=.35+Math.random()*.5,ae.z=O+(Math.random()-.5)*.5,ae.vx=Math.sin(Te)*Q,ae.vy=1.4+Math.random()*3.2*De,ae.vz=Math.cos(Te)*Q,ae.lifeMax=.26+Math.random()*.36+De*.08,ae.life=ae.lifeMax,ae.size=.075+Math.random()*.075,ae.warm=me??.75}}function fe(w,O){r.position.set(w.x,0,w.z),r.rotation.y=w.heading,Ue=qu(w.driftAngle,O);for(let U=0;U<n.steerPivots.length;U+=1)n.steerPivots[U].rotation.y=O*.42}let ve=0,he=0,Ie=0,Ue=0;function Ne(w,O,U){let G=U&&typeof U=="object"?U:{braking:!!U};if(ve+=w,n.setBrake(!!G.braking),O&&w>0){let Te=xf(O.speed,w,n.radius);for(let Q=0;Q<n.wheels.length;Q+=1)n.wheels[Q].rotation.x+=Te}let re=Yu(G.throttle||0,G.braking?1:0,O?O.speed:0);w>0&&(he+=(re-he)*Math.min(1,w*9),Ie+=(Ue-Ie)*Math.min(1,w*10)),r.rotation.x=he,r.rotation.z=Ie;for(let Te=0;Te<E.length;Te+=1){let Q=E[Te];Q.life<=0||(Q.life-=w,Q.life<0&&(Q.life=0))}for(let Te=0;Te<D.length;Te+=1){let Q=D[Te];Q.life<=0||(Q.life-=w,Q.life<0&&(Q.life=0),Q.y+=w*1.55,Q.x+=Q.drift*w)}let me=!!(G.feel&&O);me&&O.speed>10&&!G.nitro?(J-=w,J<=0&&(J=.045,V(O.x,O.z,O.heading))):J=0;for(let Te=0;Te<K.length;Te+=1){let Q=K[Te];if(!(Q.life<=0)&&(Q.life-=w,Q.life<=0||!me)){Q.life=0;continue}}for(let Te=0;Te<$.length;Te+=1){let Q=$[Te];Q.life<=0||(Q.life-=w,Q.life<0&&(Q.life=0),Q.vy-=11*w,Q.x+=Q.vx*w,Q.y+=Q.vy*w,Q.z+=Q.vz*w,Q.y<.05&&(Q.y=.05,Q.vy*=-.35,Q.vx*=.55,Q.vz*=.55))}_();let _e=0;for(let Te=0;Te<E.length;Te+=1){let Q=E[Te];if(Q.life<=0)continue;let ze=Math.min(1,Q.life/1.4),ce=Math.cos(Q.heading),Ae=-Math.sin(Q.heading),Ge=Math.sin(Q.heading),Je=Math.cos(Q.heading),Ze=.17,Pe=.9,ge=Q.x-ce*Ze+Ge*Pe,F=Q.z-Ae*Ze+Je*Pe,xe=Q.x+ce*Ze+Ge*Pe,Me=Q.z+Ae*Ze+Je*Pe,Fe=Q.x+ce*Ze-Ge*Pe,Oe=Q.z+Ae*Ze-Je*Pe,je=Q.x-ce*Ze-Ge*Pe,st=Q.z-Ae*Ze-Je*Pe;v(T,_e,ge,.048,F,xe,.048,Me,Fe,.048,Oe,je,.048,st,.025,.031,.045,.66*Q.alpha*ze),_e+=1}A(T,_e);let De=0;for(let Te=0;Te<D.length;Te+=1){let Q=D[Te];if(Q.life<=0)continue;let ze=Q.life/Q.lifeMax,ce=Q.size*(1+(1-ze)*1.85)*.5,Ae=Q.x-f*ce-g*ce,Ge=Q.y-u*ce-x*ce,Je=Q.z-p*ce-m*ce,Ze=Q.x+f*ce-g*ce,Pe=Q.y+u*ce-x*ce,ge=Q.z+p*ce-m*ce,F=Q.x+f*ce+g*ce,xe=Q.y+u*ce+x*ce,Me=Q.z+p*ce+m*ce,Fe=Q.x-f*ce+g*ce,Oe=Q.y-u*ce+x*ce,je=Q.z-p*ce+m*ce,st=Q.alpha*Math.pow(Math.max(0,ze),1.2);v(N,De,Ae,Ge,Je,Ze,Pe,ge,F,xe,Me,Fe,Oe,je,.8,.86,.94,st,0,0,1,1),De+=1}A(N,De);let We=0;for(let Te=0;Te<K.length;Te+=1){let Q=K[Te];if(Q.life<=0||!me)continue;let ze=Q.life/_f,ce=Math.cos(Q.heading),Ae=-Math.sin(Q.heading),Ge=Math.sin(Q.heading),Je=Math.cos(Q.heading),Ze=.95,Pe=1.9,ge=Q.x-ce*Ze+Ge*Pe,F=Q.z-Ae*Ze+Je*Pe,xe=Q.x+ce*Ze+Ge*Pe,Me=Q.z+Ae*Ze+Je*Pe,Fe=Q.x+ce*Ze-Ge*Pe,Oe=Q.z+Ae*Ze-Je*Pe,je=Q.x-ce*Ze-Ge*Pe,st=Q.z-Ae*Ze-Je*Pe;v(j,We,ge,.05,F,xe,.05,Me,Fe,.05,Oe,je,.05,st,1,.4,.2,.2*ze),We+=1}for(let Te=0;Te<$.length;Te+=1){let Q=$[Te];if(Q.life<=0)continue;let ze=Q.life/Q.lifeMax,ce=Q.size*(.35+ze*.65)*.5,Ae=Q.x-f*ce-g*ce,Ge=Q.y-u*ce-x*ce,Je=Q.z-p*ce-m*ce,Ze=Q.x+f*ce-g*ce,Pe=Q.y+u*ce-x*ce,ge=Q.z+p*ce-m*ce,F=Q.x+f*ce+g*ce,xe=Q.y+u*ce+x*ce,Me=Q.z+p*ce+m*ce,Fe=Q.x-f*ce+g*ce,Oe=Q.y-u*ce+x*ce,je=Q.z-p*ce+m*ce;v(j,We,Ae,Ge,Je,Ze,Pe,ge,F,xe,Me,Fe,Oe,je,1,.55+Q.warm*.35,.18+Q.warm*.3,ze),We+=1}A(j,We);let ae=!!G.nitro;if(l.visible=ae,ae){let Te=.9+Math.sin(ve*47)*.16+Math.random()*.25;l.scale.set(1.12,1.12,Te*1.45),me&&(J-=w,J<=0&&(J=.03,V(O.x,O.z,O.heading)))}}let Be=!1,L=0;function pe(w,O){let U=Bs(w||null);if(U!==s){let G=zs(w||null),re=wr(G,{shadows:!0,player:!0});r.add(re.group),r.remove(n.group),n.dispose(),n=re,t=G,s=U,l.position.z=-G.shape.length/2-.06,n.setNight(Be),n.setDetail(L)}n.applyLook(w,O)}function le(w){Be=!!w,n.setNight(Be)}function be(w){L=w,n.setDetail(L)}pe(null,null);let oe=e||{};(oe.color||oe.dark)&&pe({color:oe.color||t.paint,dark:oe.dark||t.paintDark},null);let Le=null;function Re(w,O){if(!w){Le&&(Le.visible=!1);return}let U=document.createElement("canvas");U.width=256,U.height=64;let G=U.getContext("2d"),re=O||"#f4f7fb";G.clearRect(0,0,256,64),G.fillStyle="rgba(6,9,17,0.82)",G.fillRect(6,8,244,48),G.strokeStyle=re,G.lineWidth=4,G.strokeRect(8,10,240,44),G.font="bold 32px system-ui, sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillStyle=re,G.fillText(String(w).toUpperCase(),128,34);let me=new Kt(U);if(me.colorSpace=ct,!Le)Le=new Is(new Oi({map:me,transparent:!0,depthWrite:!1})),Le.position.set(0,2.4,0),Le.scale.set(2.4,.6,1),Le.renderOrder=6,r.add(Le);else{let _e=Le.material.map;Le.material.map=me,Le.material.needsUpdate=!0,_e&&_e!==me&&_e.dispose(),Le.visible=!0}}function C(){for(let w=0;w<E.length;w+=1)E[w].life=0;for(let w=0;w<D.length;w+=1)D[w].life=0;for(let w=0;w<K.length;w+=1)K[w].life=0;for(let w=0;w<$.length;w+=1)$[w].life=0}function S(){let w=0;for(let G=0;G<E.length;G+=1)E[G].life>0&&(w+=1);let O=0;for(let G=0;G<D.length;G+=1)D[G].life>0&&(O+=1);let U=0;for(let G=0;G<$.length;G+=1)$[G].life>0&&(U+=1);return{skids:{pooled:E.length,active:w,cap:In.skids,dropped:b},smoke:{pooled:D.length,active:O,cap:In.smoke,puffed:P},sparks:{pooled:$.length,active:U,cap:X},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:fe,setCamera:d,setDesign:pe,setNight:le,setDetail:be,setLabel:Re,dropSkid:M,puff:k,burst:W,clearEffects:C,update:Ne,stats:S}}function Mf(i){let e=new He(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let l=0;l<i.length;l+=1){let h=i[l],f=h.color||[1,1,1],u=l*s,p=l*t.length;for(let g=0;g<s;g+=1){let x=g*3;r[p+x]=t[x]*h.w+h.x,r[p+x+1]=t[x+1]*h.h+h.y,r[p+x+2]=t[x+2]*h.d+h.z,o[p+x]=n[x],o[p+x+1]=n[x+1],o[p+x+2]=n[x+2];let m=(u+g)*3;a[m]=f[0],a[m+1]=f[1],a[m+2]=f[2]}}e.dispose();let c=new dt;return c.setAttribute("position",new et(r,3)),c.setAttribute("normal",new et(o,3)),c.setAttribute("color",new et(a,3)),c.computeBoundingSphere(),c}function Sf(i){let e=new At;e.visible=!1,i.add(e);let t=Mf([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new lt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new qe(t,n);s.renderOrder=4,e.add(s);function r(a,c,l,h){e.visible=h!==!1,e.position.set(a,0,c),e.rotation.y=l}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function wf(i,e=20){let t=Math.max(1,Math.floor(e)),n=new At;n.visible=!1,i.add(n);let s=Mf([{w:1.9,h:.5,d:4,x:0,y:.6,z:0,color:[1,1,1]},{w:1.5,h:.45,d:1.7,x:0,y:1.03,z:-.18,color:[.56,.56,.56]}]),r=new lt({vertexColors:!0}),o=new Rn(s,r,t);o.count=0,o.frustumCulled=!1,o.renderOrder=2,n.add(o);let a={position:{x:0,y:0,z:0},rotation:{y:0},matrix:new ft},c=new ft,l=new Ve;function h(u){let p=Array.isArray(u)?u:[],g=Math.min(t,p.length);if(g<=0){o.count=0,n.visible=!1;return}o.count=g,n.visible=!0;for(let x=0;x<g;x+=1){let m=p[x];a.position.x=Number.isFinite(m.x)?m.x:0,a.position.y=0,a.position.z=Number.isFinite(m.z)?m.z:0,a.rotation.y=Number.isFinite(m.heading)?m.heading:0,c.makeRotationY(a.rotation.y),c.setPosition(a.position.x,0,a.position.z),o.setMatrixAt(x,c);let d=typeof m.color=="string"&&m.color?m.color:"#3a8fd0";try{l.set(d)}catch{l.set("#3a8fd0")}o.setColorAt(x,l)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}function f(){n.visible=!1}return{group:n,mesh:o,setCars:h,hide:f}}var Af=new de({vertexColors:!0,roughness:.72,metalness:.12}),Tf=new lt({vertexColors:!0,toneMapped:!1}),Ef=new lt({vertexColors:!0,toneMapped:!1});for(let i of[Af,Tf,Ef])i.userData.shared=!0;function Cf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ia(){let i=[],e=[];function t(s,r,o,a,c,l,h,f,u){s.push({geo:r,color:o,x:a,y:c,z:l,ry:h,rx:f,rz:u})}let n={box(s,r,o,a,c,l,h,f=0,u=0,p=0){return t(i,new He(r,o,a),s,c,l,h,f,u,p),n},glowBox(s,r,o,a,c,l,h,f=0,u=0,p=0){return t(e,new He(r,o,a),s,c,l,h,f,u,p),n},cyl(s,r,o,a,c,l,h,f,u=0,p=0,g=0){return t(i,new yt(r,o,a,c),s,l,h,f,g,u,p),n},glowCyl(s,r,o,a,c,l,h,f,u=0,p=0,g=0){return t(e,new yt(r,o,a,c),s,l,h,f,g,u,p),n},cone(s,r,o,a,c,l,h,f=0,u=0,p=0){return t(i,new Bt(r,o,a),s,c,l,h,f,u,p),n},glowCone(s,r,o,a,c,l,h,f=0,u=0,p=0){return t(e,new Bt(r,o,a),s,c,l,h,f,u,p),n},sphere(s,r,o,a,c,l,h=1,f=1,u=1){let p={geo:new Bi(r,o,Math.max(4,o-2)),color:s,x:a,y:c,z:l,ry:0,rx:0,rz:0};return i.push(p),(h!==1||f!==1||u!==1)&&p.geo.applyMatrix4(new ft().makeScale(h,f,u)),n},glowSphere(s,r,o,a,c,l){return t(e,new Bi(r,o,Math.max(4,o-2)),s,a,c,l),n},torus(s,r,o,a,c,l,h,f,u,p=0,g=0,x=0){return t(i,new vi(r,o,a,c,l),s,h,f,u,g,p,x),n},glowTorus(s,r,o,a,c,l,h,f,u,p=0,g=0,x=0){return t(e,new vi(r,o,a,c,l),s,h,f,u,g,p,x),n},build(s){let r=new At;if(s){let c=hl(i.concat(e),Ef);return c&&r.add(c),r}let o=hl(i,Af);o&&r.add(o);let a=hl(e,Tf);return a&&r.add(a),r}};return n}function hl(i,e){if(!i.length)return null;let t=[],n=new z,s=new Fn,r=new Cs,o=new z(1,1,1),a=new ft,c=0;for(let x=0;x<i.length;x+=1){let m=i[x],d=m.geo.index?m.geo.toNonIndexed():m.geo.clone();r.set(m.rx||0,m.ry||0,m.rz||0),s.setFromEuler(r),a.compose(n.set(m.x||0,m.y||0,m.z||0),s,o),d.applyMatrix4(a);let _=d.attributes.position.array,y=d.attributes.normal?d.attributes.normal.array:new Float32Array(_.length),v=d.attributes.uv?d.attributes.uv.array:new Float32Array(_.length/3*2),A=new Ve(m.color),T=_.length/3;t.push({pos:_,nor:y,uv:v,color:A,vc:T}),c+=T,m.geo.dispose(),d.dispose()}let l=new Float32Array(c*3),h=new Float32Array(c*3),f=new Float32Array(c*2),u=new Float32Array(c*3),p=0;for(let x=0;x<t.length;x+=1){let m=t[x];l.set(m.pos,p*3),h.set(m.nor,p*3),f.set(m.uv,p*2);for(let d=0;d<m.vc;d+=1){let _=(p+d)*3;u[_]=m.color.r,u[_+1]=m.color.g,u[_+2]=m.color.b}p+=m.vc}let g=new dt;return g.setAttribute("position",new et(l,3)),g.setAttribute("normal",new et(h,3)),g.setAttribute("uv",new et(f,2)),g.setAttribute("color",new et(u,3)),g.computeBoundingSphere(),new qe(g,e)}var ul=null,Ar=null,Bn=null;function $x(i,e,t){let n=Vi(t);if(Bn&&Bn.track===i&&Bn.atmosphere===n)return Bn;Bn&&(Bn.mat.dispose(),Bn.tex&&Bn.tex.dispose());let s=jx(i,e,n);s.userData.shared=!0;let r=new lt({map:s,toneMapped:!1,side:kt});return r.userData.shared=!0,Bn={track:i,atmosphere:n,tex:s,mat:r},Bn}function jx(i,e,t){let n=Cf(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let u=0;u<4;u+=1)for(let p=0;p<2;p+=1)(u+p)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+u*16,22+p*16,16,16),s.fillRect(496-(u+1)*16,22+p*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=Vi(t),c=a==="base"?"":" \xB7 "+lf(a).toUpperCase(),l="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+c,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(l).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(l,256,126);let f=new Kt(n);return f.colorSpace=ct,f}function Qx(){if(ul)return ul;let i=Cf(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Kt(i);return t.colorSpace=ct,t.userData.shared=!0,ul=t,t}function ey(){return Ar||(Ar=new lt({map:Qx(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Ar.userData.shared=!0,Ar)}function Rf(i,e,t,n){let s=new Ft(e,t);return new qe(s,n)}function ty(i,e,t){let n=ia(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,c=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",f=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,u=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(p=>{n.box(h,1.1,c,1.1,p*a,c/2,0),n.glowBox(f,.22,c*.55,.25,p*a*.94,c*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,p*a,c+1.1,0),n.cone("#e8fbff",.4,1.5,5,p*a,c+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,c-.4,0),n.glowBox(f,a*2-.8,.34,.2,0,c-.6,.58),n.glowBox(u,a*2-2.6,.2,.2,0,c-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,c-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,c-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,c-1.8,0);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?f:u,.75,.9,.18,-2.2+p*1.1,c-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,c-.6,.28,0,c/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,c-1.75,.05);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+p*(a*2-2.8)/4,c-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,c-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,c-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,c-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,c-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,c-1.9,.62);for(let p=0;p<5;p+=1)n.cone("#b5663c",.5+p%2*.25,1.6,5,-a+1+p*(a*2-2)/4,c-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,c-1.85,.05);for(let p=0;p<7;p+=1)n.box(p%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+p*(a*2-1.6)/6,c-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,c-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let c=a%2===0?"#d9dee6":"#b3261e";n.cyl(c,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let c=0;c<4;c+=1)(a*3+c)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+c*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(c=>{n.cyl("#5d3a22",.24,.28,3.8,6,c*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,c*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let c=0;c<3;c+=1){let l=-4+c*4;n.box(a[c],3.4,2.8,3.2,0,1.4,l),n.cone("#f4efe4",2.7,1.7,4,0,3.6,l,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,l+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,l+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",c=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(c,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(l=>{n.box(c,2.6,3.2,4.4,l*5.4,1.6,0),n.sphere(a,1.8,7,l*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",10,8,2.4,0,4,0),n.box("#10151c",4.6,5.6,.3,0,2.9,1.25),n.torus("#58626b",2.4,.45,5,12,Math.PI,0,5.7,1.35),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,a*3,3.2,1.35),n.glowSphere("#ffd58a",.35,6,a*1.9,4.6,1.7)}),n.box("#5b3a24",7.2,.55,.6,0,6.35,1.35),n.cone("#eef5fa",3,2.4,4,0,9.1,0,Math.PI/4);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.42,10,.42,c*2,5,l*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",c=a?9:8,l=a?4.8:4.4,h=a?7:6;n.box("#6b4630",c,l,h,0,l/2,0),n.box("#4a2f22",c+.6,.4,h+.6,0,l+.2,0),n.cone("#3d2a20",c*.82,l*.9,4,0,l+l*.55,0,Math.PI/4),n.cone("#eef5fa",c*.62,l*.45,4,0,l+l*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,c*.28,l+2,-h*.18),n.glowBox("#ffd58a",c*.34,1.1,.12,-c*.22,l*.55,h/2+.06),n.glowBox("#ffd58a",c*.24,1.1,.12,c*.26,l*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,l+.7,h/2+.05),a&&n.box("#eef5fa",c+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",c=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",l=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(f=>{n.box(a,.85,l,.85,h*6.2,l/2,f*3)})}),n.box(a,14.6,1.1,7.4,0,l+.4,0),n.box(c,l*1.15,.75,.75,-2.4,l+1.2,0),n.box(c,3,1.8,2.4,4.2,l-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,l-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,l-2.8,0),n.box(c,2,.6,1.6,3.6,l-5.3,0),n.box(a,2,.4,2,-5.2,l+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,l+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],c=0;for(let l=0;l<5;l+=1)for(let h=0;h<2;h+=1){let f=a[(c+h+l)%a.length];n.box(f,2.5,2.6,6.2,(h-.5)*2.8,1.3+l*2.62,(l%2===0?0:.7)*(h-.5),l%2===0?0:.18),c+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.42,12,.42,c*2.6,6,l*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.3,12,.3,c*1.4,6,l*1.4,0,0,-c*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let c=0;c<8;c+=1){let l=c/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(l)*1.35,12.8+Math.cos(l)*1.35,2,0,0,-l)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let c=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,c),n.box("#b9c3ca",3.2,.22,.22,0,10.7,c),n.glowSphere("#ff3b30",.24,6,0,11.3,c),a<3&&[-1,1].forEach(l=>{n.box("#4a5560",.07,.07,6.6,l*1.5,10.9,c+3,0,.28),n.box("#c94a34",.9,.55,.9,l*1.5,9.9,c+2.2),n.box("#4a5560",.08,1.2,.08,l*1.5,10.5,c+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let c=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(c)*2.3,17.5,Math.cos(c)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let c=0;c<3;c+=1){let l=-3+c*3,h=11+c%2*2;n.cyl(a,1.5,1.6,h,8,l,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,l,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,l,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let c=0;c<3;c+=1){let l=c*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(l)*3.4,18.2+Math.cos(l)*3.4,.85,0,0,-l)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(c=>{n.box(a,.45,12,.45,c*2.2,6,0,0,0,c*.24),n.box(a,.45,12,.45,c*1,6,0,0,0,-c*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function ny(i,e,t,n){let s=ia(),o=i.width/2+1.35;[-1,1].forEach(l=>{s.box("#2b333d",.75,7,.75,l*o,3.5,0),s.box(e.accent||"#ffb703",.85,.5,.85,l*o,.35,0)}),s.box("#2b333d",o*2+1.2,.85,.7,0,7,0),s.glowBox(e.accent||"#ffb703",o*2-.6,.16,.78,0,6.72,0);let a=s.build(!0),c=Rf(t,Math.min(i.width*.86,10.5),2.1,n);return c.position.set(0,5.45,.38),c.rotation.y=Math.PI,a.add(c),a}function iy(i){let e=new Ft(i.width,1.6);e.rotateX(-Math.PI/2);let t=new qe(e,ey());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function sy(i,e){let t=ia(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function ry(i,e,t,n){let s=ia(),r=e.accent||"#ffb703";[-1,1].forEach(c=>{s.box("#2b333d",.45,6,.45,c*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=Rf(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function oy(){let i=new Map,e=[];function t(o,a){let c=a+"|"+o.uuid,l=i.get(c);return l||(l={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(c,l),e.push(l)),l}function n(o,a,c,l,h){let f=t(o,a),u=l.index?l.toNonIndexed():l.clone();u.applyMatrix4(h);let p=u.attributes.position.array,g=u.attributes.normal?u.attributes.normal.array:new Float32Array(p.length),x=u.attributes.uv?u.attributes.uv.array:new Float32Array(p.length/3*2),m=u.attributes.color?u.attributes.color.array:null,d=p.length/3;f.pos.push(p),f.nor.push(g),f.uv.push(x),f.col.push(m),f.chunks.push({index:c,start:f.vertices,count:d}),f.vertices+=d,u.dispose()}function s(o,a,c){o.updateMatrixWorld(!0),o.traverse(function(l){if(!l.isMesh)return;let h=Array.isArray(l.material)?l.material:[l.material];for(let f=0;f<h.length;f+=1)n(h[f],a,c,l.geometry,l.matrixWorld)}),o.traverse(function(l){l.isMesh&&l.geometry&&l.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let c=e[a],l=new Float32Array(c.vertices*3),h=new Float32Array(c.vertices*3),f=new Float32Array(c.vertices*2),u=new Float32Array(c.vertices*3);u.fill(1);let p=0;for(let m=0;m<c.pos.length;m+=1)l.set(c.pos[m],p*3),h.set(c.nor[m],p*3),f.set(c.uv[m],p*2),c.col[m]&&u.set(c.col[m],p*3),p+=c.pos[m].length/3;let g=new dt;g.setAttribute("position",new et(l,3)),g.setAttribute("normal",new et(h,3)),g.setAttribute("uv",new et(f,2)),g.setAttribute("color",new et(u,3)),g.computeBoundingSphere();let x=new qe(g,c.material);x.userData.cutChunks=c.chunks,o.add(x),c.mesh=x}return e}return{addGroup:s,build:r}}function fl(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function ay(i,e){let t=new At,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(H=>new Ve(H));function o(H,J,V){let $=Math.cos(H.ry),q=Math.sin(H.ry);return{x:H.x+J*$+V*q,z:H.z-J*q+V*$}}sl(i).forEach(function(H,J){for(let V=0;V<3;V+=1)for(let $=0;$<14;$+=1){if(($+V+J)%2===0)continue;let q=o(H,-1.2+V*1.05,-6+$*.92);n.push({x:q.x,y:1.49+V*.42,z:q.z,phase:($*.7+V*1.3+J)%6.28})}[-1,1].forEach(function(V,$){let q=o(H,2.25,V*6.1);s.push({x:q.x,y:2.35,z:q.z,ry:H.ry,phase:(J+$)*1.7})})}),[.18,.38,.58,.78].forEach(function(H,J){let V=J%2===0?1:-1,$=Ko(i,H,V,4.6);for(let W=0;W<5;W+=1){let fe=o($,-1.2+W*.6,W%2*.7);n.push({x:fe.x,y:.02,z:fe.z,phase:(W*1.1+J)%6.28})}let q=o($,1.9,.2);s.push({x:q.x,y:2.35,z:q.z,ry:$.ry,phase:J*1.9})});let a=new He(.26,.5,.26).toNonIndexed(),c=new He(.16,.16,.16).toNonIndexed();c.translate(0,.33,0);let l=a.attributes.position.array,h=c.attributes.position.array,f=a.attributes.normal.array,u=c.attributes.normal.array,p=new Float32Array(l.length+h.length),g=new Float32Array(f.length+u.length);p.set(l,0),p.set(h,l.length),g.set(f,0),g.set(u,f.length);let x=new dt;x.setAttribute("position",new et(p,3)),x.setAttribute("normal",new et(g,3)),x.computeBoundingSphere(),a.dispose(),c.dispose();let m=new de({color:16777215,roughness:.9}),d=new Rn(x,m,n.length),_=new Ct;for(let H=0;H<n.length;H+=1){let J=n[H];_.position.set(J.x,J.y+.25,J.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(H,_.matrix),d.setColorAt(H,r[H%r.length])}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere(),d.userData.lux=!0,t.add(d);let y=new Ft(.9,.55),v=new lt({color:16777215,side:kt,toneMapped:!1}),A=new Rn(y,v,s.length);for(let H=0;H<s.length;H+=1){let J=s[H];_.position.set(J.x,J.y,J.z),_.rotation.set(0,J.ry,0),_.updateMatrix(),A.setMatrixAt(H,_.matrix),A.setColorAt(H,r[(H+2)%r.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.userData.lux=!0,t.add(A);let T=new He(.34,.34,.14),E=new lt({color:16777215,toneMapped:!1}),I=new Rn(T,E,5),b=i.finish,M=Math.cos(b.heading),N=-Math.sin(b.heading),D=Math.sin(b.heading),ee=Math.cos(b.heading);for(let H=0;H<5;H+=1){let J=-3.2+H*1.6;_.position.set(b.x+M*J+D*.46,6.3,b.z+N*J+ee*.46),_.rotation.set(0,b.heading,0),_.updateMatrix(),I.setMatrixAt(H,_.matrix),I.setColorAt(H,new Ve("#3a1111"))}I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),I.computeBoundingSphere(),t.add(I);let P=new Ve("#ff2f3f"),k=new Ve("#4dff88"),X=new Ve("#3a1111"),j=new Ct;function K(H,J){for(let V=0;V<n.length;V+=1){let $=n[V],q=Math.sin(H*2.2+$.phase)*.035;_.position.set($.x,$.y+.25+q,$.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(V,_.matrix)}d.instanceMatrix.needsUpdate=!0;for(let V=0;V<s.length;V+=1){let $=s[V];j.position.set($.x,$.y,$.z),j.rotation.set(0,$.ry+Math.sin(H*1.7+$.phase)*.12,Math.sin(H*3.1+$.phase)*.18),j.updateMatrix(),A.setMatrixAt(V,j.matrix)}if(A.instanceMatrix.needsUpdate=!0,J){let V=Math.max(0,Math.min(5,J.lit|0));for(let $=0;$<5;$+=1)I.setColorAt($,J.green?k:$<V?P:X)}else{let V=H%5,$=V<3?Math.min(5,Math.floor(V/.6)):5;for(let q=0;q<5;q+=1)I.setColorAt(q,q<$?$===5?k:P:X)}I.instanceColor&&(I.instanceColor.needsUpdate=!0)}return{group:t,animate:K}}function Pf(i,e,t){let n=new At,s=$x(i,e,t),r=new de({color:16777215,roughness:.72}),o=sf(i),a=Os(o.length),c=o.map((A,T)=>o[a[T]]),l=new Rn(new He(.36,.14,1.7),r,c.length),h=new Ct,f=rf(e).map(A=>new Ve(A));for(let A=0;A<c.length;A+=1){let T=c[A];h.position.set(T.x,.075,T.z),h.rotation.set(0,T.ry,0),h.scale.set(1,1,1),h.updateMatrix(),l.setMatrixAt(A,h.matrix),l.setColorAt(A,f[T.color])}l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.receiveShadow=!0,l.computeBoundingSphere(),n.add(l);let u=oy(),p=iy(i);u.addGroup(p,"line",null);let g=ny(i,e,s.tex,s.mat);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,u.addGroup(g,"gate",null),af(i).forEach(function(A,T){let E=ry(A,e,s.tex,s.mat);E.position.set(A.x,0,A.z),E.rotation.y=A.ry,u.addGroup(E,"sign",T)}),sl(i).forEach(function(A,T){let E=sy(A,e);E.position.set(A.x,0,A.z),E.rotation.y=A.ry,u.addGroup(E,"stand",T)}),nf(i).forEach(function(A,T){let E=ty(A,i,e);E.position.set(A.x,0,A.z),E.rotation.y=A.ry,A.scale&&A.scale!==1&&E.scale.setScalar(A.scale),u.addGroup(E,"landmark",T)});let x=ay(i,e);n.add(x.group),n.userData.animate=x.animate;let m=u.build(n),d=m.filter(function(A){return A.category==="landmark"}),_=m.filter(function(A){return A.category==="sign"}),y=m.filter(function(A){return A.category==="stand"});function v(A){for(let T=0;T<d.length;T+=1){let E=d[T];fl(E.mesh,E.chunks,A.landmarkCount)}for(let T=0;T<_.length;T+=1){let E=_[T];fl(E.mesh,E.chunks,A.signCount)}for(let T=0;T<y.length;T+=1){let E=y[T];fl(E.mesh,E.chunks,A.standCount)}l.count=Math.max(0,Math.min(c.length,Math.ceil(c.length*A.kerbKeep))),x.group.visible=A.standCount>0}return{group:n,kerbMesh:l,landmarks:d.map(function(A){return A.mesh}),signs:_.map(function(A){return A.mesh}),stands:y.map(function(A){return A.mesh}),applyProfile:v}}var If=900,cy=Math.PI*2;function ly(i,e){return{x:Math.sin(e)*i,z:Math.cos(e)*i}}function Wi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Vs={},Lf=null,sa=null,ra=null;function xl(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Cr(i,e,t){if(i!==Lf){for(let n of Object.keys(Vs)){let s=Vs[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Vs[n]}Lf=i}return Vs[e]||(Vs[e]=xl(t())),Vs[e]}function Ws(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function wi(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function dl(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function oa(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,Ws(e.sunGlow,.95)),o.addColorStop(.3,Ws(e.sunGlow,.5)),o.addColorStop(1,Ws(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function hy(i,e,t){let n=e||qo(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,c=256,l=Wi(r?256:512,r?128:256),h=l.getContext("2d");r&&h.scale(.5,.5);let f=h.createLinearGradient(0,c,0,0);f.addColorStop(0,i.fog),f.addColorStop(.28,i.sky),f.addColorStop(1,i.skyTop),h.fillStyle=f,h.fillRect(0,0,a,c);let u=h.createLinearGradient(0,c,0,c*.42);if(u.addColorStop(0,Ws(n.skyGlow,.85)),u.addColorStop(.3,Ws(n.skyGlow,.26)),u.addColorStop(1,Ws(n.skyGlow,0)),h.fillStyle=u,h.fillRect(0,c*.42,a,c*.58),s==="night"){dl(h,o,a,c),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){dl(h,o,a,c);let g=s==="sunset"?360:120,x=172,m=h.createRadialGradient(g,x,8,g,x,150);m.addColorStop(0,"rgba(255,235,180,0.85)"),m.addColorStop(.35,"rgba(255,170,90,0.35)"),m.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=m,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let d=0;d<6;d+=1)h.fillRect(0,118+d*14,512,5)}else if(s==="rain"){dl(h,o,a,c);let g=wi(23);for(let m=0;m<28;m+=1){let d=g()*512,_=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(d,_,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=wi(41);for(let x=0;x<24;x+=1){let m=g()*512,d=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(m,d,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),oa(h,n,a,c,a*.68,c*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,c*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){oa(h,n,a,c,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=wi(67);for(let m=0;m<9;m+=1){let d=x()*512,_=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(d,_,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){oa(h,n,a,c,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let m=0;m<7;m+=1)h.fillRect(0,128+m*16,512,5);let x=wi(71);for(let m=0;m<12;m+=1){let d=x()*512,_=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(d,_,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){oa(h,n,a,c,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let m=0;m<6;m+=1)h.fillRect(0,138+m*13,512,4+m%2);let x=wi(83);for(let m=0;m<7;m+=1){let d=x()*512,_=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(d,_,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=wi(97);for(let m=0;m<30;m+=1){let d=g()*512,_=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(d,_,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let m=h.createRadialGradient(356,176,6,356,176,146);m.addColorStop(0,"rgba(255,244,214,0.75)"),m.addColorStop(.34,"rgba(255,216,164,0.28)"),m.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=m,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let d=wi(59);for(let _=0;_<12;_+=1){let y=d()*512,v=40+d()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,v,46+d()*70,7+d()*6,0,0,Math.PI*2),h.fill()}}let p=new Kt(l);return p.colorSpace=ct,p}function Df(i,e,t){return Cr(i,t!=null&&t<1?"skyLow":"sky",function(){return hy(i,e,t)})}function uy(i){let e=Wi(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Kt(e);return n.colorSpace=ct,n.wrapS=n.wrapT=yi,n.repeat.set(9,9),n.anisotropy=4,n}function fy(i){return Cr(i,"ground",function(){return uy(i)})}function dy(i,e){let s=Wi(256,512),r=s.getContext("2d"),o=wi(101),a=e||Jo({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let c=r.createLinearGradient(0,0,256,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.35,"rgba(255,255,255,0.08)"),c.addColorStop(.5,"rgba(255,255,255,0.02)"),c.addColorStop(.68,"rgba(255,255,255,0.09)"),c.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=c,r.fillRect(0,0,256,512);for(let u=0;u<12;u+=1){let p=u/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,p,256*.875,2)}let l=a==="wet"?700:1500;for(let u=0;u<l;u+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let u=0;u<512;u+=128)r.fillRect(0,u,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let u=0;u<12;u+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let u=0;u<3;u+=1){let p=30+u*78;r.beginPath(),r.moveTo(p,0);for(let g=0;g<=512;g+=64)r.lineTo(p+Math.sin((g+u*40)*.02)*5,g);r.stroke()}for(let u=0;u<10;u+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let u=0;u<22;u+=1){let p=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(p,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(p-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let u=0;u<16;u+=1){let p=o()*256;r.beginPath(),r.ellipse(p,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let u=0;u<9;u+=1){let p=u*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=p+Math.sin((g+u*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="snow"){let u=r.createLinearGradient(0,0,70,0);u.addColorStop(0,"rgba(244,251,255,0.92)"),u.addColorStop(.45,"rgba(228,242,250,0.55)"),u.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=u,r.fillRect(0,0,70,512);let p=r.createLinearGradient(256,0,186,0);p.addColorStop(0,"rgba(244,251,255,0.92)"),p.addColorStop(.45,"rgba(228,242,250,0.55)"),p.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=p,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let u=o()*12+4;r.fillRect(8,h,9,u),r.fillRect(239,h+20,9,u),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let f=new Kt(s);return f.colorSpace=ct,f.wrapS=hn,f.wrapT=yi,f.anisotropy=8,f}function py(i,e){return Cr(i,"road",function(){return dy(i,e)})}function my(i,e){let t=Wi(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Kt(t);return s.colorSpace=ct,s.wrapS=hn,s.wrapT=yi,s.anisotropy=8,s}function gy(i,e){return Cr(i,"kerb",function(){return my(i,e)})}function Nf(){if(ra)return ra;let i=Wi(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],c=e.createLinearGradient(r-o,0,r+o,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(255,255,255,"+a+")"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Kt(i);return n.colorSpace=ct,n.wrapS=hn,n.wrapT=yi,ra=xl(n),ra}function xy(i){let e=Wi(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Kt(e);return n.colorSpace=ct,n}function yl(i){return Cr(i,"window",function(){return xy(i)})}function Xs(){if(sa)return sa;let i=Wi(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Kt(i);return n.colorSpace=ct,sa=xl(n),sa}function Tr(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),c=[],l=s||0;for(let f=0;f<r;f+=1){let u=i[f],p=u.tz,g=-u.tx;o[f*6]=u.x+p*(l+e),o[f*6+1]=t,o[f*6+2]=u.z+g*(l+e),o[f*6+3]=u.x+p*(l-e),o[f*6+4]=t,o[f*6+5]=u.z+g*(l-e);let x=u.s/n;a[f*4]=0,a[f*4+1]=x,a[f*4+2]=1,a[f*4+3]=x}for(let f=0;f<r;f+=1){let u=(f+1)%r,p=f*2,g=f*2+1,x=u*2,m=u*2+1;c.push(p,g,x,g,m,x)}let h=new dt;return h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(a,2)),h.setIndex(c),h.computeVertexNormals(),h}function Tt(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Xi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Er=null,aa=null,ml=null,pl=4;function yy(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<pl;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/cy+.5)*pl)%pl;n[a].push(s)}return n.filter(function(s){return s.length>0})}function we(i,e,t,n,s,r){return n.length?Uf(i,e,t,n,null,n.map(function(){return null}),s,r):null}function gl(i,e,t,n,s,r,o){return n.length?Uf(i,e,t,n,s,s,r,o):null}function Uf(i,e,t,n,s,r,o,a){let c=yy(n,ml),l=null;for(let h=0;h<c.length;h+=1){let f=c[h],u=a&&Er?Os(f.length):f.map(function(m,d){return d}),p=u.map(function(m){return n[f[m]]}),g=new Rn(e,t,p.length),x=new Ct;for(let m=0;m<p.length;m+=1){let d=p[m];x.position.set(d.x,d.y||0,d.z),x.rotation.set(d.rx||0,d.ry||0,d.rz||0);let _=d.scale||1;x.scale.set(d.sx||_,d.sy||_,d.sz||_),x.updateMatrix(),g.setMatrixAt(m,x.matrix);let y=r[f[u[m]]];y&&g.setColorAt(m,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),aa&&aa.push(g),a&&Er&&Er.push({mesh:g,total:p.length,key:a}),l||(l=g)}return l}function Yi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let l=0;l<e.length;l+=1)r[l*3]=e[l].x,r[l*3+1]=e[l].y,r[l*3+2]=e[l].z;let o=new dt;o.setAttribute("position",new et(r,3));let a=new Ls({map:Xs(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ut,depthWrite:!1,sizeAttenuation:!0}),c=new pr(o,a);return o.computeBoundingSphere(),c.userData.lux=!0,i.add(c),c}function _y(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),c=[],l=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],m=g%2===0?-1:1,d=Tt(x,m,s+1.25),_={x:d.x,y:2.8+g%3*.8,z:d.z,ry:d.ry};(g%2===0?c:l).push(_)}let h=new He(.12,.32,2.4),f=new de({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),u=new de({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),p=i.children.length;we(i,h,f,c,!1),we(i,h,u,l,!1);for(let g=p;g<i.children.length;g+=1)i.children[g].userData.lux=!0;Yi(i,c.concat(l),n.secondary,2.4,.38)}function by(i,e,t){let n=new At,s=i.width/2,r=!!e.wet||Jo(i)==="wet",o=Jo(i),a=t||qo(e),c=new qe(Tr(i.samples,s+2.4,.012,10),new de({color:e.shoulder,roughness:r?.38:.98,metalness:r?.3:.02,side:kt,map:null}));c.receiveShadow=!0,n.add(c);let l=new qe(Tr(i.samples,s,.03,5.5),new de({map:py(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:kt}));l.receiveShadow=!0,n.add(l);let h=new de({map:gy(e,a),roughness:.5,metalness:.05,side:kt});for(let f=-1;f<=1;f+=2){let u=new qe(Tr(i.samples,.28,.046,1.8,f*(s-.3)),h);n.add(u)}if(r){let f=new qe(Tr(i.samples,s*.96,.04,8),new lt({map:Nf(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}));f.userData.lux=!0,n.add(f);let u=new lt({map:Xs(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ut,depthWrite:!1,side:kt}),p=new Ft(1,1);p.rotateX(-Math.PI/2);let g=i.samples.length,x=[];for(let d=0;d<14;d+=1){let _=i.samples[Math.floor(d/14*g)],y=_.tz,v=-_.tx,T=(d%2===0?1:-1)*(s*.35+d*7%3*.8);x.push({x:_.x+y*T,y:.052,z:_.z+v*T,ry:_.heading,sx:2.4+d%3,sz:5+d%4})}let m=n.children.length;we(n,p,u,x,!1,"keep");for(let d=m;d<n.children.length;d+=1)n.children[d].userData.lux=!0}else{let f=new qe(Tr(i.samples,s*.92,.041,7),new lt({map:Nf(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ut,depthWrite:!1}));f.userData.lux=!0,n.add(f)}return n}function xn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let c=-1;c<=1;c+=2)for(let l=0;l<r;l+=1){let h=n[Math.floor(l/r*s)],f=Tt(h,c,t);(c<0?o:a).push(Object.assign(f,{k:l}))}return{left:o,right:a,count:r}}function vy(i,e,t){let n=i.width/2,s=xn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(M=>{M.k%4===0?o.push({x:M.x,y:.4,z:M.z,ry:M.ry}):r.push({x:M.x,y:.4,z:M.z,ry:M.ry})});let a=new He(.55,.8,3.2);we(t,a,new de({color:3422786,roughness:.9}),r,!0,"keep"),we(t,a,new de({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let c=new He(.22,7.2,.22),l=new He(1.5,.26,.6),h=new de({color:2764598,roughness:.8}),f=new de({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),u=new Ft(1,1);u.rotateX(-Math.PI/2);let p=new lt({map:Xs(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ut,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],m=[],d=[];for(let M=0;M<g;M+=1){let N=M%2===0?-1:1,D=i.samples[Math.floor(M/g*i.samples.length)],ee=Tt(D,N,n+2.3);x.push({x:ee.x,y:3.6,z:ee.z,ry:ee.ry}),m.push({x:ee.x,y:7.35,z:ee.z,ry:ee.ry}),d.push({x:ee.x,y:.05,z:ee.z,ry:0,scale:15})}we(t,c,h,x,!1,"lampKeep"),we(t,l,f,m,!1,"lampKeep"),we(t,u,p,d,!1,"lampKeep"),Yi(t,m.map(M=>({x:M.x,y:M.y-.2,z:M.z})),e.windowColor,3.4,.6);let _=yl(e),y=new de({color:790551,roughness:.95}),v=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],A=v.map(M=>new de({color:M,roughness:.85,emissive:16777215,emissiveMap:_,emissiveIntensity:1.25})),T=v.map(()=>[]),E=[],I=Math.max(14,Math.round(i.length/17));for(let M=0;M<I;M+=1){let N=i.samples[Math.floor(M/I*i.samples.length)],D=Xi(i,N),ee=n+14+M*7%12,P=8+M*5%6,k=8+M*3%5,X=10+M*13%19,j=N.x+D.x*ee,K=N.z+D.z*ee,H=N.heading+(M%3-1)*.14;T[M%v.length].push({x:j,y:X/2,z:K,ry:H,sx:P,sy:X,sz:k}),E.push({x:j,y:X+.16,z:K,ry:H,sx:P+.5,sy:.32,sz:k+.5})}let b=new He(1,1,1);for(let M=0;M<T.length;M+=1)we(t,b,A[M],T[M],!1,"keep");we(t,b,y,E,!1,"keep")}function My(i,e,t){let n=i.width/2,s=xn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(d=>{d.k%2===0?r.push({x:d.x,y:.35,z:d.z,ry:d.ry}):o.push({x:d.x,y:.35,z:d.z,ry:d.ry})});let a=new He(.35,.7,2.6);we(t,a,new de({color:15789540,roughness:.65}),r,!0,"keep"),we(t,a,new de({color:14173746,roughness:.65}),o,!0,"keep");let c=[],l=Math.max(16,Math.round(i.length/13));for(let d=0;d<l;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/l*i.samples.length)],v=Tt(y,_,n+6+d*11%16),A=1.2+d*7%18/10;c.push({x:v.x,y:A*.35,z:v.z,ry:d*1.7,scale:A})}we(t,new On(1,0),new de({color:8022616,roughness:1}),c,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),f=[],u=[];for(let d=0;d<h;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/h*i.samples.length)],v=Tt(y,_,n+4+d*7%10),A=.8+d*5%7/10;f.push({x:v.x,y:2.3*A,z:v.z,ry:d*.7,rz:(d%5-2)*.04,scale:A}),u.push({x:v.x+(d%3-1)*.2,y:5.1*A,z:v.z,ry:d*.9,scale:A})}we(t,new yt(.16,.28,4.8,6),new de({color:7031344,roughness:.95}),f,!1,"keep");let p=new de({color:3111492,roughness:.9});we(t,new Bt(1.7,1.2,6),p,u,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],m=[];for(let d=0;d<g;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/g*i.samples.length)],v=Tt(y,_,n+2.2);x.push({x:v.x,y:3.3,z:v.z,ry:v.ry}),m.push({x:v.x,y:6.75,z:v.z,ry:v.ry})}we(t,new yt(.1,.14,6.6,6),new de({color:4931640,roughness:.7}),x,!1,"lampKeep"),we(t,new He(1.1,.24,.5),new de({color:16769704,emissive:16766346,emissiveIntensity:1.8}),m,!1,"lampKeep")}function Sy(i,e,t){let n=i.width/2,s=xn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),we(t,new He(.2,1.3,.2),new de({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new Bt(1.15,4.6,6),a=new de({color:16777215,roughness:.95}),c=Math.max(30,Math.round(i.length/3.2)),l=Os(c),h=[],f=[],u=[new Ve("#1f4a36"),new Ve("#2a5d42"),new Ve("#1b4030")];for(let y=0;y<l.length;y+=1){let v=l[y],A=v%2===0?-1:1,T=i.samples[Math.floor(v/c*i.samples.length)],E=Tt(T,A,n+4.5+v*13%20),I=.75+v*7%10/10;h.push({x:E.x,y:2.2*I,z:E.z,ry:v*.9,scale:I}),f.push(u[v%u.length])}h.length&&gl(t,o,a,h,f,!1,"keep");let p=[];for(let y=0;y<28;y+=1){let v=y%2===0?1:-1,A=i.samples[Math.floor(y/28*i.samples.length)],T=Tt(A,v,n+5+y*17%18),E=.8+y*5%14/10;p.push({x:T.x,y:E*.3,z:T.z,ry:y*1.3,scale:E})}we(t,new On(1,0),new de({color:7766667,roughness:1}),p,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],m=[];for(let y=0;y<g;y+=1){let v=y%2===0?-1:1,A=i.samples[Math.floor(y/g*i.samples.length)],T=Tt(A,v,n+2.1);x.push({x:T.x,y:2.9,z:T.z,ry:T.ry}),m.push({x:T.x,y:5.85,z:T.z,ry:T.ry})}we(t,new yt(.1,.14,5.8,6),new de({color:4936796,roughness:.7}),x,!1,"lampKeep"),we(t,new He(.8,.26,.5),new de({color:16774358,emissive:16769704,emissiveIntensity:2}),m,!1,"lampKeep");let d=new Bt(52,70,6),_=[];for(let y=0;y<9;y+=1){let v=y/9*Math.PI*2+.3,A=190+y%3*28,T=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(v)*A,y:30*T,z:i.bounds.cz+Math.cos(v)*A,ry:0,sx:.8+y%2*.4,sy:T,sz:.8+(y+1)%2*.4})}we(t,d,new de({color:10467273,roughness:1}),_,!1)}function kf(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new He(2.5,2.6,6.2);a.translate(0,1.3,0);let c=xn(i,10,n+.9),l=c.left.concat(c.right).map(D=>({x:D.x,y:.45,z:D.z,ry:D.ry}));we(t,new He(.5,.9,2.6),new de({color:3357507,roughness:.8,metalness:.2}),l,!0,"keep");let h=s.map(()=>[]),f=Math.max(14,Math.round(i.length/12));for(let D=-1;D<=1;D+=2)for(let ee=0;ee<f;ee+=1){let P=r[Math.floor(ee/f*o)],k=Tt(P,D,n+3.4),X=h[(ee+(D>0?2:0))%h.length];X.push({x:k.x,y:0,z:k.z,ry:k.ry+(ee%2*.18-.09)}),ee%4===1&&X.push({x:k.x,y:2.6,z:k.z,ry:k.ry+.12})}for(let D=0;D<s.length;D+=1)h[D].length&&we(t,a,new de({color:s[D],roughness:.75,metalness:.2}),h[D],!0,"keep");let u=e.buildingColors||["#2a3138","#343c44","#222930"],p=new He(1,1,1),g=new de({color:1317150,roughness:.9}),x=u.map(()=>[]),m=[],d=Math.max(6,Math.round(i.length/55));for(let D=0;D<d;D+=1){let ee=r[Math.floor((D+.4)/d*o)],P=Xi(i,ee),k=n+20+D*7%9,X=12+D%3*3,j=8+D%2*3,K=5+D%3*2,H=ee.x+P.x*k,J=ee.z+P.z*k,V=ee.heading+(D%3-1)*.1;x[D%u.length].push({x:H,y:K/2,z:J,ry:V,sx:X,sy:K,sz:j}),m.push({x:H,y:K+.22,z:J,ry:V,sx:X+.5,sy:.44,sz:j+.5})}for(let D=0;D<x.length;D+=1)we(t,p,new de({color:u[D],roughness:.85,metalness:.15}),x[D],!1,"keep");we(t,p,g,m,!1,"keep");let _=new de({color:2763565,roughness:.85}),y=new de({color:16765578,emissive:16757575,emissiveIntensity:2.2}),v=new He(.24,8,.24),A=new He(1.4,.28,.7),T=new Ft(1,1);T.rotateX(-Math.PI/2);let E=new lt({map:Xs(),color:16757575,transparent:!0,opacity:.18,blending:Ut,depthWrite:!1}),I=[],b=[],M=[],N=Math.max(5,Math.round(i.length/62));for(let D=0;D<N;D+=1){let ee=D%2===0?-1:1,P=r[Math.floor(D/N*o)],k=Tt(P,ee,n+2.2);I.push({x:k.x,y:4,z:k.z,ry:k.ry}),b.push({x:k.x,y:8.15,z:k.z,ry:k.ry}),M.push({x:k.x,y:.05,z:k.z,ry:0,scale:15})}we(t,v,_,I,!1,"lampKeep"),we(t,A,y,b,!1,"lampKeep"),we(t,T,E,M,!1,"lampKeep"),Yi(t,b.map(D=>({x:D.x,y:D.y-.15,z:D.z})),"#ffb347",3.2,.55)}function wy(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,c=n.maxZ+s,l=t.height||26,h=t.count||320,f=new Float32Array(h*3);for(let x=0;x<h;x+=1)f[x*3]=r+Math.random()*(o-r),f[x*3+1]=Math.random()*l,f[x*3+2]=a+Math.random()*(c-a);let u=new dt;u.setAttribute("position",new et(f,3));let p=new Ls({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new pr(u,p);u.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:c,height:l,speed:t.speed,driftX:t.driftX||0}}function Ay(i,e,t){let n=i.width/2,s=xn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(I=>{r.push({x:I.x,y:.55,z:I.z,ry:I.ry}),I.k%3===0&&o.push({x:I.x,y:1.12,z:I.z,ry:I.ry})}),we(t,new He(.28,1.1,2.8),new de({color:7031350,roughness:.9}),r,!0,"keep"),we(t,new He(.3,.16,.5),new de({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new yt(.3,.38,3.6,6),c=new yt(.16,.18,1.5,6),l=new de({color:4156228,roughness:.9}),h=[],f=[],u=Math.max(18,Math.round(i.length/14));for(let I=0;I<u;I+=1){let b=I%2===0?-1:1,M=i.samples[Math.floor(I/u*i.samples.length)],N=Tt(M,b,n+4+I*11%18),D=.8+I*7%10/10;h.push({x:N.x,y:1.8*D,z:N.z,ry:I*1.1,scale:D}),f.push({x:N.x+b*.42*D,y:2.3*D,z:N.z,ry:0,scale:D}),I%3===0&&f.push({x:N.x-b*.38*D,y:2.7*D,z:N.z+.2,ry:0,scale:D})}we(t,a,l,h,!0,"keep"),we(t,c,l,f,!0,"keep");let p=[],g=Math.max(20,Math.round(i.length/11));for(let I=0;I<g;I+=1){let b=I%2===0?1:-1,M=i.samples[Math.floor(I/g*i.samples.length)],N=Tt(M,b,n+7+I*17%22),D=1.1+I*5%16/10;p.push({x:N.x,y:D*.4,z:N.z,ry:I*1.4,scale:D})}we(t,new On(1,0),new de({color:11034426,roughness:1}),p,!0,"keep");let x=new de({color:9063480,roughness:1}),m=new yt(18,26,34,7),d=[];for(let I=0;I<7;I+=1){let b=I/7*Math.PI*2+.4,M=190+I%3*30,N=.6+I%3*.25;d.push({x:i.bounds.cx+Math.sin(b)*M,y:16*N,z:i.bounds.cz+Math.cos(b)*M,ry:0,sx:.8+I%2*.4,sy:N,sz:.8+(I+1)%2*.4})}we(t,m,x,d,!1);let _=new de({color:3813163,roughness:.8}),y=new de({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),v=Math.max(4,Math.round(i.length/110)),A=[],T=[];for(let I=0;I<v;I+=1){let b=i.samples[Math.floor((I+.5)/v*i.samples.length)],M=Tt(b,I%2===0?-1:1,n+3.2);A.push({x:M.x,y:2.7,z:M.z,ry:M.ry}),T.push({x:M.x,y:5.1,z:M.z,ry:M.ry})}we(t,new He(.22,5.4,.22),_,A,!1,"keep"),we(t,new He(3.2,1.3,.14),y,T,!1,"keep");let E=new qe(new Ds(24,24),new lt({color:16761466,fog:!1}));E.position.set(i.bounds.cx-130,42,i.bounds.cz-150),E.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(E)}function Ty(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=xn(i,10,n+.9),c=[],l=[];a.left.concat(a.right).forEach(W=>{W.k%3===0?l.push({x:W.x,y:.45,z:W.z,ry:W.ry}):c.push({x:W.x,y:.45,z:W.z,ry:W.ry})});let h=new He(.4,.9,2.4);we(t,h,new de({color:2569021,roughness:.6,metalness:.3}),c,!0,"keep"),we(t,h,new de({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),l,!0,"keep");let f=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],u=new He(2.5,2.6,6.2);u.translate(0,1.3,0);let p=f.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let W=-1;W<=1;W+=2)for(let fe=0;fe<g;fe+=1){let ve=s[Math.floor(fe/g*r)],he=Tt(ve,W,n+3.6),Ie=p[(fe+(W>0?2:0))%p.length];Ie.push({x:he.x,y:0,z:he.z,ry:he.ry+(fe%2*.16-.08)}),fe%5===2&&Ie.push({x:he.x,y:2.6,z:he.z,ry:he.ry+.1})}for(let W=0;W<f.length;W+=1)p[W].length&&we(t,u,new de({color:f[W],roughness:.45,metalness:.35}),p[W],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],m=new He(1,1,1),d=new de({color:1120801,roughness:.9}),_=x.map(()=>[]),y=[],v=Math.max(6,Math.round(i.length/55));for(let W=0;W<v;W+=1){let fe=s[Math.floor((W+.4)/v*r)],ve=Xi(i,fe),he=n+20+W*7%9,Ie=12+W%3*3,Ue=8+W%2*3,Ne=5+W%3*2,Be=fe.x+ve.x*he,L=fe.z+ve.z*he,pe=fe.heading+(W%3-1)*.1;_[W%x.length].push({x:Be,y:Ne/2,z:L,ry:pe,sx:Ie,sy:Ne,sz:Ue}),y.push({x:Be,y:Ne+.24,z:L,ry:pe,sx:Ie+.6,sy:.48,sz:Ue+.6})}for(let W=0;W<_.length;W+=1)we(t,m,new de({color:x[W],roughness:.75,metalness:.15}),_[W],!1,"keep");we(t,m,d,y,!1,"keep");let A=i.bounds,T=new de({color:531240,roughness:.12,metalness:.78}),E=new Ft(160,Math.max(220,A.maxZ-A.minZ+220));E.rotateX(-Math.PI/2),[-1,1].forEach(W=>{let fe=new qe(E,T);fe.position.set(W<0?A.minX-84:A.maxX+84,.008,A.cz),t.add(fe)});let I=new Ft(1,1);I.rotateX(-Math.PI/2);let b=new lt({color:o,transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}),M=[];for(let W=0;W<16;W+=1){let fe=W%2===0?-1:1,ve=A.minZ+W*37%Math.max(1,A.maxZ-A.minZ),he=fe<0?A.minX-84+(W%5*18-36):A.maxX+84+(W%5*18-36);M.push({x:he,y:.02,z:ve,ry:0,sx:2.2,sz:26})}we(t,I,b,M,!1,"keep");let N=new He(.24,8.4,.24),D=new He(1.5,.28,.72),ee=new de({color:2765627,roughness:.7,metalness:.4}),P=new de({color:o,emissive:o,emissiveIntensity:2.6}),k=Xs(),X=new Ft(1,1);X.rotateX(-Math.PI/2);let j=new lt({map:k,color:o,transparent:!0,opacity:.26,blending:Ut,depthWrite:!1}),K=new lt({map:k,color:o,transparent:!0,opacity:.35,blending:Ut,depthWrite:!1}),H=Math.max(6,Math.round(i.length/40)),J=[],V=[],$=[],q=[];for(let W=0;W<H;W+=1){let fe=W%2===0?-1:1,ve=s[Math.floor(W/H*r)],he=Tt(ve,fe,n+2.3);J.push({x:he.x,y:4.2,z:he.z,ry:he.ry}),V.push({x:he.x,y:8.55,z:he.z,ry:he.ry}),$.push({x:he.x,y:.06,z:he.z,ry:0,scale:16}),q.push({x:ve.x,y:.062,z:ve.z,ry:ve.heading,sx:2.6,sz:16})}we(t,N,ee,J,!1,"lampKeep"),we(t,D,P,V,!1,"lampKeep"),we(t,X,j,$,!1,"lampKeep"),we(t,X,K,q,!1,"lampKeep"),Yi(t,V.map(W=>({x:W.x,y:W.y-.2,z:W.z})),o,3.6,.65)}function Ey(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=xn(i,8,n+1.5);a.left.concat(a.right).forEach((y,v)=>{let A=1.4+v*7%10/10;o.push({x:y.x,y:.35*A,z:y.z,ry:v*1.1,scale:A})}),we(t,new Bo(1,1),new de({color:15397624,roughness:.95}),o,!0,"keep");let c=xn(i,14,n+1.1),l=c.left.concat(c.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));we(t,new He(.16,3,.16),new de({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),l,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),f=Os(h),u=[],p=[],g=[],x=[new Ve("#1c4034"),new Ve("#245244"),new Ve("#18362c")];for(let y=0;y<f.length;y+=1){let v=f[y],A=v%2===0?-1:1,T=s[Math.floor(v/h*r)],E=Tt(T,A,n+5+v*13%22),I=.75+v*7%10/10;u.push({x:E.x,y:2.3*I,z:E.z,ry:v*.9,scale:I}),p.push({x:E.x,y:3.7*I,z:E.z,ry:v*.9,scale:I}),g.push(x[v%x.length])}if(u.length){let y=new Bt(1.15,4.8,7),v=new de({color:16777215,roughness:.95}),A=new Bt(.78,2.4,7),T=new de({color:15923452,roughness:.9});gl(t,y,v,u,g,!1,"keep"),gl(t,A,T,p,p.map(function(){return null}),!1,"keep")}let m=[];for(let y=0;y<26;y+=1){let v=y%2===0?1:-1,A=s[Math.floor(y/26*r)],T=Tt(A,v,n+6+y*17%20),E=.8+y*5%14/10;m.push({x:T.x,y:E*.3,z:T.z,ry:y*1.3,scale:E})}we(t,new On(1,0),new de({color:10465987,roughness:1}),m,!0,"keep");let d=new Bt(50,76,6),_=[];for(let y=0;y<8;y+=1){let v=y/8*Math.PI*2+.2,A=190+y%3*26,T=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(v)*A,y:32*T,z:i.bounds.cz+Math.cos(v)*A,ry:0,sx:.8+y%2*.4,sy:T,sz:.8+(y+1)%2*.4})}we(t,d,new de({color:15003382,roughness:1}),_,!1)}function Cy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=xn(i,8,n+.9),c=[],l=[];a.left.concat(a.right).forEach(V=>{c.push({x:V.x,y:.55,z:V.z,ry:V.ry}),V.k%3===0&&l.push({x:V.x,y:.15,z:V.z,ry:V.ry})}),we(t,new He(.3,.55,2.2),new de({color:9279910,roughness:.35,metalness:.65}),c,!0,"keep"),we(t,new He(.3,.18,.6),new de({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),l,!1,"keep");let h=new He(.24,9,.24),f=new He(1.8,.28,.7),u=new de({color:2830908,roughness:.7,metalness:.4}),p=new de({color:o,emissive:o,emissiveIntensity:2.8}),g=Xs(),x=new Ft(1,1);x.rotateX(-Math.PI/2);let m=new lt({map:g,color:o,transparent:!0,opacity:.2,blending:Ut,depthWrite:!1}),d=Math.max(8,Math.round(i.length/38)),_=[],y=[],v=[];for(let V=0;V<d;V+=1){let $=V%2===0?-1:1,q=s[Math.floor(V/d*r)],W=Tt(q,$,n+2.4);_.push({x:W.x,y:4.5,z:W.z,ry:W.ry}),y.push({x:W.x,y:9.15,z:W.z,ry:W.ry}),v.push({x:W.x,y:.055,z:W.z,ry:0,scale:19})}we(t,h,u,_,!1,"lampKeep"),we(t,f,p,y,!1,"lampKeep"),we(t,x,m,v,!1,"lampKeep"),Yi(t,y.map(V=>({x:V.x,y:V.y-.2,z:V.z})),o,3.8,.65);let A=new de({color:4871523,roughness:.55,metalness:.5}),T=new de({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),E=new de({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),I=Math.max(3,Math.round(i.length/170)),b=[],M=[],N=[],D=[];for(let V=0;V<I;V+=1){let $=s[Math.floor((V+.5)/I*r)],q=Math.sin($.heading),W=Math.cos($.heading),fe=Math.cos($.heading),ve=-Math.sin($.heading);[-1,1].forEach(he=>{b.push({x:$.x+fe*he*(n+1.2),y:4.1,z:$.z+ve*he*(n+1.2),ry:$.heading})}),M.push({x:$.x,y:8,z:$.z,ry:$.heading}),N.push({x:$.x,y:6.4,z:$.z,ry:$.heading}),D.push({x:$.x+q*.02,y:5.55,z:$.z+W*.02,ry:$.heading})}we(t,new He(.45,8.2,.45),A,b,!1,"keep"),we(t,new He(i.width+3.2,.7,.7),A,M,!1,"keep"),we(t,new He(6.2,2.1,.18),T,N,!1,"keep"),we(t,new He(5.4,.16,.22),E,D,!1,"keep");let ee=yl(e),P=new de({color:527122,roughness:.95}),k=e.buildingColors||["#101626","#151b2a","#0b101d"],X=k.map(V=>new de({color:V,roughness:.85,emissive:16777215,emissiveMap:ee,emissiveIntensity:1.35})),j=new He(1,1,1),K=k.map(()=>[]),H=[],J=Math.max(18,Math.round(i.length/19));for(let V=0;V<J;V+=1){let $=s[Math.floor(V/J*r)],q=Xi(i,$),W=n+22+V*11%18,fe=9+V*5%7,ve=9+V*3%6,he=16+V*13%28,Ie=$.x+q.x*W,Ue=$.z+q.z*W,Ne=$.heading+(V%3-1)*.12;K[V%k.length].push({x:Ie,y:he/2,z:Ue,ry:Ne,sx:fe,sy:he,sz:ve}),H.push({x:Ie,y:he+.2,z:Ue,ry:Ne,sx:fe+.6,sy:.4,sz:ve+.6})}for(let V=0;V<K.length;V+=1)we(t,j,X[V],K[V],!1,"keep");we(t,j,P,H,!1,"keep")}function Ry(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=xn(i,8.5,n+.9),a=o.left.concat(o.right).map(b=>({x:b.x,y:.38,z:b.z,ry:b.ry}));we(t,new He(.55,.76,1.8),new de({color:10127984,roughness:.95}),a,!0,"keep");let c=yl(e),l=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=l.map(b=>new de({color:b,roughness:.9,emissive:16777215,emissiveMap:c,emissiveIntensity:.75})),f=l.map(()=>[]),u=[],p=Math.max(14,Math.round(i.length/12)),g=new He(1,1,1);for(let b=0;b<p;b+=1){let M=s[Math.floor(b/p*r)],N=Xi(i,M),D=n+9+b*5%7,ee=7+b*5%5,P=7+b*3%4,k=8+b*11%13,X=M.x+N.x*D,j=M.z+N.z*D,K=M.heading+(b%3-1)*.08;f[b%l.length].push({x:X,y:k/2,z:j,ry:K,sx:ee,sy:k,sz:P}),u.push({x:X,y:k+.15+k*.14,z:j,ry:K+Math.PI/4,sx:ee*.78,sy:k*.32,sz:P*.78})}for(let b=0;b<f.length;b+=1)we(t,g,h[b],f[b],!1,"keep");we(t,new Bt(1,1,4),new de({color:7028528,roughness:.95}),u,!1,"keep");let x=[],m=[],d=Math.max(8,Math.round(i.length/26));for(let b=0;b<d;b+=1){let M=b%2===0?-1:1,N=s[Math.floor(b/d*r)],D=Tt(N,M,n+5.2+b%3*1.1),ee=2.4+b%3*.5;x.push({x:D.x,y:ee*.42,z:D.z,ry:0,sx:1,sy:ee*.85,sz:1}),m.push({x:D.x,y:ee+1,z:D.z,ry:b*.7,sx:2.1,sy:3.2,sz:2.1})}we(t,new yt(.18,.26,1,5),new de({color:5980464,roughness:.95}),x,!1,"keep"),we(t,new Bt(1,1,6),new de({color:5208634,roughness:.95}),m,!1,"keep");let _=new He(.18,4.8,.18),y=new He(1,.24,.5),v=new de({color:3090982,roughness:.8}),A=new de({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),T=Math.max(6,Math.round(i.length/46)),E=[],I=[];for(let b=0;b<T;b+=1){let M=b%2===0?-1:1,N=s[Math.floor(b/T*r)],D=Tt(N,M,n+2.1);E.push({x:D.x,y:2.4,z:D.z,ry:D.ry}),I.push({x:D.x,y:4.85,z:D.z,ry:D.ry})}we(t,_,v,E,!1,"lampKeep"),we(t,y,A,I,!1,"lampKeep"),Yi(t,I.map(b=>({x:b.x,y:b.y-.15,z:b.z})),e.windowColor,2.4,.45)}function Py(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=xn(i,9,n+1),a=[],c=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.55,z:d.z,ry:d.ry}),d.k%2===0&&c.push({x:d.x,y:.72,z:d.z,ry:d.ry})}),we(t,new He(.2,1.1,.2),new de({color:8018490,roughness:.95}),a,!0,"keep"),we(t,new He(.14,.18,3.6),new de({color:9070660,roughness:.95}),c,!1,"keep");let l=[],h=[],f=Math.max(14,Math.round(i.length/21));for(let d=0;d<f;d+=1){let _=d%2===0?-1:1,y=s[Math.floor(d/f*r)],v=Tt(y,_,n+8+d*7%16),A=3.2+d%4*.8;l.push({x:v.x,y:A*.4,z:v.z,ry:0,sx:1,sy:A*.8,sz:1}),h.push({x:v.x,y:A+1.7,z:v.z,ry:d*.6,sx:2.7,sy:4.6,sz:2.7})}we(t,new yt(.24,.34,1,5),new de({color:5915184,roughness:.95}),l,!1,"keep"),we(t,new Bt(1,1,6),new de({color:4157496,roughness:.95}),h,!1,"keep");let u=new Bt(1,1,7),p=[];for(let d=0;d<12;d+=1){let _=d/12*Math.PI*2+.2,y=245+d%3*34;p.push({x:i.bounds.cx+Math.sin(_)*y,y:0,z:i.bounds.cz+Math.cos(_)*y,ry:0,sx:70+d%4*18,sy:24+d%5*9,sz:70+(d+1)%4*18})}we(t,u,new de({color:7182946,roughness:1}),p,!1);let g=[],x=[],m=7;for(let d=0;d<m;d+=1){let _=s[Math.floor((d+.5)/m*r)],y=Xi(i,_),v=n+26+d*11%22,A=6+d%3*2,T=8+d%2*3,E=4.2+d%3,I=_.x+y.x*v,b=_.z+y.z*v;g.push({x:I,y:E/2,z:b,ry:_.heading,sx:A,sy:E,sz:T}),x.push({x:I,y:E+1.2,z:b,ry:_.heading+Math.PI/4,sx:A*.78,sy:2.4,sz:T*.78})}we(t,new He(1,1,1),new de({color:10701370,roughness:.95}),g,!1,"keep"),we(t,new Bt(1,1,4),new de({color:4865332,roughness:.95}),x,!1,"keep")}function Iy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=xn(i,10,n+1),a=[];o.left.concat(o.right).forEach(p=>{a.push({x:p.x,y:.65,z:p.z,ry:p.ry})}),we(t,new He(.3,1.3,.3),new de({color:8013096,roughness:.95}),a,!0,"keep");let c=[],l=Math.max(18,Math.round(i.length/20));for(let p=0;p<l;p+=1){let g=p%2===0?-1:1,x=s[Math.floor(p/l*r)],m=Tt(x,g,n+7+p*7%14),d=1.2+p%4*.55;c.push({x:m.x,y:d*.7,z:m.z,ry:p*.7,sx:d,sy:d*1.1,sz:d*.9})}we(t,new On(1,0),new de({color:11033654,roughness:1}),c,!1,"keep");let h=[],f=Math.max(14,Math.round(i.length/26));for(let p=0;p<f;p+=1){let g=p%2===0?1:-1,x=s[Math.floor((p+.5)/f*r)],m=Tt(x,g,n+4+p*5%9);h.push({x:m.x,y:.55,z:m.z,ry:p*.9,sx:1.3,sy:1,sz:1.3})}we(t,new On(1,0),new de({color:7305794,roughness:1}),h,!1);let u=[];for(let p=0;p<12;p+=1){let g=p/12*Math.PI*2+.35,x=225+p%3*32;u.push({x:i.bounds.cx+Math.sin(g)*x,y:16+p%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:p*.5,sx:36+p%4*12,sy:38+p%5*10,sz:32+(p+1)%4*10})}we(t,new yt(.8,1,1,6),new de({color:10245684,roughness:1}),u,!1)}function Ly(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=xn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),we(t,new He(.7,.9,2.4),new de({color:10131082,roughness:.95}),a,!0,"keep");let c=[],l=Math.max(18,Math.round(i.length/22));for(let x=0;x<l;x+=1){let m=x%2===0?-1:1,d=s[Math.floor(x/l*r)],_=Tt(d,m,n+6+x*9%16),y=1.3+x%5*.5;c.push({x:_.x,y:y*.55,z:_.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}we(t,new On(1,0),new de({color:7433830,roughness:1}),c,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let m=x/10*Math.PI*2+.15,d=58+x%3*22,_=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(m)*d,y:_*.32,z:i.bounds.cz+Math.cos(m)*d,ry:x,sx:_,sy:_*.65,sz:_})}we(t,new Bt(1,1,7),new de({color:9407360,roughness:1}),h,!1);let f=[];for(let x=0;x<12;x+=1){let m=x/12*Math.PI*2+.4,d=230+x%3*34;f.push({x:i.bounds.cx+Math.sin(m)*d,y:12+x%3*5,z:i.bounds.cz+Math.cos(m)*d,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}we(t,new yt(.76,1,1,7),new de({color:8420466,roughness:1}),f,!1);let u=[],p=[],g=8;for(let x=0;x<g;x+=1){let m=s[Math.floor((x+.5)/g*r)],d=Xi(i,m),_=n+5,y=m.x+d.x*_,v=m.z+d.z*_;u.push({x:y,y:4.5,z:v,ry:m.heading}),p.push({x:y,y:9.2,z:v,ry:m.heading})}we(t,new yt(.16,.24,9,5),new de({color:5065541,roughness:.7,metalness:.3}),u,!1),we(t,new He(1.8,.45,.7),new de({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),p,!1),Yi(t,p.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function Dy(i,e,t,n,s){e.props==="city"?vy(i,e,t):e.props==="coast"?My(i,e,t):e.props==="mountain"?Sy(i,e,t):e.props==="dock"?kf(i,e,t):e.props==="desert"?Ay(i,e,t):e.props==="harbor"?Ty(i,e,t):e.props==="snow"?Ey(i,e,t):e.props==="motorway"?Cy(i,e,t):e.props==="oldtown"?Ry(i,e,t):e.props==="valley"?Py(i,e,t):e.props==="canyon"?Iy(i,e,t):e.props==="quarry"?Ly(i,e,t):kf(i,e,t),_y(t,i,e,n);let r=uf(i,s);r&&wy(t,i,r)}function Ny(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function Ff(i){let e=new Fi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=Jc(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ct,e.toneMapping=Mr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=Vc;let s=new Ps;s.background=new Ve(Fs.night),s.fog=new dr("#0c1426",110,240);let r=new qe(new Bi(500,32,16),new lt({color:659219,side:nn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new jt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new ks(13229292,1316634,1.05);s.add(a);let c=new Mi(16773328,2.4);c.position.set(38,62,26),c.castShadow=!0;let l=new Mi(10475775,.5);l.position.set(-38,42,-26),s.add(l);let h=t?1024:2048;c.shadow.mapSize.set(h,h),c.shadow.camera.near=1,c.shadow.camera.far=280,c.shadow.camera.left=-64,c.shadow.camera.right=64,c.shadow.camera.top=64,c.shadow.camera.bottom=-64,c.shadow.bias=-6e-4,c.shadow.normalBias=.022,c.shadow.radius=2.4,c.shadow.camera.updateProjectionMatrix(),s.add(c);let f=new Ct;s.add(f),c.target=f;let u=new z(38,62,26),p=NaN,g=NaN;function x(w,O){w===p&&O===g||(p=w,g=O,f.position.set(w,0,O),c.position.set(w+u.x,u.y,O+u.z),f.updateMatrixWorld(),c.updateMatrixWorld())}let m=new de({color:2830131,roughness:.96,metalness:.02}),d=new qe(new Ft(If,If),m);d.rotation.x=-Math.PI/2,d.receiveShadow=!0,s.add(d);let _=null,y=null,v=null,A=0,T=null,E=null,I=0,b=!1,M=.5,N=[],D=null,ee=0,P=il(0),k=[],X=null,j=null,K=1;function H(){let w=!b&&I<1;y&&y.traverse(function(O){O.userData&&O.userData.lux&&(O.visible=w)}),l.intensity=w?M:0}let J=new At,V=mf();for(let w=0;w<V.length;w+=1){let O=V[w],U=vf(jo[O.styleIndex]),G=ly(O.radius,O.angle);U.position.set(G.x,0,G.z),U.rotation.y=O.angle+Math.PI/2+(w%2===0?.12:-.14),J.add(U)}s.add(J);function $(){P=il(ee);for(let w=0;w<N.length;w+=1){let O=N[w],U=P[O.key]!=null?P[O.key]:P.keep;O.mesh.count=nl(O.total,U)}if(D&&D.applyProfile(P),v){let w=v.points.geometry.attributes.position.count;v.points.geometry.setDrawRange(0,nl(w,P.weatherKeep))}}function q(w,O){if(!w||!w.theme)return;let U=ff(w,O),G=qo(U);v=null,T=null,E=null,N=[],D=null,k=[],X=U,j=G,K=1,y&&(s.remove(y),Ny(y)),r.material.map=Df(U,G,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Ve(U.sky),s.fog=new dr(U.fog,U.fogNear,U.fogFar),e.toneMappingExposure=G.exposure,a.color.set(U.hemiSky),a.groundColor.set(U.hemiGround),a.intensity=U.hemiInt,c.color.set(U.sunColor),c.intensity=U.sunInt,u.set(U.sunPos[0],U.sunPos[1],U.sunPos[2]),p=NaN,g=NaN,x(w.start?w.start.x:w.bounds.cx,w.start?w.start.z:w.bounds.cz),M=G.fill,l.color.set(G.secondary),l.intensity=M,l.position.set(-U.sunPos[0],42,-U.sunPos[2]),_=fy(U),m.map=_,m.color.set("#ffffff"),m.needsUpdate=!0,y=new At,y.userData={},y.add(by(w,U,G)),Er=N,aa=k,ml=w.bounds,Dy(w,U,y,G,O),Er=null,D=Pf(w,U,O),y.add(D.group),T=D.group.userData.animate||null,aa=null,ml=null,D.group.traverse(function(re){!re.isMesh&&!re.isPoints||(re.isInstancedMesh?re.boundingSphere||re.computeBoundingSphere():re.geometry&&!re.geometry.boundingSphere&&re.geometry.computeBoundingSphere(),k.push(re))}),s.add(y),v=y.userData.weather||null,A=performance.now(),H(),$()}function W(){let w=window.innerWidth,O=window.innerHeight;e.setSize(w,O,!1),o.aspect=w/O,o.updateProjectionMatrix()}function fe(w){I=Math.max(0,w||0),H(),ee=Math.max(0,Math.min(3,Math.round(Number.isFinite(w)?w:0))),$();let O=$c(ee);X&&O.skyDetail!==K&&(K=O.skyDetail,r.material.map=Df(X,j,K),r.material.needsUpdate=!0);let U=O.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-U)>1e-6&&(e.setPixelRatio(U),W());let G=O.shadows&&C;e.shadowMap.enabled!==G&&(e.shadowMap.enabled=G,c.castShadow=G,s.traverse(function(re){if(!re.material)return;let me=Array.isArray(re.material)?re.material:[re.material];for(let _e=0;_e<me.length;_e+=1)me[_e].needsUpdate=!0}))}let ve=0,he=.5;function Ie(w,O){ve=Math.max(ve,w),O!=null&&(he=Math.max(he,O))}let Ue=new z,Ne=!1,Be=0;function L(w,O,U,G){let re=G||{},me=Math.sin(w.heading),_e=Math.cos(w.heading),De=U&&!!re.nitro,We=re.throttle||0,ae=O>0?O:0;if(U&&ae>0){let Pe=Vu(w.speed,We),ge=Pe>Be?9:3.2;Be+=(Pe-Be)*(1-Math.exp(-ge*ae))}else U||(Be=0);let Te=De?1.15:0,Q=9.5+(U?Hu(w.speed,De,Be)+Te:0),ze=U?Wu(w.speed,De):6.75,ce=ae>0?1-Math.exp(-ze*ae):1;o.position.x+=(w.x-me*Q-o.position.x)*ce,o.position.z+=(w.z-_e*Q-o.position.z)*ce,o.position.y+=(4.7+(U?Sr(w.speed)*.28:0)-o.position.y)*ce;let Ae=U?Xu(w.speed,De):7.5,Ge=w.x+me*Ae,Je=w.z+_e*Ae;if(!Ne)Ue.set(Ge,1.15,Je),Ne=!0;else{let Pe=ae>0?1-Math.exp(-12*ae):1;Ue.x+=(Ge-Ue.x)*Pe,Ue.y+=(1.15-Ue.y)*Pe,Ue.z+=(Je-Ue.z)*Pe}o.lookAt(Ue),x(Ue.x,Ue.z);let Ze=U?Gu(w.speed,De,!!re.rush)+(De?9:0):62;if(o.fov+=(Ze-o.fov)*ce,o.updateProjectionMatrix(),U&&ve>0){ve-=O;let Pe=Math.min(.5,ve)*he;o.position.x+=(Math.random()-.5)*Pe,o.position.y+=(Math.random()-.5)*Pe}else U||(ve=0)}function pe(w,O,U){o.position.set(w.x,w.y,w.z),Ue.set(O.x,O.y,O.z),Ne=!0,o.lookAt(Ue),x(O.x,O.z),U!=null&&o.fov!==U&&(o.fov=U,o.updateProjectionMatrix())}function le(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function be(){let w=s.fog&&s.fog.far?s.fog.far:240;for(let O=0;O<k.length;O+=1){let U=k[O];if(U.userData&&U.userData.lux)continue;if(!U.isInstancedMesh&&U.geometry&&U.geometry.drawRange&&U.geometry.drawRange.count===0){U.visible=!1;continue}let G=U.isInstancedMesh?U.boundingSphere:U.geometry&&U.geometry.boundingSphere;if(!G)continue;let re=w+G.radius,me=G.center.x-o.position.x,_e=G.center.z-o.position.z;U.visible=me*me+_e*_e<=re*re}}function oe(w){E=w?{lit:Math.max(0,Math.min(5,w.lit|0)),green:!!w.green}:null,T&&T(performance.now()/1e3,E)}function Le(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),A=performance.now()}function Re(){be();let w=performance.now(),O=Math.min(.05,(w-A)/1e3);if(A=w,T&&T(w/1e3,E),v&&O>0){let U=v.points.geometry.attributes.position,G=U.array;for(let re=0;re<G.length;re+=3)G[re]+=v.driftX*O,G[re+1]-=v.speed*O,G[re+1]<0&&(G[re+1]=v.height,G[re]=v.minX+Math.random()*(v.maxX-v.minX),G[re+2]=v.minZ+Math.random()*(v.maxZ-v.minZ)),G[re]>v.maxX&&(G[re]=v.minX);U.needsUpdate=!0}e.render(s,o)}let C=!0;function S(w){b=w==="low";let O=Uu(e,c,w,window.devicePixelRatio||1,t);return H(),O.shadows!==C&&(s.traverse(function(U){if(!U||!U.material)return;(Array.isArray(U.material)?U.material:[U.material]).forEach(function(re){re.needsUpdate=!0})}),C=O.shadows),O}return W(),{renderer:e,scene:s,camera:o,resize:W,follow:L,shake:Ie,render:Re,setTrack:q,setStartLights:oe,setQuality:S,setEffectsLevel:fe,prewarm:Le,setCameraPose:pe,getCameraPose:le}}function ky(i){if(!i)return null;let e=new Fi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ct,e.toneMapping=Mr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Ps,n=new jt(34,1,.1,40),s=new ks(15004159,1909804,.95);t.add(s);let r=new Mi(16777215,2.7);r.position.set(4.5,7.5,6),t.add(r);let o=new Mi(9426175,1.9);o.position.set(-6,4.5,-5),t.add(o);let a=new At,c=new qe(new yt(2.35,2.5,.14,48),new de({color:1778219,roughness:.32,metalness:.6}));c.position.y=-.07,a.add(c);let l=new Go(2.28,2.36,64);l.rotateX(-Math.PI/2);let h=new qe(l,new lt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let f=new At;t.add(f);let u="high",p=rl(u),g=!1,x=0,m=0,d=-1,_=!1,y=null,v="";function A(){p=rl(u);let P=window.devicePixelRatio||1,k=Math.min(P,p.pixelRatioCap);e.getPixelRatio()!==k&&e.setPixelRatio(k),o.visible=p.lights>=3,d=-1}function T(){let P=Math.max(1,i.clientWidth||i.width||320),k=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(P*e.getPixelRatio())||i.height!==Math.round(k*e.getPixelRatio()))&&e.setSize(P,k,!1);let X=P/k;n.aspect!==X&&(n.aspect=X,n.updateProjectionMatrix());let j=Math.max(1,.96/X);n.position.set(4.4*j,3.15*j,5.4*j),n.lookAt(0,.62,0)}function E(P){let k=P==="low"?"low":"high";k!==u&&(u=k,A())}function I(P){let k=y,X=zs(P||null),j=wr(X,{shadows:!1,player:!1});j.group.position.y=.02,j.setNight(_),j.setBrake(!1),y=j,v=Bs(P||null),f.add(j.group),k&&typeof k.dispose=="function"&&k.dispose()}function b(P,k){let X=Bs(P||null);(!y||X!==v)&&I(P||null),y.applyLook(P||null,k||null),g&&(d=-1)}function M(P){_=!!P,y&&y.setNight(_)}function N(P){g=!!P,m=0,d=-1,g&&(y||I(null),T(),y.setBrake(!1))}function D(P){if(!g||!y||(m===0&&(m=P),d>=0&&P-d<1e3/p.fpsCap-.5))return!1;let k=Math.min(.1,Math.max(0,(P-m)/1e3));return m=P,d=P,x+=k,f.rotation.y=yf(x,Qo),y.setBrake(!1),T(),e.render(t,n),!0}function ee(){g&&(T(),d=-1)}return A(),b(null,null),{setActive:N,setQuality:E,setCar:b,setNight:M,render:D,resize:ee}}function l2(i){let e=Ff(i),t=ll(e.scene);t.setCamera(e.camera);let n=Sf(e.scene),s=wf(e.scene,20);s.hide();let r=ll(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{ky as createShowroom,l2 as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
