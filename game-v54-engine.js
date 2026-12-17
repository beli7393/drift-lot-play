var Dd=0,lh=1,Nd=2;var Bu=1,ac=2,ei=3,Si=0,sn=1,Ot=2;var _i=0,Ts=1,zt=2,ch=3,hh=4,kd=5,Ni=100,Ud=101,Fd=102,uh=103,fh=104,Od=200,zd=201,Bd=202,Hd=203,ml=204,gl=205,Gd=206,Vd=207,Wd=208,Xd=209,Yd=210,qd=211,Zd=212,Kd=213,Jd=214,$d=0,jd=1,Qd=2,Ao=3,ep=4,tp=5,np=6,ip=7,lc=0,sp=1,rp=2,Mi=0,op=1,ap=2,lp=3,Lr=4,cp=5,hp=6;var Hu=300,Rs=301,Cs=302,br=303,xl=304,oa=306,Bn=1e3,ln=1001,yl=1002,an=1003,dh=1004;var Da=1005;var bn=1006,up=1007;var _r=1008;var vi=1009,fp=1010,dp=1011,cc=1012,Gu=1013,yi=1014,bi=1015,Mr=1016,Vu=1017,Wu=1018,Ui=1020,pp=1021,In=1023,mp=1024,gp=1025,Fi=1026,Ps=1027,xp=1028,Xu=1029,yp=1030,Yu=1031,qu=1033,Na=33776,ka=33777,Ua=33778,Fa=33779,ph=35840,mh=35841,gh=35842,xh=35843,Zu=36196,yh=37492,bh=37496,_h=37808,Mh=37809,vh=37810,Sh=37811,wh=37812,Th=37813,Ah=37814,Eh=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Lh=37820,Dh=37821,Oa=36492,Nh=36494,kh=36495,bp=36283,Uh=36284,Fh=36285,Oh=36286;var Eo=2300,Ro=2301,za=2302,zh=2400,Bh=2401,Hh=2402;var Ku=3e3,Oi=3001,_p=3200,Mp=3201,hc=0,vp=1,_n="",ut="srgb",ri="srgb-linear",uc="display-p3",aa="display-p3-linear",Co="linear",Rt="srgb",Po="rec709",Io="p3";var es=7680;var Gh=519,Sp=512,wp=513,Tp=514,Ju=515,Ap=516,Ep=517,Rp=518,Cp=519,bl=35044;var Vh="300 es",_l=1035,ii=2e3,Lo=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Ml=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Pp(i,e){return(i%e+e)%e}function Ha(i,e,t){return(1-t)*i+t*e}function Wh(i){return(i&i-1)===0&&i!==0}function vl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*p+a*y+l*w,r[6]=o*m+a*M+l*T,r[1]=c*x+h*_+u*A,r[4]=c*p+h*y+u*w,r[7]=c*m+h*M+u*T,r[2]=f*x+d*_+g*A,r[5]=f*p+d*y+g*w,r[8]=f*m+d*M+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new ht;function $u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=Do("canvas");return i.style.display="block",i}var Xh={};function pr(i){i in Xh||(Xh[i]=!0)}var Yh=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qh=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[ri]:{transfer:Co,primaries:Po,toReference:i=>i,fromReference:i=>i},[ut]:{transfer:Rt,primaries:Po,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[aa]:{transfer:Co,primaries:Io,toReference:i=>i.applyMatrix3(qh),fromReference:i=>i.applyMatrix3(Yh)},[uc]:{transfer:Rt,primaries:Io,toReference:i=>i.convertSRGBToLinear().applyMatrix3(qh),fromReference:i=>i.applyMatrix3(Yh).convertLinearToSRGB()}},Lp=new Set([ri,aa]),Mt={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Lp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=qr[e].toReference,s=qr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===_n?Co:qr[i].transfer}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,No=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=Do("canvas")),ts.width=e.width,ts.height=e.height;let n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},Dp=0,ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=si(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var Np=0,Mn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=bn,o=_r,a=In,l=vi,c=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=si(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Oi?ut:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?Oi:Ku}set encoding(e){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Oi?ut:_n}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Hu;Mn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(d+1)/2,A=(m+1)/2,w=(h+f)/4,T=(u+x)/4,D=(g+p)/4;return y>M&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=T/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=D/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Oi?ut:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ko(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wl=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,m*_);p=Math.sin(p*w)/A,a=Math.sin(a*w)/A}let M=a*_;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+x*M,p===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new B,Zh=new Hn,ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),Kr.subVectors(this.max,rr),ns.subVectors(e.a,rr),is.subVectors(e.b,rr),ss.subVectors(e.c,rr),di.subVectors(is,ns),pi.subVectors(ss,is),Ci.subVectors(ns,ss);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!Ya(t,ns,is,ss,Kr)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,ns,is,ss,Kr))?!1:(Jr.crossVectors(di,pi),t=[Jr.x,Jr.y,Jr.z],Ya(t,ns,is,ss,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,Zr=new ai,ns=new B,is=new B,ss=new B,di=new B,pi=new B,Ci=new B,rr=new B,Kr=new B,Jr=new B,Pi=new B;function Ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kp=new ai,or=new B,qa=new B,Ti=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(qa)),this.expandByPoint(or.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new B,Za=new B,$r=new B,mi=new B,Ka=new B,jr=new B,Ja=new B,Fo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Za.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,o=-this.direction.dot($r),a=mi.dot(this.direction),l=-mi.dot($r),c=mi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Za).addScaledVector($r,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){Ka.subVectors(t,e),jr.subVectors(n,e),Ja.crossVectors(Ka,jr);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let l=a*this.direction.dot(jr.crossVectors(mi,jr));if(l<0)return null;let c=a*this.direction.dot(Ka.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Fp)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),Qr.crossVectors(pn,gi),s[0]=gi.x,s[4]=Qr.x,s[8]=pn.x,s[1]=gi.y,s[5]=Qr.y,s[9]=pn.y,s[2]=gi.z,s[6]=Qr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],A=n[15],w=s[0],T=s[4],D=s[8],v=s[12],b=s[1],E=s[5],P=s[9],Y=s[13],I=s[2],L=s[6],V=s[10],Q=s[14],q=s[3],$=s[7],X=s[11],H=s[15];return r[0]=o*w+a*b+l*I+c*q,r[4]=o*T+a*E+l*L+c*$,r[8]=o*D+a*P+l*V+c*X,r[12]=o*v+a*Y+l*Q+c*H,r[1]=h*w+u*b+f*I+d*q,r[5]=h*T+u*E+f*L+d*$,r[9]=h*D+u*P+f*V+d*X,r[13]=h*v+u*Y+f*Q+d*H,r[2]=g*w+x*b+p*I+m*q,r[6]=g*T+x*E+p*L+m*$,r[10]=g*D+x*P+p*V+m*X,r[14]=g*v+x*Y+p*Q+m*H,r[3]=_*w+y*b+M*I+A*q,r[7]=_*T+y*E+M*L+A*$,r[11]=_*D+y*P+M*V+A*X,r[15]=_*v+y*Y+M*Q+A*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,M=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,w=t*_+n*y+s*M+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=_*T,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*T,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=y*T,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=M*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=l*c,y=l*h,M=l*u,A=n.x,w=n.y,T=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+M)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(g+y)*T,s[9]=(p-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===ii)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===ii)g=(o+r)*u,x=-2*u;else if(a===Lo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new B,Cn=new yt,Up=new B(0,0,0),Fp=new B(1,1,1),gi=new B,Qr=new B,pn=new B,Kh=new yt,Jh=new Hn,Is=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,$h=new B,os=new Hn,$n=new yt,eo=new B,ar=new B,zp=new B,Bp=new Hn,jh=new B(1,0,0),Qh=new B(0,1,0),eu=new B(0,0,1),Hp={type:"added"},Gp={type:"removed"},Ct=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Is,n=new Hn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ht}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(jh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ar,eo,this.up):$n.lookAt(eo,ar,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),os.setFromRotationMatrix($n),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Hp)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new B(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new B,jn=new B,$a=new B,Qn=new B,as=new B,ls=new B,tu=new B,ja=new B,Qa=new B,el=new B,to=!1,ki=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),jn.subVectors(n,t),$a.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(jn),l=Pn.dot($a),c=jn.dot(jn),h=jn.dot($a),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,n,s,r,o,a,l){return to===!1&&(to=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),jn.subVectors(e,t),Pn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return to===!1&&(to=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),ja.subVectors(e,n);let l=as.dot(ja),c=ls.dot(ja);if(l<=0&&c<=0)return t.copy(n);Qa.subVectors(e,s);let h=as.dot(Qa),u=ls.dot(Qa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);el.subVectors(e,r);let d=as.dot(el),g=ls.dot(el);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ls,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return tu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(tu,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},no={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Pp(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tl(o,r,e+1/3),this.g=tl(o,r,e),this.b=tl(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=ju[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Mt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Jt(nn.r*255,0,255))*65536+Math.round(Jt(nn.g*255,0,255))*256+Math.round(Jt(nn.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ut){Mt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(no);let n=Ha(xi.h,no.h,t),s=Ha(xi.s,no.s,t),r=Ha(xi.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Be;Be.NAMES=ju;var Vp=0,Gn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Ts,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new B,io=new Me,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bl&&(e.usage=this.usage),e}};var zo=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Wp=0,yn=new yt,nl=new Ct,cs=new B,mn=new ai,lr=new ai,Kt=new B,xt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?Bo:zo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(mn.min,lr.min),mn.expandByPoint(Kt),Kt.addVectors(mn.max,lr.max),mn.expandByPoint(Kt)):(mn.expandByPoint(lr.min),mn.expandByPoint(lr.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Kt.add(cs)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new B,h[b]=new B;let u=new B,f=new B,d=new B,g=new Me,x=new Me,p=new Me,m=new B,_=new B;function y(b,E,P){u.fromArray(s,b*3),f.fromArray(s,E*3),d.fromArray(s,P*3),g.fromArray(o,b*2),x.fromArray(o,E*2),p.fromArray(o,P*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let Y=1/(x.x*p.y-p.x*x.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(Y),_.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[b].add(m),c[E].add(m),c[P].add(m),h[b].add(_),h[E].add(_),h[P].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let b=0,E=M.length;b<E;++b){let P=M[b],Y=P.start,I=P.count;for(let L=Y,V=Y+I;L<V;L+=3)y(n[L+0],n[L+1],n[L+2])}let A=new B,w=new B,T=new B,D=new B;function v(b){T.fromArray(r,b*3),D.copy(T);let E=c[b];A.copy(E),A.sub(T.multiplyScalar(T.dot(E))).normalize(),w.crossVectors(D,E);let Y=w.dot(h[b])<0?-1:1;l[b*4]=A.x,l[b*4+1]=A.y,l[b*4+2]=A.z,l[b*4+3]=Y}for(let b=0,E=M.length;b<E;++b){let P=M[b],Y=P.start,I=P.count;for(let L=Y,V=Y+I;L<V;L+=3)v(n[L+0]),v(n[L+1]),v(n[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new it(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new yt,Ii=new Fo,so=new Ti,iu=new B,hs=new B,us=new B,fs=new B,il=new B,ro=new B,oo=new Me,ao=new Me,lo=new Me,su=new B,ru=new B,ou=new B,co=new B,ho=new B,ze=class extends Ct{constructor(e=new xt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(il.fromBufferAttribute(u,e),o?ro.addScaledVector(il,h):ro.addScaledVector(il.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(so.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(so,iu)===null||Ii.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,A=y;M<A;M+=3){let w=a.getX(M),T=a.getX(M+1),D=a.getX(M+2);s=uo(this,m,e,n,c,h,u,w,T,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=uo(this,o,e,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,A=y;M<A;M+=3){let w=M,T=M+1,D=M+2;s=uo(this,m,e,n,c,h,u,w,T,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,M=p+2;s=uo(this,o,e,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xp(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,hs),i.getVertexPosition(l,us),i.getVertexPosition(c,fs);let h=Xp(i,e,t,n,hs,us,fs,co);if(h){s&&(oo.fromBufferAttribute(s,a),ao.fromBufferAttribute(s,l),lo.fromBufferAttribute(s,c),h.uv=ki.getInterpolation(co,hs,us,fs,oo,ao,lo,new Me)),r&&(oo.fromBufferAttribute(r,a),ao.fromBufferAttribute(r,l),lo.fromBufferAttribute(r,c),h.uv1=ki.getInterpolation(co,hs,us,fs,oo,ao,lo,new Me),h.uv2=h.uv1),o&&(su.fromBufferAttribute(o,a),ru.fromBufferAttribute(o,l),ou.fromBufferAttribute(o,c),h.normal=ki.getInterpolation(co,hs,us,fs,su,ru,ou,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};ki.getNormal(hs,us,fs,u.normal),h.face=u}return h}var He=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(x,p,m,_,y,M,A,w,T,D,v){let b=M/T,E=A/D,P=M/2,Y=A/2,I=w/2,L=T+1,V=D+1,Q=0,q=0,$=new B;for(let X=0;X<V;X++){let H=X*E-Y;for(let te=0;te<L;te++){let Z=te*b-P;$[x]=Z*_,$[p]=H*y,$[m]=I,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(te/T),u.push(1-X/D),Q+=1}}for(let X=0;X<D;X++)for(let H=0;H<T;H++){let te=f+H+L*X,Z=f+H+L*(X+1),F=f+(H+1)+L*(X+1),ce=f+(H+1)+L*X;l.push(te,Z,ce),l.push(Z,F,ce),q+=6}a.addGroup(d,q,v),d+=q,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){return i.getRenderTarget()===null?i.outputColorSpace:Mt.workingColorSpace}var qp={clone:Ls,merge:on},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ho=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qt=class extends Ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,Tl=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ds,ps,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ds,ps,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Oi?ut:_n),this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:_i});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===_r&&(t.minFilter=bn),new Tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sl=new B,Jp=new B,$p=new ht,ti=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$p.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Ti,fo=new B,vr=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],_=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,p-d,M-m).normalize(),n[1].setComponents(l+r,f+c,p+d,M+m).normalize(),n[2].setComponents(l+o,f+h,p+g,M+_).normalize(),n[3].setComponents(l-o,f-h,p-g,M-_).normalize(),n[4].setComponents(l-a,f-u,p-x,M-y).normalize(),t===ii)n[5].setComponents(l+a,f+u,p+x,M+y).normalize();else if(t===Lo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fo.x=s.normal.x>0?e.max.x:e.min.x,fo.y=s.normal.y>0?e.max.y:e.min.y,fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ef(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Bt=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,M=_+c*(m+1),A=_+1+c*(m+1),w=_+1+c*m;d.push(y,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`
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
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,j0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Qp,alphahash_pars_fragment:e0,alphamap_fragment:t0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:b0,color_pars_vertex:_0,color_vertex:M0,common:v0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:E0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:k0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:z0,gradientmap_pars_fragment:B0,lightmap_fragment:H0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:q0,lights_toon_pars_fragment:Z0,lights_phong_fragment:K0,lights_phong_pars_fragment:J0,lights_physical_fragment:$0,lights_physical_pars_fragment:j0,lights_fragment_begin:Q0,lights_fragment_maps:em,lights_fragment_end:tm,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:lm,map_particle_pars_fragment:cm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphcolor_vertex:fm,morphnormal_vertex:dm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:bm,normal_vertex:_m,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Em,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:km,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:Bm,skinnormal_vertex:Hm,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:Ym,transmission_pars_fragment:qm,uv_pars_fragment:Zm,uv_pars_vertex:Km,uv_vertex:Jm,worldpos_vertex:$m,background_vert:jm,background_frag:Qm,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:og,distanceRGBA_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:bg,meshphong_vert:_g,meshphong_frag:Mg,meshphysical_vert:vg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Eg,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Ig},Le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},zn={basic:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:on([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:on([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:on([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:on([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:on([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:on([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:on([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:on([Le.lights,Le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};zn.physical={uniforms:on([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var po={r:0,b:0,g:0};function Lg(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===oa)?(h===void 0&&(h=new ze(new He(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Ls(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Rt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ze(new Bt(2,2),new li({name:"BackgroundMaterial",uniforms:Ls(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(po,Qu(i)),n.buffers.color.setClear(po.r,po.g,po.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Dg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(I,L,V,Q,q){let $=!1;if(o){let X=x(Q,V,L);c!==X&&(c=X,d(c.object)),$=m(I,Q,V,q),$&&_(I,Q,V,q)}else{let X=L.wireframe===!0;(c.geometry!==Q.id||c.program!==V.id||c.wireframe!==X)&&(c.geometry=Q.id,c.program=V.id,c.wireframe=X,$=!0)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,D(I,L,V,Q),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,L,V){let Q=V.wireframe===!0,q=a[I.id];q===void 0&&(q={},a[I.id]=q);let $=q[L.id];$===void 0&&($={},q[L.id]=$);let X=$[Q];return X===void 0&&(X=p(f()),$[Q]=X),X}function p(I){let L=[],V=[],Q=[];for(let q=0;q<s;q++)L[q]=0,V[q]=0,Q[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:Q,object:I,attributes:{},index:null}}function m(I,L,V,Q){let q=c.attributes,$=L.attributes,X=0,H=V.getAttributes();for(let te in H)if(H[te].location>=0){let F=q[te],ce=$[te];if(ce===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),F===void 0||F.attribute!==ce||ce&&F.data!==ce.data)return!0;X++}return c.attributesNum!==X||c.index!==Q}function _(I,L,V,Q){let q={},$=L.attributes,X=0,H=V.getAttributes();for(let te in H)if(H[te].location>=0){let F=$[te];F===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(F=I.instanceColor));let ce={};ce.attribute=F,F&&F.data&&(ce.data=F.data),q[te]=ce,X++}c.attributes=q,c.attributesNum=X,c.index=Q}function y(){let I=c.newAttributes;for(let L=0,V=I.length;L<V;L++)I[L]=0}function M(I){A(I,0)}function A(I,L){let V=c.newAttributes,Q=c.enabledAttributes,q=c.attributeDivisors;V[I]=1,Q[I]===0&&(i.enableVertexAttribArray(I),Q[I]=1),q[I]!==L&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,L),q[I]=L)}function w(){let I=c.newAttributes,L=c.enabledAttributes;for(let V=0,Q=L.length;V<Q;V++)L[V]!==I[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function T(I,L,V,Q,q,$,X){X===!0?i.vertexAttribIPointer(I,L,V,q,$):i.vertexAttribPointer(I,L,V,Q,q,$)}function D(I,L,V,Q){if(n.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let q=Q.attributes,$=V.getAttributes(),X=L.defaultAttributeValues;for(let H in $){let te=$[H];if(te.location>=0){let Z=q[H];if(Z===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let F=Z.normalized,ce=Z.itemSize,be=t.get(Z);if(be===void 0)continue;let ae=be.buffer,we=be.type,Te=be.bytesPerElement,Ae=n.isWebGL2===!0&&(we===i.INT||we===i.UNSIGNED_INT||Z.gpuType===Gu);if(Z.isInterleavedBufferAttribute){let Ye=Z.data,U=Ye.stride,ve=Z.offset;if(Ye.isInstancedInterleavedBuffer){for(let ee=0;ee<te.locationSize;ee++)A(te.location+ee,Ye.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let ee=0;ee<te.locationSize;ee++)M(te.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ee=0;ee<te.locationSize;ee++)T(te.location+ee,ce/te.locationSize,we,F,U*Te,(ve+ce/te.locationSize*ee)*Te,Ae)}else{if(Z.isInstancedBufferAttribute){for(let Ye=0;Ye<te.locationSize;Ye++)A(te.location+Ye,Z.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ye=0;Ye<te.locationSize;Ye++)M(te.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ye=0;Ye<te.locationSize;Ye++)T(te.location+Ye,ce/te.locationSize,we,F,ce*Te,ce/te.locationSize*Ye*Te,Ae)}}else if(X!==void 0){let F=X[H];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(te.location,F);break;case 3:i.vertexAttrib3fv(te.location,F);break;case 4:i.vertexAttrib4fv(te.location,F);break;default:i.vertexAttrib1fv(te.location,F)}}}}w()}function v(){P();for(let I in a){let L=a[I];for(let V in L){let Q=L[V];for(let q in Q)g(Q[q].object),delete Q[q];delete L[V]}delete a[I]}}function b(I){if(a[I.id]===void 0)return;let L=a[I.id];for(let V in L){let Q=L[V];for(let q in Q)g(Q[q].object),delete Q[q];delete L[V]}delete a[I.id]}function E(I){for(let L in a){let V=a[L];if(V[I.id]===void 0)continue;let Q=V[I.id];for(let q in Q)g(Q[q].object),delete Q[q];delete V[I.id]}}function P(){Y(),h=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:P,resetDefaultState:Y,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:M,disableUnusedAttributes:w}}function Ng(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null)return;d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function kg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=o||e.has("OES_texture_float"),A=y&&M,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:w}}function Ug(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,d);for(let A=0;A!==y;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Fg(i){let e=new WeakMap;function t(o,a){return a===br?o.mapping=Rs:a===xl&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===br||a===xl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vo=class extends Ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,au=[.125,.215,.35,.446,.526,.582],vs=20,rl=new Vo,lu=new Be,ol=null,al=0,ll=0,Di=(1+Math.sqrt(5))/2,ms=1/Di,cu=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Di,ms),new B(0,Di,-ms),new B(ms,0,Di),new B(-ms,0,Di),new B(Di,ms,0),new B(-Di,ms,0)],Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,ll),e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Mr,format:In,colorSpace:ri,depthBuffer:!1},s=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=zg(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,n,s){let a=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lu),h.toneMapping=Mi,h.autoClear=!1;let d=new dt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new ze(new He,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(lu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;mo(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rs||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,rl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cu[(s-1)%cu.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,u=new ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):vs;p>vs;let m=[],_=0;for(let T=0;T<vs;++T){let D=T/x,v=Math.exp(-D*D/2);m.push(v),T===0?_+=v:T<p&&(_+=2*v)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[s],A=3*M*(s>y-Ms?s-y+Ms:0),w=4*(this._cubeSize-M);mo(t,A,w,3*M,2*M),l.setRenderTarget(t),l.render(u,rl)}};function Og(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ms?l=au[o-i+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),y=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,D=w>2?0:-1,v=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];_.set(v,x*g*w),y.set(f,p*g*w);let b=[w,w,w,w,w,w];M.set(b,m*g*w)}let A=new xt;A.setAttribute("position",new it(_,x)),A.setAttribute("uv",new it(y,p)),A.setAttribute("faceIndex",new it(M,m)),e.push(A),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function zg(i,e,t){let n=new Float32Array(vs),s=new B(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function uu(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function fu(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function Bg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===br||l===xl,h=l===Rs||l===Cs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Wo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Wo(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function Gg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,M=_.length;y<M;y+=3){let A=_[y+0],w=_[y+1],T=_[y+2];f.push(A,w,w,T,T,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let A=y+0,w=y+1,T=y+2;f.push(A,w,w,T,T,A)}}else return;let p=new($u(f)?Bo:zo)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vg(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null)return;p[m](r,g,a,d*l,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let m=0;for(let _=0;_<x;_++)m+=g[_];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,e){return i[0]-e[0]}function Yg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function qg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],D=0;_===!0&&(D=1),y===!0&&(D=2),M===!0&&(D=3);let v=h.attributes.position.count*D,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*g),P=new Uo(E,v,b,g);P.type=bi,P.needsUpdate=!0;let Y=D*4;for(let L=0;L<g;L++){let V=A[L],Q=w[L],q=T[L],$=v*b*4*L;for(let X=0;X<V.count;X++){let H=X*Y;_===!0&&(o.fromBufferAttribute(V,X),E[$+H+0]=o.x,E[$+H+1]=o.y,E[$+H+2]=o.z,E[$+H+3]=0),y===!0&&(o.fromBufferAttribute(Q,X),E[$+H+4]=o.x,E[$+H+5]=o.y,E[$+H+6]=o.z,E[$+H+7]=0),M===!0&&(o.fromBufferAttribute(q,X),E[$+H+8]=o.x,E[$+H+9]=o.y,E[$+H+10]=o.z,E[$+H+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:P,size:new Me(v,b)},r.set(h,x),h.addEventListener("dispose",I)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(Yg);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Xg);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let M=a[y],A=M[0],w=M[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),p&&h.getAttribute("morphNormal"+y)!==p[A]&&h.setAttribute("morphNormal"+y,p[A]),s[y]=w,m+=w):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Zg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xo=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Fi,h!==Fi&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fi&&(n=yi),n===void 0&&h===Ps&&(n=Ui),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tf=new Mn,nf=new Xo(1,1);nf.compareFunction=Ju;var sf=new Uo,rf=new wl,of=new Go,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function la(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),qt(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),qt(t,n)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),qt(t,n)}}function n1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?nf:tf;t.setTexture2D(e||r,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rf,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||of,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sf,s)}function p1(i){switch(i){case 5126:return Kg;case 35664:return Jg;case 35665:return $g;case 35666:return jg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(i,e){i.uniform1fv(this.addr,e)}function g1(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function x1(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function y1(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function b1(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _1(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M1(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v1(i,e){i.uniform1iv(this.addr,e)}function S1(i,e){i.uniform2iv(this.addr,e)}function w1(i,e){i.uniform3iv(this.addr,e)}function T1(i,e){i.uniform4iv(this.addr,e)}function A1(i,e){i.uniform1uiv(this.addr,e)}function E1(i,e){i.uniform2uiv(this.addr,e)}function R1(i,e){i.uniform3uiv(this.addr,e)}function C1(i,e){i.uniform4uiv(this.addr,e)}function P1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||tf,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rf,r[o])}function L1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||of,r[o])}function D1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sf,r[o])}function N1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return y1;case 35674:return b1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return v1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return E1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p1(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N1(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function k1(i,e,t){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),o=cl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yu(t,c===void 0?new El(a,i,e):new Rl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cl(a),yu(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function bu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U1=37297,F1=0;function O1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function z1(i){let e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(i),n;switch(e===t?n="":e===Io&&t===Po?n="LinearDisplayP3ToLinearSRGB":e===Po&&t===Io&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case aa:return[n,"LinearTransferOETF"];case ut:case uc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function _u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+O1(i.getShaderSource(e),o)}else return s}function B1(i,e){let t=z1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function H1(i,e){let t;switch(e){case op:t="Linear";break;case ap:t="Reinhard";break;case lp:t="OptimizedCineon";break;case Lr:t="ACESFilmic";break;case hp:t="AgX";break;case cp:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function G1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ss).join(`
`)}function W1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ss(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(Y1,Z1)}var q1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Z1(i,e){let t=at[e];if(t===void 0){let n=q1.get(e);if(n!==void 0)t=at[n];else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}var K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(K1,J1)}function J1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function j1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function ex(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function tx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$1(t),c=j1(t),h=Q1(t),u=ex(t),f=tx(t),d=t.isWebGL2?"":G1(t),g=V1(t),x=W1(r),p=s.createProgram(),m,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),_.length>0&&(_+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),_=[d,wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?at.tonemapping_pars_fragment:"",t.toneMapping!==Mi?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Pl(o),o=Mu(o,t),o=vu(o,t),a=Pl(a),a=Mu(a,t),a=vu(a,t),o=Su(o),a=Su(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+m+o,A=y+_+a,w=bu(s,s.VERTEX_SHADER,M),T=bu(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(P){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(w).trim(),L=s.getShaderInfoLog(T).trim(),V=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,T);else{let q=_u(s,w,"vertex"),$=_u(s,T,"fragment")}else Y!==""||(I===""||L==="")&&(Q=!1);Q&&(P.diagnostics={runnable:V,programLog:Y,vertexShader:{log:I,prefix:m},fragmentShader:{log:L,prefix:_}})}s.deleteShader(w),s.deleteShader(T),v=new Es(s,p),b=X1(s,p)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,U1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=T,this}var ix=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}};function sx(i,e,t,n,s,r,o){let a=new Oo,l=new Il,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,b,E,P,Y){let I=P.fog,L=Y.geometry,V=v.isMeshStandardMaterial?P.environment:null,Q=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),q=Q&&Q.mapping===oa?Q.image.height:null,$=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),v.precision);let X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,H=X!==void 0?X.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let Z,F,ce,be;if($){let wt=zn[$];Z=wt.vertexShader,F=wt.fragmentShader}else Z=v.vertexShader,F=v.fragmentShader,l.update(v),ce=l.getVertexShaderID(v),be=l.getFragmentShaderID(v);let ae=i.getRenderTarget(),we=Y.isInstancedMesh===!0,Te=Y.isBatchedMesh===!0,Ae=!!v.map,Ye=!!v.matcap,U=!!Q,ve=!!v.aoMap,ee=!!v.lightMap,de=!!v.bumpMap,he=!!v.normalMap,De=!!v.displacementMap,Pe=!!v.emissiveMap,R=!!v.metalnessMap,S=!!v.roughnessMap,O=v.anisotropy>0,j=v.clearcoat>0,N=v.iridescence>0,G=v.sheen>0,ye=v.transmission>0,ie=O&&!!v.anisotropyMap,xe=j&&!!v.clearcoatMap,Ue=j&&!!v.clearcoatNormalMap,Ne=j&&!!v.clearcoatRoughnessMap,fe=N&&!!v.iridescenceMap,je=N&&!!v.iridescenceThicknessMap,Xe=G&&!!v.sheenColorMap,_e=G&&!!v.sheenRoughnessMap,K=!!v.specularMap,Ie=!!v.specularColorMap,me=!!v.specularIntensityMap,Ze=ye&&!!v.transmissionMap,Je=ye&&!!v.thicknessMap,Ge=!!v.gradientMap,ge=!!v.alphaMap,z=v.alphaTest>0,Ee=!!v.alphaHash,Ce=!!v.extensions,Ve=!!L.attributes.uv1,Oe=!!L.attributes.uv2,ot=!!L.attributes.uv3,lt=Mi;return v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(lt=i.toneMapping),{isWebGL2:h,shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:F,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Te,instancing:we,instancingColor:we&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ri,map:Ae,matcap:Ye,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:q,aoMap:ve,lightMap:ee,bumpMap:de,normalMap:he,displacementMap:f&&De,emissiveMap:Pe,normalMapObjectSpace:he&&v.normalMapType===vp,normalMapTangentSpace:he&&v.normalMapType===hc,metalnessMap:R,roughnessMap:S,anisotropy:O,anisotropyMap:ie,clearcoat:j,clearcoatMap:xe,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Ne,iridescence:N,iridescenceMap:fe,iridescenceThicknessMap:je,sheen:G,sheenColorMap:Xe,sheenRoughnessMap:_e,specularMap:K,specularColorMap:Ie,specularIntensityMap:me,transmission:ye,transmissionMap:Ze,thicknessMap:Je,gradientMap:Ge,opaque:v.transparent===!1&&v.blending===Ts,alphaMap:ge,alphaTest:z,alphaHash:Ee,combine:v.combine,mapUv:Ae&&x(v.map.channel),aoMapUv:ve&&x(v.aoMap.channel),lightMapUv:ee&&x(v.lightMap.channel),bumpMapUv:de&&x(v.bumpMap.channel),normalMapUv:he&&x(v.normalMap.channel),displacementMapUv:De&&x(v.displacementMap.channel),emissiveMapUv:Pe&&x(v.emissiveMap.channel),metalnessMapUv:R&&x(v.metalnessMap.channel),roughnessMapUv:S&&x(v.roughnessMap.channel),anisotropyMapUv:ie&&x(v.anisotropyMap.channel),clearcoatMapUv:xe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:je&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(v.sheenRoughnessMap.channel),specularMapUv:K&&x(v.specularMap.channel),specularColorMapUv:Ie&&x(v.specularColorMap.channel),specularIntensityMapUv:me&&x(v.specularIntensityMap.channel),transmissionMapUv:Ze&&x(v.transmissionMap.channel),thicknessMapUv:Je&&x(v.thicknessMap.channel),alphaMapUv:ge&&x(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(he||O),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:Oe,vertexUv3s:ot,pointsUvs:Y.isPoints===!0&&!!L.attributes.uv&&(Ae||ge),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&Mt.getTransfer(v.map.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ot,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Ce&&v.extensions.derivatives===!0,extensionFragDepth:Ce&&v.extensions.fragDepth===!0,extensionDrawBuffers:Ce&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ce&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ce&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(_(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let b=g[v.type],E;if(b){let P=zn[b];E=qp.clone(P.uniforms)}else E=v.uniforms;return E}function A(v,b){let E;for(let P=0,Y=c.length;P<Y;P++){let I=c[P];if(I.cacheKey===b){E=I,++E.usedTimes;break}}return E===void 0&&(E=new nx(i,b,v,r),c.push(E)),E}function w(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:D}}function rx(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||ox),n.length>1&&n.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ax(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Au,i.set(n,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Be};break;case"SpotLight":t={position:new B,direction:new B,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hx=0;function ux(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fx(i,e){let t=new lx,n=cx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new yt,a=new yt;function l(h,u){let f=0,d=0,g=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let x=0,p=0,m=0,_=0,y=0,M=0,A=0,w=0,T=0,D=0,v=0;h.sort(ux);let b=u===!0?Math.PI:1;for(let P=0,Y=h.length;P<Y;P++){let I=h[P],L=I.color,V=I.intensity,Q=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=L.r*V*b,d+=L.g*V*b,g+=L.b*V*b;else if(I.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(I.sh.coefficients[$],V);v++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){let X=I.shadow,H=n.get(I);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,s.directionalShadow[x]=H,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=I.shadow.matrix,M++}s.directional[x]=$,x++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(L).multiplyScalar(V*b),$.distance=Q,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,s.spot[m]=$;let X=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,X.updateMatrices(I),I.castShadow&&D++),s.spotLightMatrix[m]=X.matrix,I.castShadow){let H=n.get(I);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,s.spotShadow[m]=H,s.spotShadowMap[m]=q,w++}m++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(L).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),s.rectArea[_]=$,_++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity*b),$.distance=I.distance,$.decay=I.decay,I.castShadow){let X=I.shadow,H=n.get(I);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,s.pointShadow[p]=H,s.pointShadowMap[p]=q,s.pointShadowMatrix[p]=I.shadow.matrix,A++}s.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V*b),$.groundColor.copy(I.groundColor).multiplyScalar(V*b),s.hemi[y]=$,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let E=s.hash;(E.directionalLength!==x||E.pointLength!==p||E.spotLength!==m||E.rectAreaLength!==_||E.hemiLength!==y||E.numDirectionalShadows!==M||E.numPointShadows!==A||E.numSpotShadows!==w||E.numSpotMaps!==T||E.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=w+T-D,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=v,E.directionalLength=x,E.pointLength=p,E.spotLength=m,E.rectAreaLength=_,E.hemiLength=y,E.numDirectionalShadows=M,E.numPointShadows=A,E.numSpotShadows=w,E.numSpotMaps=T,E.numLightProbes=v,s.version=hx++)}function c(h,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=s.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Eu(i,e){let t=new fx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dx(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Eu(i,e),t.set(r,[l])):o>=a.length?(l=new Eu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Dl=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(i,e,t){let n=new vr,s=new Me,r=new Me,o=new $t,a=new Dl({depthPacking:Mp}),l=new Nl,c={},h=t.maxTextureSize,u={[Si]:sn,[sn]:Si,[Ot]:Ot},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let m=this.type;this.render=function(w,T,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(_i),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let Y=m!==ei&&this.type===ei,I=m===ei&&this.type!==ei;for(let L=0,V=w.length;L<V;L++){let Q=w[L],q=Q.shadow;if(q===void 0||q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let $=q.getFrameExtents();if(s.multiply($),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,q.mapSize.y=r.y)),q.map===null||Y===!0||I===!0){let H=this.type!==ei?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new oi(s.x,s.y,H),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let X=q.getViewportCount();for(let H=0;H<X;H++){let te=q.getViewport(H);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),P.viewport(o),q.updateMatrices(Q,H),n=q.getFrustum(),M(T,D,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===ei&&_(q,D),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,b,E)};function _(w,T){let D=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,D,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,D,d,x,null)}function y(w,T,D,v){let b=null,E=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)b=E;else if(b=D.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let P=b.uuid,Y=T.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let L=I[Y];L===void 0&&(L=b.clone(),I[Y]=L,T.addEventListener("dispose",A)),b=L}if(b.visible=T.visible,b.wireframe=T.wireframe,v===ei?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=D}return b}function M(w,T,D,v,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let Y=e.update(w),I=w.material;if(Array.isArray(I)){let L=Y.groups;for(let V=0,Q=L.length;V<Q;V++){let q=L[V],$=I[q.materialIndex];if($&&$.visible){let X=y(w,$,v,b);w.onBeforeShadow(i,w,T,D,Y,X,q),i.renderBufferDirect(D,null,Y,X,w,q),w.onAfterShadow(i,w,T,D,Y,X,q)}}}else if(I.visible){let L=y(w,I,v,b);w.onBeforeShadow(i,w,T,D,Y,L,null),i.renderBufferDirect(D,null,Y,L,w,null),w.onAfterShadow(i,w,T,D,Y,L,null)}}let P=w.children;for(let Y=0,I=P.length;Y<I;Y++)M(P[Y],T,D,v,b)}function A(w){w.target.removeEventListener("dispose",A);for(let D in c){let v=c[D],b=w.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function xx(i,e,t){let n=t.isWebGL2;function s(){let z=!1,Ee=new $t,Ce=null,Ve=new $t(0,0,0,0);return{setMask:function(Oe){Ce!==Oe&&!z&&(i.colorMask(Oe,Oe,Oe,Oe),Ce=Oe)},setLocked:function(Oe){z=Oe},setClear:function(Oe,ot,lt,pt,wt){wt===!0&&(Oe*=pt,ot*=pt,lt*=pt),Ee.set(Oe,ot,lt,pt),Ve.equals(Ee)===!1&&(i.clearColor(Oe,ot,lt,pt),Ve.copy(Ee))},reset:function(){z=!1,Ce=null,Ve.set(-1,0,0,0)}}}function r(){let z=!1,Ee=null,Ce=null,Ve=null;return{setTest:function(Oe){Oe?Te(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Oe){Ee!==Oe&&!z&&(i.depthMask(Oe),Ee=Oe)},setFunc:function(Oe){if(Ce!==Oe){switch(Oe){case $d:i.depthFunc(i.NEVER);break;case jd:i.depthFunc(i.ALWAYS);break;case Qd:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case ep:i.depthFunc(i.EQUAL);break;case tp:i.depthFunc(i.GEQUAL);break;case np:i.depthFunc(i.GREATER);break;case ip:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Oe}},setLocked:function(Oe){z=Oe},setClear:function(Oe){Ve!==Oe&&(i.clearDepth(Oe),Ve=Oe)},reset:function(){z=!1,Ee=null,Ce=null,Ve=null}}}function o(){let z=!1,Ee=null,Ce=null,Ve=null,Oe=null,ot=null,lt=null,pt=null,wt=null;return{setTest:function(ft){z||(ft?Te(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ft){Ee!==ft&&!z&&(i.stencilMask(ft),Ee=ft)},setFunc:function(ft,Ut,mt){(Ce!==ft||Ve!==Ut||Oe!==mt)&&(i.stencilFunc(ft,Ut,mt),Ce=ft,Ve=Ut,Oe=mt)},setOp:function(ft,Ut,mt){(ot!==ft||lt!==Ut||pt!==mt)&&(i.stencilOp(ft,Ut,mt),ot=ft,lt=Ut,pt=mt)},setLocked:function(ft){z=ft},setClear:function(ft){wt!==ft&&(i.clearStencil(ft),wt=ft)},reset:function(){z=!1,Ee=null,Ce=null,Ve=null,Oe=null,ot=null,lt=null,pt=null,wt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,_=null,y=null,M=null,A=null,w=null,T=null,D=null,v=new Be(0,0,0),b=0,E=!1,P=null,Y=null,I=null,L=null,V=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=$>=2);let H=null,te={},Z=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),ce=new $t().fromArray(Z),be=new $t().fromArray(F);function ae(z,Ee,Ce,Ve){let Oe=new Uint8Array(4),ot=i.createTexture();i.bindTexture(z,ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<Ce;lt++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ee,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Ee+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return ot}let we={};we[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(we[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Te(i.DEPTH_TEST),l.setFunc(Ao),Pe(!1),R(lh),Te(i.CULL_FACE),he(_i);function Te(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function Ae(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function Ye(z,Ee){return d[z]!==Ee?(i.bindFramebuffer(z,Ee),d[z]=Ee,n&&(z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ee),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ee)),!0):!1}function U(z,Ee){let Ce=x,Ve=!1;if(z)if(Ce=g.get(Ee),Ce===void 0&&(Ce=[],g.set(Ee,Ce)),z.isWebGLMultipleRenderTargets){let Oe=z.texture;if(Ce.length!==Oe.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,lt=Oe.length;ot<lt;ot++)Ce[ot]=i.COLOR_ATTACHMENT0+ot;Ce.length=Oe.length,Ve=!0}}else Ce[0]!==i.COLOR_ATTACHMENT0&&(Ce[0]=i.COLOR_ATTACHMENT0,Ve=!0);else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(Ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ce))}function ve(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let ee={[Ni]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[uh]=i.MIN,ee[fh]=i.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(ee[uh]=z.MIN_EXT,ee[fh]=z.MAX_EXT)}let de={[Od]:i.ZERO,[zd]:i.ONE,[Bd]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function he(z,Ee,Ce,Ve,Oe,ot,lt,pt,wt,ft){if(z===_i){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),z!==kd){if(z!==_||ft!==E){if((y!==Ni||w!==Ni)&&(i.blendEquation(i.FUNC_ADD),y=Ni,w=Ni),ft)switch(z){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zt:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(z){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}M=null,A=null,T=null,D=null,v.set(0,0,0),b=0,_=z,E=ft}return}Oe=Oe||Ee,ot=ot||Ce,lt=lt||Ve,(Ee!==y||Oe!==w)&&(i.blendEquationSeparate(ee[Ee],ee[Oe]),y=Ee,w=Oe),(Ce!==M||Ve!==A||ot!==T||lt!==D)&&(i.blendFuncSeparate(de[Ce],de[Ve],de[ot],de[lt]),M=Ce,A=Ve,T=ot,D=lt),(pt.equals(v)===!1||wt!==b)&&(i.blendColor(pt.r,pt.g,pt.b,wt),v.copy(pt),b=wt),_=z,E=!1}function De(z,Ee){z.side===Ot?Ae(i.CULL_FACE):Te(i.CULL_FACE);let Ce=z.side===sn;Ee&&(Ce=!Ce),Pe(Ce),z.blending===Ts&&z.transparent===!1?he(_i):he(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Ve=z.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),O(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function R(z){z!==Dd?(Te(i.CULL_FACE),z!==Y&&(z===lh?i.cullFace(i.BACK):z===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),Y=z}function S(z){z!==I&&(q&&i.lineWidth(z),I=z)}function O(z,Ee,Ce){z?(Te(i.POLYGON_OFFSET_FILL),(L!==Ee||V!==Ce)&&(i.polygonOffset(Ee,Ce),L=Ee,V=Ce)):Ae(i.POLYGON_OFFSET_FILL)}function j(z){z?Te(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function N(z){z===void 0&&(z=i.TEXTURE0+Q-1),H!==z&&(i.activeTexture(z),H=z)}function G(z,Ee,Ce){Ce===void 0&&(H===null?Ce=i.TEXTURE0+Q-1:Ce=H);let Ve=te[Ce];Ve===void 0&&(Ve={type:void 0,texture:void 0},te[Ce]=Ve),(Ve.type!==z||Ve.texture!==Ee)&&(H!==Ce&&(i.activeTexture(Ce),H=Ce),i.bindTexture(z,Ee||we[z]),Ve.type=z,Ve.texture=Ee)}function ye(){let z=te[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function xe(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function Ue(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch{}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch{}}function K(){try{i.texImage2D.apply(i,arguments)}catch{}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch{}}function me(z){ce.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ce.copy(z))}function Ze(z){be.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),be.copy(z))}function Je(z,Ee){let Ce=u.get(Ee);Ce===void 0&&(Ce=new WeakMap,u.set(Ee,Ce));let Ve=Ce.get(z);Ve===void 0&&(Ve=i.getUniformBlockIndex(Ee,z.name),Ce.set(z,Ve))}function Ge(z,Ee){let Ve=u.get(Ee).get(z);h.get(Ee)!==Ve&&(i.uniformBlockBinding(Ee,Ve,z.__bindingPointIndex),h.set(Ee,Ve))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},H=null,te={},d={},g=new WeakMap,x=[],p=null,m=!1,_=null,y=null,M=null,A=null,w=null,T=null,D=null,v=new Be(0,0,0),b=0,E=!1,P=null,Y=null,I=null,L=null,V=null,ce.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Te,disable:Ae,bindFramebuffer:Ye,drawBuffers:U,useProgram:ve,setBlending:he,setMaterial:De,setFlipSided:Pe,setCullFace:R,setLineWidth:S,setPolygonOffset:O,setScissorTest:j,activeTexture:N,bindTexture:G,unbindTexture:ye,compressedTexImage2D:ie,compressedTexImage3D:xe,texImage2D:K,texImage3D:Ie,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Xe,texStorage3D:_e,texSubImage2D:Ue,texSubImage3D:Ne,compressedTexSubImage2D:fe,compressedTexSubImage3D:je,scissor:me,viewport:Ze,reset:ge}}function yx(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Do("canvas")}function x(R,S,O,j){let N=1;if((R.width>j||R.height>j)&&(N=j/Math.max(R.width,R.height)),N<1||S===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let G=S?vl:Math.floor,ye=G(N*R.width),ie=G(N*R.height);u===void 0&&(u=g(ye,ie));let xe=O?g(ye,ie):u;return xe.width=ye,xe.height=ie,xe.getContext("2d").drawImage(R,0,0,ye,ie),xe}else return"data"in R,R;return R}function p(R){return Wh(R.width)&&Wh(R.height)}function m(R){return a?!1:R.wrapS!==ln||R.wrapT!==ln||R.minFilter!==an&&R.minFilter!==bn}function _(R,S){return R.generateMipmaps&&S&&R.minFilter!==an&&R.minFilter!==bn}function y(R){i.generateMipmap(R)}function M(R,S,O,j,N=!1){if(a===!1)return S;if(R!==null&&i[R]!==void 0)return i[R];let G=S;if(S===i.RED&&(O===i.FLOAT&&(G=i.R32F),O===i.HALF_FLOAT&&(G=i.R16F),O===i.UNSIGNED_BYTE&&(G=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(G=i.R8UI),O===i.UNSIGNED_SHORT&&(G=i.R16UI),O===i.UNSIGNED_INT&&(G=i.R32UI),O===i.BYTE&&(G=i.R8I),O===i.SHORT&&(G=i.R16I),O===i.INT&&(G=i.R32I)),S===i.RG&&(O===i.FLOAT&&(G=i.RG32F),O===i.HALF_FLOAT&&(G=i.RG16F),O===i.UNSIGNED_BYTE&&(G=i.RG8)),S===i.RGBA){let ye=N?Co:Mt.getTransfer(j);O===i.FLOAT&&(G=i.RGBA32F),O===i.HALF_FLOAT&&(G=i.RGBA16F),O===i.UNSIGNED_BYTE&&(G=ye===Rt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function A(R,S,O){return _(R,O)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){return R===an||R===dh||R===Da?i.NEAREST:i.LINEAR}function T(R){let S=R.target;S.removeEventListener("dispose",T),v(S),S.isVideoTexture&&h.delete(S)}function D(R){let S=R.target;S.removeEventListener("dispose",D),E(S)}function v(R){let S=n.get(R);if(S.__webglInit===void 0)return;let O=R.source,j=f.get(O);if(j){let N=j[S.__cacheKey];N.usedTimes--,N.usedTimes===0&&b(R),Object.keys(j).length===0&&f.delete(O)}n.remove(R)}function b(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let O=R.source,j=f.get(O);delete j[S.__cacheKey],o.memory.textures--}function E(R){let S=R.texture,O=n.get(R),j=n.get(S);if(j.__webglTexture!==void 0&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(O.__webglFramebuffer[N]))for(let G=0;G<O.__webglFramebuffer[N].length;G++)i.deleteFramebuffer(O.__webglFramebuffer[N][G]);else i.deleteFramebuffer(O.__webglFramebuffer[N]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[N])}else{if(Array.isArray(O.__webglFramebuffer))for(let N=0;N<O.__webglFramebuffer.length;N++)i.deleteFramebuffer(O.__webglFramebuffer[N]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let N=0;N<O.__webglColorRenderbuffer.length;N++)O.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[N]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let N=0,G=S.length;N<G;N++){let ye=n.get(S[N]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(S[N])}n.remove(S),n.remove(R)}let P=0;function Y(){P=0}function I(){let R=P;return R>=s.maxTextures,P+=1,R}function L(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function V(R,S){let O=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let j=R.image;if(j!==null){if(j.complete!==!1){ce(O,R,S);return}}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function Q(R,S){let O=n.get(R);if(R.version>0&&O.__version!==R.version){ce(O,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function q(R,S){let O=n.get(R);if(R.version>0&&O.__version!==R.version){ce(O,R,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function $(R,S){let O=n.get(R);if(R.version>0&&O.__version!==R.version){be(O,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let X={[Bn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},H={[an]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[up]:i.LINEAR_MIPMAP_NEAREST,[_r]:i.LINEAR_MIPMAP_LINEAR},te={[Sp]:i.NEVER,[Cp]:i.ALWAYS,[wp]:i.LESS,[Ju]:i.LEQUAL,[Tp]:i.EQUAL,[Rp]:i.GEQUAL,[Ap]:i.GREATER,[Ep]:i.NOTEQUAL};function Z(R,S,O){if(O?(i.texParameteri(R,i.TEXTURE_WRAP_S,X[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,X[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,X[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,H[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,H[S.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),S.wrapS!==ln||S.wrapT,i.texParameteri(R,i.TEXTURE_MAG_FILTER,w(S.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==an&&S.minFilter),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let j=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===an||S.minFilter!==Da&&S.minFilter!==_r||S.type===bi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Mr&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function F(R,S){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let j=S.source,N=f.get(j);N===void 0&&(N={},f.set(j,N));let G=L(S);if(G!==R.__cacheKey){N[G]===void 0&&(N[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),N[G].usedTimes++;let ye=N[R.__cacheKey];ye!==void 0&&(N[R.__cacheKey].usedTimes--,ye.usedTimes===0&&b(S)),R.__cacheKey=G,R.__webglTexture=N[G].texture}return O}function ce(R,S,O){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let N=F(R,S),G=S.source;t.bindTexture(j,R.__webglTexture,i.TEXTURE0+O);let ye=n.get(G);if(G.version!==ye.__version||N===!0){t.activeTexture(i.TEXTURE0+O);let ie=Mt.getPrimaries(Mt.workingColorSpace),xe=S.colorSpace===_n?null:Mt.getPrimaries(S.colorSpace),Ue=S.colorSpace===_n||ie===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ne=m(S)&&p(S.image)===!1,fe=x(S.image,Ne,!1,s.maxTextureSize);fe=Pe(S,fe);let je=p(fe)||a,Xe=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),K=M(S.internalFormat,Xe,_e,S.colorSpace,S.isVideoTexture);Z(j,S,je);let Ie,me=S.mipmaps,Ze=a&&S.isVideoTexture!==!0&&K!==Zu,Je=ye.__version===void 0||N===!0,Ge=A(S,fe,je);if(S.isDepthTexture)K=i.DEPTH_COMPONENT,a?S.type===bi?K=i.DEPTH_COMPONENT32F:S.type===yi?K=i.DEPTH_COMPONENT24:S.type===Ui?K=i.DEPTH24_STENCIL8:K=i.DEPTH_COMPONENT16:S.type,S.format===Fi&&K===i.DEPTH_COMPONENT&&S.type!==cc&&S.type!==yi&&(S.type=yi,_e=r.convert(S.type)),S.format===Ps&&K===i.DEPTH_COMPONENT&&(K=i.DEPTH_STENCIL,S.type!==Ui&&(S.type=Ui,_e=r.convert(S.type))),Je&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,K,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,K,fe.width,fe.height,0,Xe,_e,null));else if(S.isDataTexture)if(me.length>0&&je){Ze&&Je&&t.texStorage2D(i.TEXTURE_2D,Ge,K,me[0].width,me[0].height);for(let ge=0,z=me.length;ge<z;ge++)Ie=me[ge],Ze?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Xe,_e,Ie.data):t.texImage2D(i.TEXTURE_2D,ge,K,Ie.width,Ie.height,0,Xe,_e,Ie.data);S.generateMipmaps=!1}else Ze?(Je&&t.texStorage2D(i.TEXTURE_2D,Ge,K,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Xe,_e,fe.data)):t.texImage2D(i.TEXTURE_2D,0,K,fe.width,fe.height,0,Xe,_e,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,K,me[0].width,me[0].height,fe.depth);for(let ge=0,z=me.length;ge<z;ge++)Ie=me[ge],S.format!==In?Xe!==null&&(Ze?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ie.width,Ie.height,fe.depth,Xe,Ie.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,K,Ie.width,Ie.height,fe.depth,0,Ie.data,0,0)):Ze?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ie.width,Ie.height,fe.depth,Xe,_e,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,K,Ie.width,Ie.height,fe.depth,0,Xe,_e,Ie.data)}else{Ze&&Je&&t.texStorage2D(i.TEXTURE_2D,Ge,K,me[0].width,me[0].height);for(let ge=0,z=me.length;ge<z;ge++)Ie=me[ge],S.format!==In?Xe!==null&&(Ze?t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Xe,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,K,Ie.width,Ie.height,0,Ie.data)):Ze?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Xe,_e,Ie.data):t.texImage2D(i.TEXTURE_2D,ge,K,Ie.width,Ie.height,0,Xe,_e,Ie.data)}else if(S.isDataArrayTexture)Ze?(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,K,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Xe,_e,fe.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,fe.width,fe.height,fe.depth,0,Xe,_e,fe.data);else if(S.isData3DTexture)Ze?(Je&&t.texStorage3D(i.TEXTURE_3D,Ge,K,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Xe,_e,fe.data)):t.texImage3D(i.TEXTURE_3D,0,K,fe.width,fe.height,fe.depth,0,Xe,_e,fe.data);else if(S.isFramebufferTexture){if(Je)if(Ze)t.texStorage2D(i.TEXTURE_2D,Ge,K,fe.width,fe.height);else{let ge=fe.width,z=fe.height;for(let Ee=0;Ee<Ge;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,K,ge,z,0,Xe,_e,null),ge>>=1,z>>=1}}else if(me.length>0&&je){Ze&&Je&&t.texStorage2D(i.TEXTURE_2D,Ge,K,me[0].width,me[0].height);for(let ge=0,z=me.length;ge<z;ge++)Ie=me[ge],Ze?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Xe,_e,Ie):t.texImage2D(i.TEXTURE_2D,ge,K,Xe,_e,Ie);S.generateMipmaps=!1}else Ze?(Je&&t.texStorage2D(i.TEXTURE_2D,Ge,K,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,_e,fe)):t.texImage2D(i.TEXTURE_2D,0,K,Xe,_e,fe);_(S,je)&&y(j),ye.__version=G.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function be(R,S,O){if(S.image.length!==6)return;let j=F(R,S),N=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let G=n.get(N);if(N.version!==G.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let ye=Mt.getPrimaries(Mt.workingColorSpace),ie=S.colorSpace===_n?null:Mt.getPrimaries(S.colorSpace),xe=S.colorSpace===_n||ye===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ue=S.isCompressedTexture||S.image[0].isCompressedTexture,Ne=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let ge=0;ge<6;ge++)!Ue&&!Ne?fe[ge]=x(S.image[ge],!1,!0,s.maxCubemapSize):fe[ge]=Ne?S.image[ge].image:S.image[ge],fe[ge]=Pe(S,fe[ge]);let je=fe[0],Xe=p(je)||a,_e=r.convert(S.format,S.colorSpace),K=r.convert(S.type),Ie=M(S.internalFormat,_e,K,S.colorSpace),me=a&&S.isVideoTexture!==!0,Ze=G.__version===void 0||j===!0,Je=A(S,je,Xe);Z(i.TEXTURE_CUBE_MAP,S,Xe);let Ge;if(Ue){me&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ie,je.width,je.height);for(let ge=0;ge<6;ge++){Ge=fe[ge].mipmaps;for(let z=0;z<Ge.length;z++){let Ee=Ge[z];S.format!==In?_e!==null&&(me?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z,0,0,Ee.width,Ee.height,_e,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z,Ie,Ee.width,Ee.height,0,Ee.data)):me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z,0,0,Ee.width,Ee.height,_e,K,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z,Ie,Ee.width,Ee.height,0,_e,K,Ee.data)}}}else{Ge=S.mipmaps,me&&Ze&&(Ge.length>0&&Je++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ie,fe[0].width,fe[0].height));for(let ge=0;ge<6;ge++)if(Ne){me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe[ge].width,fe[ge].height,_e,K,fe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ie,fe[ge].width,fe[ge].height,0,_e,K,fe[ge].data);for(let z=0;z<Ge.length;z++){let Ce=Ge[z].image[ge].image;me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z+1,0,0,Ce.width,Ce.height,_e,K,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z+1,Ie,Ce.width,Ce.height,0,_e,K,Ce.data)}}else{me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_e,K,fe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ie,_e,K,fe[ge]);for(let z=0;z<Ge.length;z++){let Ee=Ge[z];me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z+1,0,0,_e,K,Ee.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,z+1,Ie,_e,K,Ee.image[ge])}}}_(S,Xe)&&y(i.TEXTURE_CUBE_MAP),G.__version=N.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ae(R,S,O,j,N,G){let ye=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),xe=M(O.internalFormat,ye,ie,O.colorSpace);if(!n.get(S).__hasExternalTextures){let Ne=Math.max(1,S.width>>G),fe=Math.max(1,S.height>>G);N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?t.texImage3D(N,G,xe,Ne,fe,S.depth,0,ye,ie,null):t.texImage2D(N,G,xe,Ne,fe,0,ye,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,N,n.get(O).__webglTexture,0,de(S)):(N===i.TEXTURE_2D||N>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,N,n.get(O).__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let j=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||he(S)){let N=S.depthTexture;N&&N.isDepthTexture&&(N.type===bi?j=i.DEPTH_COMPONENT32F:N.type===yi&&(j=i.DEPTH_COMPONENT24));let G=de(S);he(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,j,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,G,j,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){let j=de(S);O&&he(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,S.width,S.height):he(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let j=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let N=0;N<j.length;N++){let G=j[N],ye=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),xe=M(G.internalFormat,ye,ie,G.colorSpace),Ue=de(S);O&&he(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,xe,S.width,S.height):he(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let j=n.get(S.depthTexture).__webglTexture,N=de(S);if(S.depthTexture.format===Fi)he(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Ps)he(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ae(R){let S=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Te(S.__webglFramebuffer,R)}else if(O){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]=i.createRenderbuffer(),we(S.__webglDepthbuffer[j],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),we(S.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(R,S,O){let j=n.get(R);S!==void 0&&ae(j.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ae(R)}function U(R){let S=R.texture,O=n.get(R),j=n.get(S);R.addEventListener("dispose",D),R.isWebGLMultipleRenderTargets!==!0&&(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++);let N=R.isWebGLCubeRenderTarget===!0,G=R.isWebGLMultipleRenderTargets===!0,ye=p(R)||a;if(N){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(a&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let xe=0;xe<S.mipmaps.length;xe++)O.__webglFramebuffer[ie][xe]=i.createFramebuffer()}else O.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)O.__webglFramebuffer[ie]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(G&&s.drawBuffers){let ie=R.texture;for(let xe=0,Ue=ie.length;xe<Ue;xe++){let Ne=n.get(ie[xe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&R.samples>0&&he(R)===!1){let ie=G?S:[S];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xe=0;xe<ie.length;xe++){let Ue=ie[xe];O.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xe]);let Ne=r.convert(Ue.format,Ue.colorSpace),fe=r.convert(Ue.type),je=M(Ue.internalFormat,Ne,fe,Ue.colorSpace,R.isXRRenderTarget===!0),Xe=de(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,je,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,O.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),we(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Z(i.TEXTURE_CUBE_MAP,S,ye);for(let ie=0;ie<6;ie++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)ae(O.__webglFramebuffer[ie][xe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe);else ae(O.__webglFramebuffer[ie],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(S,ye)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){let ie=R.texture;for(let xe=0,Ue=ie.length;xe<Ue;xe++){let Ne=ie[xe],fe=n.get(Ne);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Z(i.TEXTURE_2D,Ne,ye),ae(O.__webglFramebuffer,R,Ne,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),_(Ne,ye)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&a&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),Z(ie,S,ye),a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)ae(O.__webglFramebuffer[xe],R,S,i.COLOR_ATTACHMENT0,ie,xe);else ae(O.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ie,0);_(S,ye)&&y(ie),t.unbindTexture()}R.depthBuffer&&Ae(R)}function ve(R){let S=p(R)||a,O=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let j=0,N=O.length;j<N;j++){let G=O[j];if(_(G,S)){let ye=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ie=n.get(G).__webglTexture;t.bindTexture(ye,ie),y(ye),t.unbindTexture()}}}function ee(R){if(a&&R.samples>0&&he(R)===!1){let S=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],O=R.width,j=R.height,N=i.COLOR_BUFFER_BIT,G=[],ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(R),xe=R.isWebGLMultipleRenderTargets===!0;if(xe)for(let Ue=0;Ue<S.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Ue=0;Ue<S.length;Ue++){G.push(i.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&G.push(ye);let Ne=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(Ne===!1&&(R.depthBuffer&&(N|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(N|=i.STENCIL_BUFFER_BIT)),xe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue]),Ne===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ye])),xe){let fe=n.get(S[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,N,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ue=0;Ue<S.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue]);let Ne=n.get(S[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}}function de(R){return Math.min(s.maxSamples,R.samples)}function he(R){let S=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Pe(R,S){let O=R.colorSpace,j=R.format,N=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===_l||O!==ri&&O!==_n&&Mt.getTransfer(O)===Rt&&a===!1&&(e.has("EXT_sRGB")===!0&&j===In?(R.format=_l,R.minFilter=bn,R.generateMipmaps=!1):S=No.sRGBToLinear(S)),S}this.allocateTextureUnit=I,this.resetTextureUnits=Y,this.setTexture2D=V,this.setTexture2DArray=Q,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=Ye,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=he}function bx(i,e,t){let n=t.isWebGL2;function s(r,o=_n){let a,l=Mt.getTransfer(o);if(r===vi)return i.UNSIGNED_BYTE;if(r===Vu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Wu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===fp)return i.BYTE;if(r===dp)return i.SHORT;if(r===cc)return i.UNSIGNED_SHORT;if(r===Gu)return i.INT;if(r===yi)return i.UNSIGNED_INT;if(r===bi)return i.FLOAT;if(r===Mr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===pp)return i.ALPHA;if(r===In)return i.RGBA;if(r===mp)return i.LUMINANCE;if(r===gp)return i.LUMINANCE_ALPHA;if(r===Fi)return i.DEPTH_COMPONENT;if(r===Ps)return i.DEPTH_STENCIL;if(r===_l)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===xp)return i.RED;if(r===Xu)return i.RED_INTEGER;if(r===yp)return i.RG;if(r===Yu)return i.RG_INTEGER;if(r===qu)return i.RGBA_INTEGER;if(r===Na||r===ka||r===Ua||r===Fa)if(l===Rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Na)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Na)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===mh||r===gh||r===xh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ph)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===yh||r===bh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===yh)return l===Rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===bh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_h||r===Mh||r===vh||r===Sh||r===wh||r===Th||r===Ah||r===Eh||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===Dh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===_h)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Th)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ah)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ch)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ph)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ih)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dh)return l===Rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oa||r===Nh||r===kh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Oa)return l===Rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===bp||r===Uh||r===Fh||r===Oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Oa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ui?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var kl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ul=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,_=[],y=[],M=new Me,A=null,w=new Qt;w.layers.enable(1),w.viewport=new $t;let T=new Qt;T.layers.enable(2),T.viewport=new $t;let D=[w,T],v=new kl;v.layers.enable(1),v.layers.enable(2);let b=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let F=_[Z];return F===void 0&&(F=new mr,_[Z]=F),F.getTargetRaySpace()},this.getControllerGrip=function(Z){let F=_[Z];return F===void 0&&(F=new mr,_[Z]=F),F.getGripSpace()},this.getHand=function(Z){let F=_[Z];return F===void 0&&(F=new mr,_[Z]=F),F.getHandSpace()};function P(Z){let F=y.indexOf(Z.inputSource);if(F===-1)return;let ce=_[F];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||o),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",I);for(let Z=0;Z<_.length;Z++){let F=y[Z];F!==null&&(y[Z]=null,_[Z].disconnect(F))}b=null,E=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new oi(d.framebufferWidth,d.framebufferHeight,{format:In,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,ce=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=x.stencil?Ps:Fi,ce=x.stencil?Ui:yi);let ae={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new oi(f.textureWidth,f.textureHeight,{format:In,type:vi,depthTexture:new Xo(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let we=e.properties.get(m);we.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(Z){for(let F=0;F<Z.removed.length;F++){let ce=Z.removed[F],be=y.indexOf(ce);be>=0&&(y[be]=null,_[be].disconnect(ce))}for(let F=0;F<Z.added.length;F++){let ce=Z.added[F],be=y.indexOf(ce);if(be===-1){for(let we=0;we<_.length;we++)if(we>=y.length){y.push(ce),be=we;break}else if(y[we]===null){y[we]=ce,be=we;break}if(be===-1)break}let ae=_[be];ae&&ae.connect(ce)}}let L=new B,V=new B;function Q(Z,F,ce){L.setFromMatrixPosition(F.matrixWorld),V.setFromMatrixPosition(ce.matrixWorld);let be=L.distanceTo(V),ae=F.projectionMatrix.elements,we=ce.projectionMatrix.elements,Te=ae[14]/(ae[10]-1),Ae=ae[14]/(ae[10]+1),Ye=(ae[9]+1)/ae[5],U=(ae[9]-1)/ae[5],ve=(ae[8]-1)/ae[0],ee=(we[8]+1)/we[0],de=Te*ve,he=Te*ee,De=be/(-ve+ee),Pe=De*-ve;F.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Pe),Z.translateZ(De),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let R=Te+De,S=Ae+De,O=de-Pe,j=he+(be-Pe),N=Ye*Ae/S*R,G=U*Ae/S*R;Z.projectionMatrix.makePerspective(O,j,N,G,R,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function q(Z,F){F===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(F.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;v.near=T.near=w.near=Z.near,v.far=T.far=w.far=Z.far,(b!==v.near||E!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,E=v.far);let F=Z.parent,ce=v.cameras;q(v,F);for(let be=0;be<ce.length;be++)q(ce[be],F);ce.length===2?Q(v,w,T):v.projectionMatrix.copy(w.projectionMatrix),$(Z,v,F)};function $(Z,F,ce){ce===null?Z.matrix.copy(F.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(F.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(F.projectionMatrix),Z.projectionMatrixInverse.copy(F.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ml*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)};let X=null;function H(Z,F){if(h=F.getViewerPose(c||o),g=F,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let be=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,be=!0);for(let ae=0;ae<ce.length;ae++){let we=ce[ae],Te=null;if(d!==null)Te=d.getViewport(we);else{let Ye=u.getViewSubImage(f,we);Te=Ye.viewport,ae===0&&(e.setRenderTargetTextures(m,Ye.colorTexture,f.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(m))}let Ae=D[ae];Ae===void 0&&(Ae=new Qt,Ae.layers.enable(ae),Ae.viewport=new $t,D[ae]=Ae),Ae.matrix.fromArray(we.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(we.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Te.x,Te.y,Te.width,Te.height),ae===0&&(v.matrix.copy(Ae.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),be===!0&&v.cameras.push(Ae)}}for(let ce=0;ce<_.length;ce++){let be=y[ce],ae=_[ce];be!==null&&ae!==void 0&&ae.update(be,F,c||o)}X&&X(Z,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let te=new ef;te.setAnimationLoop(H),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}};function Mx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function c(_,y){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));let A=y.program;n.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let y=u();_.__bindingPointIndex=y;let M=i.createBuffer(),A=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return 0}function f(_){let y=s[_.id],M=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=M.length;w<T;w++){let D=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,b=D.length;v<b;v++){let E=D[v];if(d(E,w,v,A)===!0){let P=E.__offset,Y=Array.isArray(E.value)?E.value:[E.value],I=0;for(let L=0;L<Y.length;L++){let V=Y[L],Q=x(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,P+I,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,M,A){let w=_.value,T=y+"_"+M;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let D=A[T];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[T]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(_){let y=_.uniforms,M=0,A=16;for(let T=0,D=y.length;T<D;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,E=v.length;b<E;b++){let P=v[b],Y=Array.isArray(P.value)?P.value:[P.value];for(let I=0,L=Y.length;I<L;I++){let V=Y[I],Q=x(V),q=M%A;q!==0&&A-q<Q.boundary&&(M+=A-q),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=Q.storage}}}let w=M%A;return w>0&&(M+=A-w),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture,y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var zi=class{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let y=this,M=!1,A=0,w=0,T=null,D=-1,v=null,b=new $t,E=new $t,P=null,Y=new Be(0),I=0,L=t.width,V=t.height,Q=1,q=null,$=null,X=new $t(0,0,L,V),H=new $t(0,0,L,V),te=!1,Z=new vr,F=!1,ce=!1,be=null,ae=new yt,we=new Me,Te=new B,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return T===null?Q:1}let U=n;function ve(C,J){for(let se=0;se<C.length;se++){let re=C[se],ne=t.getContext(re,J);if(ne!==null)return ne}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let J=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&J.shift(),U=ve(J,C),U===null)throw ve(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext,U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw C}let ee,de,he,De,Pe,R,S,O,j,N,G,ye,ie,xe,Ue,Ne,fe,je,Xe,_e,K,Ie,me,Ze;function Je(){ee=new Hg(U),de=new kg(U,ee,e),ee.init(de),Ie=new bx(U,ee,de),he=new xx(U,ee,de),De=new Wg(U),Pe=new rx,R=new yx(U,ee,he,Pe,de,Ie,De),S=new Fg(y),O=new Bg(y),j=new jp(U,de),me=new Dg(U,ee,j,de),N=new Gg(U,j,De,me),G=new Zg(U,N,j,De),Xe=new qg(U,de,R),Ne=new Ug(Pe),ye=new sx(y,S,O,ee,de,me,Ne),ie=new Mx(y,Pe),xe=new ax,Ue=new dx(ee,de),je=new Lg(y,S,O,he,G,f,l),fe=new gx(y,G,de),Ze=new vx(U,De,de,he),_e=new Ng(U,ee,De,de),K=new Vg(U,ee,De,de),De.programs=ye.programs,y.capabilities=de,y.extensions=ee,y.properties=Pe,y.renderLists=xe,y.shadowMap=fe,y.state=he,y.info=De}Je();let Ge=new Ul(y,U);this.xr=Ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(L,V,!1))},this.getSize=function(C){return C.set(L,V)},this.setSize=function(C,J,se=!0){Ge.isPresenting||(L=C,V=J,t.width=Math.floor(C*Q),t.height=Math.floor(J*Q),se===!0&&(t.style.width=C+"px",t.style.height=J+"px"),this.setViewport(0,0,C,J))},this.getDrawingBufferSize=function(C){return C.set(L*Q,V*Q).floor()},this.setDrawingBufferSize=function(C,J,se){L=C,V=J,Q=se,t.width=Math.floor(C*se),t.height=Math.floor(J*se),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(X)},this.setViewport=function(C,J,se,re){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,J,se,re),he.viewport(b.copy(X).multiplyScalar(Q).floor())},this.getScissor=function(C){return C.copy(H)},this.setScissor=function(C,J,se,re){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,J,se,re),he.scissor(E.copy(H).multiplyScalar(Q).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){he.setScissorTest(te=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(C=!0,J=!0,se=!0){let re=0;if(C){let ne=!1;if(T!==null){let Fe=T.texture.format;ne=Fe===qu||Fe===Yu||Fe===Xu}if(ne){let Fe=T.texture.type,We=Fe===vi||Fe===yi||Fe===cc||Fe===Ui||Fe===Vu||Fe===Wu,$e=je.getClearColor(),Qe=je.getClearAlpha(),qe=$e.r,tt=$e.g,rt=$e.b;We?(d[0]=qe,d[1]=tt,d[2]=rt,d[3]=Qe,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=qe,g[1]=tt,g[2]=rt,g[3]=Qe,U.clearBufferiv(U.COLOR,0,g))}else re|=U.COLOR_BUFFER_BIT}J&&(re|=U.DEPTH_BUFFER_BIT),se&&(re|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),xe.dispose(),Ue.dispose(),Pe.dispose(),S.dispose(),O.dispose(),G.dispose(),me.dispose(),Ze.dispose(),ye.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",wt),Ge.removeEventListener("sessionend",ft),be&&(be.dispose(),be=null),Ut.stop()};function ge(C){C.preventDefault(),M=!0}function z(){M=!1;let C=De.autoReset,J=fe.enabled,se=fe.autoUpdate,re=fe.needsUpdate,ne=fe.type;Je(),De.autoReset=C,fe.enabled=J,fe.autoUpdate=se,fe.needsUpdate=re,fe.type=ne}function Ee(C){}function Ce(C){let J=C.target;J.removeEventListener("dispose",Ce),Ve(J)}function Ve(C){Oe(C),Pe.remove(C)}function Oe(C){let J=Pe.get(C).programs;J!==void 0&&(J.forEach(function(se){ye.releaseProgram(se)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,se,re,ne,Fe){J===null&&(J=Ae);let We=ne.isMesh&&ne.matrixWorld.determinant()<0,$e=Or(C,J,se,re,ne);he.setMaterial(re,We);let Qe=se.index,qe=1;if(re.wireframe===!0){if(Qe=N.getWireframeAttribute(se),Qe===void 0)return;qe=2}let tt=se.drawRange,rt=se.attributes.position,kt=tt.start*qe,Ft=(tt.start+tt.count)*qe;Fe!==null&&(kt=Math.max(kt,Fe.start*qe),Ft=Math.min(Ft,(Fe.start+Fe.count)*qe)),Qe!==null?(kt=Math.max(kt,0),Ft=Math.min(Ft,Qe.count)):rt!=null&&(kt=Math.max(kt,0),Ft=Math.min(Ft,rt.count));let At=Ft-kt;if(At<0||At===1/0)return;me.setup(ne,re,$e,se,Qe);let jt,Et=_e;if(Qe!==null&&(jt=j.get(Qe),Et=K,Et.setIndex(jt)),ne.isMesh)re.wireframe===!0?(he.setLineWidth(re.wireframeLinewidth*Ye()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(ne.isLine){let nt=re.linewidth;nt===void 0&&(nt=1),he.setLineWidth(nt*Ye()),ne.isLineSegments?Et.setMode(U.LINES):ne.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else ne.isPoints?Et.setMode(U.POINTS):ne.isSprite&&Et.setMode(U.TRIANGLES);if(ne.isBatchedMesh)Et.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)Et.renderInstances(kt,At,ne.count);else if(se.isInstancedBufferGeometry){let nt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Un=Math.min(se.instanceCount,nt);Et.renderInstances(kt,At,Un)}else Et.render(kt,At)};function ot(C,J,se){C.transparent===!0&&C.side===Ot&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,hi(C,J,se),C.side=Si,C.needsUpdate=!0,hi(C,J,se),C.side=Ot):hi(C,J,se)}this.compile=function(C,J,se=null){se===null&&(se=C),p=Ue.get(se),p.init(),_.push(p),se.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),C!==se&&C.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights(y._useLegacyLights);let re=new Set;return C.traverse(function(ne){let Fe=ne.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let $e=Fe[We];ot($e,se,ne),re.add($e)}else ot(Fe,se,ne),re.add(Fe)}),_.pop(),p=null,re},this.compileAsync=function(C,J,se=null){let re=this.compile(C,J,se);return new Promise(ne=>{function Fe(){if(re.forEach(function(We){Pe.get(We).currentProgram.isReady()&&re.delete(We)}),re.size===0){ne(C);return}setTimeout(Fe,10)}ee.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let lt=null;function pt(C){lt&&lt(C)}function wt(){Ut.stop()}function ft(){Ut.start()}let Ut=new ef;Ut.setAnimationLoop(pt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(C){lt=C,Ge.setAnimationLoop(C),C===null?Ut.stop():Ut.start()},Ge.addEventListener("sessionstart",wt),Ge.addEventListener("sessionend",ft),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0||M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(J),J=Ge.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,J,T),p=Ue.get(C,_.length),p.init(),_.push(p),ae.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(ae),ce=this.localClippingEnabled,F=Ne.init(this.clippingPlanes,ce),x=xe.get(C,m.length),x.init(),m.push(x),mt(C,J,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(q,$),this.info.render.frame++,F===!0&&Ne.beginShadows();let se=p.state.shadowsArray;if(fe.render(se,C,J),F===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),je.render(x,C),p.setupLights(y._useLegacyLights),J.isArrayCamera){let re=J.cameras;for(let ne=0,Fe=re.length;ne<Fe;ne++){let We=re[ne];xn(x,C,We,We.viewport)}}else xn(x,C,J);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(y,C,J),me.resetDefaultState(),D=-1,v=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function mt(C,J,se,re){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){re&&Te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ae);let We=G.update(C),$e=C.material;$e.visible&&x.push(C,We,$e,se,Te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let We=G.update(C),$e=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Te.copy(C.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Te.copy(We.boundingSphere.center)),Te.applyMatrix4(C.matrixWorld).applyMatrix4(ae)),Array.isArray($e)){let Qe=We.groups;for(let qe=0,tt=Qe.length;qe<tt;qe++){let rt=Qe[qe],kt=$e[rt.materialIndex];kt&&kt.visible&&x.push(C,We,kt,se,Te.z,rt)}}else $e.visible&&x.push(C,We,$e,se,Te.z,null)}}let Fe=C.children;for(let We=0,$e=Fe.length;We<$e;We++)mt(Fe[We],J,se,re)}function xn(C,J,se,re){let ne=C.opaque,Fe=C.transmissive,We=C.transparent;p.setupLightsView(se),F===!0&&Ne.setGlobalState(y.clippingPlanes,se),Fe.length>0&&Ri(ne,Fe,J,se),re&&he.viewport(b.copy(re)),ne.length>0&&kn(ne,J,se),Fe.length>0&&kn(Fe,J,se),We.length>0&&kn(We,J,se),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ri(C,J,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;let Fe=de.isWebGL2;be===null&&(be=new oi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?Mr:vi,minFilter:_r,samples:Fe?4:0})),y.getDrawingBufferSize(we),Fe?be.setSize(we.x,we.y):be.setSize(vl(we.x),vl(we.y));let We=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(Y),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let $e=y.toneMapping;y.toneMapping=Mi,kn(C,se,re),R.updateMultisampleRenderTarget(be),R.updateRenderTargetMipmap(be);let Qe=!1;for(let qe=0,tt=J.length;qe<tt;qe++){let rt=J[qe],kt=rt.object,Ft=rt.geometry,At=rt.material,jt=rt.group;if(At.side===Ot&&kt.layers.test(re.layers)){let Et=At.side;At.side=sn,At.needsUpdate=!0,fn(kt,se,re,Ft,At,jt),At.side=Et,At.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(be),R.updateRenderTargetMipmap(be)),y.setRenderTarget(We),y.setClearColor(Y,I),y.toneMapping=$e}function kn(C,J,se){let re=J.isScene===!0?J.overrideMaterial:null;for(let ne=0,Fe=C.length;ne<Fe;ne++){let We=C[ne],$e=We.object,Qe=We.geometry,qe=re===null?We.material:re,tt=We.group;$e.layers.test(se.layers)&&fn($e,J,se,Qe,qe,tt)}}function fn(C,J,se,re,ne,Fe){C.onBeforeRender(y,J,se,re,ne,Fe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ne.onBeforeRender(y,J,se,re,C,Fe),ne.transparent===!0&&ne.side===Ot&&ne.forceSinglePass===!1?(ne.side=sn,ne.needsUpdate=!0,y.renderBufferDirect(se,J,re,ne,C,Fe),ne.side=Si,ne.needsUpdate=!0,y.renderBufferDirect(se,J,re,ne,C,Fe),ne.side=Ot):y.renderBufferDirect(se,J,re,ne,C,Fe),C.onAfterRender(y,J,se,re,ne,Fe)}function hi(C,J,se){J.isScene!==!0&&(J=Ae);let re=Pe.get(C),ne=p.state.lights,Fe=p.state.shadowsArray,We=ne.state.version,$e=ye.getParameters(C,ne.state,Fe,J,se),Qe=ye.getProgramCacheKey($e),qe=re.programs;re.environment=C.isMeshStandardMaterial?J.environment:null,re.fog=J.fog,re.envMap=(C.isMeshStandardMaterial?O:S).get(C.envMap||re.environment),qe===void 0&&(C.addEventListener("dispose",Ce),qe=new Map,re.programs=qe);let tt=qe.get(Qe);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===We)return js(C,$e),tt}else $e.uniforms=ye.getUniforms(C),C.onBuild(se,$e,y),C.onBeforeCompile($e,y),tt=ye.acquireProgram($e,Qe),qe.set(Qe,tt),re.uniforms=$e.uniforms;let rt=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(rt.clippingPlanes=Ne.uniform),js(C,$e),re.needsLights=wn(C),re.lightsStateVersion=We,re.needsLights&&(rt.ambientLightColor.value=ne.state.ambient,rt.lightProbe.value=ne.state.probe,rt.directionalLights.value=ne.state.directional,rt.directionalLightShadows.value=ne.state.directionalShadow,rt.spotLights.value=ne.state.spot,rt.spotLightShadows.value=ne.state.spotShadow,rt.rectAreaLights.value=ne.state.rectArea,rt.ltc_1.value=ne.state.rectAreaLTC1,rt.ltc_2.value=ne.state.rectAreaLTC2,rt.pointLights.value=ne.state.point,rt.pointLightShadows.value=ne.state.pointShadow,rt.hemisphereLights.value=ne.state.hemi,rt.directionalShadowMap.value=ne.state.directionalShadowMap,rt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,rt.spotShadowMap.value=ne.state.spotShadowMap,rt.spotLightMatrix.value=ne.state.spotLightMatrix,rt.spotLightMap.value=ne.state.spotLightMap,rt.pointShadowMap.value=ne.state.pointShadowMap,rt.pointShadowMatrix.value=ne.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function $s(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=Es.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function js(C,J){let se=Pe.get(C);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function Or(C,J,se,re,ne){J.isScene!==!0&&(J=Ae),R.resetTextureUnits();let Fe=J.fog,We=re.isMeshStandardMaterial?J.environment:null,$e=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ri,Qe=(re.isMeshStandardMaterial?O:S).get(re.envMap||We),qe=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),rt=!!se.morphAttributes.position,kt=!!se.morphAttributes.normal,Ft=!!se.morphAttributes.color,At=Mi;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(At=y.toneMapping);let jt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Et=jt!==void 0?jt.length:0,nt=Pe.get(re),Un=p.state.lights;if(F===!0&&(ce===!0||C!==v)){let cn=C===v&&re.id===D;Ne.setState(re,C,cn)}let It=!1;re.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Un.state.version||nt.outputColorSpace!==$e||ne.isBatchedMesh&&nt.batching===!1||!ne.isBatchedMesh&&nt.batching===!0||ne.isInstancedMesh&&nt.instancing===!1||!ne.isInstancedMesh&&nt.instancing===!0||ne.isSkinnedMesh&&nt.skinning===!1||!ne.isSkinnedMesh&&nt.skinning===!0||ne.isInstancedMesh&&nt.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&nt.instancingColor===!1&&ne.instanceColor!==null||nt.envMap!==Qe||re.fog===!0&&nt.fog!==Fe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Ne.numPlanes||nt.numIntersection!==Ne.numIntersection)||nt.vertexAlphas!==qe||nt.vertexTangents!==tt||nt.morphTargets!==rt||nt.morphNormals!==kt||nt.morphColors!==Ft||nt.toneMapping!==At||de.isWebGL2===!0&&nt.morphTargetsCount!==Et)&&(It=!0):(It=!0,nt.__version=re.version);let en=nt.currentProgram;It===!0&&(en=hi(re,J,ne));let Qs=!1,ui=!1,Ki=!1,Zt=en.getUniforms(),Tn=nt.uniforms;if(he.useProgram(en.program)&&(Qs=!0,ui=!0,Ki=!0),re.id!==D&&(D=re.id,ui=!0),Qs||v!==C){Zt.setValue(U,"projectionMatrix",C.projectionMatrix),Zt.setValue(U,"viewMatrix",C.matrixWorldInverse);let cn=Zt.map.cameraPosition;cn!==void 0&&cn.setValue(U,Te.setFromMatrixPosition(C.matrixWorld)),de.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,ui=!0,Ki=!0)}if(ne.isSkinnedMesh){Zt.setOptional(U,ne,"bindMatrix"),Zt.setOptional(U,ne,"bindMatrixInverse");let cn=ne.skeleton;cn&&de.floatVertexTextures&&(cn.boneTexture===null&&cn.computeBoneTexture(),Zt.setValue(U,"boneTexture",cn.boneTexture,R))}ne.isBatchedMesh&&(Zt.setOptional(U,ne,"batchingTexture"),Zt.setValue(U,"batchingTexture",ne._matricesTexture,R));let er=se.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0&&de.isWebGL2===!0)&&Xe.update(ne,se,en),(ui||nt.receiveShadow!==ne.receiveShadow)&&(nt.receiveShadow=ne.receiveShadow,Zt.setValue(U,"receiveShadow",ne.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Tn.envMap.value=Qe,Tn.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),ui&&(Zt.setValue(U,"toneMappingExposure",y.toneMappingExposure),nt.needsLights&&zr(Tn,Ki),Fe&&re.fog===!0&&ie.refreshFogUniforms(Tn,Fe),ie.refreshMaterialUniforms(Tn,re,Q,V,be),Es.upload(U,$s(nt),Tn,R)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Es.upload(U,$s(nt),Tn,R),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Zt.setValue(U,"center",ne.center),Zt.setValue(U,"modelViewMatrix",ne.modelViewMatrix),Zt.setValue(U,"normalMatrix",ne.normalMatrix),Zt.setValue(U,"modelMatrix",ne.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let cn=re.uniformsGroups;for(let tr=0,Sa=cn.length;tr<Sa;tr++)if(de.isWebGL2){let Br=cn[tr];Ze.update(Br,en),Ze.bind(Br,en)}}return en}function zr(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function wn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,J,se){Pe.get(C.texture).__webglTexture=J,Pe.get(C.depthTexture).__webglTexture=se;let re=Pe.get(C);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=se===void 0,re.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,J){let se=Pe.get(C);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,se=0){T=C,A=J,w=se;let re=!0,ne=null,Fe=!1,We=!1;if(C){let Qe=Pe.get(C);Qe.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(U.FRAMEBUFFER,null),re=!1):Qe.__webglFramebuffer===void 0?R.setupRenderTarget(C):Qe.__hasExternalTextures&&R.rebindTextures(C,Pe.get(C.texture).__webglTexture,Pe.get(C.depthTexture).__webglTexture);let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(We=!0);let tt=Pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[J])?ne=tt[J][se]:ne=tt[J],Fe=!0):de.isWebGL2&&C.samples>0&&R.useMultisampledRTT(C)===!1?ne=Pe.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?ne=tt[se]:ne=tt,b.copy(C.viewport),E.copy(C.scissor),P=C.scissorTest}else b.copy(X).multiplyScalar(Q).floor(),E.copy(H).multiplyScalar(Q).floor(),P=te;if(he.bindFramebuffer(U.FRAMEBUFFER,ne)&&de.drawBuffers&&re&&he.drawBuffers(C,ne),he.viewport(b),he.scissor(E),he.setScissorTest(P),Fe){let Qe=Pe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,Qe.__webglTexture,se)}else if(We){let Qe=Pe.get(C.texture),qe=J||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,se||0,qe)}D=-1},this.readRenderTargetPixels=function(C,J,se,re,ne,Fe,We){if(!(C&&C.isWebGLRenderTarget))return;let $e=Pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&($e=$e[We]),$e){he.bindFramebuffer(U.FRAMEBUFFER,$e);try{let Qe=C.texture,qe=Qe.format,tt=Qe.type;if(qe!==In&&Ie.convert(qe)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT))return;let rt=tt===Mr&&(ee.has("EXT_color_buffer_half_float")||de.isWebGL2&&ee.has("EXT_color_buffer_float"));if(tt!==vi&&Ie.convert(tt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(tt===bi&&(de.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!rt)return;J>=0&&J<=C.width-re&&se>=0&&se<=C.height-ne&&U.readPixels(J,se,re,ne,Ie.convert(qe),Ie.convert(tt),Fe)}finally{let Qe=T!==null?Pe.get(T).__webglFramebuffer:null;he.bindFramebuffer(U.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(C,J,se=0){let re=Math.pow(2,-se),ne=Math.floor(J.image.width*re),Fe=Math.floor(J.image.height*re);R.setTexture2D(J,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,C.x,C.y,ne,Fe),he.unbindTexture()},this.copyTextureToTexture=function(C,J,se,re=0){let ne=J.image.width,Fe=J.image.height,We=Ie.convert(se.format),$e=Ie.convert(se.type);R.setTexture2D(se,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,se.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,se.unpackAlignment),J.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,re,C.x,C.y,ne,Fe,We,$e,J.image.data):J.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,re,C.x,C.y,J.mipmaps[0].width,J.mipmaps[0].height,We,J.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,re,C.x,C.y,We,$e,J.image),re===0&&se.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(C,J,se,re,ne=0){if(y.isWebGL1Renderer)return;let Fe=C.max.x-C.min.x+1,We=C.max.y-C.min.y+1,$e=C.max.z-C.min.z+1,Qe=Ie.convert(re.format),qe=Ie.convert(re.type),tt;if(re.isData3DTexture)R.setTexture3D(re,0),tt=U.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)R.setTexture2DArray(re,0),tt=U.TEXTURE_2D_ARRAY;else return;U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,re.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,re.unpackAlignment);let rt=U.getParameter(U.UNPACK_ROW_LENGTH),kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ft=U.getParameter(U.UNPACK_SKIP_PIXELS),At=U.getParameter(U.UNPACK_SKIP_ROWS),jt=U.getParameter(U.UNPACK_SKIP_IMAGES),Et=se.isCompressedTexture?se.mipmaps[ne]:se.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,C.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,C.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?U.texSubImage3D(tt,ne,J.x,J.y,J.z,Fe,We,$e,Qe,qe,Et.data):se.isCompressedArrayTexture?U.compressedTexSubImage3D(tt,ne,J.x,J.y,J.z,Fe,We,$e,Qe,Et.data):U.texSubImage3D(tt,ne,J.x,J.y,J.z,Fe,We,$e,Qe,qe,Et),U.pixelStorei(U.UNPACK_ROW_LENGTH,rt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,At),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jt),ne===0&&re.generateMipmaps&&U.generateMipmap(tt),he.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),he.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===uc?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===aa?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ut?Oi:Ku}set outputEncoding(e){this.outputColorSpace=e===Oi?ut:ri}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Fl=class extends zi{};Fl.prototype.isWebGL1Renderer=!0;var Sr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ol=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new B,Yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends Gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,cr=new B,xs=new B,ys=new B,bs=new Me,hr=new Me,af=new yt,go=new B,ur=new B,xo=new B,Ru=new Me,hl=new Me,Cu=new Me,Ns=class extends Ct{constructor(e=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ol(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Yo(n,3,0,!1)),gs.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera,xs.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yo(go.set(-.5,-.5,0),ys,o,xs,s,r),yo(ur.set(.5,-.5,0),ys,o,xs,s,r),yo(xo.set(.5,.5,0),ys,o,xs,s,r),Ru.set(0,0),hl.set(1,0),Cu.set(1,1);let a=e.ray.intersectTriangle(go,ur,xo,!1,cr);if(a===null&&(yo(ur.set(-.5,.5,0),ys,o,xs,s,r),hl.set(0,1),a=e.ray.intersectTriangle(go,xo,ur,!1,cr),a===null))return;let l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:ki.getInterpolation(cr,go,ur,xo,Ru,hl,Cu,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yo(i,e,t,n,s,r){bs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*bs.x-s*bs.y,hr.y=s*bs.x+r*bs.y):hr.copy(bs),i.copy(e),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(af)}var qo=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new yt,Pu=new yt,bo=[],Iu=new ai,Sx=new yt,fr=new ze,dr=new Ti,vn=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Iu.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),dr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Pu.multiplyMatrices(n,_s),fr.matrixWorld=Pu,fr.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){let l=bo[o];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ks=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lu=new yt,zl=new Fo,_o=new Ti,Mo=new B,wr=class extends Ct{constructor(e=new xt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Lu.copy(s).invert(),zl.copy(e.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Mo.fromBufferAttribute(u,p),Du(Mo,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Mo.fromBufferAttribute(u,g),Du(Mo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Du(i,e,t,n,s,r,o){let a=zl.distanceSqToPoint(i);if(a<t){let l=new B;zl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Vt=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,s=[],r=[],o=[],a=new B,l=new yt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Me,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bl=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var vo=new B,ul=new dc,fl=new dc,dl=new dc,Hl=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),c=vo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ul.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),fl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ul.calc(l),fl.calc(l),dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function wx(i,e){let t=1-i;return t*t*e}function Tx(i,e){return 2*(1-i)*i*e}function Ax(i,e){return i*i*e}function gr(i,e,t,n){return wx(i,e)+Tx(i,t)+Ax(i,n)}function Ex(i,e){let t=1-i;return t*t*t*e}function Rx(i,e){let t=1-i;return 3*t*t*i*e}function Cx(i,e){return 3*(1-i)*i*i*e}function Px(i,e){return i*i*i*e}function xr(i,e,t,n,s){return Ex(i,e)+Rx(i,t)+Cx(i,n)+Px(i,s)}var Zo=class extends Sn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends Sn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y),xr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Sn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Sn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Sn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Sn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y),gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nu(a,l.x,c.x,h.x,u.x),Nu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Hl,CubicBezierCurve:Zo,CubicBezierCurve3:Gl,EllipseCurve:Tr,LineCurve:Ko,LineCurve3:Vl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Wl,SplineCurve:$o}),Yl=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xl[s.type]().fromJSON(s))}return this}},jo=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jo(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zo(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qo=class i extends xt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,f=new Me,d=new B,g=new B,x=new B,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let y=n+_*h*s,M=Math.sin(y),A=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*A,o.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);let T=l[3*w+0]*M,D=l[3*w+1],v=l[3*w+0]*A;c.push(T,D,v)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,A=M,w=M+e.length,T=M+e.length+1,D=M+1;r.push(A,w,D),r.push(T,D,w)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Us=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function _(){let M=new B,A=new B,w=0,T=(t-e)/n;for(let D=0;D<=r;D++){let v=[],b=D/r,E=b*(t-e)+e;for(let P=0;P<=s;P++){let Y=P/s,I=Y*l+a,L=Math.sin(I),V=Math.cos(I);A.x=E*L,A.y=-b*n+p,A.z=E*V,u.push(A.x,A.y,A.z),M.set(L,T,V).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-b),v.push(g++)}x.push(v)}for(let D=0;D<s;D++)for(let v=0;v<r;v++){let b=x[v][D],E=x[v+1][D],P=x[v+1][D+1],Y=x[v][D+1];h.push(b,E,Y),h.push(E,P,Y),w+=6}c.addGroup(m,w,0),m+=w}function y(M){let A=g,w=new Me,T=new B,D=0,v=M===!0?e:t,b=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let E=g;for(let P=0;P<=s;P++){let I=P/s*l+a,L=Math.cos(I),V=Math.sin(I);T.x=v*V,T.y=p*b,T.z=v*L,u.push(T.x,T.y,T.z),f.push(0,b,0),w.x=L*.5+.5,w.y=V*.5*b+.5,d.push(w.x,w.y),g++}for(let P=0;P<s;P++){let Y=A+P,I=E+P;M===!0?h.push(I,I+1,Y):h.push(I+1,I,Y),D+=3}c.addGroup(m,D,M===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ht=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ea=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new B,M=new B,A=new B;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],A),l(y,M,A,_)}function l(_,y,M,A){let w=A+1,T=[];for(let D=0;D<=w;D++){T[D]=[];let v=_.clone().lerp(M,D/w),b=y.clone().lerp(M,D/w),E=w-D;for(let P=0;P<=E;P++)P===0&&D===w?T[D][P]=v:T[D][P]=v.clone().lerp(b,P/E)}for(let D=0;D<w;D++)for(let v=0;v<2*(w-D)-1;v++){let b=Math.floor(v/2);v%2===0?(f(T[D][b+1]),f(T[D+1][b]),f(T[D][b])):(f(T[D][b+1]),f(T[D+1][b+1]),f(T[D+1][b]))}}function c(_){let y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new B;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],A=o[_+4],w=Math.max(y,M,A),T=Math.min(y,M,A);w>.9&&T<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let _=new B,y=new B,M=new B,A=new B,w=new Me,T=new Me,D=new Me;for(let v=0,b=0;v<r.length;v+=9,b+=6){_.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),A.copy(_).add(y).add(M).divideScalar(3);let E=p(A);x(w,b+0,_,E),x(T,b+2,y,E),x(D,b+4,M,E)}}function x(_,y,M,A){A<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Vn=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ar=class extends jo{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jo().fromJSON(s))}return this}},Ix={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Ux(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Er(r,o,t,a,l,d,0),o}};function lf(i,e,t,n,s){let r,o;if(s===qx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=ku(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=ku(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(Cr(o),o=o.next),o}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Hx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Dx(i,n,s,r):Lx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Nx(Hi(i),e,t),Er(i,e,t,n,s,r,2)):o===2&&kx(i,e,t,n,s,r):Er(Hi(i),e,t,n,s,r,1);break}}}function Lx(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ws(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=ql(d,g,e,t,n),_=ql(x,p,e,t,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ws(a,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ws(a,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Nx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&cf(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return Hi(n)}function kx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wx(o,a)){let l=hf(o,a);o=Hi(o,o.next),l=Hi(l,l.next),Er(o,e,t,n,s,r,0),Er(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ux(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=lf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Vx(c));for(s.sort(Fx),r=0;r<s.length;r++)t=Ox(s[r],t);return t}function Fx(i,e){return i.x-e.x}function Ox(i,e){let t=zx(i,e);if(!t)return e;let n=hf(t,i);return Hi(n,n.next),Hi(t,t.next)}function zx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ws(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Rr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Bx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Bx(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Hx(i,e,t,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gx(s)}function Gx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ws(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Wx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xx(i,e)&&(Rr(i,e)&&Rr(e,i)&&Yx(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ca(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function cf(i,e,t,n){let s=wo(Nt(i,e,t)),r=wo(Nt(i,e,n)),o=wo(Nt(t,n,i)),a=wo(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&So(i,t,e)||r===0&&So(i,n,e)||o===0&&So(t,i,n)||a===0&&So(t,e,n))}function So(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function Xx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Yx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=new Zl(i.i,i.x,i.y),n=new Zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ku(i,e,t,n){let s=new Zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uu(e),Fu(n,e);let o=e.length;t.forEach(Uu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fu(n,t[l]);let a=Ix.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ta=class i extends xt{constructor(e=new Ar([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Zx,y,M=!1,A,w,T,D;m&&(y=m.getSpacedPoints(h),M=!0,f=!1,A=m.computeFrenetFrames(h,!1),w=new B,T=new B,D=new B),f||(p=0,d=0,g=0,x=0);let v=a.extractPoints(c),b=v.shape,E=v.holes;if(!yr.isClockWise(b)){b=b.reverse();for(let U=0,ve=E.length;U<ve;U++){let ee=E[U];yr.isClockWise(ee)&&(E[U]=ee.reverse())}}let Y=yr.triangulateShape(b,E),I=b;for(let U=0,ve=E.length;U<ve;U++){let ee=E[U];b=b.concat(ee)}function L(U,ve,ee){return U.clone().addScaledVector(ve,ee)}let V=b.length,Q=Y.length;function q(U,ve,ee){let de,he,De,Pe=U.x-ve.x,R=U.y-ve.y,S=ee.x-U.x,O=ee.y-U.y,j=Pe*Pe+R*R,N=Pe*O-R*S;if(Math.abs(N)>Number.EPSILON){let G=Math.sqrt(j),ye=Math.sqrt(S*S+O*O),ie=ve.x-R/G,xe=ve.y+Pe/G,Ue=ee.x-O/ye,Ne=ee.y+S/ye,fe=((Ue-ie)*O-(Ne-xe)*S)/(Pe*O-R*S);de=ie+Pe*fe-U.x,he=xe+R*fe-U.y;let je=de*de+he*he;if(je<=2)return new Me(de,he);De=Math.sqrt(je/2)}else{let G=!1;Pe>Number.EPSILON?S>Number.EPSILON&&(G=!0):Pe<-Number.EPSILON?S<-Number.EPSILON&&(G=!0):Math.sign(R)===Math.sign(O)&&(G=!0),G?(de=-R,he=Pe,De=Math.sqrt(j)):(de=Pe,he=R,De=Math.sqrt(j/2))}return new Me(de/De,he/De)}let $=[];for(let U=0,ve=I.length,ee=ve-1,de=U+1;U<ve;U++,ee++,de++)ee===ve&&(ee=0),de===ve&&(de=0),$[U]=q(I[U],I[ee],I[de]);let X=[],H,te=$.concat();for(let U=0,ve=E.length;U<ve;U++){let ee=E[U];H=[];for(let de=0,he=ee.length,De=he-1,Pe=de+1;de<he;de++,De++,Pe++)De===he&&(De=0),Pe===he&&(Pe=0),H[de]=q(ee[de],ee[De],ee[Pe]);X.push(H),te=te.concat(H)}for(let U=0;U<p;U++){let ve=U/p,ee=d*Math.cos(ve*Math.PI/2),de=g*Math.sin(ve*Math.PI/2)+x;for(let he=0,De=I.length;he<De;he++){let Pe=L(I[he],$[he],de);ae(Pe.x,Pe.y,-ee)}for(let he=0,De=E.length;he<De;he++){let Pe=E[he];H=X[he];for(let R=0,S=Pe.length;R<S;R++){let O=L(Pe[R],H[R],de);ae(O.x,O.y,-ee)}}}let Z=g+x;for(let U=0;U<V;U++){let ve=f?L(b[U],te[U],Z):b[U];M?(T.copy(A.normals[0]).multiplyScalar(ve.x),w.copy(A.binormals[0]).multiplyScalar(ve.y),D.copy(y[0]).add(T).add(w),ae(D.x,D.y,D.z)):ae(ve.x,ve.y,0)}for(let U=1;U<=h;U++)for(let ve=0;ve<V;ve++){let ee=f?L(b[ve],te[ve],Z):b[ve];M?(T.copy(A.normals[U]).multiplyScalar(ee.x),w.copy(A.binormals[U]).multiplyScalar(ee.y),D.copy(y[U]).add(T).add(w),ae(D.x,D.y,D.z)):ae(ee.x,ee.y,u/h*U)}for(let U=p-1;U>=0;U--){let ve=U/p,ee=d*Math.cos(ve*Math.PI/2),de=g*Math.sin(ve*Math.PI/2)+x;for(let he=0,De=I.length;he<De;he++){let Pe=L(I[he],$[he],de);ae(Pe.x,Pe.y,u+ee)}for(let he=0,De=E.length;he<De;he++){let Pe=E[he];H=X[he];for(let R=0,S=Pe.length;R<S;R++){let O=L(Pe[R],H[R],de);M?ae(O.x,O.y+y[h-1].y,y[h-1].x+ee):ae(O.x,O.y,u+ee)}}}F(),ce();function F(){let U=s.length/3;if(f){let ve=0,ee=V*ve;for(let de=0;de<Q;de++){let he=Y[de];we(he[2]+ee,he[1]+ee,he[0]+ee)}ve=h+p*2,ee=V*ve;for(let de=0;de<Q;de++){let he=Y[de];we(he[0]+ee,he[1]+ee,he[2]+ee)}}else{for(let ve=0;ve<Q;ve++){let ee=Y[ve];we(ee[2],ee[1],ee[0])}for(let ve=0;ve<Q;ve++){let ee=Y[ve];we(ee[0]+V*h,ee[1]+V*h,ee[2]+V*h)}}n.addGroup(U,s.length/3-U,0)}function ce(){let U=s.length/3,ve=0;be(I,ve),ve+=I.length;for(let ee=0,de=E.length;ee<de;ee++){let he=E[ee];be(he,ve),ve+=he.length}n.addGroup(U,s.length/3-U,1)}function be(U,ve){let ee=U.length;for(;--ee>=0;){let de=ee,he=ee-1;he<0&&(he=U.length-1);for(let De=0,Pe=h+p*2;De<Pe;De++){let R=V*De,S=V*(De+1),O=ve+de+R,j=ve+he+R,N=ve+he+S,G=ve+de+S;Te(O,j,N,G)}}}function ae(U,ve,ee){l.push(U),l.push(ve),l.push(ee)}function we(U,ve,ee){Ae(U),Ae(ve),Ae(ee);let de=s.length/3,he=_.generateTopUV(n,s,de-3,de-2,de-1);Ye(he[0]),Ye(he[1]),Ye(he[2])}function Te(U,ve,ee,de){Ae(U),Ae(ve),Ae(de),Ae(ve),Ae(ee),Ae(de);let he=s.length/3,De=_.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ye(De[0]),Ye(De[1]),Ye(De[3]),Ye(De[1]),Ye(De[2]),Ye(De[3])}function Ae(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Ye(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,e.options)}},Zx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(f,1-g),new Me(x,1-m)]:[new Me(a,1-l),new Me(h,1-u),new Me(d,1-g),new Me(p,1-m)]}};function Kx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ia=class i extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new B,g=new Me;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let _=m+p,y=_,M=_+n+1,A=_+n+2,w=_+1;a.push(y,M,w),a.push(M,A,w)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gi=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=0;m===0&&o===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(w+M,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],M=h[m][_],A=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(y,M,w),(m!==n-1||l<Math.PI)&&d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pe=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sa=class extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function To(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-n;break;case Hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,l=2*n-t;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[c+A]+y*o[l+A]+M*o[u+A];return r}},Jl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},$l=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=To(t,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:To(e.times,Array),values:To(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&Jx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ro;var Vi=class extends Ln{};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Eo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ln{};jl.prototype.ValueTypeName="color";var Ql=class extends Ln{};Ql.prototype.ValueTypeName="number";var ec=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends Ln{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=Ro;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ln{};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Eo;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ln{};tc.prototype.ValueTypeName="vector";var nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},$x=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:$x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Os=class extends ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new yt,Ou=new B,zu=new B,sc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rc=class extends sc{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pc="\\[\\]\\.:\\/",jx=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Qx="[^"+pc.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",mc),ty=/(WCOD+)?/.source.replace("WCOD",Qx),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],oc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=oc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function gc(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var uf=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.94,edgeBlur:.9,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.8,edgeBlur:.8,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.68,edgeBlur:.7,carDetail:.35,shadows:!1,pixelRatio:1})]);function xc(i){let e=Math.max(0,Math.min(uf.length-1,Math.round(Number.isFinite(i)?i:0)));return uf[e]}function ff(i){return xc(i).carDetail}function oy(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function df(i,e,t,n,s){let r=oy(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(gc(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Bs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},ay=1.8,ly=6;function Wn(i){return i<0?0:i>1?1:i}function pf(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function cy(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function Tt(i,e,t){let n=pf(i),s=pf(e),r=Wn(Number.isFinite(t)?t:0);return cy({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function yc(i){return i?ly:ay}function mf(i){return i?1.45:1}function gf(i){return Tt(Bs.tailDim,Bs.tail,i?1:.55)}var hy=62;var uy=14;function Hs(i){let e=Number.isFinite(i)?i:0;return Wn((e-8)/22)}function yf(i,e,t){let n=Number.isFinite(i)?i:0,s=Wn((n-uy)/14),r=e?1:0,o=t?1:0;return hy+s*15+r*(2+s*5.5)+o*(1.2+s*4.2)}function bf(i,e,t){let n=Hs(i),s=e?1:0,r=Wn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function _f(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:Wn(1-t/7)*Wn(n)}function Mf(i,e){let t=Hs(i),n=e?1:0;return 6.75-t*2.1-n*.6}function vf(i,e){return 7.5+Hs(i)*2.4+(e?.9:0)}function Sf(i,e,t){let n=Wn(Number.isFinite(i)?i:0),s=Wn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=Wn(r/10);return s*.055-n*.036*(.25+o*.75)}function wf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var xf={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ha(i){let e=i&&i.props?i.props:"city",t=xf[e]||xf.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var fy=["asphalt","concrete","wet","sand","snow","cobble","gravel"];function fa(i){let e=i&&i.theme?i.theme:{};return e.surface&&fy.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"||e.props==="canyon"?"sand":e.props==="snow"?"snow":e.props==="oldtown"?"cobble":e.props==="quarry"?"gravel":"asphalt"}var Tf=Object.freeze({city:Object.freeze({horizon:"skyline",shoulder:"sidewalk",roadside:"street",chevron:["#f2b705","#f4f7fb"]}),coast:Object.freeze({horizon:"islands",shoulder:"boardwalk",roadside:"beach",chevron:["#c94a34","#f4efe4"]}),mountain:Object.freeze({horizon:"peaks",shoulder:"gravel",roadside:"trail",chevron:["#3a4a52","#f4f7fb"]}),dock:Object.freeze({horizon:"cranes",shoulder:"steel",roadside:"yard",chevron:["#2a2e33","#ffb000"]}),desert:Object.freeze({horizon:"mesas",shoulder:"sand",roadside:"highway",chevron:["#a8553a","#f7e7c4"]}),harbor:Object.freeze({horizon:"harbor",shoulder:"wetdock",roadside:"quay",chevron:["#1f3340","#4ad7ff"]}),snow:Object.freeze({horizon:"snowpeaks",shoulder:"snow",roadside:"alpine",chevron:["#7fa7c9","#f4fbff"]}),motorway:Object.freeze({horizon:"ring",shoulder:"concrete",roadside:"motorway",chevron:["#20242c","#ff2e88"]}),oldtown:Object.freeze({horizon:"rooftops",shoulder:"cobble",roadside:"market",chevron:["#8a3b2a","#f0d8b0"]}),valley:Object.freeze({horizon:"hills",shoulder:"grass",roadside:"farm",chevron:["#2f8f6a","#f4f0e0"]}),canyon:Object.freeze({horizon:"canyon",shoulder:"dirt",roadside:"switchback",chevron:["#8a3d22","#f2d3a0"]}),quarry:Object.freeze({horizon:"terraces",shoulder:"gravel",roadside:"pit",chevron:["#55534c","#e8e2d0"]})});function Dr(i){let e=i&&i.props?i.props:"city";return Tf[e]||Tf.city}var Af={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function Ef(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function Rf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function dy(i,e){let{sample:t}=Ef(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=Rf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function py(i){let e=i&&i.id;return(Af[e]||Af.city).map(n=>Object.assign({},n))}function Cf(i){return py(i).map(e=>dy(i,e))}function Pf(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,u=-c.tx;for(let f=-1;f<=1;f+=2)a.push({x:c.x+h*f*(r+t),z:c.z+u*f*(r+t),ry:c.heading,color:l%2===0?0:1,side:f,k:l})}return a}function If(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Gs(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function bc(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var my=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function _c(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return my[e]}function Lf(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function Mc(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=ua(i,e,r[a],o[l]);if(Lf(i,c.x,c.z)>=s)return c}return ua(i,e,t,n)}var Ke=Object.freeze({postWidth:.75,postHeight:7,postOffset:1.35,plinthWidth:.95,plinthHeight:.45,postTileCount:5,postTileWidth:.5,postTileHeight:.34,postTileStep:.36,postTileY:.95,postStripWidth:.14,postStripHeight:4.3,postStripY:4.85,postFrontZ:-.42,beamY:7,beamHeight:.85,beamDepth:.7,beamOverhang:1.2,checkerInset:.5,checkerBlock:.55,checkerRows:2,checkerRowHeight:.36,checkerRowOffset:.2,checkerFaceZ:-.38,checkerDepth:.08,stripY:6.5,stripHeight:.14,stripInset:1,panelWidth:4.9,panelHeight:1,panelY:6.3,panelZ:-.36,panelDepth:.16,panelTrim:.08,panelTrimDepth:.08,panelTrimInset:.02,lightCount:5,lightSpacing:1,lightSize:.42,lightY:6.3,lightZ:-.52,lightDepth:.14});function vc(i){let e=i&&Number.isFinite(i.width)?i.width:12,n=Math.max(6,e)/2+Ke.postOffset,s=n*2+Ke.beamOverhang,r=s-Ke.checkerInset,o=2*Math.max(6,Math.round(r/(2*Ke.checkerBlock))),a=[];for(let u=0;u<Ke.lightCount;u+=1)a.push((u-(Ke.lightCount-1)/2)*Ke.lightSpacing);let l=Ke.panelY+Ke.panelHeight/2,c=Ke.panelY-Ke.panelHeight/2,h=Ke.panelZ-Ke.panelDepth/2;return{postSpan:n,postWidth:Ke.postWidth,postHeight:Ke.postHeight,plinthWidth:Ke.plinthWidth,plinthHeight:Ke.plinthHeight,postTileCount:Ke.postTileCount,postTileWidth:Ke.postTileWidth,postTileHeight:Ke.postTileHeight,postTileStep:Ke.postTileStep,postTileY:Ke.postTileY,postStripWidth:Ke.postStripWidth,postStripHeight:Ke.postStripHeight,postStripY:Ke.postStripY,postFrontZ:Ke.postFrontZ,beamWidth:s,beamY:Ke.beamY,beamHeight:Ke.beamHeight,beamDepth:Ke.beamDepth,checkerWidth:r,checkerCount:o,checkerBlockWidth:r/o,checkerRows:Ke.checkerRows,checkerRowHeight:Ke.checkerRowHeight,checkerRowOffset:Ke.checkerRowOffset,checkerFaceZ:Ke.checkerFaceZ,checkerDepth:Ke.checkerDepth,stripWidth:s-Ke.stripInset,stripY:Ke.stripY,stripHeight:Ke.stripHeight,panelWidth:Ke.panelWidth,panelHeight:Ke.panelHeight,panelY:Ke.panelY,panelZ:Ke.panelZ,panelDepth:Ke.panelDepth,panelTop:l,panelBottom:c,panelFrontZ:h,panelTrim:Ke.panelTrim,panelTrimDepth:Ke.panelTrimDepth,panelTrimZ:h-Ke.panelTrimInset,trimTopY:l-Ke.panelTrim/2,trimBottomY:c+Ke.panelTrim/2,lightCount:Ke.lightCount,lightOffsets:a,lightSize:Ke.lightSize,lightY:Ke.lightY,lightZ:Ke.lightZ,lightDepth:Ke.lightDepth,lightFrontZ:Ke.lightZ-Ke.lightDepth/2}}function Df(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>Mc(i,e.s,e.side,e.offset))}function Sc(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>Mc(i,e.s,e.side,e.offset))}function ua(i,e,t,n){let{sample:s}=Ef(i,e),r=Rf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}function Nf(i){let e=i.samples,t=e.length,n=i.width/2,s=Math.max(3,Math.min(6,Math.round(t/70))),r=[];for(let u=0;u<t;u+=1){let f=e[(u-s+t)%t],d=e[(u+s)%t],g=f.tx*d.tz-f.tz*d.tx,x=Math.asin(Math.max(-1,Math.min(1,g)));r.push({i:u,angle:x})}let o=.14,a=Math.max(10,Math.round(t/13)),l=r.filter(u=>Math.abs(u.angle)>o).sort((u,f)=>Math.abs(f.angle)-Math.abs(u.angle)),c=[];for(let u=0;u<l.length&&c.length<8;u+=1){let f=l[u],d=!1;for(let g=0;g<c.length;g+=1){let x=Math.abs(c[g].i-f.i);if(Math.min(x,t-x)<a){d=!0;break}}d||c.push(f)}c.sort((u,f)=>u.i-f.i);let h=[];for(let u=0;u<c.length;u+=1){let f=c[u],d=e[f.i],g=e[(f.i-s+t)%t],x=e[(f.i+s)%t],p=(g.x+x.x)/2-d.x,m=(g.z+x.z)/2-d.z,_=d.tz,y=-d.tx,M=p*_+m*y>=0?1:-1,A=-M,w=null,T=[A,-A],D=[n+1.6,n+2.3,n+3.2];for(let v=0;v<T.length&&!w;v+=1)for(let b=0;b<D.length;b+=1){let E=d.x+_*T[v]*D[b],P=d.z+y*T[v]*D[b];if(Lf(i,E,P)>=n+1.3){w={x:E,z:P,side:T[v]};break}}w&&h.push({x:w.x,z:w.z,ry:d.heading,heading:d.heading,side:w.side,arrow:M===1?1:-1,strength:Math.abs(f.angle),index:f.i})}return h}function kf(i,e,t,n){let s=Math.max(1,e|0),r=Number.isFinite(n)?n:.5,o=[];for(let a=0;a<s;a+=1){let l=((a+r)/s%1+1)%1,c=a%2===0?1:-1,h=Mc(i,l,c,t);o.push({x:h.x,z:h.z,ry:h.ry,heading:h.heading,fraction:l,k:a})}return o}var gy=Object.freeze(["base","dusk","night","rain"]),xy=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function Xi(i){return gy.indexOf(i)>=0?i:"base"}function Ff(i){return xy[Xi(i)].label}function da(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function Of(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Uf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function yy(i,e){let t=Xi(e);return t==="base"||t==="dusk"||t==="night"?da(i)?"snow":Uf(i)?"rain":null:da(i)?"snow":Of(i)?"dust":"rain"}function zf(i,e){let t=yy(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function Bf(i,e){let t=Xi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:Tt(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:Tt(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:Tt(n.fog||"#b9cfe0","#d98a5a",.5),ground:Tt(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:Tt(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:Tt(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:Tt(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:Tt(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:Tt(n.sky||"#9bbbd6","#05070f",.78),skyTop:Tt(n.skyTop||"#3d6a96","#02030a",.82),fog:Tt(n.fog||"#b9cfe0","#070b18",.72),ground:Tt(n.ground||"#d7e2e8","#0e1218",.65),shoulder:Tt(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:Tt(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:Tt(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:Tt(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=da(i),o=Of(i),a=!r&&!o;return{...n,sky:Tt(n.sky||"#9bbbd6","#16232e",.72),skyTop:Tt(n.skyTop||"#3d6a96","#070d16",.78),fog:Tt(n.fog||"#b9cfe0","#1a2a36",.68),ground:Tt(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:Tt(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:Tt(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:Tt(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:Tt(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}function wc(i,e,t){let n=Math.max(0,i|0),s=Math.max(0,Math.min(n,e|0)),r=[];for(let o=0;o<n;o+=1)t?r.push("green"):r.push(n-1-o<s?"red":"off");return r}var Hf=new pe({vertexColors:!0,roughness:.72,metalness:.12}),Gf=new dt({vertexColors:!0,toneMapped:!1}),Vf=new dt({vertexColors:!0,toneMapped:!1});for(let i of[Hf,Gf,Vf])i.userData.shared=!0;function Wf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Vs(){let i=[],e=[];function t(s,r,o,a,l,c,h,u,f){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new He(r,o,a),s,l,c,h,u,f,d),n},glowBox(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new He(r,o,a),s,l,c,h,u,f,d),n},cyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(i,new bt(r,o,a,l),s,c,h,u,g,f,d),n},glowCyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(e,new bt(r,o,a,l),s,c,h,u,g,f,d),n},cone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new Ht(r,o,a),s,l,c,h,u,f,d),n},glowCone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new Ht(r,o,a),s,l,c,h,u,f,d),n},sphere(s,r,o,a,l,c,h=1,u=1,f=1){let d={geo:new Gi(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(d),(h!==1||u!==1||f!==1)&&d.geo.applyMatrix4(new yt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,l,c){return t(e,new Gi(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(i,new ci(r,o,a,l,c),s,h,u,f,g,d,x),n},glowTorus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(e,new ci(r,o,a,l,c),s,h,u,f,g,d,x),n},build(s){let r=new Dt;if(s){let l=Tc(i.concat(e),Vf);return l&&r.add(l),r}let o=Tc(i,Hf);o&&r.add(o);let a=Tc(e,Gf);return a&&r.add(a),r}};return n}function Tc(i,e){if(!i.length)return null;let t=[],n=new B,s=new Hn,r=new Is,o=new B(1,1,1),a=new yt,l=0;for(let x=0;x<i.length;x+=1){let p=i[x],m=p.geo.index?p.geo.toNonIndexed():p.geo.clone();r.set(p.rx||0,p.ry||0,p.rz||0),s.setFromEuler(r),a.compose(n.set(p.x||0,p.y||0,p.z||0),s,o),m.applyMatrix4(a);let _=m.attributes.position.array,y=m.attributes.normal?m.attributes.normal.array:new Float32Array(_.length),M=m.attributes.uv?m.attributes.uv.array:new Float32Array(_.length/3*2),A=new Be(p.color),w=_.length/3;t.push({pos:_,nor:y,uv:M,color:A,vc:w}),l+=w,p.geo.dispose(),m.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*3),d=0;for(let x=0;x<t.length;x+=1){let p=t[x];c.set(p.pos,d*3),h.set(p.nor,d*3),u.set(p.uv,d*2);for(let m=0;m<p.vc;m+=1){let _=(d+m)*3;f[_]=p.color.r,f[_+1]=p.color.g,f[_+2]=p.color.b}d+=p.vc}let g=new xt;return g.setAttribute("position",new it(c,3)),g.setAttribute("normal",new it(h,3)),g.setAttribute("uv",new it(u,2)),g.setAttribute("color",new it(f,3)),g.computeBoundingSphere(),new ze(g,e)}var Ac=null,Nr=null,Xn=null;function by(i,e,t){let n=Xi(t);if(Xn&&Xn.track===i&&Xn.atmosphere===n)return Xn;Xn&&(Xn.mat.dispose(),Xn.tex&&Xn.tex.dispose());let s=_y(i,e,n);s.userData.shared=!0;let r=new dt({map:s,toneMapped:!1,side:Ot});return r.userData.shared=!0,Xn={track:i,atmosphere:n,tex:s,mat:r},Xn}function _y(i,e,t){let n=Wf(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let d=0;d<2;d+=1)(f+d)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+d*16,16,16),s.fillRect(496-(f+1)*16,22+d*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=Xi(t),l=a==="base"?"":" \xB7 "+Ff(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let u=new Vt(n);return u.colorSpace=ut,u}function My(){if(Ac)return Ac;let i=Wf(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Vt(i);return t.colorSpace=ut,t.userData.shared=!0,Ac=t,t}function vy(){return Nr||(Nr=new dt({map:My(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Nr.userData.shared=!0,Nr)}function Sy(i,e,t,n){let s=new Bt(e,t);return new ze(s,n)}function wy(i,e,t){let n=Vs(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(d=>{n.box(h,1.1,l,1.1,d*a,l/2,0),n.glowBox(u,.22,l*.55,.25,d*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,d*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,d*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?u:f,.75,.9,.18,-2.2+d*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+d*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let d=0;d<5;d+=1)n.cone("#b5663c",.5+d%2*.25,1.6,5,-a+1+d*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let d=0;d<7;d+=1)n.box(d%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+d*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",2.6,8,10,.4,4,0),n.box("#10151c",.3,5.6,4.6,-.95,2.9,0),n.torus("#58626b",2.4,.45,5,12,Math.PI,-1.05,5.7,0,0,Math.PI/2,0),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,-1.05,3.2,a*3),n.glowSphere("#ffd58a",.35,6,-1.45,4.6,a*1.9)}),n.box("#5b3a24",.6,.55,7.2,-1.05,6.35,0),n.box("#6b747c",3.2,.7,10.6,.3,8.2,0),n.cone("#eef5fa",4.2,2.4,4,.4,9.8,0,Math.PI/4),n.box("#607a52",1.2,.8,9,-1.7,.4,0);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,c,.85,h*6.2,c/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let u=a[(l+h+c)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function Ty(i,e){let t=Vs(),n=vc(i),s=e.accent||"#ffb703",r="#2b333d",o="#f4f7fb",a="#0a0f17";[-1,1].forEach(l=>{let c=l*n.postSpan;t.box(r,n.postWidth,n.postHeight,n.postWidth,c,n.postHeight/2,0),t.box(s,n.plinthWidth,n.plinthHeight,n.plinthWidth,c,n.plinthHeight/2,0);for(let h=0;h<n.postTileCount;h+=1)t.box(h%2===0?o:a,n.postTileWidth,n.postTileHeight,n.checkerDepth,c,n.postTileY+h*n.postTileStep,n.postFrontZ);t.glowBox(s,n.postStripWidth,n.postStripHeight,n.checkerDepth,c,n.postStripY,n.postFrontZ)}),t.box(r,n.beamWidth,n.beamHeight,n.beamDepth,0,n.beamY,0);for(let l=0;l<n.checkerRows;l+=1){let c=n.beamY+(l===0?n.checkerRowOffset:-n.checkerRowOffset);for(let h=0;h<n.checkerCount;h+=1){let u=-n.checkerWidth/2+(h+.5)*n.checkerBlockWidth,f=(h+l)%2===0;t.box(f?o:a,n.checkerBlockWidth,n.checkerRowHeight,n.checkerDepth,u,c,n.checkerFaceZ)}}return t.glowBox(s,n.stripWidth,n.stripHeight,n.beamDepth,0,n.stripY,0),t.box("#070b11",n.panelWidth,n.panelHeight,n.panelDepth,0,n.panelY,n.panelZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimTopY,n.panelTrimZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimBottomY,n.panelTrimZ),t.build(!0)}function Ay(i){let e=new Bt(i.width,1.6);e.rotateX(-Math.PI/2);let t=new ze(e,vy());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function Ey(i,e){let t=Vs(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function Ry(i,e,t,n){let s=Vs(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=Sy(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function Cy(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let u=t(o,a),f=c.index?c.toNonIndexed():c.clone();f.applyMatrix4(h);let d=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(d.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(d.length/3*2),p=f.attributes.color?f.attributes.color.array:null,m=d.length/3;u.pos.push(d),u.nor.push(g),u.uv.push(x),u.col.push(p),u.chunks.push({index:l,start:u.vertices,count:m}),u.vertices+=m,f.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let u=0;u<h.length;u+=1)n(h[u],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),u=new Float32Array(l.vertices*2),f=new Float32Array(l.vertices*3);f.fill(1);let d=0;for(let p=0;p<l.pos.length;p+=1)c.set(l.pos[p],d*3),h.set(l.nor[p],d*3),u.set(l.uv[p],d*2),l.col[p]&&f.set(l.col[p],d*3),d+=l.pos[p].length/3;let g=new xt;g.setAttribute("position",new it(c,3)),g.setAttribute("normal",new it(h,3)),g.setAttribute("uv",new it(u,2)),g.setAttribute("color",new it(f,3)),g.computeBoundingSphere();let x=new ze(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function kr(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function Py(i,e){let t=new Dt,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(X=>new Be(X));function o(X,H,te){let Z=Math.cos(X.ry),F=Math.sin(X.ry);return{x:X.x+H*Z+te*F,z:X.z-H*F+te*Z}}Sc(i).forEach(function(X,H){for(let te=0;te<3;te+=1)for(let Z=0;Z<14;Z+=1){if((Z+te+H)%2===0)continue;let F=o(X,-1.2+te*1.05,-6+Z*.92);n.push({x:F.x,y:1.49+te*.42,z:F.z,phase:(Z*.7+te*1.3+H)%6.28})}[-1,1].forEach(function(te,Z){let F=o(X,2.25,te*6.1);s.push({x:F.x,y:2.35,z:F.z,ry:X.ry,phase:(H+Z)*1.7})})}),[.18,.38,.58,.78].forEach(function(X,H){let te=H%2===0?1:-1,Z=ua(i,X,te,4.6);for(let ce=0;ce<5;ce+=1){let be=o(Z,-1.2+ce*.6,ce%2*.7);n.push({x:be.x,y:.02,z:be.z,phase:(ce*1.1+H)%6.28})}let F=o(Z,1.9,.2);s.push({x:F.x,y:2.35,z:F.z,ry:Z.ry,phase:H*1.9})});let a=new He(.26,.5,.26).toNonIndexed(),l=new He(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,u=a.attributes.normal.array,f=l.attributes.normal.array,d=new Float32Array(c.length+h.length),g=new Float32Array(u.length+f.length);d.set(c,0),d.set(h,c.length),g.set(u,0),g.set(f,u.length);let x=new xt;x.setAttribute("position",new it(d,3)),x.setAttribute("normal",new it(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let p=new pe({color:16777215,roughness:.9}),m=new vn(x,p,n.length),_=new Ct;for(let X=0;X<n.length;X+=1){let H=n[X];_.position.set(H.x,H.y+.25,H.z),_.rotation.set(0,0,0),_.updateMatrix(),m.setMatrixAt(X,_.matrix),m.setColorAt(X,r[X%r.length])}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.computeBoundingSphere(),m.userData.lux=!0,t.add(m);let y=new Bt(.9,.55),M=new dt({color:16777215,side:Ot,toneMapped:!1}),A=new vn(y,M,s.length);for(let X=0;X<s.length;X+=1){let H=s[X];_.position.set(H.x,H.y,H.z),_.rotation.set(0,H.ry,0),_.updateMatrix(),A.setMatrixAt(X,_.matrix),A.setColorAt(X,r[(X+2)%r.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.userData.lux=!0,t.add(A);let w=vc(i),T=new He(w.lightSize,w.lightSize,w.lightDepth),D=new dt({color:16777215,toneMapped:!1}),v=new vn(T,D,w.lightCount),b=i.finish,E=Math.cos(b.heading),P=-Math.sin(b.heading),Y=Math.sin(b.heading),I=Math.cos(b.heading);for(let X=0;X<w.lightCount;X+=1){let H=w.lightOffsets[X];_.position.set(b.x+E*H+Y*w.lightZ,w.lightY,b.z+P*H+I*w.lightZ),_.rotation.set(0,b.heading,0),_.updateMatrix(),v.setMatrixAt(X,_.matrix),v.setColorAt(X,new Be("#3a1111"))}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.computeBoundingSphere(),t.add(v);let L=new Be("#ff2f3f"),V=new Be("#4dff88"),Q=new Be("#3a1111"),q=new Ct;function $(X,H){for(let F=0;F<n.length;F+=1){let ce=n[F],be=Math.sin(X*2.2+ce.phase)*.035;_.position.set(ce.x,ce.y+.25+be,ce.z),_.rotation.set(0,0,0),_.updateMatrix(),m.setMatrixAt(F,_.matrix)}m.instanceMatrix.needsUpdate=!0;for(let F=0;F<s.length;F+=1){let ce=s[F];q.position.set(ce.x,ce.y,ce.z),q.rotation.set(0,ce.ry+Math.sin(X*1.7+ce.phase)*.12,Math.sin(X*3.1+ce.phase)*.18),q.updateMatrix(),A.setMatrixAt(F,q.matrix)}A.instanceMatrix.needsUpdate=!0;let te=w.lightCount,Z;if(H)Z=wc(te,H.lit,H.green);else{let F=X%5,ce=F<3?Math.min(te,Math.floor(F/.6)):te;Z=wc(te,ce,ce===te)}for(let F=0;F<te;F+=1)v.setColorAt(F,Z[F]==="green"?V:Z[F]==="red"?L:Q);v.instanceColor&&(v.instanceColor.needsUpdate=!0)}return{group:t,animate:$}}function Iy(i,e){let t=Vs(),n=e.chevron[0],s=e.chevron[1];t.box("#1b222b",.26,2.3,.26,0,1.15,0),t.box("#141a22",2.9,1.6,.16,0,2.4,0),t.glowBox(n,2.98,.1,.2,0,3.16,0),t.glowBox(n,2.98,.1,.2,0,1.64,0);let r=i.arrow>=0?1:-1;for(let o=0;o<3;o+=1){let a=(-.82+o*.72)*r;t.glowBox(s,.9,.2,.1,a,2.4+.22,-.12,0,0,-r*Math.PI/4),t.glowBox(s,.9,.2,.1,a,2.4-.22,-.12,0,0,r*Math.PI/4)}return t.build()}function Ly(i,e,t){let n=t%2?1:-1;e==="street"?(i.box("#2f4a3c",.7,1,.7,1,.5,.5),i.box("#b23a2e",.3,.8,.3,-.8,.4,-.6),i.glowBox("#ffd166",.4,.2,.4,-.8,.9,-.6),i.box("#3c4654",.5,.7,1.1,.5,.35,-1)):e==="beach"?(i.cyl("#e8e0cc",.06,.08,2.3,6,.6,1.15,.4),i.cone("#e4573d",1.4,.7,8,.6,2.3,.4),i.glowBox("#f7e7c4",.25,.06,1.5,.6,2.62,.4),i.box("#3aa7b8",1.3,.12,2,-.8,.06,.2,.25),i.box("#d8cfb8",.6,.5,.5,-.5,.25,-1.1)):e==="trail"?([-.6,0,.6].forEach((s,r)=>{i.cyl("#6b4a30",.32,.32,2.4,7,.4,.34+(r===1?.6:0),s,0,Math.PI/2,0)}),i.box("#3f4a52",.16,1.8,.16,-1,.9,.8),i.glowBox("#f2b705",.2,.3,.5,-1,1.65,.8),i.box("#e8e4d8",.2,1.2,.2,-.9,.6,-.9)):e==="yard"?(i.cyl("#b83b2f",.4,.4,1,8,.9,.5,.6),i.cyl("#1f6f8b",.4,.4,1,8,.9,.5,-.3),i.cyl("#d98c1f",.4,.4,1,8,.9,1.5,.15),i.box("#8a6a44",1.5,.16,1.7,-.6,.08,.2),i.box("#8a6a44",1.3,.16,1.5,-.6,.28,.2),i.cone("#ff8a2a",.3,.7,6,-.9,.35,-1)):e==="highway"?(i.cyl("#3f7a4a",.28,.34,2.4,7,.7,1.2,.3),i.cyl("#3f7a4a",.18,.2,1.1,6,.1,1.5,.3,0,Math.PI/2,0),i.cyl("#3f7a4a",.18,.2,.9,6,1.3,1.1,.3,0,Math.PI/2,0),i.box("#4a3a2a",.14,1.9,.14,-.9,.95,-.7),i.glowBox("#f2d3a0",.55,.55,.08,-.9,1.9,-.7,0,0,Math.PI/4),i.torus("#23262b",.5,.2,6,10,Math.PI*2,-.4,.25,1,Math.PI/2,0,0)):e==="quay"?([-1,1].forEach(s=>{i.cyl("#2a3038",.28,.34,.8,8,.8,.4,s*1.1),i.cyl("#2a3038",.14,.14,.2,6,.8,.86,s*1.1)}),i.box("#2b7a94",.9,.5,.7,-.7,.25,.2),i.box("#3a95b0",.8,.5,.6,-.7,.75,.25,.2),i.glowBox("#4ad7ff",.3,.16,.3,-.2,1.1,-1)):e==="alpine"?([-.7,.7].forEach(s=>{i.box("#3a4a52",.12,2.2,.12,.6,1.1,s),i.glowBox("#e74c3c",.16,.36,.16,.6,2.1,s)}),i.sphere("#f4fbff",.55,7,-.6,.4,.2,1.2,.8,1.1),i.sphere("#dfeef8",.36,6,-.7,.95,.3,1.1,.8,1),i.box("#8a3b2a",.7,.25,1.6,-.5,.14,-.9)):e==="motorway"?(i.box("#d9a514",.8,1.7,.6,.9,.85,.4),i.glowBox("#ffe08a",.5,.6,.1,.9,1.2,.05),i.box("#3a4450",.16,1.1,.16,-.8,.55,-.7),i.glowBox("#ff2e88",.22,.28,.2,-.8,1.18,-.7),i.cyl("#ff8a2a",.4,.4,.9,8,-.4,.45,.9),i.glowBox("#f4f7fb",.82,.2,.82,-.4,.56,.9)):e==="market"?(i.cyl("#7a5230",.42,.46,1,8,.8,.5,.6),i.cyl("#5a3c22",.46,.42,.12,8,.8,.55,.6),i.box("#8c6f5a",1.2,.5,1.6,-.8,.25,.3),i.sphere("#d9532f",.22,6,-.5,.68,.1,1,1,1),i.sphere("#f2b705",.2,6,-.9,.68,.4),i.sphere("#3f8f5a",.24,6,-.6,.68,.75),i.box("#2a2f36",.18,1.8,.18,-.2,.9,-1),i.glowBox("#ffe0a6",.34,.34,.34,-.2,1.9,-1)):e==="farm"?(i.cyl("#d9b45a",.7,.7,1.2,10,.8,.7,.2,0,Math.PI/2,0),i.box("#7a5a3a",.16,1.1,.16,-1,.55,.9),i.box("#7a5a3a",.16,1.1,.16,-1,.55,-.2),i.box("#8a6844",.12,.16,1.4,-1,.78,.35),i.box("#8a6844",.12,.16,1.4,-1,.5,.35),i.cyl("#b8bcc2",.26,.3,.7,8,-.2,.35,-1)):e==="switchback"?(i.sphere("#9a5530",.6,7,.8,.45,.5,1.2,.8,1.1),i.sphere("#b76a3e",.42,6,.7,1,.4),i.sphere("#7f4328",.3,6,.85,1.4,.5),i.box("#6a4226",.18,1.6,.18,-.8,.8,-.6),i.glowBox("#f2d3a0",.6,.6,.1,-.8,1.65,-.6,0,0,Math.PI/4),i.box("#7f4328",1.2,.7,1.4,-.4,.35,.9,.3)):e==="pit"?(i.sphere("#7d7a70",.7,6,.9,.5,.4,1.2,.8,1.1),i.sphere("#96928a",.5,6,.6,.95,.2),i.sphere("#615f58",.4,6,1,.35,.9),i.cyl("#e0a83c",.42,.42,.95,8,-.8,.48,-.5),i.glowBox("#f1efe6",.84,.2,.84,-.8,.58,-.5),i.box("#4a4a4a",.16,1.7,.16,-.4,.85,-1),i.glowBox("#e8c547",.66,.66,.1,-.4,1.75,-1,0,0,Math.PI/4)):i.box("#3c4654",.8+Math.abs(n)*.2,.8,.8,.6,.4,.2)}function Xf(i,e,t){let n=new Dt,s=by(i,e,t),r=new pe({color:16777215,roughness:.72}),o=Pf(i),a=Gs(o.length),l=o.map((b,E)=>o[a[E]]),c=new vn(new He(.36,.14,1.7),r,l.length),h=new Ct,u=If(e).map(b=>new Be(b));for(let b=0;b<l.length;b+=1){let E=l[b];h.position.set(E.x,.075,E.z),h.rotation.set(0,E.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(b,h.matrix),c.setColorAt(b,u[E.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let f=Cy(),d=Ay(i);f.addGroup(d,"line",null);let g=Ty(i,e);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),Df(i).forEach(function(b,E){let P=Ry(b,e,s.tex,s.mat);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"sign",E)}),Sc(i).forEach(function(b,E){let P=Ey(b,e);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"stand",E)}),Cf(i).forEach(function(b,E){let P=wy(b,i,e);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,b.scale&&b.scale!==1&&P.scale.setScalar(b.scale),f.addGroup(P,"landmark",E)});let x=Dr(e),p=Nf(i);p.forEach(function(b,E){let P=Iy(b,x);P.position.set(b.x,0,b.z),P.rotation.y=b.ry,f.addGroup(P,"chevron",E)});let m=10;kf(i,m,5.6,.5).forEach(function(b,E){let P=Vs();Ly(P,x.roadside,E);let Y=P.build();Y.position.set(b.x,0,b.z),Y.rotation.y=b.ry+(E%3-1)*.08,f.addGroup(Y,"roadside",E)});let _=Py(i,e);n.add(_.group),n.userData.animate=_.animate;let y=f.build(n),M=y.filter(function(b){return b.category==="landmark"}),A=y.filter(function(b){return b.category==="sign"}),w=y.filter(function(b){return b.category==="stand"}),T=y.filter(function(b){return b.category==="chevron"}),D=y.filter(function(b){return b.category==="roadside"});function v(b){for(let Y=0;Y<M.length;Y+=1){let I=M[Y];kr(I.mesh,I.chunks,b.landmarkCount)}for(let Y=0;Y<A.length;Y+=1){let I=A[Y];kr(I.mesh,I.chunks,b.signCount)}for(let Y=0;Y<w.length;Y+=1){let I=w[Y];kr(I.mesh,I.chunks,b.standCount)}let E=Math.max(1,Math.round(p.length*b.keep));for(let Y=0;Y<T.length;Y+=1){let I=T[Y];kr(I.mesh,I.chunks,E)}let P=Math.max(1,Math.round(m*b.keep));for(let Y=0;Y<D.length;Y+=1){let I=D[Y];kr(I.mesh,I.chunks,P)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*b.kerbKeep))),_.group.visible=b.standCount>0}return{group:n,kerbMesh:c,landmarks:M.map(function(b){return b.mesh}),signs:A.map(function(b){return b.mesh}),stands:w.map(function(b){return b.mesh}),applyProfile:v}}var Yf=900,Dy=Math.PI*2;function Ei(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Ws={},qf=null,pa=null,ma=null;function Ic(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Ys(i,e,t){if(i!==qf){for(let n of Object.keys(Ws)){let s=Ws[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Ws[n]}qf=i}return Ws[e]||(Ws[e]=Ic(t())),Ws[e]}function Xs(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Yn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function Ec(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function ga(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,Xs(e.sunGlow,.95)),o.addColorStop(.3,Xs(e.sunGlow,.5)),o.addColorStop(1,Xs(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function Ny(i,e,t){let n=e||ha(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=Ei(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,l,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,l);let f=h.createLinearGradient(0,l,0,l*.42);if(f.addColorStop(0,Xs(n.skyGlow,.85)),f.addColorStop(.3,Xs(n.skyGlow,.26)),f.addColorStop(1,Xs(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,l*.42,a,l*.58),s==="night"){Ec(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){Ec(h,o,a,l);let g=s==="sunset"?360:120,x=172,p=h.createRadialGradient(g,x,8,g,x,150);p.addColorStop(0,"rgba(255,235,180,0.85)"),p.addColorStop(.35,"rgba(255,170,90,0.35)"),p.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=p,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let m=0;m<6;m+=1)h.fillRect(0,118+m*14,512,5)}else if(s==="rain"){Ec(h,o,a,l);let g=Yn(23);for(let p=0;p<28;p+=1){let m=g()*512,_=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(m,_,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Yn(41);for(let x=0;x<24;x+=1){let p=g()*512,m=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(p,m,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),ga(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){ga(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Yn(67);for(let p=0;p<9;p+=1){let m=x()*512,_=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(m,_,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){ga(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let p=0;p<7;p+=1)h.fillRect(0,128+p*16,512,5);let x=Yn(71);for(let p=0;p<12;p+=1){let m=x()*512,_=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(m,_,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){ga(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let p=0;p<6;p+=1)h.fillRect(0,138+p*13,512,4+p%2);let x=Yn(83);for(let p=0;p<7;p+=1){let m=x()*512,_=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(m,_,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Yn(97);for(let p=0;p<30;p+=1){let m=g()*512,_=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(m,_,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let p=h.createRadialGradient(356,176,6,356,176,146);p.addColorStop(0,"rgba(255,244,214,0.75)"),p.addColorStop(.34,"rgba(255,216,164,0.28)"),p.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=p,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let m=Yn(59);for(let _=0;_<12;_+=1){let y=m()*512,M=40+m()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,M,46+m()*70,7+m()*6,0,0,Math.PI*2),h.fill()}}ky(h,Dr(i).horizon,a,l);let d=new Vt(c);return d.colorSpace=ut,d}function ky(i,e,t,n){let s=Yn(e.length*37+11|0),r=n*.9,o="rgba(12,18,30,0.72)",a="rgba(22,32,48,0.58)";if(i.save(),e==="skyline"){let l=-10;for(;l<t+10;){let c=16+s()*28,h=30+s()*78;i.fillStyle=l%3===0?o:a,i.fillRect(l,r-h,c,h+30),s()>.35&&i.fillRect(l+c*.4,r-h-12,3,12);for(let u=r-h+8;u<r-4;u+=11)for(let f=l+4;f<l+c-4;f+=8)s()>.42&&(i.fillStyle=s()>.5?"rgba(255,214,140,0.8)":"rgba(120,200,255,0.6)",i.fillRect(f,u,3,4));l+=c+2+s()*8}}else if(e==="islands")for(let l=0;l<4;l+=1){let c=l*150+40+s()*30,h=70+s()*70,u=22+s()*12;i.fillStyle="rgba(24,62,70,0.62)",i.beginPath(),i.ellipse(c,r+6,h,u,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(30,86,84,0.56)",i.beginPath(),i.ellipse(c+h*.35,r+8,h*.45,u*.7,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(10,34,40,0.8)",i.fillRect(c-2,r-u-12,3,18),i.beginPath(),i.ellipse(c+14,r-u-10,16,5,-.4,0,Math.PI*2),i.fill()}else if(e==="peaks"||e==="snowpeaks"){let l=e==="snowpeaks";for(let c=0;c<2;c+=1){i.fillStyle=c===0?"rgba(44,72,96,0.5)":l?"rgba(92,124,150,0.85)":"rgba(28,52,68,0.72)",i.beginPath(),i.moveTo(-20,r+20);let h=-20;for(;h<t+40;){let u=46+s()*70,f=(c===0?48:74)+s()*55;i.lineTo(h+u*.5,r-f),i.lineTo(h+u,r+6),h+=u*(.62+s()*.2)}if(i.lineTo(t+40,r+20),i.closePath(),i.fill(),c===1){i.fillStyle=l?"rgba(235,248,255,0.85)":"rgba(210,228,240,0.38)";for(let u=0;u<5;u+=1){let f=30+u*104+s()*30,d=26+s()*20;i.beginPath(),i.moveTo(f,r-84),i.lineTo(f-d*.6,r-84+d),i.lineTo(f+d*.6,r-84+d),i.closePath(),i.fill()}}}}else if(e==="cranes"){for(let l=0;l<5;l+=1){let c=30+l*108+s()*20,h=58+s()*28;i.strokeStyle="rgba(20,18,26,0.78)",i.lineWidth=4,i.beginPath(),i.moveTo(c,r+12),i.lineTo(c,r-h),i.lineTo(c+46,r-h),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(c,r-h+14),i.lineTo(c+30,r-h),i.stroke(),i.fillStyle="rgba(255,176,80,0.9)",i.fillRect(c+12,r-h+2,4,4)}for(let l=0;l<9;l+=1){let c=30+s()*44;i.fillStyle=l%2?"rgba(22,22,34,0.72)":"rgba(44,32,38,0.62)",i.fillRect(l*58-10,r-12-s()*14,c,28)}}else if(e==="mesas")for(let l=0;l<4;l+=1){let c=-30+l*148+s()*30,h=96+s()*60,u=42+s()*34;i.fillStyle="rgba(126,62,42,0.62)",i.beginPath(),i.moveTo(c,r+14),i.lineTo(c+14,r-u),i.lineTo(c+h-18,r-u),i.lineTo(c+h,r+14),i.closePath(),i.fill(),i.fillStyle="rgba(186,104,64,0.42)",i.fillRect(c+18,r-u+10,h-40,5),i.fillRect(c+12,r-u+24,h-28,4)}else if(e==="harbor"){i.fillStyle="rgba(16,34,48,0.76)",i.fillRect(0,r-8,t,40);for(let l=0;l<9;l+=1){let c=32+s()*46,h=16+s()*22,u=l*58+s()*14-10;i.fillStyle=l%2?"rgba(18,40,56,0.8)":"rgba(28,52,68,0.72)",i.fillRect(u,r-h,c,h+12);for(let f=0;f<3;f+=1)s()>.4&&(i.fillStyle="rgba(255,206,130,0.85)",i.fillRect(u+5+f*9,r-h+6,4,5))}i.fillStyle="rgba(74,215,255,0.7)";for(let l=0;l<6;l+=1)i.fillRect(50+l*86,r-14,5,5)}else if(e==="ring"){i.strokeStyle="rgba(18,20,36,0.72)",i.lineWidth=10,i.beginPath(),i.arc(t*.5,r+40,210,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.strokeStyle="rgba(255,46,136,0.75)",i.lineWidth=2,i.beginPath(),i.arc(t*.5,r+40,216,Math.PI*1.08,Math.PI*1.92),i.stroke();for(let l=0;l<11;l+=1){let c=Math.PI+l/10*Math.PI,h=t*.5+Math.cos(c)*210,u=r+40+Math.sin(c)*210;u<r+6&&(i.fillStyle=l%2?"rgba(255,214,120,0.9)":"rgba(150,210,255,0.85)",i.fillRect(h-2,u-8,4,4))}for(let l=0;l<6;l+=1){let c=30+s()*44;i.fillStyle="rgba(16,18,34,0.78)",i.fillRect(l*96-10,r-c,44,c+20),i.fillStyle="rgba(255,60,150,0.5)",i.fillRect(l*96+30,r-c+10,3,c-12)}}else if(e==="rooftops")for(let l=0;l<10;l+=1){let c=l*56-18+s()*10,h=40+s()*22,u=34+s()*30;i.fillStyle=l%2?"rgba(88,48,36,0.68)":"rgba(66,38,32,0.72)",i.fillRect(c,r-u,h,u+20),i.beginPath(),i.moveTo(c-4,r-u),i.lineTo(c+h*.5,r-u-20),i.lineTo(c+h+4,r-u),i.closePath(),i.fill(),i.fillRect(c+h*.7,r-u-26,7,16);for(let f=0;f<2;f+=1)s()>.3&&(i.fillStyle="rgba(255,224,150,0.85)",i.fillRect(c+8+f*16,r-u+10,6,8))}else if(e==="hills"){for(let l=0;l<2;l+=1){i.fillStyle=l===0?"rgba(52,92,82,0.5)":"rgba(38,78,66,0.72)",i.beginPath(),i.moveTo(-10,r+20);for(let c=-10;c<=t+20;c+=36){let h=r-(l===0?34:22)-Math.sin(c*.018+l)*20-Math.cos(c*.007)*12;i.lineTo(c,h)}i.lineTo(t+20,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(244,240,224,0.75)",i.lineWidth=2;for(let l=0;l<5;l+=1){let c=40+l*104,h=r-44-l%2*14;i.beginPath(),i.moveTo(c,h),i.lineTo(c,h-22),i.moveTo(c,h-22),i.lineTo(c-10,h-40),i.moveTo(c,h-22),i.lineTo(c+11,h-39),i.moveTo(c,h-22),i.lineTo(c-2,h-45),i.stroke()}}else if(e==="canyon")for(let l=0;l<5;l+=1){let c=-20+l*118+s()*26,h=74+s()*44,u=64+s()*44;i.fillStyle="rgba(124,54,30,0.66)",i.beginPath(),i.moveTo(c,r+16),i.lineTo(c+10,r-u),i.lineTo(c+h*.42,r-u-12),i.lineTo(c+h*.6,r-u+6),i.lineTo(c+h,r+16),i.closePath(),i.fill(),i.fillStyle="rgba(214,128,72,0.42)";for(let f=0;f<4;f+=1)i.fillRect(c+12,r-u+16+f*14,h-26,4)}else if(e==="terraces"){for(let l=0;l<4;l+=1){let c=r-l*14;i.fillStyle=l%2?"rgba(88,86,78,0.55)":"rgba(112,108,98,0.5)",i.beginPath(),i.moveTo(-10,r+20),i.lineTo(-10,c-8);for(let h=0;h<=t;h+=64)i.lineTo(h,c-8-(h/64+l)%2*10);i.lineTo(t+10,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(232,226,208,0.5)",i.lineWidth=2;for(let l=0;l<6;l+=1)i.beginPath(),i.moveTo(l*98-10,r-4),i.lineTo(l*98-10,r-46),i.stroke()}else i.fillStyle=a,i.fillRect(0,r-10,t,30);i.restore()}function Zf(i,e,t){return Ys(i,t!=null&&t<1?"skyLow":"sky",function(){return Ny(i,e,t)})}function Uy(i){let e=Ei(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Vt(e);return n.colorSpace=ut,n.wrapS=n.wrapT=Bn,n.repeat.set(9,9),n.anisotropy=4,n}function Fy(i){return Ys(i,"ground",function(){return Uy(i)})}function Oy(i,e){let s=Ei(256,512),r=s.getContext("2d"),o=Yn(101),a=e||fa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let d=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,d,256*.875,2)}let c=a==="wet"?700:1500;for(let f=0;f<c;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let d=30+f*78;r.beginPath(),r.moveTo(d,0);for(let g=0;g<=512;g+=64)r.lineTo(d+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let d=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(d,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(d-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let d=o()*256;r.beginPath(),r.ellipse(d,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let d=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=d+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="cobble"){r.fillStyle="rgba(24,20,18,0.55)",r.fillRect(0,0,256,512);let f=26,d=22;for(let g=0;g*d<512+d;g+=1)for(let x=-1;x*f<256+f;x+=1){let p=x*f+(g%2?f*.5:0),m=g*d,_=58+Math.floor(o()*34);r.fillStyle="rgb("+(_+12)+","+(_+4)+","+_+")";let y=2+o()*1.6;r.beginPath(),r.roundRect?r.roundRect(p+y,m+y,f-y*2,d-y*2,5):r.rect(p+y,m+y,f-y*2,d-y*2),r.fill(),r.fillStyle="rgba(255,232,196,0.13)",r.fillRect(p+y+3,m+y+2,f-y*2-8,2)}}else if(a==="gravel"){r.fillStyle="rgba(214,208,190,0.12)",r.fillRect(0,0,256,512);for(let f=0;f<1800;f+=1){let d=o()*256,g=o()*512,x=1+o()*2.6;r.fillStyle=o()>.45?"rgba(232,226,208,0.5)":"rgba(36,34,30,0.42)",r.beginPath(),r.arc(d,g,x,0,Math.PI*2),r.fill()}r.fillStyle="rgba(226,220,200,0.22)",r.fillRect(256*.24,0,20,512),r.fillRect(256*.68,0,20,512);for(let f=0;f<10;f+=1)r.fillStyle="rgba(90,86,78,0.16)",r.fillRect(0,o()*512,256,3)}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let d=r.createLinearGradient(256,0,186,0);d.addColorStop(0,"rgba(244,251,255,0.92)"),d.addColorStop(.45,"rgba(228,242,250,0.55)"),d.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=d,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new Vt(s);return u.colorSpace=ut,u.wrapS=ln,u.wrapT=Bn,u.anisotropy=8,u}function zy(i,e){return Ys(i,"road",function(){return Oy(i,e)})}function By(i,e){let n=Ei(256,256),s=n.getContext("2d"),r=Yn(e.length*29+7);if(s.fillStyle=i.shoulder,s.fillRect(0,0,256,256),e==="sidewalk"){s.strokeStyle="rgba(20,24,32,0.35)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",s.fillRect(r()*256,r()*256,3,3)}else if(e==="boardwalk"){s.strokeStyle="rgba(58,34,18,0.42)",s.lineWidth=3;for(let a=0;a<=256;a+=26)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<700;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.12)":"rgba(60,34,16,0.14)",s.fillRect(r()*256,Math.floor(r()*10)*26+3,10+r()*30,2)}else if(e==="gravel")for(let a=0;a<1900;a+=1)s.fillStyle=r()>.45?"rgba(240,236,222,0.5)":"rgba(40,38,34,0.42)",s.beginPath(),s.arc(r()*256,r()*256,1+r()*2.8,0,Math.PI*2),s.fill();else if(e==="steel"||e==="wetdock"||e==="concrete"){s.strokeStyle="rgba(0,0,0,0.3)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<900;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3);if(e==="wetdock")for(let a=0;a<14;a+=1)s.fillStyle="rgba(160,220,255,0.14)",s.beginPath(),s.ellipse(r()*256,r()*256,14+r()*30,6+r()*16,0,0,Math.PI*2),s.fill()}else if(e==="sand"||e==="dirt"){s.strokeStyle="rgba(255,224,170,0.16)",s.lineWidth=3;for(let a=0;a<16;a+=1){let l=a*17+5;s.beginPath();for(let c=0;c<=256;c+=24){let h=l+Math.sin((c+a*31)*.04)*4;c===0?s.moveTo(c,h):s.lineTo(c,h)}s.stroke()}for(let a=0;a<800;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.14)":"rgba(70,40,20,0.14)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3)}else if(e==="snow"){for(let a=0;a<24;a+=1)s.fillStyle="rgba(255,255,255,0.38)",s.beginPath(),s.ellipse(r()*256,r()*256,24+r()*44,8+r()*16,0,0,Math.PI*2),s.fill();for(let a=0;a<500;a+=1)s.fillStyle="rgba(150,185,215,0.25)",s.fillRect(r()*256,r()*256,2+r()*3,2)}else if(e==="cobble"){s.strokeStyle="rgba(40,28,18,0.4)",s.lineWidth=2;for(let a=0;a<=256;a+=24){s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let l=a/24%2?12:0;l<=256;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+24),s.stroke()}for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,232,190,0.12)":"rgba(50,32,18,0.12)",s.fillRect(r()*256,r()*256,4+r()*5,3)}else if(e==="grass")for(let a=0;a<2200;a+=1){s.strokeStyle=r()>.5?"rgba(220,244,170,0.28)":"rgba(30,74,34,0.3)",s.lineWidth=1.4;let l=r()*256,c=r()*256;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(r()-.5)*4,c-4-r()*6),s.stroke()}let o=new Vt(n);return o.colorSpace=ut,o.wrapS=Bn,o.wrapT=Bn,o.anisotropy=4,o}function Hy(i,e){return Ys(i,"shoulder",function(){return By(i,e)})}function Gy(i,e){let t=Ei(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Vt(t);return s.colorSpace=ut,s.wrapS=ln,s.wrapT=Bn,s.anisotropy=8,s}function Vy(i,e){return Ys(i,"kerb",function(){return Gy(i,e)})}function Kf(){if(ma)return ma;let i=Ei(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Vt(i);return n.colorSpace=ut,n.wrapS=ln,n.wrapT=Bn,ma=Ic(n),ma}function Wy(i){let e=Ei(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Vt(e);return n.colorSpace=ut,n}function Lc(i){return Ys(i,"window",function(){return Wy(i)})}function qs(){if(pa)return pa;let i=Ei(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Vt(i);return n.colorSpace=ut,pa=Ic(n),pa}function Ur(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let u=0;u<r;u+=1){let f=i[u],d=f.tz,g=-f.tx;o[u*6]=f.x+d*(c+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(c+e),o[u*6+3]=f.x+d*(c-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(c-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,d=u*2,g=u*2+1,x=f*2,p=f*2+1;l.push(d,g,x,g,p,x)}let h=new xt;return h.setAttribute("position",new it(o,3)),h.setAttribute("uv",new it(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Pt(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Yi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Fr=null,xa=null,Cc=null,Rc=4;function Xy(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<Rc;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/Dy+.5)*Rc)%Rc;n[a].push(s)}return n.filter(function(s){return s.length>0})}function Re(i,e,t,n,s,r){return n.length?$f(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Pc(i,e,t,n,s,r,o){return n.length?$f(i,e,t,n,s,s,r,o):null}function $f(i,e,t,n,s,r,o,a){let l=Xy(n,Cc),c=null;for(let h=0;h<l.length;h+=1){let u=l[h],f=a&&Fr?Gs(u.length):u.map(function(p,m){return m}),d=f.map(function(p){return n[u[p]]}),g=new vn(e,t,d.length),x=new Ct;for(let p=0;p<d.length;p+=1){let m=d[p];x.position.set(m.x,m.y||0,m.z),x.rotation.set(m.rx||0,m.ry||0,m.rz||0);let _=m.scale||1;x.scale.set(m.sx||_,m.sy||_,m.sz||_),x.updateMatrix(),g.setMatrixAt(p,x.matrix);let y=r[u[f[p]]];y&&g.setColorAt(p,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),xa&&xa.push(g),a&&Fr&&Fr.push({mesh:g,total:d.length,key:a}),c||(c=g)}return c}function qi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new xt;o.setAttribute("position",new it(r,3));let a=new ks({map:qs(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:zt,depthWrite:!1,sizeAttenuation:!0}),l=new wr(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function Yy(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],p=g%2===0?-1:1,m=Pt(x,p,s+1.25),_={x:m.x,y:2.8+g%3*.8,z:m.z,ry:m.ry};(g%2===0?l:c).push(_)}let h=new He(.12,.32,2.4),u=new pe({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new pe({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),d=i.children.length;Re(i,h,u,l,!1),Re(i,h,f,c,!1);for(let g=d;g<i.children.length;g+=1)i.children[g].userData.lux=!0;qi(i,l.concat(c),n.secondary,2.4,.38)}function qy(i,e,t){let n=new Dt,s=i.width/2,r=!!e.wet||fa(i)==="wet",o=fa(i),a=t||ha(e),l=Dr(e),c=new ze(Ur(i.samples,s+2.4,.012,7),new pe({color:16777215,roughness:r||l.shoulder==="wetdock"?.38:.98,metalness:r||l.shoulder==="steel"||l.shoulder==="wetdock"?.3:.02,side:Ot,map:Hy(e,l.shoulder)}));c.receiveShadow=!0,n.add(c);let h=new ze(Ur(i.samples,s,.03,5.5),new pe({map:zy(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:Ot}));h.receiveShadow=!0,n.add(h);let u=new pe({map:Vy(e,a),roughness:.5,metalness:.05,side:Ot});for(let f=-1;f<=1;f+=2){let d=new ze(Ur(i.samples,.28,.046,1.8,f*(s-.3)),u);n.add(d)}if(r){let f=new ze(Ur(i.samples,s*.96,.04,8),new dt({map:Kf(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:zt,depthWrite:!1}));f.userData.lux=!0,n.add(f);let d=new dt({map:qs(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:zt,depthWrite:!1,side:Ot}),g=new Bt(1,1);g.rotateX(-Math.PI/2);let x=i.samples.length,p=[];for(let _=0;_<14;_+=1){let y=i.samples[Math.floor(_/14*x)],M=y.tz,A=-y.tx,T=(_%2===0?1:-1)*(s*.35+_*7%3*.8);p.push({x:y.x+M*T,y:.052,z:y.z+A*T,ry:y.heading,sx:2.4+_%3,sz:5+_%4})}let m=n.children.length;Re(n,g,d,p,!1,"keep");for(let _=m;_<n.children.length;_+=1)n.children[_].userData.lux=!0}else{let f=new ze(Ur(i.samples,s*.92,.041,7),new dt({map:Kf(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:zt,depthWrite:!1}));f.userData.lux=!0,n.add(f)}return n}function gn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],u=Pt(h,l,t);(l<0?o:a).push(Object.assign(u,{k:c}))}return{left:o,right:a,count:r}}function Zy(i,e,t){let n=i.width/2,s=gn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(b=>{b.k%4===0?o.push({x:b.x,y:.4,z:b.z,ry:b.ry}):r.push({x:b.x,y:.4,z:b.z,ry:b.ry})});let a=new He(.55,.8,3.2);Re(t,a,new pe({color:3422786,roughness:.9}),r,!0,"keep"),Re(t,a,new pe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new He(.22,7.2,.22),c=new He(1.5,.26,.6),h=new pe({color:2764598,roughness:.8}),u=new pe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new Bt(1,1);f.rotateX(-Math.PI/2);let d=new dt({map:qs(),color:e.windowColor,transparent:!0,opacity:.24,blending:zt,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],p=[],m=[];for(let b=0;b<g;b+=1){let E=b%2===0?-1:1,P=i.samples[Math.floor(b/g*i.samples.length)],Y=Pt(P,E,n+2.3);x.push({x:Y.x,y:3.6,z:Y.z,ry:Y.ry}),p.push({x:Y.x,y:7.35,z:Y.z,ry:Y.ry}),m.push({x:Y.x,y:.05,z:Y.z,ry:0,scale:15})}Re(t,l,h,x,!1,"lampKeep"),Re(t,c,u,p,!1,"lampKeep"),Re(t,f,d,m,!1,"lampKeep"),qi(t,p.map(b=>({x:b.x,y:b.y-.2,z:b.z})),e.windowColor,3.4,.6);let _=Lc(e),y=new pe({color:790551,roughness:.95}),M=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],A=M.map(b=>new pe({color:b,roughness:.85,emissive:16777215,emissiveMap:_,emissiveIntensity:1.25})),w=M.map(()=>[]),T=[],D=Math.max(14,Math.round(i.length/17));for(let b=0;b<D;b+=1){let E=i.samples[Math.floor(b/D*i.samples.length)],P=Yi(i,E),Y=n+14+b*7%12,I=8+b*5%6,L=8+b*3%5,V=10+b*13%19,Q=E.x+P.x*Y,q=E.z+P.z*Y,$=E.heading+(b%3-1)*.14;w[b%M.length].push({x:Q,y:V/2,z:q,ry:$,sx:I,sy:V,sz:L}),T.push({x:Q,y:V+.16,z:q,ry:$,sx:I+.5,sy:.32,sz:L+.5})}let v=new He(1,1,1);for(let b=0;b<w.length;b+=1)Re(t,v,A[b],w[b],!1,"keep");Re(t,v,y,T,!1,"keep")}function Ky(i,e,t){let n=i.width/2,s=gn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(M=>{M.k%2===0?r.push({x:M.x,y:.35,z:M.z,ry:M.ry}):o.push({x:M.x,y:.35,z:M.z,ry:M.ry})});let a=new He(.35,.7,2.6);Re(t,a,new pe({color:15789540,roughness:.65}),r,!0,"keep"),Re(t,a,new pe({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let M=0;M<c;M+=1){let A=M%2===0?-1:1,w=i.samples[Math.floor(M/c*i.samples.length)],T=Pt(w,A,n+6+M*11%16),D=1.2+M*7%18/10;l.push({x:T.x,y:D*.35,z:T.z,ry:M*1.7,scale:D})}Re(t,new Vn(1,0),new pe({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let M=0;M<h;M+=1){let A=M%2===0?-1:1,w=i.samples[Math.floor(M/h*i.samples.length)],T=Pt(w,A,n+4+M*7%10),D=.8+M*5%7/10;u.push({x:T.x,y:2.3*D,z:T.z,ry:M*.7,rz:(M%5-2)*.04,scale:D}),f.push({x:T.x+(M%3-1)*.2,y:5.1*D,z:T.z,ry:M*.9,scale:D})}Re(t,new bt(.16,.28,4.8,6),new pe({color:7031344,roughness:.95}),u,!1,"keep");let d=new pe({color:3111492,roughness:.9});Re(t,new Ht(1.7,1.2,6),d,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],p=[];for(let M=0;M<g;M+=1){let A=M%2===0?-1:1,w=i.samples[Math.floor(M/g*i.samples.length)],T=Pt(w,A,n+2.2);x.push({x:T.x,y:3.3,z:T.z,ry:T.ry}),p.push({x:T.x,y:6.75,z:T.z,ry:T.ry})}Re(t,new bt(.1,.14,6.6,6),new pe({color:4931640,roughness:.7}),x,!1,"lampKeep"),Re(t,new He(1.1,.24,.5),new pe({color:16769704,emissive:16766346,emissiveIntensity:1.8}),p,!1,"lampKeep");let m=i.bounds,_=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[];for(let M=0;M<7;M+=1){let A=M/7*Math.PI*2+.35,w=_*.72+60+M%3*24;y.push({x:m.cx+Math.sin(A)*w,y:6+M%3*3,z:m.cz+Math.cos(A)*w,ry:M*.7,sx:1.6+M%3*.5,sy:.5+M%2*.25,sz:1.3+(M+1)%3*.4})}Re(t,new Ht(34,26,7),new pe({color:3103836,roughness:1}),y,!1)}function Jy(i,e,t){let n=i.width/2,s=gn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),Re(t,new He(.2,1.3,.2),new pe({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new Ht(1.15,4.6,6),a=new pe({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=Gs(l),h=[],u=[],f=[new Be("#1f4a36"),new Be("#2a5d42"),new Be("#1b4030")];for(let y=0;y<c.length;y+=1){let M=c[y],A=M%2===0?-1:1,w=i.samples[Math.floor(M/l*i.samples.length)],T=Pt(w,A,n+4.5+M*13%20),D=.75+M*7%10/10;h.push({x:T.x,y:2.2*D,z:T.z,ry:M*.9,scale:D}),u.push(f[M%f.length])}h.length&&Pc(t,o,a,h,u,!1,"keep");let d=[];for(let y=0;y<28;y+=1){let M=y%2===0?1:-1,A=i.samples[Math.floor(y/28*i.samples.length)],w=Pt(A,M,n+5+y*17%18),T=.8+y*5%14/10;d.push({x:w.x,y:T*.3,z:w.z,ry:y*1.3,scale:T})}Re(t,new Vn(1,0),new pe({color:7766667,roughness:1}),d,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],p=[];for(let y=0;y<g;y+=1){let M=y%2===0?-1:1,A=i.samples[Math.floor(y/g*i.samples.length)],w=Pt(A,M,n+2.1);x.push({x:w.x,y:2.9,z:w.z,ry:w.ry}),p.push({x:w.x,y:5.85,z:w.z,ry:w.ry})}Re(t,new bt(.1,.14,5.8,6),new pe({color:4936796,roughness:.7}),x,!1,"lampKeep"),Re(t,new He(.8,.26,.5),new pe({color:16774358,emissive:16769704,emissiveIntensity:2}),p,!1,"lampKeep");let m=new Ht(52,70,6),_=[];for(let y=0;y<9;y+=1){let M=y/9*Math.PI*2+.3,A=190+y%3*28,w=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(M)*A,y:30*w,z:i.bounds.cz+Math.cos(M)*A,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}Re(t,m,new pe({color:10467273,roughness:1}),_,!1)}function Jf(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new He(2.5,2.6,6.2);a.translate(0,1.3,0);let l=gn(i,10,n+.9),c=l.left.concat(l.right).map(P=>({x:P.x,y:.45,z:P.z,ry:P.ry}));Re(t,new He(.5,.9,2.6),new pe({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let P=-1;P<=1;P+=2)for(let Y=0;Y<u;Y+=1){let I=r[Math.floor(Y/u*o)],L=Pt(I,P,n+3.4),V=h[(Y+(P>0?2:0))%h.length];V.push({x:L.x,y:0,z:L.z,ry:L.ry+(Y%2*.18-.09)}),Y%4===1&&V.push({x:L.x,y:2.6,z:L.z,ry:L.ry+.12})}for(let P=0;P<s.length;P+=1)h[P].length&&Re(t,a,new pe({color:s[P],roughness:.75,metalness:.2}),h[P],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],d=new He(1,1,1),g=new pe({color:1317150,roughness:.9}),x=f.map(()=>[]),p=[],m=Math.max(6,Math.round(i.length/55));for(let P=0;P<m;P+=1){let Y=r[Math.floor((P+.4)/m*o)],I=Yi(i,Y),L=n+20+P*7%9,V=12+P%3*3,Q=8+P%2*3,q=5+P%3*2,$=Y.x+I.x*L,X=Y.z+I.z*L,H=Y.heading+(P%3-1)*.1;x[P%f.length].push({x:$,y:q/2,z:X,ry:H,sx:V,sy:q,sz:Q}),p.push({x:$,y:q+.22,z:X,ry:H,sx:V+.5,sy:.44,sz:Q+.5})}for(let P=0;P<x.length;P+=1)Re(t,d,new pe({color:f[P],roughness:.85,metalness:.15}),x[P],!1,"keep");Re(t,d,g,p,!1,"keep");let _=new pe({color:2763565,roughness:.85}),y=new pe({color:16765578,emissive:16757575,emissiveIntensity:2.2}),M=new He(.24,8,.24),A=new He(1.4,.28,.7),w=new Bt(1,1);w.rotateX(-Math.PI/2);let T=new dt({map:qs(),color:16757575,transparent:!0,opacity:.18,blending:zt,depthWrite:!1}),D=[],v=[],b=[],E=Math.max(5,Math.round(i.length/62));for(let P=0;P<E;P+=1){let Y=P%2===0?-1:1,I=r[Math.floor(P/E*o)],L=Pt(I,Y,n+2.2);D.push({x:L.x,y:4,z:L.z,ry:L.ry}),v.push({x:L.x,y:8.15,z:L.z,ry:L.ry}),b.push({x:L.x,y:.05,z:L.z,ry:0,scale:15})}Re(t,M,_,D,!1,"lampKeep"),Re(t,A,y,v,!1,"lampKeep"),Re(t,w,T,b,!1,"lampKeep"),qi(t,v.map(P=>({x:P.x,y:P.y-.15,z:P.z})),"#ffb347",3.2,.55)}function $y(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,l=n.maxZ+s,c=t.height||26,h=t.count||320,u=new Float32Array(h*3);for(let x=0;x<h;x+=1)u[x*3]=r+Math.random()*(o-r),u[x*3+1]=Math.random()*c,u[x*3+2]=a+Math.random()*(l-a);let f=new xt;f.setAttribute("position",new it(u,3));let d=new ks({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new wr(f,d);f.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:l,height:c,speed:t.speed,driftX:t.driftX||0}}function jy(i,e,t){let n=i.width/2,s=gn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(D=>{r.push({x:D.x,y:.55,z:D.z,ry:D.ry}),D.k%3===0&&o.push({x:D.x,y:1.12,z:D.z,ry:D.ry})}),Re(t,new He(.28,1.1,2.8),new pe({color:7031350,roughness:.9}),r,!0,"keep"),Re(t,new He(.3,.16,.5),new pe({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new bt(.3,.38,3.6,6),l=new bt(.16,.18,1.5,6),c=new pe({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let D=0;D<f;D+=1){let v=D%2===0?-1:1,b=i.samples[Math.floor(D/f*i.samples.length)],E=Pt(b,v,n+4+D*11%18),P=.8+D*7%10/10;h.push({x:E.x,y:1.8*P,z:E.z,ry:D*1.1,scale:P}),u.push({x:E.x+v*.42*P,y:2.3*P,z:E.z,ry:0,scale:P}),D%3===0&&u.push({x:E.x-v*.38*P,y:2.7*P,z:E.z+.2,ry:0,scale:P})}Re(t,a,c,h,!0,"keep"),Re(t,l,c,u,!0,"keep");let d=[],g=Math.max(20,Math.round(i.length/11));for(let D=0;D<g;D+=1){let v=D%2===0?1:-1,b=i.samples[Math.floor(D/g*i.samples.length)],E=Pt(b,v,n+7+D*17%22),P=1.1+D*5%16/10;d.push({x:E.x,y:P*.4,z:E.z,ry:D*1.4,scale:P})}Re(t,new Vn(1,0),new pe({color:11034426,roughness:1}),d,!0,"keep");let x=new pe({color:9063480,roughness:1}),p=new bt(18,26,34,7),m=[];for(let D=0;D<7;D+=1){let v=D/7*Math.PI*2+.4,b=190+D%3*30,E=.6+D%3*.25;m.push({x:i.bounds.cx+Math.sin(v)*b,y:16*E,z:i.bounds.cz+Math.cos(v)*b,ry:0,sx:.8+D%2*.4,sy:E,sz:.8+(D+1)%2*.4})}Re(t,p,x,m,!1);let _=new pe({color:3813163,roughness:.8}),y=new pe({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),M=Math.max(4,Math.round(i.length/110)),A=[],w=[];for(let D=0;D<M;D+=1){let v=i.samples[Math.floor((D+.5)/M*i.samples.length)],b=Pt(v,D%2===0?-1:1,n+3.2);A.push({x:b.x,y:2.7,z:b.z,ry:b.ry}),w.push({x:b.x,y:5.1,z:b.z,ry:b.ry})}Re(t,new He(.22,5.4,.22),_,A,!1,"keep"),Re(t,new He(3.2,1.3,.14),y,w,!1,"keep");let T=new ze(new Us(24,24),new dt({color:16761466,fog:!1}));T.position.set(i.bounds.cx-130,42,i.bounds.cz-150),T.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(T)}function Qy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=gn(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(F=>{F.k%3===0?c.push({x:F.x,y:.45,z:F.z,ry:F.ry}):l.push({x:F.x,y:.45,z:F.z,ry:F.ry})});let h=new He(.4,.9,2.4);Re(t,h,new pe({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),Re(t,h,new pe({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new He(2.5,2.6,6.2);f.translate(0,1.3,0);let d=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let F=-1;F<=1;F+=2)for(let ce=0;ce<g;ce+=1){let be=s[Math.floor(ce/g*r)],ae=Pt(be,F,n+3.6),we=d[(ce+(F>0?2:0))%d.length];we.push({x:ae.x,y:0,z:ae.z,ry:ae.ry+(ce%2*.16-.08)}),ce%5===2&&we.push({x:ae.x,y:2.6,z:ae.z,ry:ae.ry+.1})}for(let F=0;F<u.length;F+=1)d[F].length&&Re(t,f,new pe({color:u[F],roughness:.45,metalness:.35}),d[F],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],p=new He(1,1,1),m=new pe({color:1120801,roughness:.9}),_=x.map(()=>[]),y=[],M=Math.max(6,Math.round(i.length/55));for(let F=0;F<M;F+=1){let ce=s[Math.floor((F+.4)/M*r)],be=Yi(i,ce),ae=n+20+F*7%9,we=12+F%3*3,Te=8+F%2*3,Ae=5+F%3*2,Ye=ce.x+be.x*ae,U=ce.z+be.z*ae,ve=ce.heading+(F%3-1)*.1;_[F%x.length].push({x:Ye,y:Ae/2,z:U,ry:ve,sx:we,sy:Ae,sz:Te}),y.push({x:Ye,y:Ae+.24,z:U,ry:ve,sx:we+.6,sy:.48,sz:Te+.6})}for(let F=0;F<_.length;F+=1)Re(t,p,new pe({color:x[F],roughness:.75,metalness:.15}),_[F],!1,"keep");Re(t,p,m,y,!1,"keep");let A=i.bounds,w=new pe({color:531240,roughness:.12,metalness:.78}),T=new Bt(160,Math.max(220,A.maxZ-A.minZ+220));T.rotateX(-Math.PI/2),[-1,1].forEach(F=>{let ce=new ze(T,w);ce.position.set(F<0?A.minX-84:A.maxX+84,.008,A.cz),t.add(ce)});let D=new Bt(1,1);D.rotateX(-Math.PI/2);let v=new dt({color:o,transparent:!0,opacity:.3,blending:zt,depthWrite:!1}),b=[];for(let F=0;F<16;F+=1){let ce=F%2===0?-1:1,be=A.minZ+F*37%Math.max(1,A.maxZ-A.minZ),ae=ce<0?A.minX-84+(F%5*18-36):A.maxX+84+(F%5*18-36);b.push({x:ae,y:.02,z:be,ry:0,sx:2.2,sz:26})}Re(t,D,v,b,!1,"keep");let E=new He(.24,8.4,.24),P=new He(1.5,.28,.72),Y=new pe({color:2765627,roughness:.7,metalness:.4}),I=new pe({color:o,emissive:o,emissiveIntensity:2.6}),L=qs(),V=new Bt(1,1);V.rotateX(-Math.PI/2);let Q=new dt({map:L,color:o,transparent:!0,opacity:.26,blending:zt,depthWrite:!1}),q=new dt({map:L,color:o,transparent:!0,opacity:.35,blending:zt,depthWrite:!1}),$=Math.max(6,Math.round(i.length/40)),X=[],H=[],te=[],Z=[];for(let F=0;F<$;F+=1){let ce=F%2===0?-1:1,be=s[Math.floor(F/$*r)],ae=Pt(be,ce,n+2.3);X.push({x:ae.x,y:4.2,z:ae.z,ry:ae.ry}),H.push({x:ae.x,y:8.55,z:ae.z,ry:ae.ry}),te.push({x:ae.x,y:.06,z:ae.z,ry:0,scale:16}),Z.push({x:be.x,y:.062,z:be.z,ry:be.heading,sx:2.6,sz:16})}Re(t,E,Y,X,!1,"lampKeep"),Re(t,P,I,H,!1,"lampKeep"),Re(t,V,Q,te,!1,"lampKeep"),Re(t,V,q,Z,!1,"lampKeep"),qi(t,H.map(F=>({x:F.x,y:F.y-.2,z:F.z})),o,3.6,.65)}function e2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=gn(i,8,n+1.5);a.left.concat(a.right).forEach((y,M)=>{let A=1.4+M*7%10/10;o.push({x:y.x,y:.35*A,z:y.z,ry:M*1.1,scale:A})}),Re(t,new na(1,1),new pe({color:15397624,roughness:.95}),o,!0,"keep");let l=gn(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));Re(t,new He(.16,3,.16),new pe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=Gs(h),f=[],d=[],g=[],x=[new Be("#1c4034"),new Be("#245244"),new Be("#18362c")];for(let y=0;y<u.length;y+=1){let M=u[y],A=M%2===0?-1:1,w=s[Math.floor(M/h*r)],T=Pt(w,A,n+5+M*13%22),D=.75+M*7%10/10;f.push({x:T.x,y:2.3*D,z:T.z,ry:M*.9,scale:D}),d.push({x:T.x,y:3.7*D,z:T.z,ry:M*.9,scale:D}),g.push(x[M%x.length])}if(f.length){let y=new Ht(1.15,4.8,7),M=new pe({color:16777215,roughness:.95}),A=new Ht(.78,2.4,7),w=new pe({color:15923452,roughness:.9});Pc(t,y,M,f,g,!1,"keep"),Pc(t,A,w,d,d.map(function(){return null}),!1,"keep")}let p=[];for(let y=0;y<26;y+=1){let M=y%2===0?1:-1,A=s[Math.floor(y/26*r)],w=Pt(A,M,n+6+y*17%20),T=.8+y*5%14/10;p.push({x:w.x,y:T*.3,z:w.z,ry:y*1.3,scale:T})}Re(t,new Vn(1,0),new pe({color:10465987,roughness:1}),p,!0,"keep");let m=new Ht(50,76,6),_=[];for(let y=0;y<8;y+=1){let M=y/8*Math.PI*2+.2,A=190+y%3*26,w=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(M)*A,y:32*w,z:i.bounds.cz+Math.cos(M)*A,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}Re(t,m,new pe({color:15003382,roughness:1}),_,!1)}function t2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=gn(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(H=>{l.push({x:H.x,y:.55,z:H.z,ry:H.ry}),H.k%3===0&&c.push({x:H.x,y:.15,z:H.z,ry:H.ry})}),Re(t,new He(.3,.55,2.2),new pe({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),Re(t,new He(.3,.18,.6),new pe({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new He(.24,9,.24),u=new He(1.8,.28,.7),f=new pe({color:2830908,roughness:.7,metalness:.4}),d=new pe({color:o,emissive:o,emissiveIntensity:2.8}),g=qs(),x=new Bt(1,1);x.rotateX(-Math.PI/2);let p=new dt({map:g,color:o,transparent:!0,opacity:.2,blending:zt,depthWrite:!1}),m=Math.max(8,Math.round(i.length/38)),_=[],y=[],M=[];for(let H=0;H<m;H+=1){let te=H%2===0?-1:1,Z=s[Math.floor(H/m*r)],F=Pt(Z,te,n+2.4);_.push({x:F.x,y:4.5,z:F.z,ry:F.ry}),y.push({x:F.x,y:9.15,z:F.z,ry:F.ry}),M.push({x:F.x,y:.055,z:F.z,ry:0,scale:19})}Re(t,h,f,_,!1,"lampKeep"),Re(t,u,d,y,!1,"lampKeep"),Re(t,x,p,M,!1,"lampKeep"),qi(t,y.map(H=>({x:H.x,y:H.y-.2,z:H.z})),o,3.8,.65);let A=new pe({color:4871523,roughness:.55,metalness:.5}),w=new pe({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),T=new pe({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),D=Math.max(3,Math.round(i.length/170)),v=[],b=[],E=[],P=[];for(let H=0;H<D;H+=1){let te=s[Math.floor((H+.5)/D*r)],Z=Math.sin(te.heading),F=Math.cos(te.heading),ce=Math.cos(te.heading),be=-Math.sin(te.heading);[-1,1].forEach(ae=>{v.push({x:te.x+ce*ae*(n+1.2),y:4.1,z:te.z+be*ae*(n+1.2),ry:te.heading})}),b.push({x:te.x,y:8,z:te.z,ry:te.heading}),E.push({x:te.x,y:6.4,z:te.z,ry:te.heading}),P.push({x:te.x+Z*.02,y:5.55,z:te.z+F*.02,ry:te.heading})}Re(t,new He(.45,8.2,.45),A,v,!1,"keep"),Re(t,new He(i.width+3.2,.7,.7),A,b,!1,"keep"),Re(t,new He(6.2,2.1,.18),w,E,!1,"keep"),Re(t,new He(5.4,.16,.22),T,P,!1,"keep");let Y=Lc(e),I=new pe({color:527122,roughness:.95}),L=e.buildingColors||["#101626","#151b2a","#0b101d"],V=L.map(H=>new pe({color:H,roughness:.85,emissive:16777215,emissiveMap:Y,emissiveIntensity:1.35})),Q=new He(1,1,1),q=L.map(()=>[]),$=[],X=Math.max(18,Math.round(i.length/19));for(let H=0;H<X;H+=1){let te=s[Math.floor(H/X*r)],Z=Yi(i,te),F=n+22+H*11%18,ce=9+H*5%7,be=9+H*3%6,ae=16+H*13%28,we=te.x+Z.x*F,Te=te.z+Z.z*F,Ae=te.heading+(H%3-1)*.12;q[H%L.length].push({x:we,y:ae/2,z:Te,ry:Ae,sx:ce,sy:ae,sz:be}),$.push({x:we,y:ae+.2,z:Te,ry:Ae,sx:ce+.6,sy:.4,sz:be+.6})}for(let H=0;H<q.length;H+=1)Re(t,Q,V[H],q[H],!1,"keep");Re(t,Q,I,$,!1,"keep")}function n2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));Re(t,new He(.55,.76,1.8),new pe({color:10127984,roughness:.95}),a,!0,"keep");let l=Lc(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new pe({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),u=c.map(()=>[]),f=[],d=Math.max(14,Math.round(i.length/12)),g=new He(1,1,1);for(let v=0;v<d;v+=1){let b=s[Math.floor(v/d*r)],E=Yi(i,b),P=n+9+v*5%7,Y=7+v*5%5,I=7+v*3%4,L=8+v*11%13,V=b.x+E.x*P,Q=b.z+E.z*P,q=b.heading+(v%3-1)*.08;u[v%c.length].push({x:V,y:L/2,z:Q,ry:q,sx:Y,sy:L,sz:I}),f.push({x:V,y:L+.15+L*.14,z:Q,ry:q+Math.PI/4,sx:Y*.78,sy:L*.32,sz:I*.78})}for(let v=0;v<u.length;v+=1)Re(t,g,h[v],u[v],!1,"keep");Re(t,new Ht(1,1,4),new pe({color:7028528,roughness:.95}),f,!1,"keep");let x=[],p=[],m=Math.max(8,Math.round(i.length/26));for(let v=0;v<m;v+=1){let b=v%2===0?-1:1,E=s[Math.floor(v/m*r)],P=Pt(E,b,n+5.2+v%3*1.1),Y=2.4+v%3*.5;x.push({x:P.x,y:Y*.42,z:P.z,ry:0,sx:1,sy:Y*.85,sz:1}),p.push({x:P.x,y:Y+1,z:P.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}Re(t,new bt(.18,.26,1,5),new pe({color:5980464,roughness:.95}),x,!1,"keep"),Re(t,new Ht(1,1,6),new pe({color:5208634,roughness:.95}),p,!1,"keep");let _=new He(.18,4.8,.18),y=new He(1,.24,.5),M=new pe({color:3090982,roughness:.8}),A=new pe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),w=Math.max(6,Math.round(i.length/46)),T=[],D=[];for(let v=0;v<w;v+=1){let b=v%2===0?-1:1,E=s[Math.floor(v/w*r)],P=Pt(E,b,n+2.1);T.push({x:P.x,y:2.4,z:P.z,ry:P.ry}),D.push({x:P.x,y:4.85,z:P.z,ry:P.ry})}Re(t,_,M,T,!1,"lampKeep"),Re(t,y,A,D,!1,"lampKeep"),qi(t,D.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function i2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(E=>{a.push({x:E.x,y:.55,z:E.z,ry:E.ry}),E.k%2===0&&l.push({x:E.x,y:.72,z:E.z,ry:E.ry})}),Re(t,new He(.2,1.1,.2),new pe({color:8018490,roughness:.95}),a,!0,"keep"),Re(t,new He(.14,.18,3.6),new pe({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let E=0;E<u;E+=1){let P=E%2===0?-1:1,Y=s[Math.floor(E/u*r)],I=Pt(Y,P,n+8+E*7%16),L=3.2+E%4*.8;c.push({x:I.x,y:L*.4,z:I.z,ry:0,sx:1,sy:L*.8,sz:1}),h.push({x:I.x,y:L+1.7,z:I.z,ry:E*.6,sx:2.7,sy:4.6,sz:2.7})}Re(t,new bt(.24,.34,1,5),new pe({color:5915184,roughness:.95}),c,!1,"keep"),Re(t,new Ht(1,1,6),new pe({color:4157496,roughness:.95}),h,!1,"keep");let f=new Ht(1,1,7),d=[];for(let E=0;E<12;E+=1){let P=E/12*Math.PI*2+.2,Y=245+E%3*34;d.push({x:i.bounds.cx+Math.sin(P)*Y,y:0,z:i.bounds.cz+Math.cos(P)*Y,ry:0,sx:70+E%4*18,sy:24+E%5*9,sz:70+(E+1)%4*18})}Re(t,f,new pe({color:7182946,roughness:1}),d,!1);let g=[],x=[],p=7;for(let E=0;E<p;E+=1){let P=s[Math.floor((E+.5)/p*r)],Y=Yi(i,P),I=n+26+E*11%22,L=6+E%3*2,V=8+E%2*3,Q=4.2+E%3,q=P.x+Y.x*I,$=P.z+Y.z*I;g.push({x:q,y:Q/2,z:$,ry:P.heading,sx:L,sy:Q,sz:V}),x.push({x:q,y:Q+1.2,z:$,ry:P.heading+Math.PI/4,sx:L*.78,sy:2.4,sz:V*.78})}Re(t,new He(1,1,1),new pe({color:10701370,roughness:.95}),g,!1,"keep"),Re(t,new Ht(1,1,4),new pe({color:4865332,roughness:.95}),x,!1,"keep");let m=i.bounds,_=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[],M=[],A=[];for(let E=0;E<8;E+=1){let P=E/8*Math.PI*2+.2,Y=_*.7+55+E%3*20,I=m.cx+Math.sin(P)*Y,L=m.cz+Math.cos(P)*Y,V=30+E%3*6;y.push({x:I,y:V/2,z:L,ry:0,sx:1,sy:V,sz:1}),M.push({x:I,y:V+.6,z:L,ry:0}),A.push({x:I,y:V+.6,z:L,ry:P*2.3,scale:1})}Re(t,new bt(.7,1.3,1,6),new pe({color:15262936,roughness:.7}),y,!1),Re(t,new He(.5,.5,.5),new pe({color:14210248,roughness:.6}),M,!1);let w=new He(18,.5,.9),T=new pe({color:15921126,roughness:.6}),D=new vn(w,T,A.length*3),v=new Ct,b=0;for(let E=0;E<A.length;E+=1){let P=A[E];for(let Y=0;Y<3;Y+=1)v.position.set(P.x,P.y,P.z),v.rotation.set(0,P.ry,Y/3*Math.PI),v.scale.set(1,1,1),v.translateX(8.4),v.updateMatrix(),D.setMatrixAt(b,v.matrix),b+=1}D.instanceMatrix.needsUpdate=!0,D.computeBoundingSphere(),D.receiveShadow=!0,t.add(D)}function s2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,10,n+1),a=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.65,z:d.z,ry:d.ry})}),Re(t,new He(.3,1.3,.3),new pe({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let d=0;d<c;d+=1){let g=d%2===0?-1:1,x=s[Math.floor(d/c*r)],p=Pt(x,g,n+7+d*7%14),m=1.2+d%4*.55;l.push({x:p.x,y:m*.7,z:p.z,ry:d*.7,sx:m,sy:m*1.1,sz:m*.9})}Re(t,new Vn(1,0),new pe({color:11033654,roughness:1}),l,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let d=0;d<u;d+=1){let g=d%2===0?1:-1,x=s[Math.floor((d+.5)/u*r)],p=Pt(x,g,n+4+d*5%9);h.push({x:p.x,y:.55,z:p.z,ry:d*.9,sx:1.3,sy:1,sz:1.3})}Re(t,new Vn(1,0),new pe({color:7305794,roughness:1}),h,!1);let f=[];for(let d=0;d<12;d+=1){let g=d/12*Math.PI*2+.35,x=225+d%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+d%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:d*.5,sx:36+d%4*12,sy:38+d%5*10,sz:32+(d+1)%4*10})}Re(t,new bt(.8,1,1,6),new pe({color:10245684,roughness:1}),f,!1)}function r2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),Re(t,new He(.7,.9,2.4),new pe({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let p=x%2===0?-1:1,m=s[Math.floor(x/c*r)],_=Pt(m,p,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:_.x,y:y*.55,z:_.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}Re(t,new Vn(1,0),new pe({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let p=x/10*Math.PI*2+.15,m=58+x%3*22,_=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(p)*m,y:_*.32,z:i.bounds.cz+Math.cos(p)*m,ry:x,sx:_,sy:_*.65,sz:_})}Re(t,new Ht(1,1,7),new pe({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let p=x/12*Math.PI*2+.4,m=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(p)*m,y:12+x%3*5,z:i.bounds.cz+Math.cos(p)*m,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}Re(t,new bt(.76,1,1,7),new pe({color:8420466,roughness:1}),u,!1);let f=[],d=[],g=8;for(let x=0;x<g;x+=1){let p=s[Math.floor((x+.5)/g*r)],m=Yi(i,p),_=n+5,y=p.x+m.x*_,M=p.z+m.z*_;f.push({x:y,y:4.5,z:M,ry:p.heading}),d.push({x:y,y:9.2,z:M,ry:p.heading})}Re(t,new bt(.16,.24,9,5),new pe({color:5065541,roughness:.7,metalness:.3}),f,!1),Re(t,new He(1.8,.45,.7),new pe({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),d,!1),qi(t,d.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function o2(i,e,t,n,s){e.props==="city"?Zy(i,e,t):e.props==="coast"?Ky(i,e,t):e.props==="mountain"?Jy(i,e,t):e.props==="dock"?Jf(i,e,t):e.props==="desert"?jy(i,e,t):e.props==="harbor"?Qy(i,e,t):e.props==="snow"?e2(i,e,t):e.props==="motorway"?t2(i,e,t):e.props==="oldtown"?n2(i,e,t):e.props==="valley"?i2(i,e,t):e.props==="canyon"?s2(i,e,t):e.props==="quarry"?r2(i,e,t):Jf(i,e,t),Yy(t,i,e,n);let r=zf(i,s);r&&$y(t,i,r)}function a2(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function jf(i){let e=new zi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=gc(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=ac;let s=new Ds;s.background=new Be(Bs.night),s.fog=new Sr("#0c1426",110,240);let r=new ze(new Gi(500,32,16),new dt({color:659219,side:sn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Qt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Os(13229292,1316634,1.05);s.add(a);let l=new Ai(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Ai(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let u=new Ct;s.add(u),l.target=u;let f=new B(38,62,26),d=NaN,g=NaN;function x(S,O){S===d&&O===g||(d=S,g=O,u.position.set(S,0,O),l.position.set(S+f.x,f.y,O+f.z),u.updateMatrixWorld(),l.updateMatrixWorld())}let p=new pe({color:2830131,roughness:.96,metalness:.02}),m=new ze(new Bt(Yf,Yf),p);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let _=null,y=null,M=null,A=0,w=null,T=null,D=0,v=!1,b=.5,E=[],P=null,Y=0,I=_c(0),L=[],V=null,Q=null,q=1;function $(){let S=!v&&D<1;y&&y.traverse(function(O){O.userData&&O.userData.lux&&(O.visible=S)}),c.intensity=S?b:0}function X(){I=_c(Y);for(let S=0;S<E.length;S+=1){let O=E[S],j=I[O.key]!=null?I[O.key]:I.keep;O.mesh.count=bc(O.total,j)}if(P&&P.applyProfile(I),M){let S=M.points.geometry.attributes.position.count;M.points.geometry.setDrawRange(0,bc(S,I.weatherKeep))}}function H(S,O){if(!S||!S.theme)return;let j=Bf(S,O),N=ha(j);M=null,w=null,T=null,E=[],P=null,L=[],V=j,Q=N,q=1,y&&(s.remove(y),a2(y)),r.material.map=Zf(j,N,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Be(j.sky),s.fog=new Sr(j.fog,j.fogNear,j.fogFar),e.toneMappingExposure=N.exposure,a.color.set(j.hemiSky),a.groundColor.set(j.hemiGround),a.intensity=j.hemiInt,l.color.set(j.sunColor),l.intensity=j.sunInt,f.set(j.sunPos[0],j.sunPos[1],j.sunPos[2]),d=NaN,g=NaN,x(S.start?S.start.x:S.bounds.cx,S.start?S.start.z:S.bounds.cz),b=N.fill,c.color.set(N.secondary),c.intensity=b,c.position.set(-j.sunPos[0],42,-j.sunPos[2]),_=Fy(j),p.map=_,p.color.set("#ffffff"),p.needsUpdate=!0,y=new Dt,y.userData={},y.add(qy(S,j,N)),Fr=E,xa=L,Cc=S.bounds,o2(S,j,y,N,O),Fr=null,P=Xf(S,j,O),y.add(P.group),w=P.group.userData.animate||null,xa=null,Cc=null,P.group.traverse(function(G){!G.isMesh&&!G.isPoints||(G.isInstancedMesh?G.boundingSphere||G.computeBoundingSphere():G.geometry&&!G.geometry.boundingSphere&&G.geometry.computeBoundingSphere(),L.push(G))}),s.add(y),M=y.userData.weather||null,A=performance.now(),$(),X()}function te(){let S=window.innerWidth,O=window.innerHeight;e.setSize(S,O,!1),o.aspect=S/O,o.updateProjectionMatrix()}function Z(S){D=Math.max(0,S||0),$(),Y=Math.max(0,Math.min(3,Math.round(Number.isFinite(S)?S:0))),X();let O=xc(Y);V&&O.skyDetail!==q&&(q=O.skyDetail,r.material.map=Zf(V,Q,q),r.material.needsUpdate=!0);let j=O.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-j)>1e-6&&(e.setPixelRatio(j),te());let N=O.shadows&&Pe;e.shadowMap.enabled!==N&&(e.shadowMap.enabled=N,l.castShadow=N,s.traverse(function(G){if(!G.material)return;let ye=Array.isArray(G.material)?G.material:[G.material];for(let ie=0;ie<ye.length;ie+=1)ye[ie].needsUpdate=!0}))}let F=0,ce=.5;function be(S,O){F=Math.max(F,S),O!=null&&(ce=Math.max(ce,O))}let ae=new B,we=!1,Te=0,Ae=0;function Ye(S,O,j,N){let G=N||{},ye=Math.sin(S.heading),ie=Math.cos(S.heading),xe=j&&!!G.nitro,Ue=G.throttle||0,Ne=O>0?O:0;if(j&&Ne>0){let Je=_f(S.speed,Ue),Ge=Je>Te?9:3.2;Te+=(Je-Te)*(1-Math.exp(-Ge*Ne))}else j||(Te=0);let fe=xe?1.15:0,je=9.5+(j?bf(S.speed,xe,Te)+fe:0),Xe=j?Mf(S.speed,xe):6.75,_e=Ne>0?1-Math.exp(-Xe*Ne):1;o.position.x+=(S.x-ye*je-o.position.x)*_e,o.position.z+=(S.z-ie*je-o.position.z)*_e,o.position.y+=(4.7+(j?Hs(S.speed)*.28:0)-o.position.y)*_e;let K=j?vf(S.speed,xe):7.5,Ie=S.x+ye*K,me=S.z+ie*K;if(!we)ae.set(Ie,1.15,me),we=!0;else{let Je=Ne>0?1-Math.exp(-12*Ne):1;ae.x+=(Ie-ae.x)*Je,ae.y+=(1.15-ae.y)*Je,ae.z+=(me-ae.z)*Je}o.lookAt(ae),x(ae.x,ae.z);let Ze=j?yf(S.speed,xe,!!G.rush)+(xe?9:0):62;if(o.fov+=(Ze-o.fov)*_e,o.updateProjectionMatrix(),j&&F>0){F-=O;let Je=Math.min(.5,F)*ce;o.position.x+=(Math.random()-.5)*Je,o.position.y+=(Math.random()-.5)*Je}else j||(F=0);if(j&&Ne>0){let Je=Hs(S.speed);if(Je>.45){let Ge=(Je-.45)/.55,ge=Ge*Ge*(xe?.06:.03);Ae+=Ne,o.position.y+=Math.sin(Ae*41)*ge,o.position.x+=Math.cos(Ae*33)*ge*.5}}}function U(S,O,j){o.position.set(S.x,S.y,S.z),ae.set(O.x,O.y,O.z),we=!0,o.lookAt(ae),x(O.x,O.z),j!=null&&o.fov!==j&&(o.fov=j,o.updateProjectionMatrix())}function ve(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function ee(){let S=s.fog&&s.fog.far?s.fog.far:240;for(let O=0;O<L.length;O+=1){let j=L[O];if(j.userData&&j.userData.lux)continue;if(!j.isInstancedMesh&&j.geometry&&j.geometry.drawRange&&j.geometry.drawRange.count===0){j.visible=!1;continue}let N=j.isInstancedMesh?j.boundingSphere:j.geometry&&j.geometry.boundingSphere;if(!N)continue;let G=S+N.radius,ye=N.center.x-o.position.x,ie=N.center.z-o.position.z;j.visible=ye*ye+ie*ie<=G*G}}function de(S){T=S?{lit:Math.max(0,Math.min(5,S.lit|0)),green:!!S.green}:null,w&&w(performance.now()/1e3,T)}function he(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),A=performance.now()}function De(){ee();let S=performance.now(),O=Math.min(.05,(S-A)/1e3);if(A=S,w&&w(S/1e3,T),M&&O>0){let j=M.points.geometry.attributes.position,N=j.array;for(let G=0;G<N.length;G+=3)N[G]+=M.driftX*O,N[G+1]-=M.speed*O,N[G+1]<0&&(N[G+1]=M.height,N[G]=M.minX+Math.random()*(M.maxX-M.minX),N[G+2]=M.minZ+Math.random()*(M.maxZ-M.minZ)),N[G]>M.maxX&&(N[G]=M.minX);j.needsUpdate=!0}e.render(s,o)}let Pe=!0;function R(S){v=S==="low";let O=df(e,l,S,window.devicePixelRatio||1,t);return $(),O.shadows!==Pe&&(s.traverse(function(j){if(!j||!j.material)return;(Array.isArray(j.material)?j.material:[j.material]).forEach(function(G){G.needsUpdate=!0})}),Pe=O.shadows),O}return te(),{renderer:e,scene:s,camera:o,resize:te,follow:Ye,shake:be,render:De,setTrack:H,setStartLights:de,setQuality:R,setEffectsLevel:Z,prewarm:he,setCameraPose:U,getCameraPose:ve}}var Dc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var Qf={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var l2={city:[9800,11500,13300],coast:[6800,8600,10400],mountain:[1900,2500,3150],dock:[6900,7700,8500],desert:[5200,5700,6200],harbor:[6200,7500,8900],snow:[2050,2650,3250],motorway:[3350,3650,3950],oldtown:[2100,3e3,3950],valley:[1600,1750,1850],canyon:[610,800,1e3],quarry:[2e3,2400,2850]};function c2(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function h2(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],u=i[(l+1)%t],f=i[(l+2)%t];for(let d=0;d<e;d+=1)n.push(c2(c,h,u,f,d/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],u=h[0]-c[0],f=h[1]-c[1],d=Math.hypot(u,f)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=u/d,x=f/d;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function u2(i){let{samples:e,length:t}=h2(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let p=0;p<n;p+=1)s=Math.min(s,e[p].x),r=Math.max(r,e[p].x),o=Math.min(o,e[p].z),a=Math.max(a,e[p].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let p=0;p<n;p+=1)if(e[p].s>=t-6){h=p;break}let u=e[h],f=e[0],d={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(p=>Math.floor(n*p));return{...i,starThresholds:l2[i.id]||Dc.starThresholds,samples:e,length:t,bounds:c,start:d,finish:g,checkpoints:x,startIndex:h}}var f2=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:12610,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9860,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:2970,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:8140,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:5870,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:8440,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:3070,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],ed=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:3750,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"cobble",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:3760,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:1770,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:940,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"gravel",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function d2(i){return{...i,extra:!0,pending:!0}}var lb=ed.map(function(i){return i.id}),Nc=f2.map(u2).concat(ed.map(d2));var ub=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var db=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var p2=3;var yb=Object.freeze({version:p2,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var m2=10,vb=1/m2;var g2=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],td={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},x2=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function kc(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function nd(i){let e=kc(g2,i);if(e)return e;let t=Object.keys(td);for(let n=0;n<t.length;n+=1){let s=kc(td[t[n]],i);if(s)return s}return null}function id(i){return kc(x2,i)}var sd=6,y2=15,b2=13,Rb={free:{label:"Free run",blurb:"90 seconds. Solo drift run, no opponents.",intro:"90 seconds alone on the lot. No rivals or traffic. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time, no opponents.",intro:"One lap against the clock. No rivals or traffic. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+sd+" gates to win.",intro:"Start with "+y2+" seconds. Each gate adds "+b2+" more. Reach "+sd+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var Cb=Object.freeze({city:24.94,coast:26.27,mountain:32.36,dock:32.33,desert:29.33,harbor:29.79,snow:39.78,motorway:29.5,oldtown:40.46,valley:36.48,canyon:49.2,quarry:43.97});var _2=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less, run slower and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more, run faster and drive sharper. You need more points to win; cash stays the same."})]),Ib=Object.freeze(_2.map(i=>i.id));var w_=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var v2=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function S2(){return v2[0]}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Zs(i){let e=S2(),t={...Qf,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),l=Math.max(a+.16,t.bodyY+t.bodyH*.5),c=Math.max(l+.24,t.roofY),h=t.wheelScale||1,u=un(.32*h,.23,.42),f={hatch:.92,coupe:.88,sprint:.94,rally:.84,sedan:.88,classic:.88,muscle:.88,bull:.82,van:.88,pickup:.84,roadster:.8,hyper:.76,super:.76,hypercar:.7},d=un((Number(t.wheelY)||.38)*h*(f[n]||.86),.29,.45),g=2*d+.065,x=a,p=l,m=c,_=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(p=Math.max(g,l-.14),m=Math.max(1.9,p+.72),x=Math.max(a,p-.12)):n==="pickup"?(p=Math.max(g,l),m=Math.max(c,p+.58),x=Math.max(a,p-.22)):_?(p=Math.max(g,l),m=Math.max(c,p+(n==="muscle"?.31:n==="classic"?.33:.36)),x=Math.max(a,p-(n==="bull"?.19:.17))):y?(p=Math.max(g,l),m=Math.max(c,p+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31)),x=Math.max(a,p-.22)):(p=Math.max(g,l),m=Math.max(c,p+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,p-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,p-.12),m=Math.max(m,p+.28);let M=Math.max(.04,d*.13),A=o-d-M-.085,w=o-d-(n==="pickup"?.24:n==="van"?.2:_?.18:y?.16:.22),T=un(Math.max(un(t.wheelZ,.6,o-.35),w),.6,Math.max(.6,A)),D=-T,v=un(t.wheelX,r*.35,r*.58),b=un(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),E=un(t.cabinZ-t.cabinL*.5,-o+.35,b-.35);n==="van"?(b=o-.34,E=-o+.03):n==="pickup"?(b=Math.min(b,o-.7),E=un(E,-o+.3,b-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(b=Math.max(b,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),E=-o+(n==="sprint"?.22:.29)):n==="coupe"?(b=Math.max(b,o-s*.29),E=Math.min(E,-o+.68)):n==="sedan"?E=Math.min(E,-o+.92):n==="muscle"?(b=Math.min(b,o-s*.44),E=Math.max(E,-o+.86)):(n==="classic"||n==="bull")&&(b=Math.min(b,o-s*.43),E=Math.max(E,-o+.9)),b=un(b,-o+.5,o-Math.max(.38,d*.7)),E=un(E,-o+.05,b-.85);let P=Math.max(.24,m-p),Y={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},I={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},L=Y[n]||[1,.8],V=Math.max(.2,(b-E)*.48),Q=b-un(P*L[0],.12,V),q=E+un(P*L[1],.06,V);if(Q-q<.3){let ae=(Q+q)/2;Q=ae+.15,q=ae-.15}Q=un(Q,E+.26,b-.06),q=un(q,E+.02,Q-.26);let $=I[n]||I.hatch,X=r*$[0],H=Math.min(X*.94,r*$[1]),te=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",Z=t.spoilerOn===!1?"none":te||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip",F=y||n==="coupe"||n==="sedan"||n==="sprint",ce=n==="hatch"||n==="rally"||n==="sprint"||_,be=n==="muscle"?"#15171d":n==="classic"?"#f2e5c6":n==="bull"?"#f1ece2":n==="rally"?"#f4f1e6":n==="sprint"?"#1d2f2b":"#f2e8d8";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,headlight:F?"#e8f8ff":"#fff3d2",taillight:F?"#ff2f45":"#ff2a1a",stripe:be,stripes:ce,glass:n==="van"||n==="pickup"?"#0a1014":"#0b1522",shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:p,roofHeight:m,cabinFront:b,cabinRear:E,roofFront:Q,roofRear:q,cabinWidth:X,roofWidth:H,spoiler:Z,wheelRadius:d,wheelWidth:u,wheelFront:T,wheelRear:D,wheelX:v}}}function Ks(i){let e=Zs(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}var Dn=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function ba(i){return i?{lamp:5.2,halo:1,haloScale:1.32,beam:.42}:{lamp:2.8,halo:.2,haloScale:.6,beam:.2}}function od(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var ad=.45;function ld(i,e){if(!e||!i)return!1;let t=Number(i.x),n=Number(i.y),s=Number(i.z);return!(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(s)||s<-1||s>1||t<-.96||t>.96||n<-.52||n>.98)}function Uc(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var w2=14,Fc=1.1,cd=.3,_a=null;function Oc(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Vt(t);return o.colorSpace=ut,o}function T2(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Vt(i);return n.colorSpace=ut,n}function A2(){return Oc(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function E2(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#1a2c42"),t.addColorStop(.28,"#456a8c"),t.addColorStop(.44,"#8fb0c9"),t.addColorStop(.49,"#d8c7a8"),t.addColorStop(.52,"#5d6b7d"),t.addColorStop(.68,"#1c242e"),t.addColorStop(1,"#070a10"),e.fillStyle=t,e.fillRect(0,0,256,128);function n(r,o,a,l,c,h){let u=e.createLinearGradient(r-o,0,r+o,0);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.5,c),u.addColorStop(1,"rgba(255,255,255,0)"),e.globalAlpha=h,e.fillStyle=u,e.fillRect(r-o,a,o*2,l-a),e.globalAlpha=1}n(44,20,16,62,"#ffffff",.48),n(128,26,10,60,"#fff1d2",.55),n(208,18,20,62,"#b9e6ff",.48),e.fillStyle="rgba(255,244,220,0.32)",e.fillRect(0,62,256,2),e.fillStyle="rgba(8,12,18,0.32)",e.fillRect(0,70,256,6);let s=new Vt(i);return s.mapping=br,s.colorSpace=ut,s}function Bc(){return _a||(_a={glow:Oc(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:Oc(128,[[0,"rgba(0,0,0,0.95)"],[.45,"rgba(0,0,0,0.68)"],[.78,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]),beam:T2(),smoke:A2(),env:E2()},_a)}var Ma=null;function R2(){if(Ma)return Ma;let i=Bc();return Ma={rubber:new pe({color:724241,roughness:.95}),trim:new pe({color:1119515,roughness:.55,metalness:.22,envMap:i.env,envMapIntensity:.35}),trimFlat:new pe({color:1119515,roughness:.55,metalness:.22}),chrome:new pe({color:13095128,roughness:.2,metalness:.94,envMap:i.env,envMapIntensity:.9}),chromeFlat:new pe({color:13095128,roughness:.2,metalness:.94}),plate:new pe({color:15265265,roughness:.55}),blob:new dt({map:i.shadow,color:0,transparent:!0,opacity:.58,depthWrite:!1})},Ma}function C2(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,l=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(l*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let c=new Float32Array(l*3);c.fill(1),i.col.push(c)}i.vertices+=l,s.dispose()}function Js(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new yt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let u=new yt().multiplyMatrices(s,a.matrixWorld);C2(h,a.geometry,u,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let d=0;d<o.pos.length;d+=1)a.set(o.pos[d],h*3),l.set(o.nor[d],h*3),c.set(o.uv[d],h*2),h+=o.pos[d].length/3;let u=new xt;if(u.setAttribute("position",new it(a,3)),u.setAttribute("normal",new it(l,3)),u.setAttribute("uv",new it(c,2)),o.wantColor){let d=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)d.set(o.col[x],g*3),g+=o.col[x].length/3;u.setAttribute("color",new it(d,3))}u.computeBoundingSphere();let f=new ze(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function vt(i,e,t,n,s,r,o,a,l){let c=new ze(new He(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function Nn(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Wt(i,e,t){return i+(e-i)*t}function Zi(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Ar;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let l=new ta(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return l.translate(0,0,-t/2),l.computeVertexNormals(),l}function hd(i,e,t,n,s,r){let o=Math.max(.04,t),a=[{z:-o*.5,w:i*s,h:e*r},{z:-o*.5+Math.min(.035,o*.25),w:i*.985,h:e*.995},{z:o*.5,w:i,h:e}];return zc(a,function(l){let c=l.w*.5,h=l.h*.5,u=Math.max(.008,Math.min(n||.05,c*.42,h*.42));return[[0,-h],[c-u,-h],[c,-h+u],[c,h-u],[c-u,h],[0,h],[-c+u,h],[-c,h-u],[-c,-h+u],[-c+u,-h]]})}function zc(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let u=i[h],f=n[h];for(let d=0;d<s;d+=1){let g=f[d][0],x=f[d][1];if(r.push(g,x,u.z),o){let p=t(g,x,u.z,u);o.push(p[0],p[1],p[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let u=0;u<s;u+=1){let f=(u+1)%s,d=h*s+u,g=h*s+f,x=(h+1)*s+u,p=(h+1)*s+f;a.push(d,g,x,g,p,x)}function l(h,u,f){let d=r.length/3,g=0,x=0;for(let m=0;m<s;m+=1)g+=u[m][0],x+=u[m][1];g/=s,x/=s;let p=h.z;if(r.push(g,x,p),o){let m=t(g,x,p,h);o.push(m[0],m[1],m[2])}for(let m=0;m<s;m+=1){let _=u[m],y=u[(m+1)%s],M=r.length/3;if(r.push(_[0],_[1],p),o){let A=t(_[0],_[1],p,h);o.push(A[0],A[1],A[2])}if(r.push(y[0],y[1],p),o){let A=t(y[0],y[1],p,h);o.push(A[0],A[1],A[2])}f?a.push(d,M,M+1):a.push(d,M+1,M)}}l(i[0],n[0],!1),l(i[i.length-1],n[n.length-1],!0);let c=new xt;return c.setAttribute("position",new it(new Float32Array(r),3)),o&&c.setAttribute("color",new it(new Float32Array(o),3)),c.setIndex(a),c.computeVertexNormals(),c}function P2(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let l=i[o][a];n.push(l[0],l[1],l[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let l=o*t+a,c=l+1,h=l+t,u=h+1;s.push(l,h,c,c,h,u)}let r=new xt;return r.setAttribute("position",new it(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function ud(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let l=i[a],c=l.y+n;s.push(e-t,c,l.z,e+t,c,l.z)}for(let a=0;a<i.length-1;a+=1){let l=a*2,c=l+1,h=l+2,u=l+3;r.push(l,h,c,c,h,u)}let o=new xt;return o.setAttribute("position",new it(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function va(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=Bc(),a=R2(),l=new Dt,c=[],h=new Set,u=!!t.showroom&&!t.simple,f=u?o.env:null,d=t.simple?new pe({color:i.paint,roughness:.3,metalness:.52,vertexColors:!0,envMap:f,envMapIntensity:.5}):new Pr({color:i.paint,roughness:.26,metalness:.5,clearcoat:1,clearcoatRoughness:.075,envMap:f,envMapIntensity:.68,vertexColors:!0}),g=new pe({color:i.paintDark,roughness:.44,metalness:.38,envMap:f,envMapIntensity:.42}),x=new pe({color:i.stripe,roughness:.36,metalness:.22,emissive:i.stripe,emissiveIntensity:.06,envMap:f,envMapIntensity:.4,side:Ot}),p=new Be(i.glass).lerp(new Be(5996452),.26),m=t.simple?new pe({color:p,roughness:.08,metalness:.4,side:Ot,envMap:f,envMapIntensity:.75}):new Pr({color:p,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMap:f,envMapIntensity:1.5,emissive:793390,emissiveIntensity:.08,side:Ot}),_=a.rubber,y=u?a.trim:a.trimFlat,M=u?a.chrome:a.chromeFlat,A=a.plate,w=new pe({color:i.rim,roughness:.3,metalness:.62,envMap:f,envMapIntensity:.8}),T=new pe({color:i.headlight,emissive:i.headlight,emissiveIntensity:ba(!1).lamp,roughness:.2,metalness:.05,envMap:f,envMapIntensity:.25}),D=new pe({color:Bs.tailDim,emissive:i.taillight,emissiveIntensity:yc(!1),roughness:.22,metalness:.1,envMap:f,envMapIntensity:.25}),v=!!t.shadows,b=n.wheelRadius,E=n.wheelWidth,P=Math.max(.18,Math.min(.25,b*.55)),Y=Math.max(.028,Math.min(b*.095,Math.max(.028,n.beltHeight-.055-2*b))),I=b+Y,L=n.beltHeight,V=n.noseHeight,Q=n.roofHeight,q=Math.min(n.cabinFront,r-.15),$=Math.max(n.cabinRear,-r+.03),X=n.roofFront,H=n.roofRear,te=(n.cabinWidth||n.width*.42)/2,Z=Math.min(te*.95,(n.roofWidth||te*1.64)/2),F=n.wheelFront,ce=n.wheelRear,be=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",ae=be||s==="sprint"||s==="coupe",we=s==="muscle"||s==="classic"||s==="bull",Te=s==="van",Ae=s==="pickup",Ye=s==="rally",U=Math.max(P+.28,L-.3),ve=L-.055;function ee(k,W){return W!=null&&c.push({mesh:k,min:W}),k}function de(k,W,oe,le,Se,ue,ke,et,ct,st){let _t=new ze(Zi(k,W,oe,le),Se);return _t.position.set(ue,ke,et),ct&&(_t.castShadow=!0),st!=null&&c.push({mesh:_t,min:st}),l.add(_t),_t}function he(k){if(k>=q){let W=Math.max(0,Math.min(1,(k-q)/Math.max(.05,r-q))),oe=Wt(L-.025,V-.025,Nn(W)),le=we?.034:ae?.016:0;return oe+=Math.sin(Math.PI*W)*le,oe}if(k<=$){if(Ae){if(k<=$-.18)return U;let oe=Math.max(0,Math.min(1,($-k)/.18));return Wt(L-.025,U,Nn(oe))}let W=Math.max(0,Math.min(1,($-k)/Math.max(.05,$+r)));return Wt(L-.025,L-.035,Nn(W))}return L-.025}function De(k){let W=P,oe=[F,ce];for(let le=0;le<oe.length;le+=1){let Se=Math.abs(k-oe[le]);if(Se<I){let ue=b+Math.sqrt(Math.max(0,I*I-Se*Se));ue>W&&(W=ue)}}return W}function Pe(k){let W=n.width/2,oe=W,le=Nn((k-(r-.42))/.42),Se=Nn((-r+.34-k)/.34);oe*=1-.11*le-.08*Se;let ue=(k-F)/(b*1.06),ke=(k-ce)/(b*1.06),et=Math.exp(-ue*ue),ct=Math.exp(-ke*ke),st=be?.036:ae?.032:we?.019:Ye||Ae?.025:.022,_t=we?.075:be?.054:ae?.038:Ye||Ae?.032:.028,Xt=Math.min(1,W*.6);return oe+=et*st*Xt+ct*_t*Xt,(we||be||s==="coupe"||s==="classic"||s==="bull")&&(oe+=.018*Nn((F-k)/Math.max(.5,F-ce))),oe}function R(k){return Math.max(.4,Pe(k)-E*.5-.006)}function S(k){let W=De(k),oe=Math.max(he(k),W+.055);return{z:k,yb:W,yt:oe,w:Pe(k)}}let O=[F,ce],j=[];function N(k){k>=-r&&k<=r&&j.push(k)}N(-r),N(r);for(let k=0;k<=12;k+=1)N(-r+k/12*2*r);for(let k=0;k<O.length;k+=1){let W=O[k],oe=[-1,-.72,-.38,0,.38,.72,1];for(let le=0;le<oe.length;le+=1)N(W+oe[le]*I);N(W-I-.035),N(W+I+.035)}N(q),N($),N(X),N(H),j.sort(function(k,W){return k-W});let G=[];for(let k=0;k<j.length;k+=1){let W=j[k];G.length&&W-G[G.length-1].z<.022||G.push(S(W))}G[G.length-1].z<r-.001&&G.push(S(r)),G[0].z>-r+.001&&G.unshift(S(-r));function ye(k,W,oe,le){let Se=Math.max(.12,L-P),ke=.42+.58*Math.pow(Math.max(0,Math.min(1,(W-P)/Se)),.72);return[ke*.96,ke*.985,ke]}function ie(k){let W=k.w,oe=k.yb,le=k.yt,Se=Math.max(.05,le-oe),ue=W*.8,ke=W*.84,et=Se*.032,ct=oe+Se*.56,st=[[ue*.5,oe],[ue*.95,oe+Se*.025],[ue,oe+Se*.12],[W*.9,oe+Se*.3],[W*.922,ct-.055],[W*.958,ct-.032],[W*.998,ct-.012],[W*.994,ct+.05],[W*.965,oe+Se*.78],[W*.925,oe+Se*.905],[ke,le-Math.min(.036,Se*.075)],[ke*.62,le]],_t=st.slice().reverse().map(function(Xt){return[-Xt[0],Xt[1]]});return[[0,oe]].concat(st,[[0,le+et]],_t)}let xe=zc(G,ie,ye),Ue=new ze(xe,d);v&&(Ue.castShadow=!0),l.add(Ue);function Ne(k){let W=De(k),oe=Math.max(he(k),W+.045);return oe+(oe-W)*.04}function fe(k){if(k>=X){let W=Math.max(0,Math.min(1,(k-X)/Math.max(.001,q-X)));return Wt(Q,L+.022,Nn(W))}if(k<=H){let W=Math.max(0,Math.min(1,(H-k)/Math.max(.001,H-$)));return Wt(Q,L+.022,Nn(W))}return Q}function je(k){if(k>=X){let W=Math.max(0,Math.min(1,(k-X)/Math.max(.001,q-X)));return Wt(Z,te*.95,W)}if(k<=H){let W=Math.max(0,Math.min(1,(H-k)/Math.max(.001,H-$)));return Wt(Z,te*.96,W)}return Z}let Xe=q-.012,_e=$+.016,K=[],Ie=10;for(let k=0;k<=Ie;k+=1)K.push(Wt(_e,Xe,k/Ie));K.push(X-.06,X,X+.06,H-.06,H,H+.06),K.sort(function(k,W){return k-W});let me=[];for(let k=0;k<K.length;k+=1){let W=Math.max(_e,Math.min(Xe,K[k]));me.length&&W-me[me.length-1].z<.02||me.push({z:W})}let Ze=L-.028;function Je(k,W,oe){let le=Math.max(0,Math.min(1,(W-Ze)/Math.max(.12,Q-Ze))),Se=.78+.22*Nn(le);return[Se,Se*.995,Se]}function Ge(k){let W=Ze,oe=Math.max(W+.04,fe(k.z)),le=oe-W,Se=je(k.z),ue=Math.max(Se*.74,Z*.97),ke=le*.045,et=[[Se*.74,W],[Se*.94,W+le*.08],[Se,W+le*.24],[Se*.955,W+le*.48],[Se*.86,W+le*.72],[ue,W+le*.9],[ue*.58,oe]],ct=et.slice().reverse().map(function(st){return[-st[0],st[1]]});return[[0,W]].concat(et,[[0,oe+ke]],ct)}let ge=zc(me,Ge,Je),z=new ze(ge,d);v&&(z.castShadow=!0),l.add(z);function Ee(k){let W=new ze(P2(k),m);return l.add(W),W}let Ce=Math.max(.1,q-X),Ve=Math.max(.08,H-$),Oe=Math.max(.2,Q-L),ot=Te?.055:Ae?.08:.085,lt=Te?.045:Ae?.06:.065;(function(){let W=q-(Te?.055:.075),oe=Math.min(W-.18,X+(Te?.05:.085)),le=Te?.88:Ae?.72:ae?.78:.76,Se=te*le,ue=Z*Math.min(.94,le+.02),ke=4,et=Te?.03:.026,ct=Te?.024:.02,st=Te?.026:.016,_t=[];for(let Xt=0;Xt<=ke;Xt+=1){let dn=Xt/ke,An=Wt(W,oe,dn),En=fe(An)+ct,fi=Wt(Se,ue,Nn(dn)),qn=[];for(let On=0;On<=4;On+=1){let Zn=-1+On*.5,Yr=st*(1-Zn*Zn)*(1-.35*dn);qn.push([Zn*fi,En,An+et+Yr])}_t.push(qn)}Ee(_t)})(),(function(){let W=$+(Te?.06:.08),oe=Math.max(W+.16,H-(Te?.06:.08)),le=Ae?.7:Te?.86:ae?.78:.76,Se=te*le,ue=Z*Math.min(.94,le+.02),ke=4,et=-.026,ct=.02,st=[];for(let _t=0;_t<=ke;_t+=1){let Xt=_t/ke,dn=Wt(W,oe,Xt),An=fe(dn)+ct,En=Wt(Se,ue,Nn(Xt)),fi=[];for(let qn=0;qn<=4;qn+=1){let On=-1+qn*.5,Zn=.014*(1-On*On)*(1-.35*Xt);fi.push([On*En,An,dn+et-Zn])}st.push(fi)}Ee(st)})();function pt(k,W){let oe=je(k),le=Ze,Se=Math.max(le+.04,fe(k)),ue=Math.max(.04,Se-le),ke=Math.max(oe*.74,Z*.97),et=[[0,oe*.74],[.08,oe*.94],[.24,oe],[.48,oe*.955],[.72,oe*.86],[.9,ke],[1,ke*.58]],ct=Math.max(0,Math.min(1,(W-le)/ue));for(let st=1;st<et.length;st+=1)if(ct<=et[st][0]){let _t=(ct-et[st-1][0])/(et[st][0]-et[st-1][0]);return Wt(et[st-1][1],et[st][1],_t)}return et[et.length-1][1]}function wt(k){let W=L+Math.max(.034,Oe*.09),oe=Q-Math.max(.036,Oe*.09);if(oe<=W+.05)return;let le=(W-L)/Oe,Se=Math.max(0,Math.min(1,(oe-L)/Oe)),ue=q-Ce*le-.07,ke=q-Ce*Se-.075,et=$+Ve*le+.07,ct=$+Ve*Se+.085;if(ue-et<.22)return;function st(_t,Xt){if(Xt-_t<.04)return;let dn=4,An=3,En=[];for(let fi=0;fi<=An;fi+=1){let qn=fi/An,On=[];for(let Zn=0;Zn<=dn;Zn+=1){let Yr=Wt(_t,Xt,Zn/dn),Id=Wt(et,ue,Yr),rh=Wt(ct,ke,Yr),oh=Wt(Id,rh,qn),Ld=Math.max(W+.055,Math.min(oe,fe(rh)-.04)),ah=Wt(W,Ld,qn);On.push([k*(pt(oh,ah)+.026),ah,oh])}En.push(On)}Ee(En)}Te?st(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(st(0,.45),st(.55,1)):st(0,1)}wt(-1),wt(1);function ft(k,W,oe,le,Se,ue){if(W-k<.12)return;let ke=7,et=[];for(let st=0;st<=ke;st+=1){let _t=Wt(k,W,st/ke);et.push({z:_t,y:Se(_t)})}let ct=new ze(ud(et,oe,le,.014),x);ue!=null&&c.push({mesh:ct,min:ue}),l.add(ct)}let Ut=i.stripes!==!1,mt=we?.062:.042,xn=n.width*.11,Ri=Math.min(q+.05,r-.16),kn=r-.11;Ut&&kn-Ri>.2&&(ft(Ri,kn,xn,mt,Ne,.5),ft(Ri,kn,-xn,mt,Ne,.5));let fn=X-.07,hi=H+.07,$s=function(){return Q+(Q-L)*.045};if(Ut&&fn-hi>.2&&(ft(hi,fn,xn*.85,mt,$s,.5),ft(hi,fn,-xn*.85,mt,$s,.5)),Ut&&!Ae&&!Te){let k=-r+.13,W=$-.18;W-k>.2&&(ft(k,W,xn,mt,Ne,.5),ft(k,W,-xn,mt,Ne,.5))}function js(k,W,oe){let le=Math.min(q+.1,r-.22),Se=r-.17;if(Se-le<.2)return;let ue=[];for(let et=0;et<=6;et+=1){let ct=Wt(le,Se,et/6);ue.push({z:ct,y:Ne(ct)})}let ke=new ze(ud(ue,k,W,.011),d);oe!=null&&c.push({mesh:ke,min:oe}),l.add(ke)}let Or=n.width*.215,zr=we?.038:.026;js(Or,zr,.5),js(-Or,zr,.5);let wn=null,C=null,J=null,se=function(){return!1};if(!t.simple){C=document.createElement("canvas"),C.width=C.height=256,J=new Vt(C),J.colorSpace=ut;let k=new Bt(1,1);k.rotateX(-Math.PI/2);let W=new pe({map:J,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});wn=new ze(k,W),wn.visible=!1,wn.renderOrder=3,l.add(wn),se=function(oe){let le=C.getContext("2d");if(!le||typeof le.clearRect!="function"||(le.clearRect(0,0,256,256),!oe||oe==="none"))return J.needsUpdate=!0,!1;let Se="#f4f7f9";if(le.fillStyle=Se,le.strokeStyle=Se,oe==="stripe")le.fillRect(22,0,24,256),le.fillRect(210,0,24,256);else if(oe==="twin")le.fillRect(86,0,28,256),le.fillRect(142,0,28,256);else if(oe==="racer"){le.font="bold 42px sans-serif",le.textAlign="center",le.textBaseline="middle";let ue=[46,128,210];for(let ke=0;ke<ue.length;ke+=1){let et=ue[ke];le.fillStyle=Se,le.beginPath(),le.arc(128,et,42,0,Math.PI*2),le.fill(),le.fillStyle="#101418",le.fillText("07",128,et+4)}}else if(oe==="chevron"){le.lineWidth=18,le.lineJoin="miter";for(let ue=0;ue<4;ue+=1){let ke=42+ue*48;le.beginPath(),le.moveTo(ke,32),le.lineTo(ke+28,128),le.lineTo(ke,224),le.stroke()}}else if(oe==="checker")for(let ue=0;ue<8;ue+=1)for(let ke=0;ke<8;ke+=1)(ke+ue)%2===0&&le.fillRect(48+ke*20,48+ue*20,20,20);else return J.needsUpdate=!0,!1;return J.needsUpdate=!0,!0}}let re=P,ne=Math.max(V,P+.3),Fe=Math.max(.28,ne-re),We=Math.max(.2,Fe-.035),$e=(ne+re)*.5-.005,Qe=new ze(hd(n.width*.94,We,.16,we||Te?.045:.055,.92,.98),d);Qe.position.set(0,$e,r-.01),v&&(Qe.castShadow=!0),l.add(Qe);let qe=r+.062,tt=Math.max(.11,P*.78),rt=n.width*(be?.97:we?.95:.92);if(de(rt,.055,be?.3:we?.28:.26,.022,g,0,tt,r-.03,v,.75),!t.simple&&(be||we||Ye))for(let k=-1;k<=1;k+=2)ee(vt(l,.05,be?.11:.08,.13,g,k*n.width*.435,tt+(be?.07:.05),r+.035,!1),.75);let Ft=n.width*(Te?.48:we?.42:be?.56:ae?.5:.38),At=Math.min(Te?.2:we?.18:be?.16:.14,Math.max(ae?.112:.09,Fe*(we||Te?.32:ae?.31:.26))),jt=re+Fe*(we||Te?.47:.5);de(Ft,At,.03,.02,y,0,jt,qe-.006,!1);let Et=we||Te||s==="classic"||s==="bull";if(!t.simple)if(Et){for(let k=-1;k<=1;k+=1)ee(vt(l,Ft*.86,.016,.016,M,0,jt+k*At*.27,qe+.004,!1),.75);de(Ft+.032,.02,.026,.008,M,0,jt+At*.5+.012,qe+.002,!1,.75),de(Ft+.032,.02,.026,.008,M,0,jt-At*.5-.012,qe+.002,!1,.75);for(let k=-1;k<=1;k+=2)de(.02,At+.026,.026,.008,M,k*(Ft*.5+.014),jt,qe+.002,!1,.75)}else{for(let k=-1;k<=1;k+=2)ee(vt(l,Ft*.82,.01,.012,y,0,jt+k*At*.27,qe+.006,!1),.75);de(Ft*.48,.016,.02,.007,M,0,jt,qe+.006,!1,.75)}if(de(n.width*(Te?.54:we?.5:be?.56:ae?.52:.46),Math.max(ae?.072:.055,We*(ae?.2:.17)),.03,.022,y,0,re+We*(ae||be?.19:.17),qe-.008,!1),we&&(de(n.width*.96,.078,.1,.022,M,0,re+We*.19,qe-.03,!1),!t.simple))for(let k=-1;k<=1;k+=2)ee(vt(l,.085,.1,.06,M,k*n.width*.29,re+We*.19,qe-.005,!1),.75);let nt=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",Un=ne-Math.min(we?.17:Te?.19:.155,Fe*(Te?.3:.34)),It=n.width*(Te?.335:we?.325:.31),en=we?.106:.094,Qs=new bt(en,en,.028,16);Qs.rotateX(Math.PI/2);let ui=new bt(en+.02,en+.02,.032,16);ui.rotateX(Math.PI/2);let Ki=new bt(en*.28,en*.28,.018,12);Ki.rotateX(Math.PI/2);let Zt=new ci(en*.56,en*.055,4,12),Tn=ae?.34:.3,er=Zi(Tn,.056,.026,.022),cn=Zi(Tn+.05,.104,.03,.032),tr=Zi(.065,.024,.018,.01),Sa=Zi(.28,.14,.028,.045),Br=Zi(.32,.175,.032,.055),gd=nt?Qs:Te?Sa:er,xd=nt?ui:Te?Br:cn,yd=nt?Ki:tr,Hr=ba(!1),Gc=new Bi({map:o.glow,color:i.headlight,transparent:!0,opacity:Hr.halo,blending:zt,depthWrite:!1}),wa=[];for(let k=-1;k<=1;k+=2){let W=k*It,oe=new ze(xd,y);oe.position.set(W,Un,nt?qe-.002:qe-.004),ee(oe,.25),l.add(oe);let le=new ze(gd,T);if(le.position.set(W,Un,nt?qe+.004:qe+.003),l.add(le),!t.simple&&nt){let ue=new ze(Zt,y);ue.position.set(W,Un,qe+.018),ee(ue,.25),l.add(ue)}else if(!t.simple){let ue=new ze(yd,y);ue.position.set(W+k*Tn*.26,Un,qe+.01),ee(ue,.25),l.add(ue)}let Se=new Ns(Gc);Se.position.set(W,Un,qe+.035),Se.scale.set(Hr.haloScale,Hr.haloScale,1),l.add(Se),wa.push(Se)}i.id==="electric-sedan"&&de(n.width*.68,.032,.022,.013,T,0,Un,qe+.004,!1,0);let Gr=null;if(t.player){Gr=new dt({map:o.beam,color:i.headlight,transparent:!0,opacity:Hr.beam,blending:zt,depthWrite:!1});let k=new Bt(2.4,8.5);k.rotateX(-Math.PI/2);for(let W=-1;W<=1;W+=2){let oe=new ze(k,Gr);oe.position.set(W*n.width*.28,.035,r+4.28),oe.renderOrder=2,l.add(oe)}}let Fn=Ae?ve:L-.04,Vc=P+.16,bd=Math.min(.3,Math.max(.22,Fn-P-.22)),Ta=new ze(hd(n.width*.94,bd,.16,we||Te?.045:.055,.92,.98),d);Ta.position.set(0,Vc,-r+.01),v&&(Ta.castShadow=!0),l.add(Ta);let Ji=-r-.07;if(de(n.width*.82,.07,.14,.032,g,0,P+.032,-r+.005,v,.75),we&&(de(n.width*.96,.078,.09,.022,M,0,P+.165,Ji+.025,!1),!t.simple))for(let k=-1;k<=1;k+=2)ee(vt(l,.085,.1,.065,M,k*n.width*.29,P+.165,Ji+.01,!1),.75);if(!t.simple&&(be||we))for(let k=-1;k<=1;k+=1)ee(vt(l,.032,.11,.13,y,k*n.width*.17,P+.08,Ji+.04,!1),.75);let nr=-r-.026,$i=Math.max(P+.3,Ae?ve-.16:L-.16),Vr=n.width*.31,_d=we?.17:Te||Ae?.31:ae?.075:.115,Md=Te||Ae?n.width*.8:we?n.width*.68:n.width*.8;if(de(Md,_d,.022,.018,y,0,$i+(Te||Ae?.02:0),-r-.008,!1,0),we)for(let k=-1;k<=1;k+=2)for(let W=0;W<2;W+=1){let oe=k*(Vr+(W===0?-.082:.082));ee(de(.132,.105,.032,.018,D,oe,$i,nr-.004,!1),0)}else if(Te||Ae)for(let k=-1;k<=1;k+=2)ee(de(.085,.26,.032,.018,D,k*n.width*.36,$i+.02,nr-.004,!1),0);else for(let k=-1;k<=1;k+=2)ee(de(ae?.36:.3,ae?.052:.09,.032,.018,D,k*Vr,$i,nr-.004,!1),0);ee(de(n.width*(we?.38:.48),ae?.026:.036,.028,.013,D,0,$i,nr-.008,!1),0),!t.simple&&Te&&ee(vt(l,.03,.44,.03,g,0,L+.26,$-.02,!1),1);let Wc=new Bi({map:o.glow,color:i.taillight,transparent:!0,opacity:.3,blending:zt,depthWrite:!1}),Aa=[],Xc=t.simple?[0]:[-Vr,Vr];for(let k=0;k<Xc.length;k+=1){let W=new Ns(Wc);W.position.set(Xc[k],$i,nr-.12),W.scale.set(.7,.7,1),l.add(W),Aa.push(W)}if(ee(de(.44,.12,.022,.012,A,0,Vc+.005,we?Ji-.03:Ji+.004,!1),.75),!t.simple&&i.id!=="electric-sedan"){let k=Te||Ae?.054:.048,W=new bt(k,k,.16,12);W.rotateX(Math.PI/2);let oe=Te||Ae?[n.width*.24]:[-n.width*.24,n.width*.24];for(let le=0;le<oe.length;le+=1){let Se=new ze(W,M);Se.position.set(oe[le],P+.075,Ji+.055),ee(Se,.75),l.add(Se)}}for(let k=-1;k<=1;k+=2){let W=ce+I+.05,oe=F-I-.05;if(oe-W>.5){let ct=(W+oe)*.5;if(ee(vt(l,.09,.105,oe-W,g,k*(Pe(ct)*.815),P+.06,ct,!1),.75),!t.simple&&(be||we)&&ee(vt(l,.035,.035,oe-W,d,k*(Pe(ct)*.865),P+.125,ct,!1),.75),!t.simple&&(be||ae)){let st=F-I-.26,_t=k*(Pe(st)*.994+.003);ee(vt(l,.022,.11,.22,y,_t,P+.23,st,!1),.75)}}let le=k*(te+.06),Se=L+.066,ue=q-.18;ee(de(Te?.17:.15,.075,.13,.035,d,le,Se,ue,!1),.75),ee(vt(l,.06,.03,.1,y,k*(te+.012),L+.024,ue,!1),.75),ee(vt(l,.1,.052,.012,m,le,Se,ue-.066,!1),.75);let ke=s==="van"||Ae?q-.34:(q+$)*.5-.06,et=k*(Pe(ke)*.965+.012);ee(de(.035,.028,.14,.012,we||Te?M:y,et,L-.13,ke,!1),1)}let vd=we||be?.036:ae?.032:Ye||Ae?.035:.03,Yc=new ci(I+.008,vd,4,14,Math.PI);Yc.rotateY(Math.PI/2);let Sd=new Us(I*.965,12),wd=Ye||Ae?y:d;for(let k=0;k<O.length;k+=1){let W=O[k],oe=R(W);for(let le=-1;le<=1;le+=2){let Se=new ze(Yc,wd);Se.position.set(le*(Pe(W)*.994+.004),b,W),v&&(Se.castShadow=!0),l.add(Se);let ue=new ze(Sd,y);ue.position.set(le*(oe-E*.5-.012),b,W),ue.rotation.y=le>0?Math.PI/2:-Math.PI/2,l.add(ue)}}if(!t.simple){if(we){let k=q+(r-q)*.45,W=Ne(k)-.012;ee(de(.4,.055,.5,.04,g,0,W+.025,k,v),.75),ee(vt(l,.3,.028,.04,y,0,W+.035,k+.24,!1),.75)}if(Ye){let k=Zi(.26,.06,.24,.025),W=new ze(k,g);W.position.set(0,Q+.055,X-.22),ee(W,.75),l.add(W);for(let ke=-1;ke<=1;ke+=2)ee(vt(l,.05,.06,X-H-.28,g,ke*Z*.74,Q+.055,(X+H)*.5,!1),1),ee(vt(l,.11,.22,.035,y,ke*(R(-F)+E*.05),b-.02,-F-I-.04,!1),1);let oe=Q+.126,le=X-.1;ee(de(.52,.036,.06,.014,y,0,oe-.068,le,!1),0);let Se=new bt(.086,.086,.05,10);Se.rotateX(Math.PI/2);let ue=new bt(.058,.058,.03,10);ue.rotateX(Math.PI/2);for(let ke=0;ke<4;ke+=1){let et=-.21+ke*.14,ct=new ze(Se,y);ct.position.set(et,oe,le+.018),ee(ct,0),l.add(ct);let st=new ze(ue,T);st.position.set(et,oe,le+.03),ee(st,0),l.add(st)}}if(Te)for(let k=-1;k<=1;k+=2)ee(vt(l,.055,.06,X-H-.24,g,k*Z*.72,Q+.055,(X+H)*.5,!1),.75),ee(vt(l,.035,.035,q-$-.5,y,k*(te*.97),L-.045,(q+$)*.5-.2,!1),1);if(Ae){let k=-r+.11,W=$-.16,oe=(k+W)*.5;for(let Se=-1;Se<=1;Se+=2)ee(vt(l,.1,.085,W-k,g,Se*(n.width*.425),ve,oe,!1),.75),ee(vt(l,.08,.3,.1,y,Se*(n.width*.42),ve-.17,-r+.1,!1),.75);ee(vt(l,n.width*.86,.1,W-k,g,0,ve,oe,!1),.75),ee(vt(l,n.width*.72,.02,W-k-.06,y,0,U+.024,oe,!1),.75);let le=$-.55;for(let Se=-1;Se<=1;Se+=2)ee(vt(l,.075,.6,.075,y,Se*n.width*.33,ve+.28,le,!1),.75);ee(vt(l,n.width*.69,.07,.085,y,0,ve+.57,le,!1),.75)}if(ae&&s!=="sprint")for(let k=-1;k<=1;k+=2){let W=ce+I+.22;ee(vt(l,.045,.15,.3,y,k*(Pe(W)*.955+.01),L-.24,W,!1),.75)}}let Wr=E*.5,qc=new Qo([new Me(0,-Wr),new Me(b*.62,-Wr),new Me(b,-E*.3),new Me(b,E*.3),new Me(b*.62,Wr),new Me(0,Wr)],12);qc.rotateZ(Math.PI/2);let Ea=b*.7,Zc=new bt(b*.6,b*.6,E*.88,16,1);Zc.rotateZ(Math.PI/2);let Kc=new bt(Ea,Ea,E+.03,16,1);Kc.rotateZ(Math.PI/2);let Jc=new ci(Ea,b*.044,4,16);Jc.rotateY(Math.PI/2);let $c=new bt(b*.16,b*.16,.04,12,1);$c.rotateZ(Math.PI/2);let jc=new He(Math.max(.022,b*.072),b*.56,b*.085);jc.translate(0,b*.39,0);let Qc=[],eh=[],Ra=[],Ca=[[-1,F],[1,F],[-1,ce],[1,ce]];for(let k=0;k<Ca.length;k+=1){let W=Ca[k][0],oe=Ca[k][1],le=new Dt;le.userData.wheel=!0,le.position.set(W*R(oe),b,oe);let Se=new Dt,ue=new ze(qc,_);if(v&&(ue.castShadow=!0),Se.add(ue),t.simple){let ke=new ze(Kc,w);Se.add(ke),Ra.push(ke)}else{let ke=new ze(Zc,y);Se.add(ke);let et=W*(E/2+.004),ct=[],st=new ze(Jc,w);st.position.set(et,0,0),Se.add(st),ct.push(st);let _t=new ze($c,w);_t.position.set(et,0,0),Se.add(_t),ct.push(_t);for(let dn=0;dn<5;dn+=1)for(let An=-1;An<=1;An+=2){let En=new ze(jc,w);En.position.set(et,0,0),En.rotation.x=dn/5*Math.PI*2+An*.15,Se.add(En),ct.push(En)}let Xt=Js(Se,ct,null);Xt.length&&Ra.push(Xt[0].mesh)}le.add(Se),l.add(le),Qc.push(Se),k<2&&eh.push(le)}let hn={wing:[],lip:[],ducktail:[]};{let k=Math.max(L+.24,Fn+.14),W=-r+.17,oe=de(n.width*.88,.052,.34,.03,g,0,k,W,v);hn.wing.push(oe);for(let ue=-1;ue<=1;ue+=2)hn.wing.push(vt(l,.062,Math.max(.16,k-Fn-.02),.1,g,ue*n.width*.32,(k+Fn)*.5-.02,W+.04,!1)),hn.wing.push(vt(l,.032,.11,.36,g,ue*n.width*.44,k+.02,W,!1));hn.lip.push(de(n.width*.84,.048,.17,.03,g,0,Math.max(L+.02,Fn+.005),-r+.09,v));let le=Fn+.1,Se=de(n.width*.9,.07,.32,.038,g,0,le,-r+.16,v);hn.ducktail.push(Se),hn.ducktail.push(de(n.width*.93,.09,.07,.026,g,0,le+.075,-r+.02,v));for(let ue=-1;ue<=1;ue+=2)hn.ducktail.push(vt(l,.075,.15,.12,g,ue*n.width*.31,le-.095,-r+.23,!1))}Object.keys(hn).forEach(function(k){hn[k].forEach(function(W){h.add(W)})});function th(k){return k==="lip"?"lip":k==="none"?"none":k==="ducktail"?"ducktail":"wing"}let Xr=th(n.spoiler);function ir(k){Xr=k||"none";for(let W of Object.keys(hn)){let oe=W===Xr;hn[W].forEach(function(le){le.visible=oe})}}ir(Xr);let ji=de(n.width*.84,.06,.19,.032,g,0,Math.max(L+.02,Fn+.01),-r+.09,v);ji.visible=!1;let Pa=Math.max(L+.34,Fn+.22),Qi=de(n.width*.9,.065,.36,.036,g,0,Pa,-r+.23,v);Qi.visible=!1;let sr=[];for(let k=-1;k<=1;k+=2){let W=vt(l,.075,Math.max(.2,Pa-Fn-.04),.1,g,k*n.width*.32,(Pa+Fn)*.5-.02,-r+.24,!1);W.visible=!1,sr.push(W)}h.add(ji),h.add(Qi),sr.forEach(function(k){h.add(k)});let nh=new Bt(n.width*1.48,n.length*1.06);nh.rotateX(-Math.PI/2);let Ia=new ze(nh,a.blob);if(Ia.position.y=.022,Ia.renderOrder=1,l.add(Ia),t.player&&i.underglow){let k=new dt({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:zt,depthWrite:!1}),W=new Bt(n.width*1.5,n.length*1.24);W.rotateX(-Math.PI/2);let oe=new ze(W,k);oe.position.y=.03,oe.renderOrder=2,l.add(oe)}function Td(){if(t.simple){let ue=[];l.traverseVisible(function(ke){ke.isMesh&&ue.push(ke)}),Js(l,ue,null);return}let k=new Map;for(let ue=0;ue<c.length;ue+=1)k.set(c[ue].mesh,c[ue].min);let W=[],oe=[];l.updateMatrixWorld(!0),l.traverseVisible(function(ue){if(!ue.isMesh||ue===wn||h.has(ue))return;let ke=ue.parent,et=!1;for(;ke&&ke!==l;){if(ke.userData&&ke.userData.wheel){et=!0;break}ke=ke.parent}if(et){k.has(ue)&&oe.push({mesh:ue,min:k.get(ue)});return}W.push(ue)});let le=Js(l,W,function(ue){return k.get(ue)||0});c.length=0;for(let ue=0;ue<oe.length;ue+=1)c.push(oe[ue]);for(let ue=0;ue<le.length;ue+=1)le[ue].min>0&&c.push(le[ue]);for(let ue of Object.keys(hn)){let ke=Js(l,hn[ue],null);hn[ue]=ke.map(function(et){return et.mesh})}ji=Js(l,[ji],null)[0].mesh,Qi=Js(l,[Qi].concat(sr),null)[0].mesh,sr.length=0,ji.visible=!1,Qi.visible=!1,ir(Xr)}Td();let ih=0;function Ad(k){ih=Math.max(0,Math.min(3,Math.round(Number.isFinite(k)?k:0)));let W=ff(ih);for(let oe=0;oe<c.length;oe+=1){let le=c[oe];le.mesh.visible=W>=le.min-1e-9}}function Ed(k,W){let oe=W&&W.paint?nd(W.paint):null;oe&&oe.color?(d.color.set(oe.color),g.color.set(oe.dark||oe.color)):k&&k.color?(d.color.set(k.color),g.color.set(k.dark||i.paintDark)):(d.color.set(i.paint),g.color.set(i.paintDark));let le=W&&W.rims||id("stock");if(le){w.color.set(le.color),le.metalness!=null&&(w.metalness=le.metalness),le.roughness!=null&&(w.roughness=le.roughness);let ue=le.radius||1;Ra.forEach(function(ke){ke.scale.set(1,ue,ue)})}let Se=W&&W.spoiler||"stock";if(Se==="stock"?k&&k.design&&k.design.spoilerOn===!1?ir("none"):ir(th(n.spoiler)):ir("none"),ji.visible=Se==="lip",Qi.visible=Se==="wing",sr.forEach(function(ue){ue.visible=Se==="wing"}),wn){let ue=se(W&&W.decal||"none");wn.visible=ue,ue&&(wn.position.set(0,Q+(Q-L)*.05,(X+H)*.5),wn.scale.set(Z*1.34,1,Math.max(.4,(X-H)*.84)))}}let sh=!1;function Rd(k){let W=!!k;if(W===sh)return;sh=W,D.emissiveIntensity=yc(W),D.emissive.set(gf(W)),Wc.opacity=W?.9:.3;let oe=mf(W);for(let le=0;le<Aa.length;le+=1)Aa[le].scale.set(.7*oe,.7*oe,1)}function Cd(){l.parent&&l.parent.remove(l);let k=new Set,W=new Set;l.traverse(function(oe){oe.geometry&&!k.has(oe.geometry)&&(k.add(oe.geometry),typeof oe.geometry.dispose=="function"&&oe.geometry.dispose());let le=oe.material?Array.isArray(oe.material)?oe.material:[oe.material]:[];for(let Se=0;Se<le.length;Se+=1){let ue=le[Se];!ue||W.has(ue)||(W.add(ue),!(ue===a.rubber||ue===a.blob||ue===a.trim||ue===a.chrome||ue===a.plate)&&typeof ue.dispose=="function"&&ue.dispose())}}),J&&typeof J.dispose=="function"&&J.dispose()}let La=!1;function Pd(k){let W=!!k;if(W===La)return;La=W;let oe=ba(La);T.emissiveIntensity=oe.lamp,Gc.opacity=oe.halo;for(let le=0;le<wa.length;le+=1)wa[le].scale.set(oe.haloScale,oe.haloScale,1);Gr&&(Gr.opacity=oe.beam)}return{group:l,wheels:Qc,steerPivots:eh,setBrake:Rd,setNight:Pd,setDetail:Ad,radius:b,paintMat:d,darkMat:g,applyLook:Ed,dispose:Cd}}function Hc(i,e){let t=Zs(null),n=va(t,{shadows:!0,player:!0}),s=Ks(null),r=new Dt;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new Ht(.18,1.05,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.525);let a=new dt({color:3123455,transparent:!0,opacity:.72,blending:zt,depthWrite:!1}),l=new dt({color:14678015,transparent:!0,opacity:.92,blending:zt,depthWrite:!1}),c=new Dt;[-.45,.45].forEach(N=>{let G=new ze(o,a);G.position.set(N,.42,0),c.add(G);let ye=new ze(o,l);ye.position.set(N,.42,0),ye.scale.set(.42,.42,.55),c.add(ye)}),c.position.z=-t.shape.length/2-.06,c.visible=!1,r.add(c);let h=null,u=1,f=0,d=0,g=0,x=1,p=0;function m(N){h=N||null}function _(){if(!h){u=1,f=0,d=0,g=0,x=0,p=1;return}h.updateMatrixWorld();let N=h.matrixWorld.elements;u=N[0],f=N[1],d=N[2],g=N[4],x=N[5],p=N[6]}function y(N,G,ye){let ie=new Float32Array(N*18),xe=new Float32Array(N*24),Ue=ye?new Float32Array(N*12):null,Ne=new xt;Ne.setAttribute("position",new it(ie,3)),Ne.setAttribute("color",new it(xe,4)),Ue&&Ne.setAttribute("uv",new it(Ue,2)),Ne.setDrawRange(0,0);let fe=new ze(Ne,G);return fe.frustumCulled=!1,fe.visible=!1,i.add(fe),{geo:Ne,mesh:fe,pos:ie,col:xe,uv:Ue,count:0,shown:0}}function M(N,G,ye,ie,xe,Ue,Ne,fe,je,Xe,_e,K,Ie,me,Ze,Je,Ge,ge,z,Ee,Ce,Ve){let Oe=N.pos,ot=N.col,lt=G*18,pt=G*24,wt=[ye,Ue,je,ye,je,K],ft=[ie,Ne,Xe,ie,Xe,Ie],Ut=[xe,fe,_e,xe,_e,me];for(let mt=0;mt<6;mt+=1)Oe[lt+mt*3]=wt[mt],Oe[lt+mt*3+1]=ft[mt],Oe[lt+mt*3+2]=Ut[mt],ot[pt+mt*4]=Ze,ot[pt+mt*4+1]=Je,ot[pt+mt*4+2]=Ge,ot[pt+mt*4+3]=ge;if(N.uv){let mt=N.uv,xn=G*12,Ri=[z,Ce,Ce,z,Ce,z],kn=[Ee,Ee,Ve,Ee,Ve,Ve];for(let fn=0;fn<6;fn+=1)mt[xn+fn*2]=Ri[fn],mt[xn+fn*2+1]=kn[fn]}}function A(N,G){if(N.count=G,N.geo.attributes.position&&(N.geo.attributes.position.needsUpdate=!0,N.geo.attributes.color.needsUpdate=!0,N.geo.attributes.uv&&(N.geo.attributes.uv.needsUpdate=!0)),G<=0){N.shown=0,N.geo.setDrawRange(0,0),N.mesh.visible=!1;return}N.shown=G,N.geo.setDrawRange(0,G*6),N.mesh.visible=!0}let w=y(Dn.skidMarks,new dt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);w.mesh.renderOrder=1;let T=[];for(let N=0;N<Dn.skidMarks;N+=1)T.push({x:0,z:0,heading:0,life:0,alpha:.55});let D=0,v=0;function b(N,G,ye,ie){let xe=T[D];D=(D+1)%T.length,xe.x=N,xe.z=G,xe.heading=ye,xe.life=w2,xe.alpha=ie??.55,v+=1}let E=y(Dn.smokePuffs,new dt({map:Bc().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);E.mesh.renderOrder=3;let P=[];for(let N=0;N<Dn.smokePuffs;N+=1)P.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:Fc,drift:0});let Y=0,I=0;function L(N,G,ye){let ie=ye||{},xe=P[Y];Y=(Y+1)%P.length,xe.x=N,xe.y=ie.y!=null?ie.y:.45,xe.z=G,xe.size=ie.size!=null?ie.size:1.5,xe.alpha=ie.alpha!=null?ie.alpha:.3,xe.life=Fc,xe.lifeMax=Fc,xe.drift=(Math.random()-.5)*.5,I+=1}let V=Dn.sparks!=null?Dn.sparks:36,Q=y(Dn.trailGhosts+V,new dt({color:16777215,vertexColors:!0,transparent:!0,blending:zt,depthWrite:!1}),!1);Q.mesh.renderOrder=4;let q=[];for(let N=0;N<Dn.trailGhosts;N+=1)q.push({x:0,z:0,heading:0,life:0});let $=0,X=0;function H(N,G,ye){let ie=q[$];$=($+1)%q.length,ie.x=N,ie.z=G,ie.heading=ye,ie.life=cd}let te=[];for(let N=0;N<V;N+=1)te.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let Z=0;function F(N,G,ye,ie,xe,Ue){let Ne=Math.max(1,Math.min(ie!=null?ie|0:12,te.length)),fe=Math.max(.2,xe??1);for(let je=0;je<Ne;je+=1){let Xe=te[Z];Z=(Z+1)%te.length;let _e=ye+(Math.random()-.5)*3,K=2.4+Math.random()*4.2+fe*2.4;Xe.x=N+(Math.random()-.5)*.5,Xe.y=.35+Math.random()*.5,Xe.z=G+(Math.random()-.5)*.5,Xe.vx=Math.sin(_e)*K,Xe.vy=1.4+Math.random()*3.2*fe,Xe.vz=Math.cos(_e)*K,Xe.lifeMax=.26+Math.random()*.36+fe*.08,Xe.life=Xe.lifeMax,Xe.size=.075+Math.random()*.075,Xe.warm=Ue??.75}}function ce(N,G){r.position.set(N.x,0,N.z),r.rotation.y=N.heading,Te=wf(N.driftAngle,G);for(let ye=0;ye<n.steerPivots.length;ye+=1)n.steerPivots[ye].rotation.y=G*.42}let be=0,ae=0,we=0,Te=0;function Ae(N,G,ye){let ie=ye&&typeof ye=="object"?ye:{braking:!!ye};if(be+=N,n.setBrake(!!ie.braking),G&&N>0){let _e=od(G.speed,N,n.radius);for(let K=0;K<n.wheels.length;K+=1)n.wheels[K].rotation.x+=_e}let xe=Sf(ie.throttle||0,ie.braking?1:0,G?G.speed:0);N>0&&(ae+=(xe-ae)*Math.min(1,N*9),we+=(Te-we)*Math.min(1,N*10)),r.rotation.x=ae,r.rotation.z=we;for(let _e=0;_e<T.length;_e+=1){let K=T[_e];K.life<=0||(K.life-=N,K.life<0&&(K.life=0))}for(let _e=0;_e<P.length;_e+=1){let K=P[_e];K.life<=0||(K.life-=N,K.life<0&&(K.life=0),K.y+=N*1.55,K.x+=K.drift*N)}let Ue=!!(ie.feel&&G);Ue&&G.speed>10&&!ie.nitro?(X-=N,X<=0&&(X=.045,H(G.x,G.z,G.heading))):X=0;for(let _e=0;_e<q.length;_e+=1){let K=q[_e];if(!(K.life<=0)&&(K.life-=N,K.life<=0||!Ue)){K.life=0;continue}}for(let _e=0;_e<te.length;_e+=1){let K=te[_e];K.life<=0||(K.life-=N,K.life<0&&(K.life=0),K.vy-=11*N,K.x+=K.vx*N,K.y+=K.vy*N,K.z+=K.vz*N,K.y<.05&&(K.y=.05,K.vy*=-.35,K.vx*=.55,K.vz*=.55))}if(_(),De&&Pe)if(h){De.getWorldPosition(R);let _e=h.matrixWorld.elements,K=R.x-_e[12],Ie=R.y-_e[13],me=R.z-_e[14],Ze=K*-_e[8]+Ie*-_e[9]+me*-_e[10];R.project(h),De.visible=ld(R,Ze>.1)}else De.visible=!0;let Ne=0;for(let _e=0;_e<T.length;_e+=1){let K=T[_e];if(K.life<=0)continue;let Ie=Math.min(1,K.life/1.4),me=Math.cos(K.heading),Ze=-Math.sin(K.heading),Je=Math.sin(K.heading),Ge=Math.cos(K.heading),ge=.17,z=.9,Ee=K.x-me*ge+Je*z,Ce=K.z-Ze*ge+Ge*z,Ve=K.x+me*ge+Je*z,Oe=K.z+Ze*ge+Ge*z,ot=K.x+me*ge-Je*z,lt=K.z+Ze*ge-Ge*z,pt=K.x-me*ge-Je*z,wt=K.z-Ze*ge-Ge*z;M(w,Ne,Ee,.048,Ce,Ve,.048,Oe,ot,.048,lt,pt,.048,wt,.025,.031,.045,.66*K.alpha*Ie),Ne+=1}A(w,Ne);let fe=0;for(let _e=0;_e<P.length;_e+=1){let K=P[_e];if(K.life<=0)continue;let Ie=K.life/K.lifeMax,me=K.size*(1+(1-Ie)*1.85)*.5,Ze=K.x-u*me-g*me,Je=K.y-f*me-x*me,Ge=K.z-d*me-p*me,ge=K.x+u*me-g*me,z=K.y+f*me-x*me,Ee=K.z+d*me-p*me,Ce=K.x+u*me+g*me,Ve=K.y+f*me+x*me,Oe=K.z+d*me+p*me,ot=K.x-u*me+g*me,lt=K.y-f*me+x*me,pt=K.z-d*me+p*me,wt=K.alpha*Math.pow(Math.max(0,Ie),1.2);M(E,fe,Ze,Je,Ge,ge,z,Ee,Ce,Ve,Oe,ot,lt,pt,.8,.86,.94,wt,0,0,1,1),fe+=1}A(E,fe);let je=0;for(let _e=0;_e<q.length;_e+=1){let K=q[_e];if(K.life<=0||!Ue)continue;let Ie=K.life/cd,me=Math.cos(K.heading),Ze=-Math.sin(K.heading),Je=Math.sin(K.heading),Ge=Math.cos(K.heading),ge=.95,z=1.9,Ee=K.x-me*ge+Je*z,Ce=K.z-Ze*ge+Ge*z,Ve=K.x+me*ge+Je*z,Oe=K.z+Ze*ge+Ge*z,ot=K.x+me*ge-Je*z,lt=K.z+Ze*ge-Ge*z,pt=K.x-me*ge-Je*z,wt=K.z-Ze*ge-Ge*z;M(Q,je,Ee,.05,Ce,Ve,.05,Oe,ot,.05,lt,pt,.05,wt,1,.4,.2,.2*Ie),je+=1}for(let _e=0;_e<te.length;_e+=1){let K=te[_e];if(K.life<=0)continue;let Ie=K.life/K.lifeMax,me=K.size*(.35+Ie*.65)*.5,Ze=K.x-u*me-g*me,Je=K.y-f*me-x*me,Ge=K.z-d*me-p*me,ge=K.x+u*me-g*me,z=K.y+f*me-x*me,Ee=K.z+d*me-p*me,Ce=K.x+u*me+g*me,Ve=K.y+f*me+x*me,Oe=K.z+d*me+p*me,ot=K.x-u*me+g*me,lt=K.y-f*me+x*me,pt=K.z-d*me+p*me;M(Q,je,Ze,Je,Ge,ge,z,Ee,Ce,Ve,Oe,ot,lt,pt,1,.55+K.warm*.35,.18+K.warm*.3,Ie),je+=1}A(Q,je);let Xe=!!ie.nitro;if(c.visible=Xe,Xe){let _e=.9+Math.sin(be*47)*.16+Math.random()*.25;c.scale.set(1.05,1.05,_e*1.05),Ue&&(X-=N,X<=0&&(X=.03,H(G.x,G.z,G.heading)))}}let Ye=!1,U=0;function ve(N,G){let ye=Ks(N||null);if(ye!==s){let ie=Zs(N||null),xe=va(ie,{shadows:!0,player:!0});r.add(xe.group),r.remove(n.group),n.dispose(),n=xe,t=ie,s=ye,c.position.z=-ie.shape.length/2-.06,n.setNight(Ye),n.setDetail(U)}n.applyLook(N,G)}function ee(N){Ye=!!N,n.setNight(Ye)}function de(N){U=N,n.setDetail(U)}ve(null,null);let he=e||{};(he.color||he.dark)&&ve({color:he.color||t.paint,dark:he.dark||t.paintDark},null);let De=null,Pe=!1,R=new B;function S(N,G){if(!N){Pe=!1,De&&(De.visible=!1);return}Pe=!0;let ye=document.createElement("canvas");ye.width=256,ye.height=64;let ie=ye.getContext("2d"),xe=G||"#f4f7fb";ie.clearRect(0,0,256,64),ie.fillStyle="rgba(6,9,17,0.82)",ie.fillRect(6,8,244,48),ie.strokeStyle=xe,ie.lineWidth=4,ie.strokeRect(8,10,240,44),ie.font="bold 32px system-ui, sans-serif",ie.textAlign="center",ie.textBaseline="middle",ie.fillStyle=xe,ie.fillText(String(N).toUpperCase(),128,34);let Ue=new Vt(ye);if(Ue.colorSpace=ut,!De)De=new Ns(new Bi({map:Ue,transparent:!0,depthWrite:!1})),De.position.set(0,2.4,0),De.scale.set(2.4,.6,1),De.renderOrder=6,r.add(De);else{let Ne=De.material.map;De.material.map=Ue,De.material.needsUpdate=!0,Ne&&Ne!==Ue&&Ne.dispose(),De.visible=!0}}function O(){for(let N=0;N<T.length;N+=1)T[N].life=0;for(let N=0;N<P.length;N+=1)P[N].life=0;for(let N=0;N<q.length;N+=1)q[N].life=0;for(let N=0;N<te.length;N+=1)te[N].life=0}function j(){let N=0;for(let ie=0;ie<T.length;ie+=1)T[ie].life>0&&(N+=1);let G=0;for(let ie=0;ie<P.length;ie+=1)P[ie].life>0&&(G+=1);let ye=0;for(let ie=0;ie<te.length;ie+=1)te[ie].life>0&&(ye+=1);return{skids:{pooled:T.length,active:N,cap:Dn.skids,dropped:v},smoke:{pooled:P.length,active:G,cap:Dn.smoke,puffed:I},sparks:{pooled:te.length,active:ye,cap:V},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:ce,setCamera:m,setDesign:ve,setNight:ee,setDetail:de,setLabel:S,dropSkid:b,puff:L,burst:F,clearEffects:O,update:Ae,stats:j}}function fd(i){let e=new He(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],u=h.color||[1,1,1],f=c*s,d=c*t.length;for(let g=0;g<s;g+=1){let x=g*3,p=t[x+1],m=p+.5,_=h.topX!=null?1+(h.topX-1)*m:1,y=h.topZ!=null?1+(h.topZ-1)*m:1;r[d+x]=t[x]*h.w*_+h.x,r[d+x+1]=p*h.h+h.y,r[d+x+2]=t[x+2]*h.d*y+h.z,o[d+x]=n[x],o[d+x+1]=n[x+1],o[d+x+2]=n[x+2];let M=(f+g)*3;a[M]=u[0],a[M+1]=u[1],a[M+2]=u[2]}}e.dispose();let l=new xt;return l.setAttribute("position",new it(r,3)),l.setAttribute("normal",new it(o,3)),l.setAttribute("color",new it(a,3)),i.some(c=>c.topX!=null||c.topZ!=null)&&l.computeVertexNormals(),l.computeBoundingSphere(),l}function dd(i){let e=new Dt;e.visible=!1,i.add(e);let t=fd([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new dt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new ze(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function pd(i,e=20){let t=Math.max(1,Math.floor(e)),n=new Dt;n.visible=!1,i.add(n);let s=[1,1,1],r=[.07,.1,.14],o=[.03,.03,.035],a=[.34,.36,.4],l=[24,14,8],c=[14,.2,.1],u=fd([{w:1.86,h:.42,d:4,x:0,y:.6,z:0,color:s},{w:1.74,h:.12,d:1.25,x:0,y:.86,z:1.25,color:s},{w:1.74,h:.1,d:.82,x:0,y:.85,z:-1.55,color:s},{w:1.6,h:.44,d:1.9,x:0,y:1.06,z:-.18,color:r,topX:.8,topZ:.66},{w:1.32,h:.08,d:1.28,x:0,y:1.3,z:-.2,color:s},{w:1.72,h:.07,d:.34,x:0,y:.99,z:-1.94,color:[.06,.07,.09]},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:1.22,color:o},{w:.52,h:.22,d:.06,x:-.9,y:.4,z:1.22,color:a},{w:.52,h:.22,d:.06,x:.9,y:.4,z:1.22,color:a},{w:.42,h:.11,d:.06,x:-.54,y:.74,z:2,color:l},{w:.42,h:.11,d:.06,x:.54,y:.74,z:2,color:l},{w:.48,h:.1,d:.06,x:-.54,y:.76,z:-2,color:c},{w:.48,h:.1,d:.06,x:.54,y:.76,z:-2,color:c}]),f=new sa({vertexColors:!0}),d=new vn(u,f,t);d.count=0,d.frustumCulled=!1,d.renderOrder=2,n.add(d);let g=new yt,x=new Be;function p(_){let y=Array.isArray(_)?_:[],M=Math.min(t,y.length);if(M<=0){d.count=0,n.visible=!1;return}d.count=M,n.visible=!0;for(let A=0;A<M;A+=1){let w=y[A],T=Number.isFinite(w.x)?w.x:0,D=Number.isFinite(w.z)?w.z:0,v=Number.isFinite(w.heading)?w.heading:0,b=typeof w.color=="string"&&w.color?w.color:"#3a8fd0",E=(A*3+b.length)%6,P=E===0?1.13:E===2?.92:1,Y=E===0?1.08:E===2?.94:1;g.makeRotationY(v),g.scale({x:1,y:Y,z:P}),g.setPosition(T,0,D),d.setMatrixAt(A,g);try{x.set(b)}catch{x.set("#3a8fd0")}d.setColorAt(A,x)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}function m(){n.visible=!1}return{group:n,mesh:d,setCars:p,hide:m}}var md=.66,I2=15*Math.PI/180,L2=5.6;function D2(i){if(!i)return null;let e=new zi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Ds,n=new Qt(34,1,.1,40),s=new Os(15004159,1909804,.9);t.add(s);let r=new Ai(16777215,1.95);r.position.set(4.5,7.5,6),t.add(r);let o=new Ai(9426175,1.45);o.position.set(-6,4.5,-5),t.add(o);let a=new Dt,l=new ze(new bt(2.35,2.5,.14,48),new pe({color:1778219,roughness:.32,metalness:.6}));l.position.y=-.07,a.add(l);let c=new ia(2.28,2.36,64);c.rotateX(-Math.PI/2);let h=new ze(c,new dt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let u=new Dt;t.add(u);let f="high",d=Uc(f),g=!1,x=0,p=0,m=-1,_=null,y="",M=4.15,A=.78;function w(){d=Uc(f);let L=window.devicePixelRatio||1,V=Math.min(L,d.pixelRatioCap);e.getPixelRatio()!==V&&e.setPixelRatio(V),o.visible=d.lights>=3,m=-1}function T(){let L=Math.max(1,i.clientWidth||i.width||320),V=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(L*e.getPixelRatio())||i.height!==Math.round(V*e.getPixelRatio()))&&e.setSize(L,V,!1);let Q=L/V;n.aspect!==Q&&(n.aspect=Q,n.updateProjectionMatrix());let q=Math.max(.86,Math.min(1.18,M/4.15)),$=Math.max(1,1.18/Q),X=L2*q*$;n.position.set(Math.sin(md)*X,Math.tan(I2)*X,Math.cos(md)*X),n.lookAt(0,A*Math.min(1,$),0)}function D(L){let V=L==="low"?"low":"high";V!==f&&(f=V,w())}function v(L){let V=_,Q=Zs(L||null),q=va(Q,{shadows:!1,player:!1,showroom:!0});q.group.position.y=.02,q.setNight(!1),q.setBrake(!1),_=q,y=Ks(L||null);let $=Q.shape||{};M=$.length||4.15,A=.48+($.roofHeight||1.35)*.22,u.add(q.group),V&&typeof V.dispose=="function"&&V.dispose()}function b(L,V){let Q=Ks(L||null);(!_||Q!==y)&&v(L||null),_.applyLook(L||null,V||null),g&&(m=-1)}function E(){_&&_.setNight(!1)}function P(L){g=!!L,p=0,m=-1,g&&(_||v(null),x=0,T(),_.setBrake(!1))}function Y(L){if(!g||!_||(p===0&&(p=L),m>=0&&L-m<1e3/d.fpsCap-.5))return!1;let V=Math.min(.1,Math.max(0,(L-p)/1e3));return p=L,m=L,x+=V,u.rotation.y=-.14+Math.sin(x*ad*1.15)*.22,_.setBrake(!1),T(),e.render(t,n),!0}function I(){g&&(T(),m=-1)}return w(),b(null,null),{setActive:P,setQuality:D,setCar:b,setNight:E,render:Y,resize:I}}function cM(i){let e=jf(i),t=Hc(e.scene);t.setCamera(e.camera);let n=dd(e.scene),s=pd(e.scene,20);s.hide();let r=Hc(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{D2 as createShowroom,cM as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
