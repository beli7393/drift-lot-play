var Ld=0,lh=1,Dd=2;var Bu=1,ac=2,Qn=3,Si=0,sn=1,Ut=2;var bi=0,Ts=1,Ft=2,ch=3,hh=4,Nd=5,Di=100,kd=101,Ud=102,uh=103,fh=104,Fd=200,Od=201,zd=202,Bd=203,ml=204,gl=205,Hd=206,Gd=207,Vd=208,Wd=209,Xd=210,Yd=211,qd=212,Zd=213,Kd=214,Jd=0,$d=1,jd=2,Ao=3,Qd=4,ep=5,tp=6,np=7,lc=0,ip=1,sp=2,Mi=0,rp=1,op=2,ap=3,Lr=4,lp=5,cp=6;var Hu=300,Rs=301,Cs=302,_r=303,xl=304,oa=306,zn=1e3,ln=1001,yl=1002,an=1003,dh=1004;var Da=1005;var yn=1006,hp=1007;var br=1008;var vi=1009,up=1010,fp=1011,cc=1012,Gu=1013,yi=1014,_i=1015,Mr=1016,Vu=1017,Wu=1018,ki=1020,dp=1021,In=1023,pp=1024,mp=1025,Ui=1026,Ps=1027,gp=1028,Xu=1029,xp=1030,Yu=1031,qu=1033,Na=33776,ka=33777,Ua=33778,Fa=33779,ph=35840,mh=35841,gh=35842,xh=35843,Zu=36196,yh=37492,_h=37496,bh=37808,Mh=37809,vh=37810,Sh=37811,wh=37812,Th=37813,Ah=37814,Eh=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Lh=37820,Dh=37821,Oa=36492,Nh=36494,kh=36495,yp=36283,Uh=36284,Fh=36285,Oh=36286;var Eo=2300,Ro=2301,za=2302,zh=2400,Bh=2401,Hh=2402;var Ku=3e3,Fi=3001,_p=3200,bp=3201,hc=0,Mp=1,_n="",ut="srgb",si="srgb-linear",uc="display-p3",aa="display-p3-linear",Co="linear",Tt="srgb",Po="rec709",Io="p3";var es=7680;var Gh=519,vp=512,Sp=513,wp=514,Ju=515,Tp=516,Ap=517,Ep=518,Rp=519,_l=35044;var Vh="300 es",bl=1035,ni=2e3,Lo=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Ml=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Cp(i,e){return(i%e+e)%e}function Ha(i,e,t){return(1-t)*i+t*e}function Wh(i){return(i&i-1)===0&&i!==0}function vl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],b=s[1],y=s[4],M=s[7],E=s[2],w=s[5],A=s[8];return r[0]=o*x+a*b+l*E,r[3]=o*p+a*y+l*w,r[6]=o*m+a*M+l*A,r[1]=c*x+h*b+u*E,r[4]=c*p+h*y+u*w,r[7]=c*m+h*M+u*A,r[2]=f*x+d*b+g*E,r[5]=f*p+d*y+g*w,r[8]=f*m+d*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new ht;function $u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=Do("canvas");return i.style.display="block",i}var Xh={};function pr(i){i in Xh||(Xh[i]=!0)}var Yh=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qh=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[si]:{transfer:Co,primaries:Po,toReference:i=>i,fromReference:i=>i},[ut]:{transfer:Tt,primaries:Po,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[aa]:{transfer:Co,primaries:Io,toReference:i=>i.applyMatrix3(qh),fromReference:i=>i.applyMatrix3(Yh)},[uc]:{transfer:Tt,primaries:Io,toReference:i=>i.convertSRGBToLinear().applyMatrix3(qh),fromReference:i=>i.applyMatrix3(Yh).convertLinearToSRGB()}},Ip=new Set([si,aa]),_t={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ip.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=qr[e].toReference,s=qr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===_n?Co:qr[i].transfer}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,No=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=Do("canvas")),ts.width=e.width,ts.height=e.height;let n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},Lp=0,ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ii(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var Dp=0,bn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=yn,o=br,a=In,l=vi,c=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ii(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fi?ut:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?Fi:Ku}set encoding(e){pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Fi?ut:_n}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Hu;bn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(d+1)/2,E=(m+1)/2,w=(h+f)/4,A=(u+x)/4,N=(g+p)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=N/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=N/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Fi?ut:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ko(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wl=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,m*b);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}let M=a*b;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+x*M,p===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new B,Zh=new Bn,oi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),Kr.subVectors(this.max,rr),ns.subVectors(e.a,rr),is.subVectors(e.b,rr),ss.subVectors(e.c,rr),di.subVectors(is,ns),pi.subVectors(ss,is),Ri.subVectors(ns,ss);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ri.z,Ri.y,di.z,0,-di.x,pi.z,0,-pi.x,Ri.z,0,-Ri.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ri.y,Ri.x,0];return!Ya(t,ns,is,ss,Kr)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,ns,is,ss,Kr))?!1:(Jr.crossVectors(di,pi),t=[Jr.x,Jr.y,Jr.z],Ya(t,ns,is,ss,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zn=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,Zr=new oi,ns=new B,is=new B,ss=new B,di=new B,pi=new B,Ri=new B,rr=new B,Kr=new B,Jr=new B,Ci=new B;function Ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Np=new oi,or=new B,qa=new B,Ti=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(qa)),this.expandByPoint(or.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new B,Za=new B,$r=new B,mi=new B,Ka=new B,jr=new B,Ja=new B,Fo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Za.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(Za);let r=e.distanceTo(t)*.5,o=-this.direction.dot($r),a=mi.dot(this.direction),l=-mi.dot($r),c=mi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Za).addScaledVector($r,f),d}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){Ka.subVectors(t,e),jr.subVectors(n,e),Ja.crossVectors(Ka,jr);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let l=a*this.direction.dot(jr.crossVectors(mi,jr));if(l<0)return null;let c=a*this.direction.dot(Ka.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kp,e,Up)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(n,dn),gi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(n,dn)),gi.normalize(),Qr.crossVectors(dn,gi),s[0]=gi.x,s[4]=Qr.x,s[8]=dn.x,s[1]=gi.y,s[5]=Qr.y,s[9]=dn.y,s[2]=gi.z,s[6]=Qr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],b=n[3],y=n[7],M=n[11],E=n[15],w=s[0],A=s[4],N=s[8],v=s[12],_=s[1],R=s[5],I=s[9],Y=s[13],L=s[2],D=s[6],V=s[10],j=s[14],q=s[3],$=s[7],X=s[11],G=s[15];return r[0]=o*w+a*_+l*L+c*q,r[4]=o*A+a*R+l*D+c*$,r[8]=o*N+a*I+l*V+c*X,r[12]=o*v+a*Y+l*j+c*G,r[1]=h*w+u*_+f*L+d*q,r[5]=h*A+u*R+f*D+d*$,r[9]=h*N+u*I+f*V+d*X,r[13]=h*v+u*Y+f*j+d*G,r[2]=g*w+x*_+p*L+m*q,r[6]=g*A+x*R+p*D+m*$,r[10]=g*N+x*I+p*V+m*X,r[14]=g*v+x*Y+p*j+m*G,r[3]=b*w+y*_+M*L+E*q,r[7]=b*A+y*R+M*D+E*$,r[11]=b*N+y*I+M*V+E*X,r[15]=b*v+y*Y+M*j+E*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],b=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,M=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,w=t*b+n*y+s*M+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=b*A,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*A,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*A,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,e[4]=y*A,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*A,e[8]=M*A,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=E*A,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,b=l*c,y=l*h,M=l*u,E=n.x,w=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(g+y)*A,s[9]=(p-b)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===ni)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===ni)g=(o+r)*u,x=-2*u;else if(a===Lo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new B,Cn=new gt,kp=new B(0,0,0),Up=new B(1,1,1),gi=new B,Qr=new B,dn=new B,Kh=new gt,Jh=new Bn,Is=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,$h=new B,os=new Bn,Jn=new gt,eo=new B,ar=new B,Op=new B,zp=new Bn,jh=new B(1,0,0),Qh=new B(0,1,0),eu=new B(0,0,1),Bp={type:"added"},Hp={type:"removed"},At=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Is,n=new Bn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new ht}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(jh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ar,eo,this.up):Jn.lookAt(eo,ar,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Jn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bp)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new B(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new B,$n=new B,$a=new B,jn=new B,as=new B,ls=new B,tu=new B,ja=new B,Qa=new B,el=new B,to=!1,Ni=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),$n.subVectors(n,t),$a.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot($n),l=Pn.dot($a),c=$n.dot($n),h=$n.dot($a),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,n,s,r,o,a,l){return to===!1&&(to=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),$n.subVectors(e,t),Pn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Pn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return to===!1&&(to=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),ja.subVectors(e,n);let l=as.dot(ja),c=ls.dot(ja);if(l<=0&&c<=0)return t.copy(n);Qa.subVectors(e,s);let h=as.dot(Qa),u=ls.dot(Qa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);el.subVectors(e,r);let d=as.dot(el),g=ls.dot(el);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ls,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return tu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(tu,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},no={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Cp(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tl(o,r,e+1/3),this.g=tl(o,r,e),this.b=tl(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=ju[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return _t.fromWorkingColorSpace(nn.copy(this),e),Math.round(Jt(nn.r*255,0,255))*65536+Math.round(Jt(nn.g*255,0,255))*256+Math.round(Jt(nn.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ut){_t.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(no);let n=Ha(xi.h,no.h,t),s=Ha(xi.s,no.s,t),r=Ha(xi.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ve;Ve.NAMES=ju;var Gp=0,Hn=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ts,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new B,io=new ye,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var zo=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Vp=0,xn=new gt,nl=new At,cs=new B,pn=new oi,lr=new oi,Kt=new B,mt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?Bo:zo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(pn.min,lr.min),pn.expandByPoint(Kt),Kt.addVectors(pn.max,lr.max),pn.expandByPoint(Kt)):(pn.expandByPoint(lr.min),pn.expandByPoint(lr.max))}pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Kt.add(cs)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let _=0;_<a;_++)c[_]=new B,h[_]=new B;let u=new B,f=new B,d=new B,g=new ye,x=new ye,p=new ye,m=new B,b=new B;function y(_,R,I){u.fromArray(s,_*3),f.fromArray(s,R*3),d.fromArray(s,I*3),g.fromArray(o,_*2),x.fromArray(o,R*2),p.fromArray(o,I*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let Y=1/(x.x*p.y-p.x*x.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(Y),b.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[_].add(m),c[R].add(m),c[I].add(m),h[_].add(b),h[R].add(b),h[I].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let _=0,R=M.length;_<R;++_){let I=M[_],Y=I.start,L=I.count;for(let D=Y,V=Y+L;D<V;D+=3)y(n[D+0],n[D+1],n[D+2])}let E=new B,w=new B,A=new B,N=new B;function v(_){A.fromArray(r,_*3),N.copy(A);let R=c[_];E.copy(R),E.sub(A.multiplyScalar(A.dot(R))).normalize(),w.crossVectors(N,R);let Y=w.dot(h[_])<0?-1:1;l[_*4]=E.x,l[_*4+1]=E.y,l[_*4+2]=E.z,l[_*4+3]=Y}for(let _=0,R=M.length;_<R;++_){let I=M[_],Y=I.start,L=I.count;for(let D=Y,V=Y+L;D<V;D+=3)v(n[D+0]),v(n[D+1]),v(n[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new st(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new gt,Pi=new Fo,so=new Ti,iu=new B,hs=new B,us=new B,fs=new B,il=new B,ro=new B,oo=new ye,ao=new ye,lo=new ye,su=new B,ru=new B,ou=new B,co=new B,ho=new B,He=class extends At{constructor(e=new mt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(il.fromBufferAttribute(u,e),o?ro.addScaledVector(il,h):ro.addScaledVector(il.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(so.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(so,iu)===null||Pi.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=b,E=y;M<E;M+=3){let w=a.getX(M),A=a.getX(M+1),N=a.getX(M+2);s=uo(this,m,e,n,c,h,u,w,A,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let b=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=uo(this,o,e,n,c,h,u,b,y,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=b,E=y;M<E;M+=3){let w=M,A=M+1,N=M+2;s=uo(this,m,e,n,c,h,u,w,A,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let b=p,y=p+1,M=p+2;s=uo(this,o,e,n,c,h,u,b,y,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Wp(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,hs),i.getVertexPosition(l,us),i.getVertexPosition(c,fs);let h=Wp(i,e,t,n,hs,us,fs,co);if(h){s&&(oo.fromBufferAttribute(s,a),ao.fromBufferAttribute(s,l),lo.fromBufferAttribute(s,c),h.uv=Ni.getInterpolation(co,hs,us,fs,oo,ao,lo,new ye)),r&&(oo.fromBufferAttribute(r,a),ao.fromBufferAttribute(r,l),lo.fromBufferAttribute(r,c),h.uv1=Ni.getInterpolation(co,hs,us,fs,oo,ao,lo,new ye),h.uv2=h.uv1),o&&(su.fromBufferAttribute(o,a),ru.fromBufferAttribute(o,l),ou.fromBufferAttribute(o,c),h.normal=Ni.getInterpolation(co,hs,us,fs,su,ru,ou,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Ni.getNormal(hs,us,fs,u.normal),h.face=u}return h}var Xe=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(x,p,m,b,y,M,E,w,A,N,v){let _=M/A,R=E/N,I=M/2,Y=E/2,L=w/2,D=A+1,V=N+1,j=0,q=0,$=new B;for(let X=0;X<V;X++){let G=X*R-Y;for(let te=0;te<D;te++){let Z=te*_-I;$[x]=Z*b,$[p]=G*y,$[m]=L,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[m]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(te/A),u.push(1-X/N),j+=1}}for(let X=0;X<N;X++)for(let G=0;G<A;G++){let te=f+G+D*X,Z=f+G+D*(X+1),F=f+(G+1)+D*(X+1),le=f+(G+1)+D*X;l.push(te,Z,le),l.push(Z,F,le),q+=6}a.addGroup(d,q,v),d+=q,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){return i.getRenderTarget()===null?i.outputColorSpace:_t.workingColorSpace}var Yp={clone:Ls,merge:on},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ho=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qt=class extends Ho{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,Tl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ds,ps,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ds,ps,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends bn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Fi?ut:_n),this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:bi});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===br&&(t.minFilter=yn),new Tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sl=new B,Kp=new B,Jp=new ht,ei=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jp.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new Ti,fo=new B,vr=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],b=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,p-d,M-m).normalize(),n[1].setComponents(l+r,f+c,p+d,M+m).normalize(),n[2].setComponents(l+o,f+h,p+g,M+b).normalize(),n[3].setComponents(l-o,f-h,p-g,M-b).normalize(),n[4].setComponents(l-a,f-u,p-x,M-y).normalize(),t===ni)n[5].setComponents(l+a,f+u,p+x,M+y).normalize();else if(t===Lo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fo.x=s.normal.x>0?e.max.x:e.min.x,fo.y=s.normal.y>0?e.max.y:e.min.y,fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ef(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $p(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Ot=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let b=m*f-o;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-b,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let y=b+c*m,M=b+c*(m+1),E=b+1+c*(m+1),w=b+1+c*m;d.push(y,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`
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
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,j0=`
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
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
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:jp,alphahash_pars_fragment:Qp,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:b0,common:M0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:S0,displacementmap_pars_vertex:w0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:E0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:X0,envmap_vertex:N0,fog_vertex:k0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_fragment:B0,lightmap_pars_fragment:H0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:V0,lights_pars_begin:W0,lights_toon_fragment:Y0,lights_toon_pars_fragment:q0,lights_phong_fragment:Z0,lights_phong_pars_fragment:K0,lights_physical_fragment:J0,lights_physical_pars_fragment:$0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:ym,normal_vertex:_m,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:wm,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Em,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:km,shadowmask_pars_fragment:Um,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:zm,skinnormal_vertex:Bm,specularmap_fragment:Hm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:Ym,uv_pars_fragment:qm,uv_pars_vertex:Zm,uv_vertex:Km,worldpos_vertex:Jm,background_vert:$m,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:yg,meshphong_vert:_g,meshphong_frag:bg,meshphysical_vert:Mg,meshphysical_frag:vg,meshtoon_vert:Sg,meshtoon_frag:wg,points_vert:Tg,points_frag:Ag,shadow_vert:Eg,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},Le={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},On={basic:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:on([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:on([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ve(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:on([Le.points,Le.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:on([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:on([Le.common,Le.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:on([Le.sprite,Le.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:on([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:on([Le.lights,Le.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};On.physical={uniforms:on([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var po={r:0,b:0,g:0};function Ig(i,e,t,n,s,r,o){let a=new Ve(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let b=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===oa)?(h===void 0&&(h=new He(new Xe(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Ls(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=_t.getTransfer(y.colorSpace)!==Tt,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new He(new Ot(2,2),new ai({name:"BackgroundMaterial",uniforms:Ls(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(po,Qu(i)),n.buffers.color.setClear(po.r,po.g,po.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Lg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(L,D,V,j,q){let $=!1;if(o){let X=x(j,V,D);c!==X&&(c=X,d(c.object)),$=m(L,j,V,q),$&&b(L,j,V,q)}else{let X=D.wireframe===!0;(c.geometry!==j.id||c.program!==V.id||c.wireframe!==X)&&(c.geometry=j.id,c.program=V.id,c.wireframe=X,$=!0)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,N(L,D,V,j),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,D,V){let j=V.wireframe===!0,q=a[L.id];q===void 0&&(q={},a[L.id]=q);let $=q[D.id];$===void 0&&($={},q[D.id]=$);let X=$[j];return X===void 0&&(X=p(f()),$[j]=X),X}function p(L){let D=[],V=[],j=[];for(let q=0;q<s;q++)D[q]=0,V[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:j,object:L,attributes:{},index:null}}function m(L,D,V,j){let q=c.attributes,$=D.attributes,X=0,G=V.getAttributes();for(let te in G)if(G[te].location>=0){let F=q[te],le=$[te];if(le===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),F===void 0||F.attribute!==le||le&&F.data!==le.data)return!0;X++}return c.attributesNum!==X||c.index!==j}function b(L,D,V,j){let q={},$=D.attributes,X=0,G=V.getAttributes();for(let te in G)if(G[te].location>=0){let F=$[te];F===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let le={};le.attribute=F,F&&F.data&&(le.data=F.data),q[te]=le,X++}c.attributes=q,c.attributesNum=X,c.index=j}function y(){let L=c.newAttributes;for(let D=0,V=L.length;D<V;D++)L[D]=0}function M(L){E(L,0)}function E(L,D){let V=c.newAttributes,j=c.enabledAttributes,q=c.attributeDivisors;V[L]=1,j[L]===0&&(i.enableVertexAttribArray(L),j[L]=1),q[L]!==D&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,D),q[L]=D)}function w(){let L=c.newAttributes,D=c.enabledAttributes;for(let V=0,j=D.length;V<j;V++)D[V]!==L[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function A(L,D,V,j,q,$,X){X===!0?i.vertexAttribIPointer(L,D,V,q,$):i.vertexAttribPointer(L,D,V,j,q,$)}function N(L,D,V,j){if(n.isWebGL2===!1&&(L.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let q=j.attributes,$=V.getAttributes(),X=D.defaultAttributeValues;for(let G in $){let te=$[G];if(te.location>=0){let Z=q[G];if(Z===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let F=Z.normalized,le=Z.itemSize,ge=t.get(Z);if(ge===void 0)continue;let oe=ge.buffer,Me=ge.type,Se=ge.bytesPerElement,Te=n.isWebGL2===!0&&(Me===i.INT||Me===i.UNSIGNED_INT||Z.gpuType===Gu);if(Z.isInterleavedBufferAttribute){let Ze=Z.data,U=Ze.stride,_e=Z.offset;if(Ze.isInstancedInterleavedBuffer){for(let Q=0;Q<te.locationSize;Q++)E(te.location+Q,Ze.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let Q=0;Q<te.locationSize;Q++)M(te.location+Q);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Q=0;Q<te.locationSize;Q++)A(te.location+Q,le/te.locationSize,Me,F,U*Se,(_e+le/te.locationSize*Q)*Se,Te)}else{if(Z.isInstancedBufferAttribute){for(let Ze=0;Ze<te.locationSize;Ze++)E(te.location+Ze,Z.meshPerAttribute);L.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ze=0;Ze<te.locationSize;Ze++)M(te.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ze=0;Ze<te.locationSize;Ze++)A(te.location+Ze,le/te.locationSize,Me,F,le*Se,le/te.locationSize*Ze*Se,Te)}}else if(X!==void 0){let F=X[G];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(te.location,F);break;case 3:i.vertexAttrib3fv(te.location,F);break;case 4:i.vertexAttrib4fv(te.location,F);break;default:i.vertexAttrib1fv(te.location,F)}}}}w()}function v(){I();for(let L in a){let D=a[L];for(let V in D){let j=D[V];for(let q in j)g(j[q].object),delete j[q];delete D[V]}delete a[L]}}function _(L){if(a[L.id]===void 0)return;let D=a[L.id];for(let V in D){let j=D[V];for(let q in j)g(j[q].object),delete j[q];delete D[V]}delete a[L.id]}function R(L){for(let D in a){let V=a[D];if(V[L.id]===void 0)continue;let j=V[L.id];for(let q in j)g(j[q].object),delete j[q];delete V[L.id]}}function I(){Y(),h=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:I,resetDefaultState:Y,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:M,disableUnusedAttributes:w}}function Dg(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null)return;d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Ng(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=o||e.has("OES_texture_float"),E=y&&M,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:w}}function kg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,y=b*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,d);for(let E=0;E!==y;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Ug(i){let e=new WeakMap;function t(o,a){return a===_r?o.mapping=Rs:a===xl&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_r||a===xl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vo=class extends Ho{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,au=[.125,.215,.35,.446,.526,.582],vs=20,rl=new Vo,lu=new Ve,ol=null,al=0,ll=0,Li=(1+Math.sqrt(5))/2,ms=1/Li,cu=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Li,ms),new B(0,Li,-ms),new B(ms,0,Li),new B(-ms,0,Li),new B(Li,ms,0),new B(-Li,ms,0)],Wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,ll),e.scissorTest=!1,mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Mr,format:In,colorSpace:si,depthBuffer:!1},s=hu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Og(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,n,s){let a=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(lu),h.toneMapping=Mi,h.autoClear=!1;let d=new dt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new He(new Xe,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(lu),x=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;mo(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rs||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,rl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cu[(s-1)%cu.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,u=new He(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):vs;p>vs;let m=[],b=0;for(let A=0;A<vs;++A){let N=A/x,v=Math.exp(-N*N/2);m.push(v),A===0?b+=v:A<p&&(b+=2*v)}for(let A=0;A<m.length;A++)m[A]=m[A]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[s],E=3*M*(s>y-Ms?s-y+Ms:0),w=4*(this._cubeSize-M);mo(t,E,w,3*M,2*M),l.setRenderTarget(t),l.render(u,rl)}};function Fg(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ms?l=au[o-i+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,b=new Float32Array(x*g*d),y=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,N=w>2?0:-1,v=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];b.set(v,x*g*w),y.set(f,p*g*w);let _=[w,w,w,w,w,w];M.set(_,m*g*w)}let E=new mt;E.setAttribute("position",new st(b,x)),E.setAttribute("uv",new st(y,p)),E.setAttribute("faceIndex",new st(M,m)),e.push(E),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hu(i,e,t){let n=new ri(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Og(i,e,t){let n=new Float32Array(vs),s=new B(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function uu(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function fu(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function zg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_r||l===xl,h=l===Rs||l===Cs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Wo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Wo(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function Hg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let y=0,M=b.length;y<M;y+=3){let E=b[y+0],w=b[y+1],A=b[y+2];f.push(E,w,w,A,A,E)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let E=y+0,w=y+1,A=y+2;f.push(E,w,w,A,A,E)}}else return;let p=new($u(f)?Bo:zo)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gg(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null)return;p[m](r,g,a,d*l,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let m=0;for(let b=0;b<x;b++)m+=g[b];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,e){return i[0]-e[0]}function Xg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Yg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let b=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],N=0;b===!0&&(N=1),y===!0&&(N=2),M===!0&&(N=3);let v=h.attributes.position.count*N,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*_*4*g),I=new Uo(R,v,_,g);I.type=_i,I.needsUpdate=!0;let Y=N*4;for(let D=0;D<g;D++){let V=E[D],j=w[D],q=A[D],$=v*_*4*D;for(let X=0;X<V.count;X++){let G=X*Y;b===!0&&(o.fromBufferAttribute(V,X),R[$+G+0]=o.x,R[$+G+1]=o.y,R[$+G+2]=o.z,R[$+G+3]=0),y===!0&&(o.fromBufferAttribute(j,X),R[$+G+4]=o.x,R[$+G+5]=o.y,R[$+G+6]=o.z,R[$+G+7]=0),M===!0&&(o.fromBufferAttribute(q,X),R[$+G+8]=o.x,R[$+G+9]=o.y,R[$+G+10]=o.z,R[$+G+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:I,size:new ye(v,_)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(Xg);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Wg);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let M=a[y],E=M[0],w=M[1];E!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+y)!==x[E]&&h.setAttribute("morphTarget"+y,x[E]),p&&h.getAttribute("morphNormal"+y)!==p[E]&&h.setAttribute("morphNormal"+y,p[E]),s[y]=w,m+=w):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let b=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function qg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xo=class extends bn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ui,h!==Ui&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=yi),n===void 0&&h===Ps&&(n=ki),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tf=new bn,nf=new Xo(1,1);nf.compareFunction=Ju;var sf=new Uo,rf=new wl,of=new Go,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function la(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),qt(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),qt(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),qt(t,n)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function r1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?nf:tf;t.setTexture2D(e||r,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rf,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||of,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sf,s)}function d1(i){switch(i){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return $g;case 35674:return jg;case 35675:return Qg;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function x1(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function y1(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _1(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b1(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function v1(i,e){i.uniform2iv(this.addr,e)}function S1(i,e){i.uniform3iv(this.addr,e)}function w1(i,e){i.uniform4iv(this.addr,e)}function T1(i,e){i.uniform1uiv(this.addr,e)}function A1(i,e){i.uniform2uiv(this.addr,e)}function E1(i,e){i.uniform3uiv(this.addr,e)}function R1(i,e){i.uniform4uiv(this.addr,e)}function C1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||tf,r[o])}function P1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rf,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||of,r[o])}function L1(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sf,r[o])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return y1;case 35675:return _1;case 35676:return b1;case 5124:case 35670:return M1;case 35667:case 35671:return v1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function N1(i,e,t){let n=i.name,s=n.length;for(cl.lastIndex=0;;){let r=cl.exec(n),o=cl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yu(t,c===void 0?new El(a,i,e):new Rl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cl(a),yu(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k1=37297,U1=0;function F1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function O1(i){let e=_t.getPrimaries(_t.workingColorSpace),t=_t.getPrimaries(i),n;switch(e===t?n="":e===Io&&t===Po?n="LinearDisplayP3ToLinearSRGB":e===Po&&t===Io&&(n="LinearSRGBToLinearDisplayP3"),i){case si:case aa:return[n,"LinearTransferOETF"];case ut:case uc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function bu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F1(i.getShaderSource(e),o)}else return s}function z1(i,e){let t=O1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B1(i,e){let t;switch(e){case rp:t="Linear";break;case op:t="Reinhard";break;case ap:t="OptimizedCineon";break;case Lr:t="ACESFilmic";break;case cp:t="AgX";break;case lp:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function H1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ss).join(`
`)}function V1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ss(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(X1,q1)}var Y1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function q1(i,e){let t=lt[e];if(t===void 0){let n=Y1.get(e);if(n!==void 0)t=lt[n];else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}var Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(Z1,K1)}function K1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function $1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function Q1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case sp:e="ENVMAP_BLENDING_ADD";break}return e}function ex(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J1(t),c=$1(t),h=j1(t),u=Q1(t),f=ex(t),d=t.isWebGL2?"":H1(t),g=G1(t),x=V1(r),p=s.createProgram(),m,b,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),m.length>0&&(m+=`
`),b=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),b.length>0&&(b+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),b=[d,wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Mi?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,z1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Pl(o),o=Mu(o,t),o=vu(o,t),a=Pl(a),a=Mu(a,t),a=vu(a,t),o=Su(o),a=Su(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=y+m+o,E=y+b+a,w=_u(s,s.VERTEX_SHADER,M),A=_u(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function N(I){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(w).trim(),D=s.getShaderInfoLog(A).trim(),V=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,A);else{let q=bu(s,w,"vertex"),$=bu(s,A,"fragment")}else Y!==""||(L===""||D==="")&&(j=!1);j&&(I.diagnostics={runnable:V,programLog:Y,vertexShader:{log:L,prefix:m},fragmentShader:{log:D,prefix:b}})}s.deleteShader(w),s.deleteShader(A),v=new Es(s,p),_=W1(s,p)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let _;this.getAttributes=function(){return _===void 0&&N(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,k1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}var nx=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=nx++,this.code=e,this.usedTimes=0}};function ix(i,e,t,n,s,r,o){let a=new Oo,l=new Il,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,_,R,I,Y){let L=I.fog,D=Y.geometry,V=v.isMeshStandardMaterial?I.environment:null,j=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),q=j&&j.mapping===oa?j.image.height:null,$=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),v.precision);let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=X!==void 0?X.length:0,te=0;D.morphAttributes.position!==void 0&&(te=1),D.morphAttributes.normal!==void 0&&(te=2),D.morphAttributes.color!==void 0&&(te=3);let Z,F,le,ge;if($){let Bt=On[$];Z=Bt.vertexShader,F=Bt.fragmentShader}else Z=v.vertexShader,F=v.fragmentShader,l.update(v),le=l.getVertexShaderID(v),ge=l.getFragmentShaderID(v);let oe=i.getRenderTarget(),Me=Y.isInstancedMesh===!0,Se=Y.isBatchedMesh===!0,Te=!!v.map,Ze=!!v.matcap,U=!!j,_e=!!v.aoMap,Q=!!v.lightMap,de=!!v.bumpMap,ce=!!v.normalMap,Ne=!!v.displacementMap,Ce=!!v.emissiveMap,C=!!v.metalnessMap,S=!!v.roughnessMap,T=v.anisotropy>0,O=v.clearcoat>0,K=v.iridescence>0,z=v.sheen>0,xe=v.transmission>0,me=T&&!!v.anisotropyMap,we=O&&!!v.clearcoatMap,Fe=O&&!!v.clearcoatNormalMap,Oe=O&&!!v.clearcoatRoughnessMap,he=K&&!!v.iridescenceMap,Ie=K&&!!v.iridescenceThicknessMap,ee=z&&!!v.sheenColorMap,Ge=z&&!!v.sheenRoughnessMap,fe=!!v.specularMap,Pe=!!v.specularColorMap,Be=!!v.specularIntensityMap,$e=xe&&!!v.transmissionMap,Ye=xe&&!!v.thicknessMap,Ue=!!v.gradientMap,ve=!!v.alphaMap,H=v.alphaTest>0,Ae=!!v.alphaHash,Re=!!v.extensions,We=!!D.attributes.uv1,ze=!!D.attributes.uv2,at=!!D.attributes.uv3,ft=Mi;return v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ft=i.toneMapping),{isWebGL2:h,shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:F,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Se,instancing:Me,instancingColor:Me&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:si,map:Te,matcap:Ze,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:q,aoMap:_e,lightMap:Q,bumpMap:de,normalMap:ce,displacementMap:f&&Ne,emissiveMap:Ce,normalMapObjectSpace:ce&&v.normalMapType===Mp,normalMapTangentSpace:ce&&v.normalMapType===hc,metalnessMap:C,roughnessMap:S,anisotropy:T,anisotropyMap:me,clearcoat:O,clearcoatMap:we,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Oe,iridescence:K,iridescenceMap:he,iridescenceThicknessMap:Ie,sheen:z,sheenColorMap:ee,sheenRoughnessMap:Ge,specularMap:fe,specularColorMap:Pe,specularIntensityMap:Be,transmission:xe,transmissionMap:$e,thicknessMap:Ye,gradientMap:Ue,opaque:v.transparent===!1&&v.blending===Ts,alphaMap:ve,alphaTest:H,alphaHash:Ae,combine:v.combine,mapUv:Te&&x(v.map.channel),aoMapUv:_e&&x(v.aoMap.channel),lightMapUv:Q&&x(v.lightMap.channel),bumpMapUv:de&&x(v.bumpMap.channel),normalMapUv:ce&&x(v.normalMap.channel),displacementMapUv:Ne&&x(v.displacementMap.channel),emissiveMapUv:Ce&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:S&&x(v.roughnessMap.channel),anisotropyMapUv:me&&x(v.anisotropyMap.channel),clearcoatMapUv:we&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(v.sheenRoughnessMap.channel),specularMapUv:fe&&x(v.specularMap.channel),specularColorMapUv:Pe&&x(v.specularColorMap.channel),specularIntensityMapUv:Be&&x(v.specularIntensityMap.channel),transmissionMapUv:$e&&x(v.transmissionMap.channel),thicknessMapUv:Ye&&x(v.thicknessMap.channel),alphaMapUv:ve&&x(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ce||T),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:We,vertexUv2s:ze,vertexUv3s:at,pointsUvs:Y.isPoints===!0&&!!D.attributes.uv&&(Te||ve),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Re&&v.extensions.derivatives===!0,extensionFragDepth:Re&&v.extensions.fragDepth===!0,extensionDrawBuffers:Re&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(b(_,v),y(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){a.disableAll(),_.isWebGL2&&a.enable(0),_.supportsVertexTextures&&a.enable(1),_.instancing&&a.enable(2),_.instancingColor&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.skinning&&a.enable(4),_.morphTargets&&a.enable(5),_.morphNormals&&a.enable(6),_.morphColors&&a.enable(7),_.premultipliedAlpha&&a.enable(8),_.shadowMapEnabled&&a.enable(9),_.useLegacyLights&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let _=g[v.type],R;if(_){let I=On[_];R=Yp.clone(I.uniforms)}else R=v.uniforms;return R}function E(v,_){let R;for(let I=0,Y=c.length;I<Y;I++){let L=c[I];if(L.cacheKey===_){R=L,++R.usedTimes;break}}return R===void 0&&(R=new tx(i,_,v,r),c.push(R)),R}function w(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),v.destroy()}}function A(v){l.remove(v)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:N}}function sx(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||rx),n.length>1&&n.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ox(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Au,i.set(n,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ve};break;case"SpotLight":t={position:new B,direction:new B,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cx=0;function hx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ux(i,e){let t=new ax,n=lx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new gt,a=new gt;function l(h,u){let f=0,d=0,g=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let x=0,p=0,m=0,b=0,y=0,M=0,E=0,w=0,A=0,N=0,v=0;h.sort(hx);let _=u===!0?Math.PI:1;for(let I=0,Y=h.length;I<Y;I++){let L=h[I],D=L.color,V=L.intensity,j=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=D.r*V*_,d+=D.g*V*_,g+=D.b*V*_;else if(L.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(L.sh.coefficients[$],V);v++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*_),L.castShadow){let X=L.shadow,G=n.get(L);G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,s.directionalShadow[x]=G,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=L.shadow.matrix,M++}s.directional[x]=$,x++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(D).multiplyScalar(V*_),$.distance=j,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,s.spot[m]=$;let X=L.shadow;if(L.map&&(s.spotLightMap[A]=L.map,A++,X.updateMatrices(L),L.castShadow&&N++),s.spotLightMatrix[m]=X.matrix,L.castShadow){let G=n.get(L);G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,s.spotShadow[m]=G,s.spotShadowMap[m]=q,w++}m++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(D).multiplyScalar(V),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),s.rectArea[b]=$,b++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*_),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,G=n.get(L);G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,s.pointShadow[p]=G,s.pointShadowMap[p]=q,s.pointShadowMatrix[p]=L.shadow.matrix,E++}s.point[p]=$,p++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(V*_),$.groundColor.copy(L.groundColor).multiplyScalar(V*_),s.hemi[y]=$,y++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let R=s.hash;(R.directionalLength!==x||R.pointLength!==p||R.spotLength!==m||R.rectAreaLength!==b||R.hemiLength!==y||R.numDirectionalShadows!==M||R.numPointShadows!==E||R.numSpotShadows!==w||R.numSpotMaps!==A||R.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=b,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=w+A-N,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=v,R.directionalLength=x,R.pointLength=p,R.spotLength=m,R.rectAreaLength=b,R.hemiLength=y,R.numDirectionalShadows=M,R.numPointShadows=E,R.numSpotShadows=w,R.numSpotMaps=A,R.numLightProbes=v,s.version=cx++)}function c(h,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let b=0,y=h.length;b<y;b++){let M=h[b];if(M.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=s.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=s.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Eu(i,e){let t=new ux(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fx(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Eu(i,e),t.set(r,[l])):o>=a.length?(l=new Eu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Dl=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(i,e,t){let n=new vr,s=new ye,r=new ye,o=new $t,a=new Dl({depthPacking:bp}),l=new Nl,c={},h=t.maxTextureSize,u={[Si]:sn,[sn]:Si,[Ut]:Ut},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:dx,fragmentShader:px}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let m=this.type;this.render=function(w,A,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(bi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let Y=m!==Qn&&this.type===Qn,L=m===Qn&&this.type!==Qn;for(let D=0,V=w.length;D<V;D++){let j=w[D],q=j.shadow;if(q===void 0||q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let $=q.getFrameExtents();if(s.multiply($),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,q.mapSize.y=r.y)),q.map===null||Y===!0||L===!0){let G=this.type!==Qn?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new ri(s.x,s.y,G),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let X=q.getViewportCount();for(let G=0;G<X;G++){let te=q.getViewport(G);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),I.viewport(o),q.updateMatrices(j,G),n=q.getFrustum(),M(A,N,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Qn&&b(q,N),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,_,R)};function b(w,A){let N=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,N,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,N,d,x,null)}function y(w,A,N,v){let _=null,R=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=N.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=_.uuid,Y=A.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let D=L[Y];D===void 0&&(D=_.clone(),L[Y]=D,A.addEventListener("dispose",E)),_=D}if(_.visible=A.visible,_.wireframe=A.wireframe,v===Qn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=i.properties.get(_);I.light=N}return _}function M(w,A,N,v,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let Y=e.update(w),L=w.material;if(Array.isArray(L)){let D=Y.groups;for(let V=0,j=D.length;V<j;V++){let q=D[V],$=L[q.materialIndex];if($&&$.visible){let X=y(w,$,v,_);w.onBeforeShadow(i,w,A,N,Y,X,q),i.renderBufferDirect(N,null,Y,X,w,q),w.onAfterShadow(i,w,A,N,Y,X,q)}}}else if(L.visible){let D=y(w,L,v,_);w.onBeforeShadow(i,w,A,N,Y,D,null),i.renderBufferDirect(N,null,Y,D,w,null),w.onAfterShadow(i,w,A,N,Y,D,null)}}let I=w.children;for(let Y=0,L=I.length;Y<L;Y++)M(I[Y],A,N,v,_)}function E(w){w.target.removeEventListener("dispose",E);for(let N in c){let v=c[N],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}function gx(i,e,t){let n=t.isWebGL2;function s(){let H=!1,Ae=new $t,Re=null,We=new $t(0,0,0,0);return{setMask:function(ze){Re!==ze&&!H&&(i.colorMask(ze,ze,ze,ze),Re=ze)},setLocked:function(ze){H=ze},setClear:function(ze,at,ft,Lt,Bt){Bt===!0&&(ze*=Lt,at*=Lt,ft*=Lt),Ae.set(ze,at,ft,Lt),We.equals(Ae)===!1&&(i.clearColor(ze,at,ft,Lt),We.copy(Ae))},reset:function(){H=!1,Re=null,We.set(-1,0,0,0)}}}function r(){let H=!1,Ae=null,Re=null,We=null;return{setTest:function(ze){ze?Se(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ze){Ae!==ze&&!H&&(i.depthMask(ze),Ae=ze)},setFunc:function(ze){if(Re!==ze){switch(ze){case Jd:i.depthFunc(i.NEVER);break;case $d:i.depthFunc(i.ALWAYS);break;case jd:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case Qd:i.depthFunc(i.EQUAL);break;case ep:i.depthFunc(i.GEQUAL);break;case tp:i.depthFunc(i.GREATER);break;case np:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ze}},setLocked:function(ze){H=ze},setClear:function(ze){We!==ze&&(i.clearDepth(ze),We=ze)},reset:function(){H=!1,Ae=null,Re=null,We=null}}}function o(){let H=!1,Ae=null,Re=null,We=null,ze=null,at=null,ft=null,Lt=null,Bt=null;return{setTest:function(Qe){H||(Qe?Se(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Qe){Ae!==Qe&&!H&&(i.stencilMask(Qe),Ae=Qe)},setFunc:function(Qe,Dt,Wt){(Re!==Qe||We!==Dt||ze!==Wt)&&(i.stencilFunc(Qe,Dt,Wt),Re=Qe,We=Dt,ze=Wt)},setOp:function(Qe,Dt,Wt){(at!==Qe||ft!==Dt||Lt!==Wt)&&(i.stencilOp(Qe,Dt,Wt),at=Qe,ft=Dt,Lt=Wt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){Bt!==Qe&&(i.clearStencil(Qe),Bt=Qe)},reset:function(){H=!1,Ae=null,Re=null,We=null,ze=null,at=null,ft=null,Lt=null,Bt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,b=null,y=null,M=null,E=null,w=null,A=null,N=null,v=new Ve(0,0,0),_=0,R=!1,I=null,Y=null,L=null,D=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=$>=2);let G=null,te={},Z=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),le=new $t().fromArray(Z),ge=new $t().fromArray(F);function oe(H,Ae,Re,We){let ze=new Uint8Array(4),at=i.createTexture();i.bindTexture(H,at),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<Re;ft++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ae,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Ae+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return at}let Me={};Me[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Me[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Se(i.DEPTH_TEST),l.setFunc(Ao),Ce(!1),C(lh),Se(i.CULL_FACE),ce(bi);function Se(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Te(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Ze(H,Ae){return d[H]!==Ae?(i.bindFramebuffer(H,Ae),d[H]=Ae,n&&(H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ae),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ae)),!0):!1}function U(H,Ae){let Re=x,We=!1;if(H)if(Re=g.get(Ae),Re===void 0&&(Re=[],g.set(Ae,Re)),H.isWebGLMultipleRenderTargets){let ze=H.texture;if(Re.length!==ze.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let at=0,ft=ze.length;at<ft;at++)Re[at]=i.COLOR_ATTACHMENT0+at;Re.length=ze.length,We=!0}}else Re[0]!==i.COLOR_ATTACHMENT0&&(Re[0]=i.COLOR_ATTACHMENT0,We=!0);else Re[0]!==i.BACK&&(Re[0]=i.BACK,We=!0);We&&(t.isWebGL2?i.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function _e(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let Q={[Di]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};if(n)Q[uh]=i.MIN,Q[fh]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(Q[uh]=H.MIN_EXT,Q[fh]=H.MAX_EXT)}let de={[Fd]:i.ZERO,[Od]:i.ONE,[zd]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Kd]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(H,Ae,Re,We,ze,at,ft,Lt,Bt,Qe){if(H===bi){m===!0&&(Te(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),H!==Nd){if(H!==b||Qe!==R){if((y!==Di||w!==Di)&&(i.blendEquation(i.FUNC_ADD),y=Di,w=Di),Qe)switch(H){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(H){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}M=null,E=null,A=null,N=null,v.set(0,0,0),_=0,b=H,R=Qe}return}ze=ze||Ae,at=at||Re,ft=ft||We,(Ae!==y||ze!==w)&&(i.blendEquationSeparate(Q[Ae],Q[ze]),y=Ae,w=ze),(Re!==M||We!==E||at!==A||ft!==N)&&(i.blendFuncSeparate(de[Re],de[We],de[at],de[ft]),M=Re,E=We,A=at,N=ft),(Lt.equals(v)===!1||Bt!==_)&&(i.blendColor(Lt.r,Lt.g,Lt.b,Bt),v.copy(Lt),_=Bt),b=H,R=!1}function Ne(H,Ae){H.side===Ut?Te(i.CULL_FACE):Se(i.CULL_FACE);let Re=H.side===sn;Ae&&(Re=!Re),Ce(Re),H.blending===Ts&&H.transparent===!1?ce(bi):ce(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let We=H.stencilWrite;c.setTest(We),We&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),T(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function C(H){H!==Ld?(Se(i.CULL_FACE),H!==Y&&(H===lh?i.cullFace(i.BACK):H===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),Y=H}function S(H){H!==L&&(q&&i.lineWidth(H),L=H)}function T(H,Ae,Re){H?(Se(i.POLYGON_OFFSET_FILL),(D!==Ae||V!==Re)&&(i.polygonOffset(Ae,Re),D=Ae,V=Re)):Te(i.POLYGON_OFFSET_FILL)}function O(H){H?Se(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function K(H){H===void 0&&(H=i.TEXTURE0+j-1),G!==H&&(i.activeTexture(H),G=H)}function z(H,Ae,Re){Re===void 0&&(G===null?Re=i.TEXTURE0+j-1:Re=G);let We=te[Re];We===void 0&&(We={type:void 0,texture:void 0},te[Re]=We),(We.type!==H||We.texture!==Ae)&&(G!==Re&&(i.activeTexture(Re),G=Re),i.bindTexture(H,Ae||Me[H]),We.type=H,We.texture=Ae)}function xe(){let H=te[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function Fe(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch{}}function Ge(){try{i.texStorage3D.apply(i,arguments)}catch{}}function fe(){try{i.texImage2D.apply(i,arguments)}catch{}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch{}}function Be(H){le.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),le.copy(H))}function $e(H){ge.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ge.copy(H))}function Ye(H,Ae){let Re=u.get(Ae);Re===void 0&&(Re=new WeakMap,u.set(Ae,Re));let We=Re.get(H);We===void 0&&(We=i.getUniformBlockIndex(Ae,H.name),Re.set(H,We))}function Ue(H,Ae){let We=u.get(Ae).get(H);h.get(Ae)!==We&&(i.uniformBlockBinding(Ae,We,H.__bindingPointIndex),h.set(Ae,We))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},G=null,te={},d={},g=new WeakMap,x=[],p=null,m=!1,b=null,y=null,M=null,E=null,w=null,A=null,N=null,v=new Ve(0,0,0),_=0,R=!1,I=null,Y=null,L=null,D=null,V=null,le.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Se,disable:Te,bindFramebuffer:Ze,drawBuffers:U,useProgram:_e,setBlending:ce,setMaterial:Ne,setFlipSided:Ce,setCullFace:C,setLineWidth:S,setPolygonOffset:T,setScissorTest:O,activeTexture:K,bindTexture:z,unbindTexture:xe,compressedTexImage2D:me,compressedTexImage3D:we,texImage2D:fe,texImage3D:Pe,updateUBOMapping:Ye,uniformBlockBinding:Ue,texStorage2D:ee,texStorage3D:Ge,texSubImage2D:Fe,texSubImage3D:Oe,compressedTexSubImage2D:he,compressedTexSubImage3D:Ie,scissor:Be,viewport:$e,reset:ve}}function xx(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):Do("canvas")}function x(C,S,T,O){let K=1;if((C.width>O||C.height>O)&&(K=O/Math.max(C.width,C.height)),K<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let z=S?vl:Math.floor,xe=z(K*C.width),me=z(K*C.height);u===void 0&&(u=g(xe,me));let we=T?g(xe,me):u;return we.width=xe,we.height=me,we.getContext("2d").drawImage(C,0,0,xe,me),we}else return"data"in C,C;return C}function p(C){return Wh(C.width)&&Wh(C.height)}function m(C){return a?!1:C.wrapS!==ln||C.wrapT!==ln||C.minFilter!==an&&C.minFilter!==yn}function b(C,S){return C.generateMipmaps&&S&&C.minFilter!==an&&C.minFilter!==yn}function y(C){i.generateMipmap(C)}function M(C,S,T,O,K=!1){if(a===!1)return S;if(C!==null&&i[C]!==void 0)return i[C];let z=S;if(S===i.RED&&(T===i.FLOAT&&(z=i.R32F),T===i.HALF_FLOAT&&(z=i.R16F),T===i.UNSIGNED_BYTE&&(z=i.R8)),S===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(z=i.R8UI),T===i.UNSIGNED_SHORT&&(z=i.R16UI),T===i.UNSIGNED_INT&&(z=i.R32UI),T===i.BYTE&&(z=i.R8I),T===i.SHORT&&(z=i.R16I),T===i.INT&&(z=i.R32I)),S===i.RG&&(T===i.FLOAT&&(z=i.RG32F),T===i.HALF_FLOAT&&(z=i.RG16F),T===i.UNSIGNED_BYTE&&(z=i.RG8)),S===i.RGBA){let xe=K?Co:_t.getTransfer(O);T===i.FLOAT&&(z=i.RGBA32F),T===i.HALF_FLOAT&&(z=i.RGBA16F),T===i.UNSIGNED_BYTE&&(z=xe===Tt?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function E(C,S,T){return b(C,T)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){return C===an||C===dh||C===Da?i.NEAREST:i.LINEAR}function A(C){let S=C.target;S.removeEventListener("dispose",A),v(S),S.isVideoTexture&&h.delete(S)}function N(C){let S=C.target;S.removeEventListener("dispose",N),R(S)}function v(C){let S=n.get(C);if(S.__webglInit===void 0)return;let T=C.source,O=f.get(T);if(O){let K=O[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&_(C),Object.keys(O).length===0&&f.delete(T)}n.remove(C)}function _(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let T=C.source,O=f.get(T);delete O[S.__cacheKey],o.memory.textures--}function R(C){let S=C.texture,T=n.get(C),O=n.get(S);if(O.__webglTexture!==void 0&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let z=0;z<T.__webglFramebuffer[K].length;z++)i.deleteFramebuffer(T.__webglFramebuffer[K][z]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let K=0,z=S.length;K<z;K++){let xe=n.get(S[K]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(S[K])}n.remove(S),n.remove(C)}let I=0;function Y(){I=0}function L(){let C=I;return C>=s.maxTextures,I+=1,C}function D(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){let T=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.version>0&&T.__version!==C.version){let O=C.image;if(O!==null){if(O.complete!==!1){le(T,C,S);return}}}t.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+S)}function j(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){le(T,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+S)}function q(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){le(T,C,S);return}t.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+S)}function $(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){ge(T,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+S)}let X={[zn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},G={[an]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[hp]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},te={[vp]:i.NEVER,[Rp]:i.ALWAYS,[Sp]:i.LESS,[Ju]:i.LEQUAL,[wp]:i.EQUAL,[Ep]:i.GEQUAL,[Tp]:i.GREATER,[Ap]:i.NOTEQUAL};function Z(C,S,T){if(T?(i.texParameteri(C,i.TEXTURE_WRAP_S,X[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,X[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,X[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,G[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,G[S.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),S.wrapS!==ln||S.wrapT,i.texParameteri(C,i.TEXTURE_MAG_FILTER,w(S.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==an&&S.minFilter),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===an||S.minFilter!==Da&&S.minFilter!==br||S.type===_i&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Mr&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function F(C,S){let T=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));let O=S.source,K=f.get(O);K===void 0&&(K={},f.set(O,K));let z=D(S);if(z!==C.__cacheKey){K[z]===void 0&&(K[z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),K[z].usedTimes++;let xe=K[C.__cacheKey];xe!==void 0&&(K[C.__cacheKey].usedTimes--,xe.usedTimes===0&&_(S)),C.__cacheKey=z,C.__webglTexture=K[z].texture}return T}function le(C,S,T){let O=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(O=i.TEXTURE_3D);let K=F(C,S),z=S.source;t.bindTexture(O,C.__webglTexture,i.TEXTURE0+T);let xe=n.get(z);if(z.version!==xe.__version||K===!0){t.activeTexture(i.TEXTURE0+T);let me=_t.getPrimaries(_t.workingColorSpace),we=S.colorSpace===_n?null:_t.getPrimaries(S.colorSpace),Fe=S.colorSpace===_n||me===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Oe=m(S)&&p(S.image)===!1,he=x(S.image,Oe,!1,s.maxTextureSize);he=Ce(S,he);let Ie=p(he)||a,ee=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),fe=M(S.internalFormat,ee,Ge,S.colorSpace,S.isVideoTexture);Z(O,S,Ie);let Pe,Be=S.mipmaps,$e=a&&S.isVideoTexture!==!0&&fe!==Zu,Ye=xe.__version===void 0||K===!0,Ue=E(S,he,Ie);if(S.isDepthTexture)fe=i.DEPTH_COMPONENT,a?S.type===_i?fe=i.DEPTH_COMPONENT32F:S.type===yi?fe=i.DEPTH_COMPONENT24:S.type===ki?fe=i.DEPTH24_STENCIL8:fe=i.DEPTH_COMPONENT16:S.type,S.format===Ui&&fe===i.DEPTH_COMPONENT&&S.type!==cc&&S.type!==yi&&(S.type=yi,Ge=r.convert(S.type)),S.format===Ps&&fe===i.DEPTH_COMPONENT&&(fe=i.DEPTH_STENCIL,S.type!==ki&&(S.type=ki,Ge=r.convert(S.type))),Ye&&($e?t.texStorage2D(i.TEXTURE_2D,1,fe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,ee,Ge,null));else if(S.isDataTexture)if(Be.length>0&&Ie){$e&&Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,fe,Be[0].width,Be[0].height);for(let ve=0,H=Be.length;ve<H;ve++)Pe=Be[ve],$e?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Pe.width,Pe.height,ee,Ge,Pe.data):t.texImage2D(i.TEXTURE_2D,ve,fe,Pe.width,Pe.height,0,ee,Ge,Pe.data);S.generateMipmaps=!1}else $e?(Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,fe,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,ee,Ge,he.data)):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,ee,Ge,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$e&&Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,fe,Be[0].width,Be[0].height,he.depth);for(let ve=0,H=Be.length;ve<H;ve++)Pe=Be[ve],S.format!==In?ee!==null&&($e?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Pe.width,Pe.height,he.depth,ee,Pe.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,fe,Pe.width,Pe.height,he.depth,0,Pe.data,0,0)):$e?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Pe.width,Pe.height,he.depth,ee,Ge,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,fe,Pe.width,Pe.height,he.depth,0,ee,Ge,Pe.data)}else{$e&&Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,fe,Be[0].width,Be[0].height);for(let ve=0,H=Be.length;ve<H;ve++)Pe=Be[ve],S.format!==In?ee!==null&&($e?t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Pe.width,Pe.height,ee,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,fe,Pe.width,Pe.height,0,Pe.data)):$e?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Pe.width,Pe.height,ee,Ge,Pe.data):t.texImage2D(i.TEXTURE_2D,ve,fe,Pe.width,Pe.height,0,ee,Ge,Pe.data)}else if(S.isDataArrayTexture)$e?(Ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,fe,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ee,Ge,he.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,he.width,he.height,he.depth,0,ee,Ge,he.data);else if(S.isData3DTexture)$e?(Ye&&t.texStorage3D(i.TEXTURE_3D,Ue,fe,he.width,he.height,he.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ee,Ge,he.data)):t.texImage3D(i.TEXTURE_3D,0,fe,he.width,he.height,he.depth,0,ee,Ge,he.data);else if(S.isFramebufferTexture){if(Ye)if($e)t.texStorage2D(i.TEXTURE_2D,Ue,fe,he.width,he.height);else{let ve=he.width,H=he.height;for(let Ae=0;Ae<Ue;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,fe,ve,H,0,ee,Ge,null),ve>>=1,H>>=1}}else if(Be.length>0&&Ie){$e&&Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,fe,Be[0].width,Be[0].height);for(let ve=0,H=Be.length;ve<H;ve++)Pe=Be[ve],$e?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ee,Ge,Pe):t.texImage2D(i.TEXTURE_2D,ve,fe,ee,Ge,Pe);S.generateMipmaps=!1}else $e?(Ye&&t.texStorage2D(i.TEXTURE_2D,Ue,fe,he.width,he.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,Ge,he)):t.texImage2D(i.TEXTURE_2D,0,fe,ee,Ge,he);b(S,Ie)&&y(O),xe.__version=z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ge(C,S,T){if(S.image.length!==6)return;let O=F(C,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+T);let z=n.get(K);if(K.version!==z.__version||O===!0){t.activeTexture(i.TEXTURE0+T);let xe=_t.getPrimaries(_t.workingColorSpace),me=S.colorSpace===_n?null:_t.getPrimaries(S.colorSpace),we=S.colorSpace===_n||xe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Oe=S.image[0]&&S.image[0].isDataTexture,he=[];for(let ve=0;ve<6;ve++)!Fe&&!Oe?he[ve]=x(S.image[ve],!1,!0,s.maxCubemapSize):he[ve]=Oe?S.image[ve].image:S.image[ve],he[ve]=Ce(S,he[ve]);let Ie=he[0],ee=p(Ie)||a,Ge=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Pe=M(S.internalFormat,Ge,fe,S.colorSpace),Be=a&&S.isVideoTexture!==!0,$e=z.__version===void 0||O===!0,Ye=E(S,Ie,ee);Z(i.TEXTURE_CUBE_MAP,S,ee);let Ue;if(Fe){Be&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Pe,Ie.width,Ie.height);for(let ve=0;ve<6;ve++){Ue=he[ve].mipmaps;for(let H=0;H<Ue.length;H++){let Ae=Ue[H];S.format!==In?Ge!==null&&(Be?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H,0,0,Ae.width,Ae.height,Ge,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H,Pe,Ae.width,Ae.height,0,Ae.data)):Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H,0,0,Ae.width,Ae.height,Ge,fe,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H,Pe,Ae.width,Ae.height,0,Ge,fe,Ae.data)}}}else{Ue=S.mipmaps,Be&&$e&&(Ue.length>0&&Ye++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Pe,he[0].width,he[0].height));for(let ve=0;ve<6;ve++)if(Oe){Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,he[ve].width,he[ve].height,Ge,fe,he[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Pe,he[ve].width,he[ve].height,0,Ge,fe,he[ve].data);for(let H=0;H<Ue.length;H++){let Re=Ue[H].image[ve].image;Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H+1,0,0,Re.width,Re.height,Ge,fe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H+1,Pe,Re.width,Re.height,0,Ge,fe,Re.data)}}else{Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ge,fe,he[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Pe,Ge,fe,he[ve]);for(let H=0;H<Ue.length;H++){let Ae=Ue[H];Be?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H+1,0,0,Ge,fe,Ae.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,H+1,Pe,Ge,fe,Ae.image[ve])}}}b(S,ee)&&y(i.TEXTURE_CUBE_MAP),z.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function oe(C,S,T,O,K,z){let xe=r.convert(T.format,T.colorSpace),me=r.convert(T.type),we=M(T.internalFormat,xe,me,T.colorSpace);if(!n.get(S).__hasExternalTextures){let Oe=Math.max(1,S.width>>z),he=Math.max(1,S.height>>z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,z,we,Oe,he,S.depth,0,xe,me,null):t.texImage2D(K,z,we,Oe,he,0,xe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,K,n.get(T).__webglTexture,0,de(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,K,n.get(T).__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,S,T){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let O=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(T||ce(S)){let K=S.depthTexture;K&&K.isDepthTexture&&(K.type===_i?O=i.DEPTH_COMPONENT32F:K.type===yi&&(O=i.DEPTH_COMPONENT24));let z=de(S);ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,O,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,z,O,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let O=de(S);T&&ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,i.DEPTH24_STENCIL8,S.width,S.height):ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let O=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let K=0;K<O.length;K++){let z=O[K],xe=r.convert(z.format,z.colorSpace),me=r.convert(z.type),we=M(z.internalFormat,xe,me,z.colorSpace),Fe=de(S);T&&ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,we,S.width,S.height):ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let O=n.get(S.depthTexture).__webglTexture,K=de(S);if(S.depthTexture.format===Ui)ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(S.depthTexture.format===Ps)ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function Te(C){let S=n.get(C),T=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");Se(S.__webglFramebuffer,C)}else if(T){S.__webglDepthbuffer=[];for(let O=0;O<6;O++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[O]),S.__webglDepthbuffer[O]=i.createRenderbuffer(),Me(S.__webglDepthbuffer[O],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Me(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,S,T){let O=n.get(C);S!==void 0&&oe(O.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Te(C)}function U(C){let S=C.texture,T=n.get(C),O=n.get(S);C.addEventListener("dispose",N),C.isWebGLMultipleRenderTargets!==!0&&(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=S.version,o.memory.textures++);let K=C.isWebGLCubeRenderTarget===!0,z=C.isWebGLMultipleRenderTargets===!0,xe=p(C)||a;if(K){T.__webglFramebuffer=[];for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer[me]=[];for(let we=0;we<S.mipmaps.length;we++)T.__webglFramebuffer[me][we]=i.createFramebuffer()}else T.__webglFramebuffer[me]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)T.__webglFramebuffer[me]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(z&&s.drawBuffers){let me=C.texture;for(let we=0,Fe=me.length;we<Fe;we++){let Oe=n.get(me[we]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&C.samples>0&&ce(C)===!1){let me=z?S:[S];T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let we=0;we<me.length;we++){let Fe=me[we];T.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[we]);let Oe=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),Ie=M(Fe.internalFormat,Oe,he,Fe.colorSpace,C.isXRRenderTarget===!0),ee=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,T.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(T.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Z(i.TEXTURE_CUBE_MAP,S,xe);for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)oe(T.__webglFramebuffer[me][we],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else oe(T.__webglFramebuffer[me],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);b(S,xe)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){let me=C.texture;for(let we=0,Fe=me.length;we<Fe;we++){let Oe=me[we],he=n.get(Oe);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Z(i.TEXTURE_2D,Oe,xe),oe(T.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),b(Oe,xe)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&a&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,O.__webglTexture),Z(me,S,xe),a&&S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)oe(T.__webglFramebuffer[we],C,S,i.COLOR_ATTACHMENT0,me,we);else oe(T.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,me,0);b(S,xe)&&y(me),t.unbindTexture()}C.depthBuffer&&Te(C)}function _e(C){let S=p(C)||a,T=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let O=0,K=T.length;O<K;O++){let z=T[O];if(b(z,S)){let xe=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,me=n.get(z).__webglTexture;t.bindTexture(xe,me),y(xe),t.unbindTexture()}}}function Q(C){if(a&&C.samples>0&&ce(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],T=C.width,O=C.height,K=i.COLOR_BUFFER_BIT,z=[],xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),we=C.isWebGLMultipleRenderTargets===!0;if(we)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){z.push(i.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&z.push(xe);let Oe=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(Oe===!1&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),we&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Fe]),Oe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xe])),we){let he=n.get(S[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,T,O,0,0,T,O,K,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[Fe]);let Oe=n.get(S[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function de(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ce(C,S){let T=C.colorSpace,O=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===bl||T!==si&&T!==_n&&_t.getTransfer(T)===Tt&&a===!1&&(e.has("EXT_sRGB")===!0&&O===In?(C.format=bl,C.minFilter=yn,C.generateMipmaps=!1):S=No.sRGBToLinear(S)),S}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=Ze,this.setupRenderTarget=U,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ce}function yx(i,e,t){let n=t.isWebGL2;function s(r,o=_n){let a,l=_t.getTransfer(o);if(r===vi)return i.UNSIGNED_BYTE;if(r===Vu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Wu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===up)return i.BYTE;if(r===fp)return i.SHORT;if(r===cc)return i.UNSIGNED_SHORT;if(r===Gu)return i.INT;if(r===yi)return i.UNSIGNED_INT;if(r===_i)return i.FLOAT;if(r===Mr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===dp)return i.ALPHA;if(r===In)return i.RGBA;if(r===pp)return i.LUMINANCE;if(r===mp)return i.LUMINANCE_ALPHA;if(r===Ui)return i.DEPTH_COMPONENT;if(r===Ps)return i.DEPTH_STENCIL;if(r===bl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===gp)return i.RED;if(r===Xu)return i.RED_INTEGER;if(r===xp)return i.RG;if(r===Yu)return i.RG_INTEGER;if(r===qu)return i.RGBA_INTEGER;if(r===Na||r===ka||r===Ua||r===Fa)if(l===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Na)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Na)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===mh||r===gh||r===xh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ph)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===yh||r===_h)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===yh)return l===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_h)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bh||r===Mh||r===vh||r===Sh||r===wh||r===Th||r===Ah||r===Eh||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===Dh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===bh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Th)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ah)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Rh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ch)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ph)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ih)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oa||r===Nh||r===kh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Oa)return l===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yp||r===Uh||r===Fh||r===Oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Oa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ki?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var kl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ul=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,b=[],y=[],M=new ye,E=null,w=new Qt;w.layers.enable(1),w.viewport=new $t;let A=new Qt;A.layers.enable(2),A.viewport=new $t;let N=[w,A],v=new kl;v.layers.enable(1),v.layers.enable(2);let _=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let F=b[Z];return F===void 0&&(F=new mr,b[Z]=F),F.getTargetRaySpace()},this.getControllerGrip=function(Z){let F=b[Z];return F===void 0&&(F=new mr,b[Z]=F),F.getGripSpace()},this.getHand=function(Z){let F=b[Z];return F===void 0&&(F=new mr,b[Z]=F),F.getHandSpace()};function I(Z){let F=y.indexOf(Z.inputSource);if(F===-1)return;let le=b[F];le!==void 0&&(le.update(Z.inputSource,Z.frame,c||o),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",L);for(let Z=0;Z<b.length;Z++){let F=y[Z];F!==null&&(y[Z]=null,b[Z].disconnect(F))}_=null,R=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let F={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new ri(d.framebufferWidth,d.framebufferHeight,{format:In,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let F=null,le=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=x.stencil?Ps:Ui,le=x.stencil?ki:yi);let oe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new ri(f.textureWidth,f.textureHeight,{format:In,type:vi,depthTexture:new Xo(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Me=e.properties.get(m);Me.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(Z){for(let F=0;F<Z.removed.length;F++){let le=Z.removed[F],ge=y.indexOf(le);ge>=0&&(y[ge]=null,b[ge].disconnect(le))}for(let F=0;F<Z.added.length;F++){let le=Z.added[F],ge=y.indexOf(le);if(ge===-1){for(let Me=0;Me<b.length;Me++)if(Me>=y.length){y.push(le),ge=Me;break}else if(y[Me]===null){y[Me]=le,ge=Me;break}if(ge===-1)break}let oe=b[ge];oe&&oe.connect(le)}}let D=new B,V=new B;function j(Z,F,le){D.setFromMatrixPosition(F.matrixWorld),V.setFromMatrixPosition(le.matrixWorld);let ge=D.distanceTo(V),oe=F.projectionMatrix.elements,Me=le.projectionMatrix.elements,Se=oe[14]/(oe[10]-1),Te=oe[14]/(oe[10]+1),Ze=(oe[9]+1)/oe[5],U=(oe[9]-1)/oe[5],_e=(oe[8]-1)/oe[0],Q=(Me[8]+1)/Me[0],de=Se*_e,ce=Se*Q,Ne=ge/(-_e+Q),Ce=Ne*-_e;F.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ce),Z.translateZ(Ne),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let C=Se+Ne,S=Te+Ne,T=de-Ce,O=ce+(ge-Ce),K=Ze*Te/S*C,z=U*Te/S*C;Z.projectionMatrix.makePerspective(T,O,K,z,C,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function q(Z,F){F===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(F.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;v.near=A.near=w.near=Z.near,v.far=A.far=w.far=Z.far,(_!==v.near||R!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),_=v.near,R=v.far);let F=Z.parent,le=v.cameras;q(v,F);for(let ge=0;ge<le.length;ge++)q(le[ge],F);le.length===2?j(v,w,A):v.projectionMatrix.copy(w.projectionMatrix),$(Z,v,F)};function $(Z,F,le){le===null?Z.matrix.copy(F.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(F.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(F.projectionMatrix),Z.projectionMatrixInverse.copy(F.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ml*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)};let X=null;function G(Z,F){if(h=F.getViewerPose(c||o),g=F,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ge=!1;le.length!==v.cameras.length&&(v.cameras.length=0,ge=!0);for(let oe=0;oe<le.length;oe++){let Me=le[oe],Se=null;if(d!==null)Se=d.getViewport(Me);else{let Ze=u.getViewSubImage(f,Me);Se=Ze.viewport,oe===0&&(e.setRenderTargetTextures(m,Ze.colorTexture,f.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(m))}let Te=N[oe];Te===void 0&&(Te=new Qt,Te.layers.enable(oe),Te.viewport=new $t,N[oe]=Te),Te.matrix.fromArray(Me.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Me.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Se.x,Se.y,Se.width,Se.height),oe===0&&(v.matrix.copy(Te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ge===!0&&v.cameras.push(Te)}}for(let le=0;le<b.length;le++){let ge=y[le],oe=b[le];ge!==null&&oe!==void 0&&oe.update(ge,F,c||o)}X&&X(Z,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let te=new ef;te.setAnimationLoop(G),this.setAnimationLoop=function(Z){X=Z},this.dispose=function(){}}};function bx(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mx(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,y){let M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",p));let E=y.program;n.updateUBOMapping(b,E);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let M=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return 0}function f(b){let y=s[b.id],M=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=M.length;w<A;w++){let N=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,_=N.length;v<_;v++){let R=N[v];if(d(R,w,v,E)===!0){let I=R.__offset,Y=Array.isArray(R.value)?R.value:[R.value],L=0;for(let D=0;D<Y.length;D++){let V=Y[D],j=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+L,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,M,E){let w=b.value,A=y+"_"+M;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{let N=E[A];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return E[A]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function g(b){let y=b.uniforms,M=0,E=16;for(let A=0,N=y.length;A<N;A++){let v=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,R=v.length;_<R;_++){let I=v[_],Y=Array.isArray(I.value)?I.value:[I.value];for(let L=0,D=Y.length;L<D;L++){let V=Y[L],j=x(V),q=M%E;q!==0&&E-q<j.boundary&&(M+=E-q),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=j.storage}}}let w=M%E;return w>0&&(M+=E-w),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture,y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Oi=class{constructor(e={}){let{canvas:t=Pp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=Mi,this.toneMappingExposure=1;let y=this,M=!1,E=0,w=0,A=null,N=-1,v=null,_=new $t,R=new $t,I=null,Y=new Ve(0),L=0,D=t.width,V=t.height,j=1,q=null,$=null,X=new $t(0,0,D,V),G=new $t(0,0,D,V),te=!1,Z=new vr,F=!1,le=!1,ge=null,oe=new gt,Me=new ye,Se=new B,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return A===null?j:1}let U=n;function _e(P,J){for(let ie=0;ie<P.length;ie++){let se=P[ie],ne=t.getContext(se,J);if(ne!==null)return ne}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){let J=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&J.shift(),U=_e(J,P),U===null)throw _e(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext,U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw P}let Q,de,ce,Ne,Ce,C,S,T,O,K,z,xe,me,we,Fe,Oe,he,Ie,ee,Ge,fe,Pe,Be,$e;function Ye(){Q=new Bg(U),de=new Ng(U,Q,e),Q.init(de),Pe=new yx(U,Q,de),ce=new gx(U,Q,de),Ne=new Vg(U),Ce=new sx,C=new xx(U,Q,ce,Ce,de,Pe,Ne),S=new Ug(y),T=new zg(y),O=new $p(U,de),Be=new Lg(U,Q,O,de),K=new Hg(U,O,Ne,Be),z=new qg(U,K,O,Ne),ee=new Yg(U,de,C),Oe=new kg(Ce),xe=new ix(y,S,T,Q,de,Be,Oe),me=new bx(y,Ce),we=new ox,Fe=new fx(Q,de),Ie=new Ig(y,S,T,ce,z,f,l),he=new mx(y,z,de),$e=new Mx(U,Ne,de,ce),Ge=new Dg(U,Q,Ne,de),fe=new Gg(U,Q,Ne,de),Ne.programs=xe.programs,y.capabilities=de,y.extensions=Q,y.properties=Ce,y.renderLists=we,y.shadowMap=he,y.state=ce,y.info=Ne}Ye();let Ue=new Ul(y,U);this.xr=Ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(D,V,!1))},this.getSize=function(P){return P.set(D,V)},this.setSize=function(P,J,ie=!0){Ue.isPresenting||(D=P,V=J,t.width=Math.floor(P*j),t.height=Math.floor(J*j),ie===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J))},this.getDrawingBufferSize=function(P){return P.set(D*j,V*j).floor()},this.setDrawingBufferSize=function(P,J,ie){D=P,V=J,j=ie,t.width=Math.floor(P*ie),t.height=Math.floor(J*ie),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(_)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,J,ie,se){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,J,ie,se),ce.viewport(_.copy(X).multiplyScalar(j).floor())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,J,ie,se){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,J,ie,se),ce.scissor(R.copy(G).multiplyScalar(j).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(P){ce.setScissorTest(te=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(P=!0,J=!0,ie=!0){let se=0;if(P){let ne=!1;if(A!==null){let ke=A.texture.format;ne=ke===qu||ke===Yu||ke===Xu}if(ne){let ke=A.texture.type,qe=ke===vi||ke===yi||ke===cc||ke===ki||ke===Vu||ke===Wu,je=Ie.getClearColor(),et=Ie.getClearAlpha(),Ke=je.r,nt=je.g,ot=je.b;qe?(d[0]=Ke,d[1]=nt,d[2]=ot,d[3]=et,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=Ke,g[1]=nt,g[2]=ot,g[3]=et,U.clearBufferiv(U.COLOR,0,g))}else se|=U.COLOR_BUFFER_BIT}J&&(se|=U.DEPTH_BUFFER_BIT),ie&&(se|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),we.dispose(),Fe.dispose(),Ce.dispose(),S.dispose(),T.dispose(),z.dispose(),Be.dispose(),$e.dispose(),xe.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Bt),Ue.removeEventListener("sessionend",Qe),ge&&(ge.dispose(),ge=null),Dt.stop()};function ve(P){P.preventDefault(),M=!0}function H(){M=!1;let P=Ne.autoReset,J=he.enabled,ie=he.autoUpdate,se=he.needsUpdate,ne=he.type;Ye(),Ne.autoReset=P,he.enabled=J,he.autoUpdate=ie,he.needsUpdate=se,he.type=ne}function Ae(P){}function Re(P){let J=P.target;J.removeEventListener("dispose",Re),We(J)}function We(P){ze(P),Ce.remove(P)}function ze(P){let J=Ce.get(P).programs;J!==void 0&&(J.forEach(function(ie){xe.releaseProgram(ie)}),P.isShaderMaterial&&xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,ie,se,ne,ke){J===null&&(J=Te);let qe=ne.isMesh&&ne.matrixWorld.determinant()<0,je=Or(P,J,ie,se,ne);ce.setMaterial(se,qe);let et=ie.index,Ke=1;if(se.wireframe===!0){if(et=K.getWireframeAttribute(ie),et===void 0)return;Ke=2}let nt=ie.drawRange,ot=ie.attributes.position,Nt=nt.start*Ke,kt=(nt.start+nt.count)*Ke;ke!==null&&(Nt=Math.max(Nt,ke.start*Ke),kt=Math.min(kt,(ke.start+ke.count)*Ke)),et!==null?(Nt=Math.max(Nt,0),kt=Math.min(kt,et.count)):ot!=null&&(Nt=Math.max(Nt,0),kt=Math.min(kt,ot.count));let St=kt-Nt;if(St<0||St===1/0)return;Be.setup(ne,se,je,ie,et);let jt,wt=Ge;if(et!==null&&(jt=O.get(et),wt=fe,wt.setIndex(jt)),ne.isMesh)se.wireframe===!0?(ce.setLineWidth(se.wireframeLinewidth*Ze()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(ne.isLine){let it=se.linewidth;it===void 0&&(it=1),ce.setLineWidth(it*Ze()),ne.isLineSegments?wt.setMode(U.LINES):ne.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else ne.isPoints?wt.setMode(U.POINTS):ne.isSprite&&wt.setMode(U.TRIANGLES);if(ne.isBatchedMesh)wt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)wt.renderInstances(Nt,St,ne.count);else if(ie.isInstancedBufferGeometry){let it=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,kn=Math.min(ie.instanceCount,it);wt.renderInstances(Nt,St,kn)}else wt.render(Nt,St)};function at(P,J,ie){P.transparent===!0&&P.side===Ut&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,hi(P,J,ie),P.side=Si,P.needsUpdate=!0,hi(P,J,ie),P.side=Ut):hi(P,J,ie)}this.compile=function(P,J,ie=null){ie===null&&(ie=P),p=Fe.get(ie),p.init(),b.push(p),ie.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),P!==ie&&P.traverseVisible(function(ne){ne.isLight&&ne.layers.test(J.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights(y._useLegacyLights);let se=new Set;return P.traverse(function(ne){let ke=ne.material;if(ke)if(Array.isArray(ke))for(let qe=0;qe<ke.length;qe++){let je=ke[qe];at(je,ie,ne),se.add(je)}else at(ke,ie,ne),se.add(ke)}),b.pop(),p=null,se},this.compileAsync=function(P,J,ie=null){let se=this.compile(P,J,ie);return new Promise(ne=>{function ke(){if(se.forEach(function(qe){Ce.get(qe).currentProgram.isReady()&&se.delete(qe)}),se.size===0){ne(P);return}setTimeout(ke,10)}Q.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let ft=null;function Lt(P){ft&&ft(P)}function Bt(){Dt.stop()}function Qe(){Dt.start()}let Dt=new ef;Dt.setAnimationLoop(Lt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(P){ft=P,Ue.setAnimationLoop(P),P===null?Dt.stop():Dt.start()},Ue.addEventListener("sessionstart",Bt),Ue.addEventListener("sessionend",Qe),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0||M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(J),J=Ue.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,J,A),p=Fe.get(P,b.length),p.init(),b.push(p),oe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(oe),le=this.localClippingEnabled,F=Oe.init(this.clippingPlanes,le),x=we.get(P,m.length),x.init(),m.push(x),Wt(P,J,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(q,$),this.info.render.frame++,F===!0&&Oe.beginShadows();let ie=p.state.shadowsArray;if(he.render(ie,P,J),F===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ie.render(x,P),p.setupLights(y._useLegacyLights),J.isArrayCamera){let se=J.cameras;for(let ne=0,ke=se.length;ne<ke;ne++){let qe=se[ne];Sn(x,P,qe,qe.viewport)}}else Sn(x,P,J);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,J),Be.resetDefaultState(),N=-1,v=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Wt(P,J,ie,se){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){se&&Se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(oe);let qe=z.update(P),je=P.material;je.visible&&x.push(P,qe,je,ie,Se.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let qe=z.update(P),je=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Se.copy(P.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Se.copy(qe.boundingSphere.center)),Se.applyMatrix4(P.matrixWorld).applyMatrix4(oe)),Array.isArray(je)){let et=qe.groups;for(let Ke=0,nt=et.length;Ke<nt;Ke++){let ot=et[Ke],Nt=je[ot.materialIndex];Nt&&Nt.visible&&x.push(P,qe,Nt,ie,Se.z,ot)}}else je.visible&&x.push(P,qe,je,ie,Se.z,null)}}let ke=P.children;for(let qe=0,je=ke.length;qe<je;qe++)Wt(ke[qe],J,ie,se)}function Sn(P,J,ie,se){let ne=P.opaque,ke=P.transmissive,qe=P.transparent;p.setupLightsView(ie),F===!0&&Oe.setGlobalState(y.clippingPlanes,ie),ke.length>0&&gn(ne,ke,J,ie),se&&ce.viewport(_.copy(se)),ne.length>0&&ci(ne,J,ie),ke.length>0&&ci(ke,J,ie),qe.length>0&&ci(qe,J,ie),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function gn(P,J,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let ke=de.isWebGL2;ge===null&&(ge=new ri(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Mr:vi,minFilter:br,samples:ke?4:0})),y.getDrawingBufferSize(Me),ke?ge.setSize(Me.x,Me.y):ge.setSize(vl(Me.x),vl(Me.y));let qe=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(Y),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let je=y.toneMapping;y.toneMapping=Mi,ci(P,ie,se),C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge);let et=!1;for(let Ke=0,nt=J.length;Ke<nt;Ke++){let ot=J[Ke],Nt=ot.object,kt=ot.geometry,St=ot.material,jt=ot.group;if(St.side===Ut&&Nt.layers.test(se.layers)){let wt=St.side;St.side=sn,St.needsUpdate=!0,Zi(Nt,ie,se,kt,St,jt),St.side=wt,St.needsUpdate=!0,et=!0}}et===!0&&(C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge)),y.setRenderTarget(qe),y.setClearColor(Y,L),y.toneMapping=je}function ci(P,J,ie){let se=J.isScene===!0?J.overrideMaterial:null;for(let ne=0,ke=P.length;ne<ke;ne++){let qe=P[ne],je=qe.object,et=qe.geometry,Ke=se===null?qe.material:se,nt=qe.group;je.layers.test(ie.layers)&&Zi(je,J,ie,et,Ke,nt)}}function Zi(P,J,ie,se,ne,ke){P.onBeforeRender(y,J,ie,se,ne,ke),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(y,J,ie,se,P,ke),ne.transparent===!0&&ne.side===Ut&&ne.forceSinglePass===!1?(ne.side=sn,ne.needsUpdate=!0,y.renderBufferDirect(ie,J,se,ne,P,ke),ne.side=Si,ne.needsUpdate=!0,y.renderBufferDirect(ie,J,se,ne,P,ke),ne.side=Ut):y.renderBufferDirect(ie,J,se,ne,P,ke),P.onAfterRender(y,J,ie,se,ne,ke)}function hi(P,J,ie){J.isScene!==!0&&(J=Te);let se=Ce.get(P),ne=p.state.lights,ke=p.state.shadowsArray,qe=ne.state.version,je=xe.getParameters(P,ne.state,ke,J,ie),et=xe.getProgramCacheKey(je),Ke=se.programs;se.environment=P.isMeshStandardMaterial?J.environment:null,se.fog=J.fog,se.envMap=(P.isMeshStandardMaterial?T:S).get(P.envMap||se.environment),Ke===void 0&&(P.addEventListener("dispose",Re),Ke=new Map,se.programs=Ke);let nt=Ke.get(et);if(nt!==void 0){if(se.currentProgram===nt&&se.lightsStateVersion===qe)return js(P,je),nt}else je.uniforms=xe.getUniforms(P),P.onBuild(ie,je,y),P.onBeforeCompile(je,y),nt=xe.acquireProgram(je,et),Ke.set(et,nt),se.uniforms=je.uniforms;let ot=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ot.clippingPlanes=Oe.uniform),js(P,je),se.needsLights=wn(P),se.lightsStateVersion=qe,se.needsLights&&(ot.ambientLightColor.value=ne.state.ambient,ot.lightProbe.value=ne.state.probe,ot.directionalLights.value=ne.state.directional,ot.directionalLightShadows.value=ne.state.directionalShadow,ot.spotLights.value=ne.state.spot,ot.spotLightShadows.value=ne.state.spotShadow,ot.rectAreaLights.value=ne.state.rectArea,ot.ltc_1.value=ne.state.rectAreaLTC1,ot.ltc_2.value=ne.state.rectAreaLTC2,ot.pointLights.value=ne.state.point,ot.pointLightShadows.value=ne.state.pointShadow,ot.hemisphereLights.value=ne.state.hemi,ot.directionalShadowMap.value=ne.state.directionalShadowMap,ot.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ot.spotShadowMap.value=ne.state.spotShadowMap,ot.spotLightMatrix.value=ne.state.spotLightMatrix,ot.spotLightMap.value=ne.state.spotLightMap,ot.pointShadowMap.value=ne.state.pointShadowMap,ot.pointShadowMatrix.value=ne.state.pointShadowMatrix),se.currentProgram=nt,se.uniformsList=null,nt}function $s(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=Es.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function js(P,J){let ie=Ce.get(P);ie.outputColorSpace=J.outputColorSpace,ie.batching=J.batching,ie.instancing=J.instancing,ie.instancingColor=J.instancingColor,ie.skinning=J.skinning,ie.morphTargets=J.morphTargets,ie.morphNormals=J.morphNormals,ie.morphColors=J.morphColors,ie.morphTargetsCount=J.morphTargetsCount,ie.numClippingPlanes=J.numClippingPlanes,ie.numIntersection=J.numClipIntersection,ie.vertexAlphas=J.vertexAlphas,ie.vertexTangents=J.vertexTangents,ie.toneMapping=J.toneMapping}function Or(P,J,ie,se,ne){J.isScene!==!0&&(J=Te),C.resetTextureUnits();let ke=J.fog,qe=se.isMeshStandardMaterial?J.environment:null,je=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:si,et=(se.isMeshStandardMaterial?T:S).get(se.envMap||qe),Ke=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,nt=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ot=!!ie.morphAttributes.position,Nt=!!ie.morphAttributes.normal,kt=!!ie.morphAttributes.color,St=Mi;se.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(St=y.toneMapping);let jt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wt=jt!==void 0?jt.length:0,it=Ce.get(se),kn=p.state.lights;if(F===!0&&(le===!0||P!==v)){let cn=P===v&&se.id===N;Oe.setState(se,P,cn)}let Rt=!1;se.version===it.__version?(it.needsLights&&it.lightsStateVersion!==kn.state.version||it.outputColorSpace!==je||ne.isBatchedMesh&&it.batching===!1||!ne.isBatchedMesh&&it.batching===!0||ne.isInstancedMesh&&it.instancing===!1||!ne.isInstancedMesh&&it.instancing===!0||ne.isSkinnedMesh&&it.skinning===!1||!ne.isSkinnedMesh&&it.skinning===!0||ne.isInstancedMesh&&it.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&it.instancingColor===!1&&ne.instanceColor!==null||it.envMap!==et||se.fog===!0&&it.fog!==ke||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Oe.numPlanes||it.numIntersection!==Oe.numIntersection)||it.vertexAlphas!==Ke||it.vertexTangents!==nt||it.morphTargets!==ot||it.morphNormals!==Nt||it.morphColors!==kt||it.toneMapping!==St||de.isWebGL2===!0&&it.morphTargetsCount!==wt)&&(Rt=!0):(Rt=!0,it.__version=se.version);let en=it.currentProgram;Rt===!0&&(en=hi(se,J,ne));let Qs=!1,ui=!1,Ki=!1,Zt=en.getUniforms(),Tn=it.uniforms;if(ce.useProgram(en.program)&&(Qs=!0,ui=!0,Ki=!0),se.id!==N&&(N=se.id,ui=!0),Qs||v!==P){Zt.setValue(U,"projectionMatrix",P.projectionMatrix),Zt.setValue(U,"viewMatrix",P.matrixWorldInverse);let cn=Zt.map.cameraPosition;cn!==void 0&&cn.setValue(U,Se.setFromMatrixPosition(P.matrixWorld)),de.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,ui=!0,Ki=!0)}if(ne.isSkinnedMesh){Zt.setOptional(U,ne,"bindMatrix"),Zt.setOptional(U,ne,"bindMatrixInverse");let cn=ne.skeleton;cn&&de.floatVertexTextures&&(cn.boneTexture===null&&cn.computeBoneTexture(),Zt.setValue(U,"boneTexture",cn.boneTexture,C))}ne.isBatchedMesh&&(Zt.setOptional(U,ne,"batchingTexture"),Zt.setValue(U,"batchingTexture",ne._matricesTexture,C));let er=ie.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0&&de.isWebGL2===!0)&&ee.update(ne,ie,en),(ui||it.receiveShadow!==ne.receiveShadow)&&(it.receiveShadow=ne.receiveShadow,Zt.setValue(U,"receiveShadow",ne.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Tn.envMap.value=et,Tn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),ui&&(Zt.setValue(U,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&zr(Tn,Ki),ke&&se.fog===!0&&me.refreshFogUniforms(Tn,ke),me.refreshMaterialUniforms(Tn,se,j,V,ge),Es.upload(U,$s(it),Tn,C)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Es.upload(U,$s(it),Tn,C),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Zt.setValue(U,"center",ne.center),Zt.setValue(U,"modelViewMatrix",ne.modelViewMatrix),Zt.setValue(U,"normalMatrix",ne.normalMatrix),Zt.setValue(U,"modelMatrix",ne.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let cn=se.uniformsGroups;for(let tr=0,Sa=cn.length;tr<Sa;tr++)if(de.isWebGL2){let Br=cn[tr];$e.update(Br,en),$e.bind(Br,en)}}return en}function zr(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function wn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,J,ie){Ce.get(P.texture).__webglTexture=J,Ce.get(P.depthTexture).__webglTexture=ie;let se=Ce.get(P);se.__hasExternalTextures=!0,se.__hasExternalTextures&&(se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(se.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,J){let ie=Ce.get(P);ie.__webglFramebuffer=J,ie.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,ie=0){A=P,E=J,w=ie;let se=!0,ne=null,ke=!1,qe=!1;if(P){let et=Ce.get(P);et.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(U.FRAMEBUFFER,null),se=!1):et.__webglFramebuffer===void 0?C.setupRenderTarget(P):et.__hasExternalTextures&&C.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);let Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(qe=!0);let nt=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[J])?ne=nt[J][ie]:ne=nt[J],ke=!0):de.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?ne=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?ne=nt[ie]:ne=nt,_.copy(P.viewport),R.copy(P.scissor),I=P.scissorTest}else _.copy(X).multiplyScalar(j).floor(),R.copy(G).multiplyScalar(j).floor(),I=te;if(ce.bindFramebuffer(U.FRAMEBUFFER,ne)&&de.drawBuffers&&se&&ce.drawBuffers(P,ne),ce.viewport(_),ce.scissor(R),ce.setScissorTest(I),ke){let et=Ce.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,et.__webglTexture,ie)}else if(qe){let et=Ce.get(P.texture),Ke=J||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.__webglTexture,ie||0,Ke)}N=-1},this.readRenderTargetPixels=function(P,J,ie,se,ne,ke,qe){if(!(P&&P.isWebGLRenderTarget))return;let je=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(je=je[qe]),je){ce.bindFramebuffer(U.FRAMEBUFFER,je);try{let et=P.texture,Ke=et.format,nt=et.type;if(Ke!==In&&Pe.convert(Ke)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT))return;let ot=nt===Mr&&(Q.has("EXT_color_buffer_half_float")||de.isWebGL2&&Q.has("EXT_color_buffer_float"));if(nt!==vi&&Pe.convert(nt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===_i&&(de.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!ot)return;J>=0&&J<=P.width-se&&ie>=0&&ie<=P.height-ne&&U.readPixels(J,ie,se,ne,Pe.convert(Ke),Pe.convert(nt),ke)}finally{let et=A!==null?Ce.get(A).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,et)}}},this.copyFramebufferToTexture=function(P,J,ie=0){let se=Math.pow(2,-ie),ne=Math.floor(J.image.width*se),ke=Math.floor(J.image.height*se);C.setTexture2D(J,0),U.copyTexSubImage2D(U.TEXTURE_2D,ie,0,0,P.x,P.y,ne,ke),ce.unbindTexture()},this.copyTextureToTexture=function(P,J,ie,se=0){let ne=J.image.width,ke=J.image.height,qe=Pe.convert(ie.format),je=Pe.convert(ie.type);C.setTexture2D(ie,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ie.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ie.unpackAlignment),J.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,P.x,P.y,ne,ke,qe,je,J.image.data):J.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,P.x,P.y,J.mipmaps[0].width,J.mipmaps[0].height,qe,J.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,se,P.x,P.y,qe,je,J.image),se===0&&ie.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(P,J,ie,se,ne=0){if(y.isWebGL1Renderer)return;let ke=P.max.x-P.min.x+1,qe=P.max.y-P.min.y+1,je=P.max.z-P.min.z+1,et=Pe.convert(se.format),Ke=Pe.convert(se.type),nt;if(se.isData3DTexture)C.setTexture3D(se,0),nt=U.TEXTURE_3D;else if(se.isDataArrayTexture||se.isCompressedArrayTexture)C.setTexture2DArray(se,0),nt=U.TEXTURE_2D_ARRAY;else return;U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,se.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,se.unpackAlignment);let ot=U.getParameter(U.UNPACK_ROW_LENGTH),Nt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kt=U.getParameter(U.UNPACK_SKIP_PIXELS),St=U.getParameter(U.UNPACK_SKIP_ROWS),jt=U.getParameter(U.UNPACK_SKIP_IMAGES),wt=ie.isCompressedTexture?ie.mipmaps[ne]:ie.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,P.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,P.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,P.min.z),ie.isDataTexture||ie.isData3DTexture?U.texSubImage3D(nt,ne,J.x,J.y,J.z,ke,qe,je,et,Ke,wt.data):ie.isCompressedArrayTexture?U.compressedTexSubImage3D(nt,ne,J.x,J.y,J.z,ke,qe,je,et,wt.data):U.texSubImage3D(nt,ne,J.x,J.y,J.z,ke,qe,je,et,Ke,wt),U.pixelStorei(U.UNPACK_ROW_LENGTH,ot),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,St),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jt),ne===0&&se.generateMipmaps&&U.generateMipmap(nt),ce.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,ce.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===uc?"display-p3":"srgb",t.unpackColorSpace=_t.workingColorSpace===aa?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ut?Fi:Ku}set outputEncoding(e){this.outputColorSpace=e===Fi?ut:si}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Fl=class extends Oi{};Fl.prototype.isWebGL1Renderer=!0;var Sr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ol=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new B,Yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zi=class extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,cr=new B,xs=new B,ys=new B,_s=new ye,hr=new ye,af=new gt,go=new B,ur=new B,xo=new B,Ru=new ye,hl=new ye,Cu=new ye,Ns=class extends At{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ol(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Yo(n,3,0,!1)),gs.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera,xs.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yo(go.set(-.5,-.5,0),ys,o,xs,s,r),yo(ur.set(.5,-.5,0),ys,o,xs,s,r),yo(xo.set(.5,.5,0),ys,o,xs,s,r),Ru.set(0,0),hl.set(1,0),Cu.set(1,1);let a=e.ray.intersectTriangle(go,ur,xo,!1,cr);if(a===null&&(yo(ur.set(-.5,.5,0),ys,o,xs,s,r),hl.set(0,1),a=e.ray.intersectTriangle(go,xo,ur,!1,cr),a===null))return;let l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:Ni.getInterpolation(cr,go,ur,xo,Ru,hl,Cu,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yo(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*_s.x-s*_s.y,hr.y=s*_s.x+r*_s.y):hr.copy(_s),i.copy(e),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(af)}var qo=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new gt,Pu=new gt,_o=[],Iu=new oi,vx=new gt,fr=new He,dr=new Ti,Mn=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Iu.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),dr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Pu.multiplyMatrices(n,bs),fr.matrixWorld=Pu,fr.raycast(e,_o);for(let o=0,a=_o.length;o<a;o++){let l=_o[o];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ks=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lu=new gt,zl=new Fo,bo=new Ti,Mo=new B,wr=class extends At{constructor(e=new mt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Lu.copy(s).invert(),zl.copy(e.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Mo.fromBufferAttribute(u,p),Du(Mo,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Mo.fromBufferAttribute(u,g),Du(Mo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Du(i,e,t,n,s,r,o){let a=zl.distanceSqToPoint(i);if(a<t){let l=new B;zl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Gt=class extends bn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,s=[],r=[],o=[],a=new B,l=new gt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tr=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new ye,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bl=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var vo=new B,ul=new dc,fl=new dc,dl=new dc,Hl=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),c=vo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ul.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),fl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),dl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ul.calc(l),fl.calc(l),dl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Sx(i,e){let t=1-i;return t*t*e}function wx(i,e){return 2*(1-i)*i*e}function Tx(i,e){return i*i*e}function gr(i,e,t,n){return Sx(i,e)+wx(i,t)+Tx(i,n)}function Ax(i,e){let t=1-i;return t*t*t*e}function Ex(i,e){let t=1-i;return 3*t*t*i*e}function Rx(i,e){return 3*(1-i)*i*i*e}function Cx(i,e){return i*i*i*e}function xr(i,e,t,n,s){return Ax(i,e)+Ex(i,t)+Rx(i,n)+Cx(i,s)}var Zo=class extends vn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends vn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,s.x,r.x,o.x,a.x),xr(e,s.y,r.y,o.y,a.y),xr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends vn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends vn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends vn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends vn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(e,s.x,r.x,o.x),gr(e,s.y,r.y,o.y),gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nu(a,l.x,c.x,h.x,u.x),Nu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Hl,CubicBezierCurve:Zo,CubicBezierCurve3:Gl,EllipseCurve:Tr,LineCurve:Ko,LineCurve3:Vl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Wl,SplineCurve:$o}),Yl=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xl[s.type]().fromJSON(s))}return this}},jo=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jo(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zo(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qo=class i extends mt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,f=new ye,d=new B,g=new B,x=new B,p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=t;b++){let y=n+b*h*s,M=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),f.x=b/t,f.y=w/(e.length-1),a.push(f.x,f.y);let A=l[3*w+0]*M,N=l[3*w+1],v=l[3*w+0]*E;c.push(A,N,v)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let M=y+b*e.length,E=M,w=M+e.length,A=M+e.length+1,N=M+1;r.push(E,w,N),r.push(A,N,w)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Us=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function b(){let M=new B,E=new B,w=0,A=(t-e)/n;for(let N=0;N<=r;N++){let v=[],_=N/r,R=_*(t-e)+e;for(let I=0;I<=s;I++){let Y=I/s,L=Y*l+a,D=Math.sin(L),V=Math.cos(L);E.x=R*D,E.y=-_*n+p,E.z=R*V,u.push(E.x,E.y,E.z),M.set(D,A,V).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-_),v.push(g++)}x.push(v)}for(let N=0;N<s;N++)for(let v=0;v<r;v++){let _=x[v][N],R=x[v+1][N],I=x[v+1][N+1],Y=x[v][N+1];h.push(_,R,Y),h.push(R,I,Y),w+=6}c.addGroup(m,w,0),m+=w}function y(M){let E=g,w=new ye,A=new B,N=0,v=M===!0?e:t,_=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let L=I/s*l+a,D=Math.cos(L),V=Math.sin(L);A.x=v*V,A.y=p*_,A.z=v*D,u.push(A.x,A.y,A.z),f.push(0,_,0),w.x=D*.5+.5,w.y=V*.5*_+.5,d.push(w.x,w.y),g++}for(let I=0;I<s;I++){let Y=E+I,L=R+I;M===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),N+=3}c.addGroup(m,N,M===!0?1:2),m+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends xt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ea=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new B,M=new B,E=new B;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],E),l(y,M,E,b)}function l(b,y,M,E){let w=E+1,A=[];for(let N=0;N<=w;N++){A[N]=[];let v=b.clone().lerp(M,N/w),_=y.clone().lerp(M,N/w),R=w-N;for(let I=0;I<=R;I++)I===0&&N===w?A[N][I]=v:A[N][I]=v.clone().lerp(_,I/R)}for(let N=0;N<w;N++)for(let v=0;v<2*(w-N)-1;v++){let _=Math.floor(v/2);v%2===0?(f(A[N][_+1]),f(A[N+1][_]),f(A[N][_])):(f(A[N][_+1]),f(A[N+1][_+1]),f(A[N+1][_]))}}function c(b){let y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let b=new B;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let M=p(b)/2/Math.PI+.5,E=m(b)/Math.PI+.5;o.push(M,1-E)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],E=o[b+4],w=Math.max(y,M,E),A=Math.min(y,M,E);w>.9&&A<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let M=b*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let b=new B,y=new B,M=new B,E=new B,w=new ye,A=new ye,N=new ye;for(let v=0,_=0;v<r.length;v+=9,_+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),N.set(o[_+4],o[_+5]),E.copy(b).add(y).add(M).divideScalar(3);let R=p(E);x(w,_+0,b,R),x(A,_+2,y,R),x(N,_+4,M,R)}}function x(b,y,M,E){E<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Gn=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ar=class extends jo{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jo().fromJSON(s))}return this}},Px={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=kx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Er(r,o,t,a,l,d,0),o}};function lf(i,e,t,n,s){let r,o;if(s===Yx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=ku(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=ku(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(Cr(o),o=o.next),o}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||It(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Bx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Lx(i,n,s,r):Ix(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dx(Bi(i),e,t),Er(i,e,t,n,s,r,2)):o===2&&Nx(i,e,t,n,s,r):Er(Bi(i),e,t,n,s,r,1);break}}}function Ix(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ws(s,a,r,l,o,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=ql(d,g,e,t,n),b=ql(x,p,e,t,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ws(a,h,l,u,c,f,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&ws(a,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ws(a,h,l,u,c,f,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&cf(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function Nx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vx(o,a)){let l=hf(o,a);o=Bi(o,o.next),l=Bi(l,l.next),Er(o,e,t,n,s,r,0),Er(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=lf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gx(c));for(s.sort(Ux),r=0;r<s.length;r++)t=Fx(s[r],t);return t}function Ux(i,e){return i.x-e.x}function Fx(i,e){let t=Ox(i,e);if(!t)return e;let n=hf(t,i);return Bi(n,n.next),Bi(t,t.next)}function Ox(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ws(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Rr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&zx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function zx(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Bx(i,e,t,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hx(s)}function Hx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ql(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ws(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wx(i,e)&&(Rr(i,e)&&Rr(e,i)&&Xx(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||ca(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function cf(i,e,t,n){let s=wo(It(i,e,t)),r=wo(It(i,e,n)),o=wo(It(t,n,i)),a=wo(It(t,n,e));return!!(s!==r&&o!==a||s===0&&So(i,t,e)||r===0&&So(i,n,e)||o===0&&So(t,i,n)||a===0&&So(t,e,n))}function So(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function Wx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Xx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=new Zl(i.i,i.x,i.y),n=new Zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ku(i,e,t,n){let s=new Zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uu(e),Fu(n,e);let o=e.length;t.forEach(Uu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Fu(n,t[l]);let a=Px.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ta=class i extends mt{constructor(e=new Ar([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:qx,y,M=!1,E,w,A,N;m&&(y=m.getSpacedPoints(h),M=!0,f=!1,E=m.computeFrenetFrames(h,!1),w=new B,A=new B,N=new B),f||(p=0,d=0,g=0,x=0);let v=a.extractPoints(c),_=v.shape,R=v.holes;if(!yr.isClockWise(_)){_=_.reverse();for(let U=0,_e=R.length;U<_e;U++){let Q=R[U];yr.isClockWise(Q)&&(R[U]=Q.reverse())}}let Y=yr.triangulateShape(_,R),L=_;for(let U=0,_e=R.length;U<_e;U++){let Q=R[U];_=_.concat(Q)}function D(U,_e,Q){return U.clone().addScaledVector(_e,Q)}let V=_.length,j=Y.length;function q(U,_e,Q){let de,ce,Ne,Ce=U.x-_e.x,C=U.y-_e.y,S=Q.x-U.x,T=Q.y-U.y,O=Ce*Ce+C*C,K=Ce*T-C*S;if(Math.abs(K)>Number.EPSILON){let z=Math.sqrt(O),xe=Math.sqrt(S*S+T*T),me=_e.x-C/z,we=_e.y+Ce/z,Fe=Q.x-T/xe,Oe=Q.y+S/xe,he=((Fe-me)*T-(Oe-we)*S)/(Ce*T-C*S);de=me+Ce*he-U.x,ce=we+C*he-U.y;let Ie=de*de+ce*ce;if(Ie<=2)return new ye(de,ce);Ne=Math.sqrt(Ie/2)}else{let z=!1;Ce>Number.EPSILON?S>Number.EPSILON&&(z=!0):Ce<-Number.EPSILON?S<-Number.EPSILON&&(z=!0):Math.sign(C)===Math.sign(T)&&(z=!0),z?(de=-C,ce=Ce,Ne=Math.sqrt(O)):(de=Ce,ce=C,Ne=Math.sqrt(O/2))}return new ye(de/Ne,ce/Ne)}let $=[];for(let U=0,_e=L.length,Q=_e-1,de=U+1;U<_e;U++,Q++,de++)Q===_e&&(Q=0),de===_e&&(de=0),$[U]=q(L[U],L[Q],L[de]);let X=[],G,te=$.concat();for(let U=0,_e=R.length;U<_e;U++){let Q=R[U];G=[];for(let de=0,ce=Q.length,Ne=ce-1,Ce=de+1;de<ce;de++,Ne++,Ce++)Ne===ce&&(Ne=0),Ce===ce&&(Ce=0),G[de]=q(Q[de],Q[Ne],Q[Ce]);X.push(G),te=te.concat(G)}for(let U=0;U<p;U++){let _e=U/p,Q=d*Math.cos(_e*Math.PI/2),de=g*Math.sin(_e*Math.PI/2)+x;for(let ce=0,Ne=L.length;ce<Ne;ce++){let Ce=D(L[ce],$[ce],de);oe(Ce.x,Ce.y,-Q)}for(let ce=0,Ne=R.length;ce<Ne;ce++){let Ce=R[ce];G=X[ce];for(let C=0,S=Ce.length;C<S;C++){let T=D(Ce[C],G[C],de);oe(T.x,T.y,-Q)}}}let Z=g+x;for(let U=0;U<V;U++){let _e=f?D(_[U],te[U],Z):_[U];M?(A.copy(E.normals[0]).multiplyScalar(_e.x),w.copy(E.binormals[0]).multiplyScalar(_e.y),N.copy(y[0]).add(A).add(w),oe(N.x,N.y,N.z)):oe(_e.x,_e.y,0)}for(let U=1;U<=h;U++)for(let _e=0;_e<V;_e++){let Q=f?D(_[_e],te[_e],Z):_[_e];M?(A.copy(E.normals[U]).multiplyScalar(Q.x),w.copy(E.binormals[U]).multiplyScalar(Q.y),N.copy(y[U]).add(A).add(w),oe(N.x,N.y,N.z)):oe(Q.x,Q.y,u/h*U)}for(let U=p-1;U>=0;U--){let _e=U/p,Q=d*Math.cos(_e*Math.PI/2),de=g*Math.sin(_e*Math.PI/2)+x;for(let ce=0,Ne=L.length;ce<Ne;ce++){let Ce=D(L[ce],$[ce],de);oe(Ce.x,Ce.y,u+Q)}for(let ce=0,Ne=R.length;ce<Ne;ce++){let Ce=R[ce];G=X[ce];for(let C=0,S=Ce.length;C<S;C++){let T=D(Ce[C],G[C],de);M?oe(T.x,T.y+y[h-1].y,y[h-1].x+Q):oe(T.x,T.y,u+Q)}}}F(),le();function F(){let U=s.length/3;if(f){let _e=0,Q=V*_e;for(let de=0;de<j;de++){let ce=Y[de];Me(ce[2]+Q,ce[1]+Q,ce[0]+Q)}_e=h+p*2,Q=V*_e;for(let de=0;de<j;de++){let ce=Y[de];Me(ce[0]+Q,ce[1]+Q,ce[2]+Q)}}else{for(let _e=0;_e<j;_e++){let Q=Y[_e];Me(Q[2],Q[1],Q[0])}for(let _e=0;_e<j;_e++){let Q=Y[_e];Me(Q[0]+V*h,Q[1]+V*h,Q[2]+V*h)}}n.addGroup(U,s.length/3-U,0)}function le(){let U=s.length/3,_e=0;ge(L,_e),_e+=L.length;for(let Q=0,de=R.length;Q<de;Q++){let ce=R[Q];ge(ce,_e),_e+=ce.length}n.addGroup(U,s.length/3-U,1)}function ge(U,_e){let Q=U.length;for(;--Q>=0;){let de=Q,ce=Q-1;ce<0&&(ce=U.length-1);for(let Ne=0,Ce=h+p*2;Ne<Ce;Ne++){let C=V*Ne,S=V*(Ne+1),T=_e+de+C,O=_e+ce+C,K=_e+ce+S,z=_e+de+S;Se(T,O,K,z)}}}function oe(U,_e,Q){l.push(U),l.push(_e),l.push(Q)}function Me(U,_e,Q){Te(U),Te(_e),Te(Q);let de=s.length/3,ce=b.generateTopUV(n,s,de-3,de-2,de-1);Ze(ce[0]),Ze(ce[1]),Ze(ce[2])}function Se(U,_e,Q,de){Te(U),Te(_e),Te(de),Te(_e),Te(Q),Te(de);let ce=s.length/3,Ne=b.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Ze(Ne[0]),Ze(Ne[1]),Ze(Ne[3]),Ze(Ne[1]),Ze(Ne[2]),Ze(Ne[3])}function Te(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Ze(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,e.options)}},qx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(f,1-g),new ye(x,1-m)]:[new ye(a,1-l),new ye(h,1-u),new ye(d,1-g),new ye(p,1-m)]}};function Zx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var na=class i extends ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ia=class i extends mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new B,g=new ye;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let b=m+p,y=b,M=b+n+1,E=b+n+2,w=b+1;a.push(y,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hi=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let b=[],y=m/n,M=0;m===0&&o===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(w+M,1-y),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let y=h[m][b+1],M=h[m][b],E=h[m+1][b],w=h[m+1][b+1];(m!==0||o>0)&&d.push(y,M,w),(m!==n-1||l<Math.PI)&&d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var li=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(x,p,b),o.push(p,m,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pe=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sa=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function To(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-n;break;case Hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,l=2*n-t;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,b=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+b*o[c+E]+y*o[l+E]+M*o[u+E];return r}},Jl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},$l=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=To(t,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:To(e.times,Array),values:To(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&Kx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ro;var Gi=class extends Ln{};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Eo;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ln{};jl.prototype.ValueTypeName="color";var Ql=class extends Ln{};Ql.prototype.ValueTypeName="number";var ec=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends Ln{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=Ro;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Ln{};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Eo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ln{};tc.prototype.ValueTypeName="vector";var nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Jx=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Os=class extends ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new gt,Ou=new B,zu=new B,sc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rc=class extends sc{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pc="\\[\\]\\.:\\/",$x=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",jx="[^"+pc.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",mc),ey=/(WCOD+)?/.source.replace("WCOD",jx),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),iy=new RegExp("^"+Qx+ey+ty+ny+"$"),sy=["material","materials","bones","map"],oc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($x,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=oc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function gc(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var uf=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.94,edgeBlur:.9,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.8,edgeBlur:.8,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.68,edgeBlur:.7,carDetail:.35,shadows:!1,pixelRatio:1})]);function xc(i){let e=Math.max(0,Math.min(uf.length-1,Math.round(Number.isFinite(i)?i:0)));return uf[e]}function ff(i){return xc(i).carDetail}function ry(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function df(i,e,t,n,s){let r=ry(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(gc(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Bs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},oy=1.8,ay=6;function Vn(i){return i<0?0:i>1?1:i}function pf(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function ly(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function vt(i,e,t){let n=pf(i),s=pf(e),r=Vn(Number.isFinite(t)?t:0);return ly({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function yc(i){return i?ay:oy}function mf(i){return i?1.45:1}function gf(i){return vt(Bs.tailDim,Bs.tail,i?1:.55)}var cy=62;var hy=14;function Hs(i){let e=Number.isFinite(i)?i:0;return Vn((e-8)/22)}function yf(i,e,t){let n=Number.isFinite(i)?i:0,s=Vn((n-hy)/14),r=e?1:0,o=t?1:0;return cy+s*15+r*(2+s*5.5)+o*(1.2+s*4.2)}function _f(i,e,t){let n=Hs(i),s=e?1:0,r=Vn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function bf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:Vn(1-t/7)*Vn(n)}function Mf(i,e){let t=Hs(i),n=e?1:0;return 6.75-t*2.1-n*.6}function vf(i,e){return 7.5+Hs(i)*2.4+(e?.9:0)}function Sf(i,e,t){let n=Vn(Number.isFinite(i)?i:0),s=Vn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=Vn(r/10);return s*.055-n*.036*(.25+o*.75)}function wf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var xf={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ha(i){let e=i&&i.props?i.props:"city",t=xf[e]||xf.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var uy=["asphalt","concrete","wet","sand","snow","cobble","gravel"];function fa(i){let e=i&&i.theme?i.theme:{};return e.surface&&uy.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"||e.props==="canyon"?"sand":e.props==="snow"?"snow":e.props==="oldtown"?"cobble":e.props==="quarry"?"gravel":"asphalt"}var Tf=Object.freeze({city:Object.freeze({horizon:"skyline",shoulder:"sidewalk",roadside:"street",chevron:["#f2b705","#f4f7fb"]}),coast:Object.freeze({horizon:"islands",shoulder:"boardwalk",roadside:"beach",chevron:["#c94a34","#f4efe4"]}),mountain:Object.freeze({horizon:"peaks",shoulder:"gravel",roadside:"trail",chevron:["#3a4a52","#f4f7fb"]}),dock:Object.freeze({horizon:"cranes",shoulder:"steel",roadside:"yard",chevron:["#2a2e33","#ffb000"]}),desert:Object.freeze({horizon:"mesas",shoulder:"sand",roadside:"highway",chevron:["#a8553a","#f7e7c4"]}),harbor:Object.freeze({horizon:"harbor",shoulder:"wetdock",roadside:"quay",chevron:["#1f3340","#4ad7ff"]}),snow:Object.freeze({horizon:"snowpeaks",shoulder:"snow",roadside:"alpine",chevron:["#7fa7c9","#f4fbff"]}),motorway:Object.freeze({horizon:"ring",shoulder:"concrete",roadside:"motorway",chevron:["#20242c","#ff2e88"]}),oldtown:Object.freeze({horizon:"rooftops",shoulder:"cobble",roadside:"market",chevron:["#8a3b2a","#f0d8b0"]}),valley:Object.freeze({horizon:"hills",shoulder:"grass",roadside:"farm",chevron:["#2f8f6a","#f4f0e0"]}),canyon:Object.freeze({horizon:"canyon",shoulder:"dirt",roadside:"switchback",chevron:["#8a3d22","#f2d3a0"]}),quarry:Object.freeze({horizon:"terraces",shoulder:"gravel",roadside:"pit",chevron:["#55534c","#e8e2d0"]})});function Dr(i){let e=i&&i.props?i.props:"city";return Tf[e]||Tf.city}var Af={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function Ef(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function Rf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function fy(i,e){let{sample:t}=Ef(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=Rf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function dy(i){let e=i&&i.id;return(Af[e]||Af.city).map(n=>Object.assign({},n))}function Cf(i){return dy(i).map(e=>fy(i,e))}function Pf(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,u=-c.tx;for(let f=-1;f<=1;f+=2)a.push({x:c.x+h*f*(r+t),z:c.z+u*f*(r+t),ry:c.heading,color:l%2===0?0:1,side:f,k:l})}return a}function If(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Gs(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function _c(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var py=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function bc(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return py[e]}function Lf(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function Mc(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=ua(i,e,r[a],o[l]);if(Lf(i,c.x,c.z)>=s)return c}return ua(i,e,t,n)}var Je=Object.freeze({postWidth:.75,postHeight:7,postOffset:1.35,plinthWidth:.95,plinthHeight:.45,postTileCount:5,postTileWidth:.5,postTileHeight:.34,postTileStep:.36,postTileY:.95,postStripWidth:.14,postStripHeight:4.3,postStripY:4.85,postFrontZ:-.42,beamY:7,beamHeight:.85,beamDepth:.7,beamOverhang:1.2,checkerInset:.5,checkerBlock:.55,checkerRows:2,checkerRowHeight:.36,checkerRowOffset:.2,checkerFaceZ:-.38,checkerDepth:.08,stripY:6.5,stripHeight:.14,stripInset:1,panelWidth:4.9,panelHeight:1,panelY:6.3,panelZ:-.36,panelDepth:.16,panelTrim:.08,panelTrimDepth:.08,panelTrimInset:.02,lightCount:5,lightSpacing:1,lightSize:.42,lightY:6.3,lightZ:-.52,lightDepth:.14});function vc(i){let e=i&&Number.isFinite(i.width)?i.width:12,n=Math.max(6,e)/2+Je.postOffset,s=n*2+Je.beamOverhang,r=s-Je.checkerInset,o=2*Math.max(6,Math.round(r/(2*Je.checkerBlock))),a=[];for(let u=0;u<Je.lightCount;u+=1)a.push((u-(Je.lightCount-1)/2)*Je.lightSpacing);let l=Je.panelY+Je.panelHeight/2,c=Je.panelY-Je.panelHeight/2,h=Je.panelZ-Je.panelDepth/2;return{postSpan:n,postWidth:Je.postWidth,postHeight:Je.postHeight,plinthWidth:Je.plinthWidth,plinthHeight:Je.plinthHeight,postTileCount:Je.postTileCount,postTileWidth:Je.postTileWidth,postTileHeight:Je.postTileHeight,postTileStep:Je.postTileStep,postTileY:Je.postTileY,postStripWidth:Je.postStripWidth,postStripHeight:Je.postStripHeight,postStripY:Je.postStripY,postFrontZ:Je.postFrontZ,beamWidth:s,beamY:Je.beamY,beamHeight:Je.beamHeight,beamDepth:Je.beamDepth,checkerWidth:r,checkerCount:o,checkerBlockWidth:r/o,checkerRows:Je.checkerRows,checkerRowHeight:Je.checkerRowHeight,checkerRowOffset:Je.checkerRowOffset,checkerFaceZ:Je.checkerFaceZ,checkerDepth:Je.checkerDepth,stripWidth:s-Je.stripInset,stripY:Je.stripY,stripHeight:Je.stripHeight,panelWidth:Je.panelWidth,panelHeight:Je.panelHeight,panelY:Je.panelY,panelZ:Je.panelZ,panelDepth:Je.panelDepth,panelTop:l,panelBottom:c,panelFrontZ:h,panelTrim:Je.panelTrim,panelTrimDepth:Je.panelTrimDepth,panelTrimZ:h-Je.panelTrimInset,trimTopY:l-Je.panelTrim/2,trimBottomY:c+Je.panelTrim/2,lightCount:Je.lightCount,lightOffsets:a,lightSize:Je.lightSize,lightY:Je.lightY,lightZ:Je.lightZ,lightDepth:Je.lightDepth,lightFrontZ:Je.lightZ-Je.lightDepth/2}}function Df(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>Mc(i,e.s,e.side,e.offset))}function Sc(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>Mc(i,e.s,e.side,e.offset))}function ua(i,e,t,n){let{sample:s}=Ef(i,e),r=Rf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}function Nf(i){let e=i.samples,t=e.length,n=i.width/2,s=Math.max(3,Math.min(6,Math.round(t/70))),r=[];for(let u=0;u<t;u+=1){let f=e[(u-s+t)%t],d=e[(u+s)%t],g=f.tx*d.tz-f.tz*d.tx,x=Math.asin(Math.max(-1,Math.min(1,g)));r.push({i:u,angle:x})}let o=.14,a=Math.max(10,Math.round(t/13)),l=r.filter(u=>Math.abs(u.angle)>o).sort((u,f)=>Math.abs(f.angle)-Math.abs(u.angle)),c=[];for(let u=0;u<l.length&&c.length<8;u+=1){let f=l[u],d=!1;for(let g=0;g<c.length;g+=1){let x=Math.abs(c[g].i-f.i);if(Math.min(x,t-x)<a){d=!0;break}}d||c.push(f)}c.sort((u,f)=>u.i-f.i);let h=[];for(let u=0;u<c.length;u+=1){let f=c[u],d=e[f.i],g=e[(f.i-s+t)%t],x=e[(f.i+s)%t],p=(g.x+x.x)/2-d.x,m=(g.z+x.z)/2-d.z,b=d.tz,y=-d.tx,M=p*b+m*y>=0?1:-1,E=-M,w=null,A=[E,-E],N=[n+1.6,n+2.3,n+3.2];for(let v=0;v<A.length&&!w;v+=1)for(let _=0;_<N.length;_+=1){let R=d.x+b*A[v]*N[_],I=d.z+y*A[v]*N[_];if(Lf(i,R,I)>=n+1.3){w={x:R,z:I,side:A[v]};break}}w&&h.push({x:w.x,z:w.z,ry:d.heading,heading:d.heading,side:w.side,arrow:M===1?1:-1,strength:Math.abs(f.angle),index:f.i})}return h}function kf(i,e,t,n){let s=Math.max(1,e|0),r=Number.isFinite(n)?n:.5,o=[];for(let a=0;a<s;a+=1){let l=((a+r)/s%1+1)%1,c=a%2===0?1:-1,h=Mc(i,l,c,t);o.push({x:h.x,z:h.z,ry:h.ry,heading:h.heading,fraction:l,k:a})}return o}var my=Object.freeze(["base","dusk","night","rain"]),gy=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function Wi(i){return my.indexOf(i)>=0?i:"base"}function Ff(i){return gy[Wi(i)].label}function da(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function Of(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Uf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function xy(i,e){let t=Wi(e);return t==="base"||t==="dusk"||t==="night"?da(i)?"snow":Uf(i)?"rain":null:da(i)?"snow":Of(i)?"dust":"rain"}function zf(i,e){let t=xy(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function Bf(i,e){let t=Wi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:vt(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:vt(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:vt(n.fog||"#b9cfe0","#d98a5a",.5),ground:vt(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:vt(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:vt(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:vt(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:vt(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:vt(n.sky||"#9bbbd6","#05070f",.78),skyTop:vt(n.skyTop||"#3d6a96","#02030a",.82),fog:vt(n.fog||"#b9cfe0","#070b18",.72),ground:vt(n.ground||"#d7e2e8","#0e1218",.65),shoulder:vt(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:vt(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:vt(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:vt(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=da(i),o=Of(i),a=!r&&!o;return{...n,sky:vt(n.sky||"#9bbbd6","#16232e",.72),skyTop:vt(n.skyTop||"#3d6a96","#070d16",.78),fog:vt(n.fog||"#b9cfe0","#1a2a36",.68),ground:vt(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:vt(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:vt(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:vt(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:vt(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}function wc(i,e,t){let n=Math.max(0,i|0),s=Math.max(0,Math.min(n,e|0)),r=[];for(let o=0;o<n;o+=1)t?r.push("green"):r.push(n-1-o<s?"red":"off");return r}var Hf=new pe({vertexColors:!0,roughness:.72,metalness:.12}),Gf=new dt({vertexColors:!0,toneMapped:!1}),Vf=new dt({vertexColors:!0,toneMapped:!1});for(let i of[Hf,Gf,Vf])i.userData.shared=!0;function Wf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Vs(){let i=[],e=[];function t(s,r,o,a,l,c,h,u,f){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new Xe(r,o,a),s,l,c,h,u,f,d),n},glowBox(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new Xe(r,o,a),s,l,c,h,u,f,d),n},cyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(i,new xt(r,o,a,l),s,c,h,u,g,f,d),n},glowCyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(e,new xt(r,o,a,l),s,c,h,u,g,f,d),n},cone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new zt(r,o,a),s,l,c,h,u,f,d),n},glowCone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new zt(r,o,a),s,l,c,h,u,f,d),n},sphere(s,r,o,a,l,c,h=1,u=1,f=1){let d={geo:new Hi(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(d),(h!==1||u!==1||f!==1)&&d.geo.applyMatrix4(new gt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,l,c){return t(e,new Hi(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(i,new li(r,o,a,l,c),s,h,u,f,g,d,x),n},glowTorus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(e,new li(r,o,a,l,c),s,h,u,f,g,d,x),n},build(s){let r=new Pt;if(s){let l=Tc(i.concat(e),Vf);return l&&r.add(l),r}let o=Tc(i,Hf);o&&r.add(o);let a=Tc(e,Gf);return a&&r.add(a),r}};return n}function Tc(i,e){if(!i.length)return null;let t=[],n=new B,s=new Bn,r=new Is,o=new B(1,1,1),a=new gt,l=0;for(let x=0;x<i.length;x+=1){let p=i[x],m=p.geo.index?p.geo.toNonIndexed():p.geo.clone();r.set(p.rx||0,p.ry||0,p.rz||0),s.setFromEuler(r),a.compose(n.set(p.x||0,p.y||0,p.z||0),s,o),m.applyMatrix4(a);let b=m.attributes.position.array,y=m.attributes.normal?m.attributes.normal.array:new Float32Array(b.length),M=m.attributes.uv?m.attributes.uv.array:new Float32Array(b.length/3*2),E=new Ve(p.color),w=b.length/3;t.push({pos:b,nor:y,uv:M,color:E,vc:w}),l+=w,p.geo.dispose(),m.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*3),d=0;for(let x=0;x<t.length;x+=1){let p=t[x];c.set(p.pos,d*3),h.set(p.nor,d*3),u.set(p.uv,d*2);for(let m=0;m<p.vc;m+=1){let b=(d+m)*3;f[b]=p.color.r,f[b+1]=p.color.g,f[b+2]=p.color.b}d+=p.vc}let g=new mt;return g.setAttribute("position",new st(c,3)),g.setAttribute("normal",new st(h,3)),g.setAttribute("uv",new st(u,2)),g.setAttribute("color",new st(f,3)),g.computeBoundingSphere(),new He(g,e)}var Ac=null,Nr=null,Wn=null;function yy(i,e,t){let n=Wi(t);if(Wn&&Wn.track===i&&Wn.atmosphere===n)return Wn;Wn&&(Wn.mat.dispose(),Wn.tex&&Wn.tex.dispose());let s=_y(i,e,n);s.userData.shared=!0;let r=new dt({map:s,toneMapped:!1,side:Ut});return r.userData.shared=!0,Wn={track:i,atmosphere:n,tex:s,mat:r},Wn}function _y(i,e,t){let n=Wf(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let d=0;d<2;d+=1)(f+d)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+d*16,16,16),s.fillRect(496-(f+1)*16,22+d*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=Wi(t),l=a==="base"?"":" \xB7 "+Ff(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let u=new Gt(n);return u.colorSpace=ut,u}function by(){if(Ac)return Ac;let i=Wf(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Gt(i);return t.colorSpace=ut,t.userData.shared=!0,Ac=t,t}function My(){return Nr||(Nr=new dt({map:by(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Nr.userData.shared=!0,Nr)}function vy(i,e,t,n){let s=new Ot(e,t);return new He(s,n)}function Sy(i,e,t){let n=Vs(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(d=>{n.box(h,1.1,l,1.1,d*a,l/2,0),n.glowBox(u,.22,l*.55,.25,d*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,d*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,d*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?u:f,.75,.9,.18,-2.2+d*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+d*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let d=0;d<5;d+=1)n.cone("#b5663c",.5+d%2*.25,1.6,5,-a+1+d*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let d=0;d<7;d+=1)n.box(d%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+d*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",2.6,8,10,.4,4,0),n.box("#10151c",.3,5.6,4.6,-.95,2.9,0),n.torus("#58626b",2.4,.45,5,12,Math.PI,-1.05,5.7,0,0,Math.PI/2,0),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,-1.05,3.2,a*3),n.glowSphere("#ffd58a",.35,6,-1.45,4.6,a*1.9)}),n.box("#5b3a24",.6,.55,7.2,-1.05,6.35,0),n.box("#6b747c",3.2,.7,10.6,.3,8.2,0),n.cone("#eef5fa",4.2,2.4,4,.4,9.8,0,Math.PI/4),n.box("#607a52",1.2,.8,9,-1.7,.4,0);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,c,.85,h*6.2,c/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let u=a[(l+h+c)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function wy(i,e){let t=Vs(),n=vc(i),s=e.accent||"#ffb703",r="#2b333d",o="#f4f7fb",a="#0a0f17";[-1,1].forEach(l=>{let c=l*n.postSpan;t.box(r,n.postWidth,n.postHeight,n.postWidth,c,n.postHeight/2,0),t.box(s,n.plinthWidth,n.plinthHeight,n.plinthWidth,c,n.plinthHeight/2,0);for(let h=0;h<n.postTileCount;h+=1)t.box(h%2===0?o:a,n.postTileWidth,n.postTileHeight,n.checkerDepth,c,n.postTileY+h*n.postTileStep,n.postFrontZ);t.glowBox(s,n.postStripWidth,n.postStripHeight,n.checkerDepth,c,n.postStripY,n.postFrontZ)}),t.box(r,n.beamWidth,n.beamHeight,n.beamDepth,0,n.beamY,0);for(let l=0;l<n.checkerRows;l+=1){let c=n.beamY+(l===0?n.checkerRowOffset:-n.checkerRowOffset);for(let h=0;h<n.checkerCount;h+=1){let u=-n.checkerWidth/2+(h+.5)*n.checkerBlockWidth,f=(h+l)%2===0;t.box(f?o:a,n.checkerBlockWidth,n.checkerRowHeight,n.checkerDepth,u,c,n.checkerFaceZ)}}return t.glowBox(s,n.stripWidth,n.stripHeight,n.beamDepth,0,n.stripY,0),t.box("#070b11",n.panelWidth,n.panelHeight,n.panelDepth,0,n.panelY,n.panelZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimTopY,n.panelTrimZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimBottomY,n.panelTrimZ),t.build(!0)}function Ty(i){let e=new Ot(i.width,1.6);e.rotateX(-Math.PI/2);let t=new He(e,My());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function Ay(i,e){let t=Vs(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function Ey(i,e,t,n){let s=Vs(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=vy(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function Ry(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let u=t(o,a),f=c.index?c.toNonIndexed():c.clone();f.applyMatrix4(h);let d=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(d.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(d.length/3*2),p=f.attributes.color?f.attributes.color.array:null,m=d.length/3;u.pos.push(d),u.nor.push(g),u.uv.push(x),u.col.push(p),u.chunks.push({index:l,start:u.vertices,count:m}),u.vertices+=m,f.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let u=0;u<h.length;u+=1)n(h[u],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),u=new Float32Array(l.vertices*2),f=new Float32Array(l.vertices*3);f.fill(1);let d=0;for(let p=0;p<l.pos.length;p+=1)c.set(l.pos[p],d*3),h.set(l.nor[p],d*3),u.set(l.uv[p],d*2),l.col[p]&&f.set(l.col[p],d*3),d+=l.pos[p].length/3;let g=new mt;g.setAttribute("position",new st(c,3)),g.setAttribute("normal",new st(h,3)),g.setAttribute("uv",new st(u,2)),g.setAttribute("color",new st(f,3)),g.computeBoundingSphere();let x=new He(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function kr(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function Cy(i,e){let t=new Pt,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(X=>new Ve(X));function o(X,G,te){let Z=Math.cos(X.ry),F=Math.sin(X.ry);return{x:X.x+G*Z+te*F,z:X.z-G*F+te*Z}}Sc(i).forEach(function(X,G){for(let te=0;te<3;te+=1)for(let Z=0;Z<14;Z+=1){if((Z+te+G)%2===0)continue;let F=o(X,-1.2+te*1.05,-6+Z*.92);n.push({x:F.x,y:1.49+te*.42,z:F.z,phase:(Z*.7+te*1.3+G)%6.28})}[-1,1].forEach(function(te,Z){let F=o(X,2.25,te*6.1);s.push({x:F.x,y:2.35,z:F.z,ry:X.ry,phase:(G+Z)*1.7})})}),[.18,.38,.58,.78].forEach(function(X,G){let te=G%2===0?1:-1,Z=ua(i,X,te,4.6);for(let le=0;le<5;le+=1){let ge=o(Z,-1.2+le*.6,le%2*.7);n.push({x:ge.x,y:.02,z:ge.z,phase:(le*1.1+G)%6.28})}let F=o(Z,1.9,.2);s.push({x:F.x,y:2.35,z:F.z,ry:Z.ry,phase:G*1.9})});let a=new Xe(.26,.5,.26).toNonIndexed(),l=new Xe(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,u=a.attributes.normal.array,f=l.attributes.normal.array,d=new Float32Array(c.length+h.length),g=new Float32Array(u.length+f.length);d.set(c,0),d.set(h,c.length),g.set(u,0),g.set(f,u.length);let x=new mt;x.setAttribute("position",new st(d,3)),x.setAttribute("normal",new st(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let p=new pe({color:16777215,roughness:.9}),m=new Mn(x,p,n.length),b=new At;for(let X=0;X<n.length;X+=1){let G=n[X];b.position.set(G.x,G.y+.25,G.z),b.rotation.set(0,0,0),b.updateMatrix(),m.setMatrixAt(X,b.matrix),m.setColorAt(X,r[X%r.length])}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.computeBoundingSphere(),m.userData.lux=!0,t.add(m);let y=new Ot(.9,.55),M=new dt({color:16777215,side:Ut,toneMapped:!1}),E=new Mn(y,M,s.length);for(let X=0;X<s.length;X+=1){let G=s[X];b.position.set(G.x,G.y,G.z),b.rotation.set(0,G.ry,0),b.updateMatrix(),E.setMatrixAt(X,b.matrix),E.setColorAt(X,r[(X+2)%r.length])}E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),E.computeBoundingSphere(),E.userData.lux=!0,t.add(E);let w=vc(i),A=new Xe(w.lightSize,w.lightSize,w.lightDepth),N=new dt({color:16777215,toneMapped:!1}),v=new Mn(A,N,w.lightCount),_=i.finish,R=Math.cos(_.heading),I=-Math.sin(_.heading),Y=Math.sin(_.heading),L=Math.cos(_.heading);for(let X=0;X<w.lightCount;X+=1){let G=w.lightOffsets[X];b.position.set(_.x+R*G+Y*w.lightZ,w.lightY,_.z+I*G+L*w.lightZ),b.rotation.set(0,_.heading,0),b.updateMatrix(),v.setMatrixAt(X,b.matrix),v.setColorAt(X,new Ve("#3a1111"))}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.computeBoundingSphere(),t.add(v);let D=new Ve("#ff2f3f"),V=new Ve("#4dff88"),j=new Ve("#3a1111"),q=new At;function $(X,G){for(let F=0;F<n.length;F+=1){let le=n[F],ge=Math.sin(X*2.2+le.phase)*.035;b.position.set(le.x,le.y+.25+ge,le.z),b.rotation.set(0,0,0),b.updateMatrix(),m.setMatrixAt(F,b.matrix)}m.instanceMatrix.needsUpdate=!0;for(let F=0;F<s.length;F+=1){let le=s[F];q.position.set(le.x,le.y,le.z),q.rotation.set(0,le.ry+Math.sin(X*1.7+le.phase)*.12,Math.sin(X*3.1+le.phase)*.18),q.updateMatrix(),E.setMatrixAt(F,q.matrix)}E.instanceMatrix.needsUpdate=!0;let te=w.lightCount,Z;if(G)Z=wc(te,G.lit,G.green);else{let F=X%5,le=F<3?Math.min(te,Math.floor(F/.6)):te;Z=wc(te,le,le===te)}for(let F=0;F<te;F+=1)v.setColorAt(F,Z[F]==="green"?V:Z[F]==="red"?D:j);v.instanceColor&&(v.instanceColor.needsUpdate=!0)}return{group:t,animate:$}}function Py(i,e){let t=Vs(),n=e.chevron[0],s=e.chevron[1];t.box("#1b222b",.26,2.3,.26,0,1.15,0),t.box("#141a22",2.9,1.6,.16,0,2.4,0),t.glowBox(n,2.98,.1,.2,0,3.16,0),t.glowBox(n,2.98,.1,.2,0,1.64,0);let r=i.arrow>=0?1:-1;for(let o=0;o<3;o+=1){let a=(-.82+o*.72)*r;t.glowBox(s,.9,.2,.1,a,2.4+.22,-.12,0,0,-r*Math.PI/4),t.glowBox(s,.9,.2,.1,a,2.4-.22,-.12,0,0,r*Math.PI/4)}return t.build()}function Iy(i,e,t){let n=t%2?1:-1;e==="street"?(i.box("#2f4a3c",.7,1,.7,1,.5,.5),i.box("#b23a2e",.3,.8,.3,-.8,.4,-.6),i.glowBox("#ffd166",.4,.2,.4,-.8,.9,-.6),i.box("#3c4654",.5,.7,1.1,.5,.35,-1)):e==="beach"?(i.cyl("#e8e0cc",.06,.08,2.3,6,.6,1.15,.4),i.cone("#e4573d",1.4,.7,8,.6,2.3,.4),i.glowBox("#f7e7c4",.25,.06,1.5,.6,2.62,.4),i.box("#3aa7b8",1.3,.12,2,-.8,.06,.2,.25),i.box("#d8cfb8",.6,.5,.5,-.5,.25,-1.1)):e==="trail"?([-.6,0,.6].forEach((s,r)=>{i.cyl("#6b4a30",.32,.32,2.4,7,.4,.34+(r===1?.6:0),s,0,Math.PI/2,0)}),i.box("#3f4a52",.16,1.8,.16,-1,.9,.8),i.glowBox("#f2b705",.2,.3,.5,-1,1.65,.8),i.box("#e8e4d8",.2,1.2,.2,-.9,.6,-.9)):e==="yard"?(i.cyl("#b83b2f",.4,.4,1,8,.9,.5,.6),i.cyl("#1f6f8b",.4,.4,1,8,.9,.5,-.3),i.cyl("#d98c1f",.4,.4,1,8,.9,1.5,.15),i.box("#8a6a44",1.5,.16,1.7,-.6,.08,.2),i.box("#8a6a44",1.3,.16,1.5,-.6,.28,.2),i.cone("#ff8a2a",.3,.7,6,-.9,.35,-1)):e==="highway"?(i.cyl("#3f7a4a",.28,.34,2.4,7,.7,1.2,.3),i.cyl("#3f7a4a",.18,.2,1.1,6,.1,1.5,.3,0,Math.PI/2,0),i.cyl("#3f7a4a",.18,.2,.9,6,1.3,1.1,.3,0,Math.PI/2,0),i.box("#4a3a2a",.14,1.9,.14,-.9,.95,-.7),i.glowBox("#f2d3a0",.55,.55,.08,-.9,1.9,-.7,0,0,Math.PI/4),i.torus("#23262b",.5,.2,6,10,Math.PI*2,-.4,.25,1,Math.PI/2,0,0)):e==="quay"?([-1,1].forEach(s=>{i.cyl("#2a3038",.28,.34,.8,8,.8,.4,s*1.1),i.cyl("#2a3038",.14,.14,.2,6,.8,.86,s*1.1)}),i.box("#2b7a94",.9,.5,.7,-.7,.25,.2),i.box("#3a95b0",.8,.5,.6,-.7,.75,.25,.2),i.glowBox("#4ad7ff",.3,.16,.3,-.2,1.1,-1)):e==="alpine"?([-.7,.7].forEach(s=>{i.box("#3a4a52",.12,2.2,.12,.6,1.1,s),i.glowBox("#e74c3c",.16,.36,.16,.6,2.1,s)}),i.sphere("#f4fbff",.55,7,-.6,.4,.2,1.2,.8,1.1),i.sphere("#dfeef8",.36,6,-.7,.95,.3,1.1,.8,1),i.box("#8a3b2a",.7,.25,1.6,-.5,.14,-.9)):e==="motorway"?(i.box("#d9a514",.8,1.7,.6,.9,.85,.4),i.glowBox("#ffe08a",.5,.6,.1,.9,1.2,.05),i.box("#3a4450",.16,1.1,.16,-.8,.55,-.7),i.glowBox("#ff2e88",.22,.28,.2,-.8,1.18,-.7),i.cyl("#ff8a2a",.4,.4,.9,8,-.4,.45,.9),i.glowBox("#f4f7fb",.82,.2,.82,-.4,.56,.9)):e==="market"?(i.cyl("#7a5230",.42,.46,1,8,.8,.5,.6),i.cyl("#5a3c22",.46,.42,.12,8,.8,.55,.6),i.box("#8c6f5a",1.2,.5,1.6,-.8,.25,.3),i.sphere("#d9532f",.22,6,-.5,.68,.1,1,1,1),i.sphere("#f2b705",.2,6,-.9,.68,.4),i.sphere("#3f8f5a",.24,6,-.6,.68,.75),i.box("#2a2f36",.18,1.8,.18,-.2,.9,-1),i.glowBox("#ffe0a6",.34,.34,.34,-.2,1.9,-1)):e==="farm"?(i.cyl("#d9b45a",.7,.7,1.2,10,.8,.7,.2,0,Math.PI/2,0),i.box("#7a5a3a",.16,1.1,.16,-1,.55,.9),i.box("#7a5a3a",.16,1.1,.16,-1,.55,-.2),i.box("#8a6844",.12,.16,1.4,-1,.78,.35),i.box("#8a6844",.12,.16,1.4,-1,.5,.35),i.cyl("#b8bcc2",.26,.3,.7,8,-.2,.35,-1)):e==="switchback"?(i.sphere("#9a5530",.6,7,.8,.45,.5,1.2,.8,1.1),i.sphere("#b76a3e",.42,6,.7,1,.4),i.sphere("#7f4328",.3,6,.85,1.4,.5),i.box("#6a4226",.18,1.6,.18,-.8,.8,-.6),i.glowBox("#f2d3a0",.6,.6,.1,-.8,1.65,-.6,0,0,Math.PI/4),i.box("#7f4328",1.2,.7,1.4,-.4,.35,.9,.3)):e==="pit"?(i.sphere("#7d7a70",.7,6,.9,.5,.4,1.2,.8,1.1),i.sphere("#96928a",.5,6,.6,.95,.2),i.sphere("#615f58",.4,6,1,.35,.9),i.cyl("#e0a83c",.42,.42,.95,8,-.8,.48,-.5),i.glowBox("#f1efe6",.84,.2,.84,-.8,.58,-.5),i.box("#4a4a4a",.16,1.7,.16,-.4,.85,-1),i.glowBox("#e8c547",.66,.66,.1,-.4,1.75,-1,0,0,Math.PI/4)):i.box("#3c4654",.8+Math.abs(n)*.2,.8,.8,.6,.4,.2)}function Xf(i,e,t){let n=new Pt,s=yy(i,e,t),r=new pe({color:16777215,roughness:.72}),o=Pf(i),a=Gs(o.length),l=o.map((_,R)=>o[a[R]]),c=new Mn(new Xe(.36,.14,1.7),r,l.length),h=new At,u=If(e).map(_=>new Ve(_));for(let _=0;_<l.length;_+=1){let R=l[_];h.position.set(R.x,.075,R.z),h.rotation.set(0,R.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(_,h.matrix),c.setColorAt(_,u[R.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let f=Ry(),d=Ty(i);f.addGroup(d,"line",null);let g=wy(i,e);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),Df(i).forEach(function(_,R){let I=Ey(_,e,s.tex,s.mat);I.position.set(_.x,0,_.z),I.rotation.y=_.ry,f.addGroup(I,"sign",R)}),Sc(i).forEach(function(_,R){let I=Ay(_,e);I.position.set(_.x,0,_.z),I.rotation.y=_.ry,f.addGroup(I,"stand",R)}),Cf(i).forEach(function(_,R){let I=Sy(_,i,e);I.position.set(_.x,0,_.z),I.rotation.y=_.ry,_.scale&&_.scale!==1&&I.scale.setScalar(_.scale),f.addGroup(I,"landmark",R)});let x=Dr(e),p=Nf(i);p.forEach(function(_,R){let I=Py(_,x);I.position.set(_.x,0,_.z),I.rotation.y=_.ry,f.addGroup(I,"chevron",R)});let m=10;kf(i,m,5.6,.5).forEach(function(_,R){let I=Vs();Iy(I,x.roadside,R);let Y=I.build();Y.position.set(_.x,0,_.z),Y.rotation.y=_.ry+(R%3-1)*.08,f.addGroup(Y,"roadside",R)});let b=Cy(i,e);n.add(b.group),n.userData.animate=b.animate;let y=f.build(n),M=y.filter(function(_){return _.category==="landmark"}),E=y.filter(function(_){return _.category==="sign"}),w=y.filter(function(_){return _.category==="stand"}),A=y.filter(function(_){return _.category==="chevron"}),N=y.filter(function(_){return _.category==="roadside"});function v(_){for(let Y=0;Y<M.length;Y+=1){let L=M[Y];kr(L.mesh,L.chunks,_.landmarkCount)}for(let Y=0;Y<E.length;Y+=1){let L=E[Y];kr(L.mesh,L.chunks,_.signCount)}for(let Y=0;Y<w.length;Y+=1){let L=w[Y];kr(L.mesh,L.chunks,_.standCount)}let R=Math.max(1,Math.round(p.length*_.keep));for(let Y=0;Y<A.length;Y+=1){let L=A[Y];kr(L.mesh,L.chunks,R)}let I=Math.max(1,Math.round(m*_.keep));for(let Y=0;Y<N.length;Y+=1){let L=N[Y];kr(L.mesh,L.chunks,I)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*_.kerbKeep))),b.group.visible=_.standCount>0}return{group:n,kerbMesh:c,landmarks:M.map(function(_){return _.mesh}),signs:E.map(function(_){return _.mesh}),stands:w.map(function(_){return _.mesh}),applyProfile:v}}var Yf=900,Ly=Math.PI*2;function Ei(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Ws={},qf=null,pa=null,ma=null;function Ic(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Ys(i,e,t){if(i!==qf){for(let n of Object.keys(Ws)){let s=Ws[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Ws[n]}qf=i}return Ws[e]||(Ws[e]=Ic(t())),Ws[e]}function Xs(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Xn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function Ec(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function ga(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,Xs(e.sunGlow,.95)),o.addColorStop(.3,Xs(e.sunGlow,.5)),o.addColorStop(1,Xs(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function Dy(i,e,t){let n=e||ha(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=Ei(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,l,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,l);let f=h.createLinearGradient(0,l,0,l*.42);if(f.addColorStop(0,Xs(n.skyGlow,.85)),f.addColorStop(.3,Xs(n.skyGlow,.26)),f.addColorStop(1,Xs(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,l*.42,a,l*.58),s==="night"){Ec(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){Ec(h,o,a,l);let g=s==="sunset"?360:120,x=172,p=h.createRadialGradient(g,x,8,g,x,150);p.addColorStop(0,"rgba(255,235,180,0.85)"),p.addColorStop(.35,"rgba(255,170,90,0.35)"),p.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=p,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let m=0;m<6;m+=1)h.fillRect(0,118+m*14,512,5)}else if(s==="rain"){Ec(h,o,a,l);let g=Xn(23);for(let p=0;p<28;p+=1){let m=g()*512,b=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(m,b,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Xn(41);for(let x=0;x<24;x+=1){let p=g()*512,m=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(p,m,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),ga(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){ga(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Xn(67);for(let p=0;p<9;p+=1){let m=x()*512,b=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(m,b,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){ga(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let p=0;p<7;p+=1)h.fillRect(0,128+p*16,512,5);let x=Xn(71);for(let p=0;p<12;p+=1){let m=x()*512,b=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(m,b,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){ga(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let p=0;p<6;p+=1)h.fillRect(0,138+p*13,512,4+p%2);let x=Xn(83);for(let p=0;p<7;p+=1){let m=x()*512,b=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(m,b,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Xn(97);for(let p=0;p<30;p+=1){let m=g()*512,b=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(m,b,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let p=h.createRadialGradient(356,176,6,356,176,146);p.addColorStop(0,"rgba(255,244,214,0.75)"),p.addColorStop(.34,"rgba(255,216,164,0.28)"),p.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=p,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let m=Xn(59);for(let b=0;b<12;b+=1){let y=m()*512,M=40+m()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,M,46+m()*70,7+m()*6,0,0,Math.PI*2),h.fill()}}Ny(h,Dr(i).horizon,a,l);let d=new Gt(c);return d.colorSpace=ut,d}function Ny(i,e,t,n){let s=Xn(e.length*37+11|0),r=n*.9,o="rgba(12,18,30,0.72)",a="rgba(22,32,48,0.58)";if(i.save(),e==="skyline"){let l=-10;for(;l<t+10;){let c=16+s()*28,h=30+s()*78;i.fillStyle=l%3===0?o:a,i.fillRect(l,r-h,c,h+30),s()>.35&&i.fillRect(l+c*.4,r-h-12,3,12);for(let u=r-h+8;u<r-4;u+=11)for(let f=l+4;f<l+c-4;f+=8)s()>.42&&(i.fillStyle=s()>.5?"rgba(255,214,140,0.8)":"rgba(120,200,255,0.6)",i.fillRect(f,u,3,4));l+=c+2+s()*8}}else if(e==="islands")for(let l=0;l<4;l+=1){let c=l*150+40+s()*30,h=70+s()*70,u=22+s()*12;i.fillStyle="rgba(24,62,70,0.62)",i.beginPath(),i.ellipse(c,r+6,h,u,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(30,86,84,0.56)",i.beginPath(),i.ellipse(c+h*.35,r+8,h*.45,u*.7,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(10,34,40,0.8)",i.fillRect(c-2,r-u-12,3,18),i.beginPath(),i.ellipse(c+14,r-u-10,16,5,-.4,0,Math.PI*2),i.fill()}else if(e==="peaks"||e==="snowpeaks"){let l=e==="snowpeaks";for(let c=0;c<2;c+=1){i.fillStyle=c===0?"rgba(44,72,96,0.5)":l?"rgba(92,124,150,0.85)":"rgba(28,52,68,0.72)",i.beginPath(),i.moveTo(-20,r+20);let h=-20;for(;h<t+40;){let u=46+s()*70,f=(c===0?48:74)+s()*55;i.lineTo(h+u*.5,r-f),i.lineTo(h+u,r+6),h+=u*(.62+s()*.2)}if(i.lineTo(t+40,r+20),i.closePath(),i.fill(),c===1){i.fillStyle=l?"rgba(235,248,255,0.85)":"rgba(210,228,240,0.38)";for(let u=0;u<5;u+=1){let f=30+u*104+s()*30,d=26+s()*20;i.beginPath(),i.moveTo(f,r-84),i.lineTo(f-d*.6,r-84+d),i.lineTo(f+d*.6,r-84+d),i.closePath(),i.fill()}}}}else if(e==="cranes"){for(let l=0;l<5;l+=1){let c=30+l*108+s()*20,h=58+s()*28;i.strokeStyle="rgba(20,18,26,0.78)",i.lineWidth=4,i.beginPath(),i.moveTo(c,r+12),i.lineTo(c,r-h),i.lineTo(c+46,r-h),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(c,r-h+14),i.lineTo(c+30,r-h),i.stroke(),i.fillStyle="rgba(255,176,80,0.9)",i.fillRect(c+12,r-h+2,4,4)}for(let l=0;l<9;l+=1){let c=30+s()*44;i.fillStyle=l%2?"rgba(22,22,34,0.72)":"rgba(44,32,38,0.62)",i.fillRect(l*58-10,r-12-s()*14,c,28)}}else if(e==="mesas")for(let l=0;l<4;l+=1){let c=-30+l*148+s()*30,h=96+s()*60,u=42+s()*34;i.fillStyle="rgba(126,62,42,0.62)",i.beginPath(),i.moveTo(c,r+14),i.lineTo(c+14,r-u),i.lineTo(c+h-18,r-u),i.lineTo(c+h,r+14),i.closePath(),i.fill(),i.fillStyle="rgba(186,104,64,0.42)",i.fillRect(c+18,r-u+10,h-40,5),i.fillRect(c+12,r-u+24,h-28,4)}else if(e==="harbor"){i.fillStyle="rgba(16,34,48,0.76)",i.fillRect(0,r-8,t,40);for(let l=0;l<9;l+=1){let c=32+s()*46,h=16+s()*22,u=l*58+s()*14-10;i.fillStyle=l%2?"rgba(18,40,56,0.8)":"rgba(28,52,68,0.72)",i.fillRect(u,r-h,c,h+12);for(let f=0;f<3;f+=1)s()>.4&&(i.fillStyle="rgba(255,206,130,0.85)",i.fillRect(u+5+f*9,r-h+6,4,5))}i.fillStyle="rgba(74,215,255,0.7)";for(let l=0;l<6;l+=1)i.fillRect(50+l*86,r-14,5,5)}else if(e==="ring"){i.strokeStyle="rgba(18,20,36,0.72)",i.lineWidth=10,i.beginPath(),i.arc(t*.5,r+40,210,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.strokeStyle="rgba(255,46,136,0.75)",i.lineWidth=2,i.beginPath(),i.arc(t*.5,r+40,216,Math.PI*1.08,Math.PI*1.92),i.stroke();for(let l=0;l<11;l+=1){let c=Math.PI+l/10*Math.PI,h=t*.5+Math.cos(c)*210,u=r+40+Math.sin(c)*210;u<r+6&&(i.fillStyle=l%2?"rgba(255,214,120,0.9)":"rgba(150,210,255,0.85)",i.fillRect(h-2,u-8,4,4))}for(let l=0;l<6;l+=1){let c=30+s()*44;i.fillStyle="rgba(16,18,34,0.78)",i.fillRect(l*96-10,r-c,44,c+20),i.fillStyle="rgba(255,60,150,0.5)",i.fillRect(l*96+30,r-c+10,3,c-12)}}else if(e==="rooftops")for(let l=0;l<10;l+=1){let c=l*56-18+s()*10,h=40+s()*22,u=34+s()*30;i.fillStyle=l%2?"rgba(88,48,36,0.68)":"rgba(66,38,32,0.72)",i.fillRect(c,r-u,h,u+20),i.beginPath(),i.moveTo(c-4,r-u),i.lineTo(c+h*.5,r-u-20),i.lineTo(c+h+4,r-u),i.closePath(),i.fill(),i.fillRect(c+h*.7,r-u-26,7,16);for(let f=0;f<2;f+=1)s()>.3&&(i.fillStyle="rgba(255,224,150,0.85)",i.fillRect(c+8+f*16,r-u+10,6,8))}else if(e==="hills"){for(let l=0;l<2;l+=1){i.fillStyle=l===0?"rgba(52,92,82,0.5)":"rgba(38,78,66,0.72)",i.beginPath(),i.moveTo(-10,r+20);for(let c=-10;c<=t+20;c+=36){let h=r-(l===0?34:22)-Math.sin(c*.018+l)*20-Math.cos(c*.007)*12;i.lineTo(c,h)}i.lineTo(t+20,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(244,240,224,0.75)",i.lineWidth=2;for(let l=0;l<5;l+=1){let c=40+l*104,h=r-44-l%2*14;i.beginPath(),i.moveTo(c,h),i.lineTo(c,h-22),i.moveTo(c,h-22),i.lineTo(c-10,h-40),i.moveTo(c,h-22),i.lineTo(c+11,h-39),i.moveTo(c,h-22),i.lineTo(c-2,h-45),i.stroke()}}else if(e==="canyon")for(let l=0;l<5;l+=1){let c=-20+l*118+s()*26,h=74+s()*44,u=64+s()*44;i.fillStyle="rgba(124,54,30,0.66)",i.beginPath(),i.moveTo(c,r+16),i.lineTo(c+10,r-u),i.lineTo(c+h*.42,r-u-12),i.lineTo(c+h*.6,r-u+6),i.lineTo(c+h,r+16),i.closePath(),i.fill(),i.fillStyle="rgba(214,128,72,0.42)";for(let f=0;f<4;f+=1)i.fillRect(c+12,r-u+16+f*14,h-26,4)}else if(e==="terraces"){for(let l=0;l<4;l+=1){let c=r-l*14;i.fillStyle=l%2?"rgba(88,86,78,0.55)":"rgba(112,108,98,0.5)",i.beginPath(),i.moveTo(-10,r+20),i.lineTo(-10,c-8);for(let h=0;h<=t;h+=64)i.lineTo(h,c-8-(h/64+l)%2*10);i.lineTo(t+10,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(232,226,208,0.5)",i.lineWidth=2;for(let l=0;l<6;l+=1)i.beginPath(),i.moveTo(l*98-10,r-4),i.lineTo(l*98-10,r-46),i.stroke()}else i.fillStyle=a,i.fillRect(0,r-10,t,30);i.restore()}function Zf(i,e,t){return Ys(i,t!=null&&t<1?"skyLow":"sky",function(){return Dy(i,e,t)})}function ky(i){let e=Ei(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Gt(e);return n.colorSpace=ut,n.wrapS=n.wrapT=zn,n.repeat.set(9,9),n.anisotropy=4,n}function Uy(i){return Ys(i,"ground",function(){return ky(i)})}function Fy(i,e){let s=Ei(256,512),r=s.getContext("2d"),o=Xn(101),a=e||fa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let d=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,d,256*.875,2)}let c=a==="wet"?700:1500;for(let f=0;f<c;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let d=30+f*78;r.beginPath(),r.moveTo(d,0);for(let g=0;g<=512;g+=64)r.lineTo(d+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let d=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(d,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(d-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let d=o()*256;r.beginPath(),r.ellipse(d,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let d=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=d+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="cobble"){r.fillStyle="rgba(24,20,18,0.55)",r.fillRect(0,0,256,512);let f=26,d=22;for(let g=0;g*d<512+d;g+=1)for(let x=-1;x*f<256+f;x+=1){let p=x*f+(g%2?f*.5:0),m=g*d,b=58+Math.floor(o()*34);r.fillStyle="rgb("+(b+12)+","+(b+4)+","+b+")";let y=2+o()*1.6;r.beginPath(),r.roundRect?r.roundRect(p+y,m+y,f-y*2,d-y*2,5):r.rect(p+y,m+y,f-y*2,d-y*2),r.fill(),r.fillStyle="rgba(255,232,196,0.13)",r.fillRect(p+y+3,m+y+2,f-y*2-8,2)}}else if(a==="gravel"){r.fillStyle="rgba(214,208,190,0.12)",r.fillRect(0,0,256,512);for(let f=0;f<1800;f+=1){let d=o()*256,g=o()*512,x=1+o()*2.6;r.fillStyle=o()>.45?"rgba(232,226,208,0.5)":"rgba(36,34,30,0.42)",r.beginPath(),r.arc(d,g,x,0,Math.PI*2),r.fill()}r.fillStyle="rgba(226,220,200,0.22)",r.fillRect(256*.24,0,20,512),r.fillRect(256*.68,0,20,512);for(let f=0;f<10;f+=1)r.fillStyle="rgba(90,86,78,0.16)",r.fillRect(0,o()*512,256,3)}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let d=r.createLinearGradient(256,0,186,0);d.addColorStop(0,"rgba(244,251,255,0.92)"),d.addColorStop(.45,"rgba(228,242,250,0.55)"),d.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=d,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new Gt(s);return u.colorSpace=ut,u.wrapS=ln,u.wrapT=zn,u.anisotropy=8,u}function Oy(i,e){return Ys(i,"road",function(){return Fy(i,e)})}function zy(i,e){let n=Ei(256,256),s=n.getContext("2d"),r=Xn(e.length*29+7);if(s.fillStyle=i.shoulder,s.fillRect(0,0,256,256),e==="sidewalk"){s.strokeStyle="rgba(20,24,32,0.35)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",s.fillRect(r()*256,r()*256,3,3)}else if(e==="boardwalk"){s.strokeStyle="rgba(58,34,18,0.42)",s.lineWidth=3;for(let a=0;a<=256;a+=26)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<700;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.12)":"rgba(60,34,16,0.14)",s.fillRect(r()*256,Math.floor(r()*10)*26+3,10+r()*30,2)}else if(e==="gravel")for(let a=0;a<1900;a+=1)s.fillStyle=r()>.45?"rgba(240,236,222,0.5)":"rgba(40,38,34,0.42)",s.beginPath(),s.arc(r()*256,r()*256,1+r()*2.8,0,Math.PI*2),s.fill();else if(e==="steel"||e==="wetdock"||e==="concrete"){s.strokeStyle="rgba(0,0,0,0.3)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<900;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3);if(e==="wetdock")for(let a=0;a<14;a+=1)s.fillStyle="rgba(160,220,255,0.14)",s.beginPath(),s.ellipse(r()*256,r()*256,14+r()*30,6+r()*16,0,0,Math.PI*2),s.fill()}else if(e==="sand"||e==="dirt"){s.strokeStyle="rgba(255,224,170,0.16)",s.lineWidth=3;for(let a=0;a<16;a+=1){let l=a*17+5;s.beginPath();for(let c=0;c<=256;c+=24){let h=l+Math.sin((c+a*31)*.04)*4;c===0?s.moveTo(c,h):s.lineTo(c,h)}s.stroke()}for(let a=0;a<800;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.14)":"rgba(70,40,20,0.14)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3)}else if(e==="snow"){for(let a=0;a<24;a+=1)s.fillStyle="rgba(255,255,255,0.38)",s.beginPath(),s.ellipse(r()*256,r()*256,24+r()*44,8+r()*16,0,0,Math.PI*2),s.fill();for(let a=0;a<500;a+=1)s.fillStyle="rgba(150,185,215,0.25)",s.fillRect(r()*256,r()*256,2+r()*3,2)}else if(e==="cobble"){s.strokeStyle="rgba(40,28,18,0.4)",s.lineWidth=2;for(let a=0;a<=256;a+=24){s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let l=a/24%2?12:0;l<=256;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+24),s.stroke()}for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,232,190,0.12)":"rgba(50,32,18,0.12)",s.fillRect(r()*256,r()*256,4+r()*5,3)}else if(e==="grass")for(let a=0;a<2200;a+=1){s.strokeStyle=r()>.5?"rgba(220,244,170,0.28)":"rgba(30,74,34,0.3)",s.lineWidth=1.4;let l=r()*256,c=r()*256;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(r()-.5)*4,c-4-r()*6),s.stroke()}let o=new Gt(n);return o.colorSpace=ut,o.wrapS=zn,o.wrapT=zn,o.anisotropy=4,o}function By(i,e){return Ys(i,"shoulder",function(){return zy(i,e)})}function Hy(i,e){let t=Ei(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Gt(t);return s.colorSpace=ut,s.wrapS=ln,s.wrapT=zn,s.anisotropy=8,s}function Gy(i,e){return Ys(i,"kerb",function(){return Hy(i,e)})}function Kf(){if(ma)return ma;let i=Ei(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Gt(i);return n.colorSpace=ut,n.wrapS=ln,n.wrapT=zn,ma=Ic(n),ma}function Vy(i){let e=Ei(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Gt(e);return n.colorSpace=ut,n}function Lc(i){return Ys(i,"window",function(){return Vy(i)})}function qs(){if(pa)return pa;let i=Ei(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Gt(i);return n.colorSpace=ut,pa=Ic(n),pa}function Ur(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let u=0;u<r;u+=1){let f=i[u],d=f.tz,g=-f.tx;o[u*6]=f.x+d*(c+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(c+e),o[u*6+3]=f.x+d*(c-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(c-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,d=u*2,g=u*2+1,x=f*2,p=f*2+1;l.push(d,g,x,g,p,x)}let h=new mt;return h.setAttribute("position",new st(o,3)),h.setAttribute("uv",new st(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Et(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Xi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Fr=null,xa=null,Cc=null,Rc=4;function Wy(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<Rc;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/Ly+.5)*Rc)%Rc;n[a].push(s)}return n.filter(function(s){return s.length>0})}function Ee(i,e,t,n,s,r){return n.length?$f(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Pc(i,e,t,n,s,r,o){return n.length?$f(i,e,t,n,s,s,r,o):null}function $f(i,e,t,n,s,r,o,a){let l=Wy(n,Cc),c=null;for(let h=0;h<l.length;h+=1){let u=l[h],f=a&&Fr?Gs(u.length):u.map(function(p,m){return m}),d=f.map(function(p){return n[u[p]]}),g=new Mn(e,t,d.length),x=new At;for(let p=0;p<d.length;p+=1){let m=d[p];x.position.set(m.x,m.y||0,m.z),x.rotation.set(m.rx||0,m.ry||0,m.rz||0);let b=m.scale||1;x.scale.set(m.sx||b,m.sy||b,m.sz||b),x.updateMatrix(),g.setMatrixAt(p,x.matrix);let y=r[u[f[p]]];y&&g.setColorAt(p,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),xa&&xa.push(g),a&&Fr&&Fr.push({mesh:g,total:d.length,key:a}),c||(c=g)}return c}function Yi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new mt;o.setAttribute("position",new st(r,3));let a=new ks({map:qs(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ft,depthWrite:!1,sizeAttenuation:!0}),l=new wr(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function Xy(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],p=g%2===0?-1:1,m=Et(x,p,s+1.25),b={x:m.x,y:2.8+g%3*.8,z:m.z,ry:m.ry};(g%2===0?l:c).push(b)}let h=new Xe(.12,.32,2.4),u=new pe({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new pe({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),d=i.children.length;Ee(i,h,u,l,!1),Ee(i,h,f,c,!1);for(let g=d;g<i.children.length;g+=1)i.children[g].userData.lux=!0;Yi(i,l.concat(c),n.secondary,2.4,.38)}function Yy(i,e,t){let n=new Pt,s=i.width/2,r=!!e.wet||fa(i)==="wet",o=fa(i),a=t||ha(e),l=Dr(e),c=new He(Ur(i.samples,s+2.4,.012,7),new pe({color:16777215,roughness:r||l.shoulder==="wetdock"?.38:.98,metalness:r||l.shoulder==="steel"||l.shoulder==="wetdock"?.3:.02,side:Ut,map:By(e,l.shoulder)}));c.receiveShadow=!0,n.add(c);let h=new He(Ur(i.samples,s,.03,5.5),new pe({map:Oy(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:Ut}));h.receiveShadow=!0,n.add(h);let u=new pe({map:Gy(e,a),roughness:.5,metalness:.05,side:Ut});for(let f=-1;f<=1;f+=2){let d=new He(Ur(i.samples,.28,.046,1.8,f*(s-.3)),u);n.add(d)}if(r){let f=new He(Ur(i.samples,s*.96,.04,8),new dt({map:Kf(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}));f.userData.lux=!0,n.add(f);let d=new dt({map:qs(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ft,depthWrite:!1,side:Ut}),g=new Ot(1,1);g.rotateX(-Math.PI/2);let x=i.samples.length,p=[];for(let b=0;b<14;b+=1){let y=i.samples[Math.floor(b/14*x)],M=y.tz,E=-y.tx,A=(b%2===0?1:-1)*(s*.35+b*7%3*.8);p.push({x:y.x+M*A,y:.052,z:y.z+E*A,ry:y.heading,sx:2.4+b%3,sz:5+b%4})}let m=n.children.length;Ee(n,g,d,p,!1,"keep");for(let b=m;b<n.children.length;b+=1)n.children[b].userData.lux=!0}else{let f=new He(Ur(i.samples,s*.92,.041,7),new dt({map:Kf(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ft,depthWrite:!1}));f.userData.lux=!0,n.add(f)}return n}function mn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],u=Et(h,l,t);(l<0?o:a).push(Object.assign(u,{k:c}))}return{left:o,right:a,count:r}}function qy(i,e,t){let n=i.width/2,s=mn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(_=>{_.k%4===0?o.push({x:_.x,y:.4,z:_.z,ry:_.ry}):r.push({x:_.x,y:.4,z:_.z,ry:_.ry})});let a=new Xe(.55,.8,3.2);Ee(t,a,new pe({color:3422786,roughness:.9}),r,!0,"keep"),Ee(t,a,new pe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new Xe(.22,7.2,.22),c=new Xe(1.5,.26,.6),h=new pe({color:2764598,roughness:.8}),u=new pe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new Ot(1,1);f.rotateX(-Math.PI/2);let d=new dt({map:qs(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ft,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],p=[],m=[];for(let _=0;_<g;_+=1){let R=_%2===0?-1:1,I=i.samples[Math.floor(_/g*i.samples.length)],Y=Et(I,R,n+2.3);x.push({x:Y.x,y:3.6,z:Y.z,ry:Y.ry}),p.push({x:Y.x,y:7.35,z:Y.z,ry:Y.ry}),m.push({x:Y.x,y:.05,z:Y.z,ry:0,scale:15})}Ee(t,l,h,x,!1,"lampKeep"),Ee(t,c,u,p,!1,"lampKeep"),Ee(t,f,d,m,!1,"lampKeep"),Yi(t,p.map(_=>({x:_.x,y:_.y-.2,z:_.z})),e.windowColor,3.4,.6);let b=Lc(e),y=new pe({color:790551,roughness:.95}),M=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],E=M.map(_=>new pe({color:_,roughness:.85,emissive:16777215,emissiveMap:b,emissiveIntensity:1.25})),w=M.map(()=>[]),A=[],N=Math.max(14,Math.round(i.length/17));for(let _=0;_<N;_+=1){let R=i.samples[Math.floor(_/N*i.samples.length)],I=Xi(i,R),Y=n+14+_*7%12,L=8+_*5%6,D=8+_*3%5,V=10+_*13%19,j=R.x+I.x*Y,q=R.z+I.z*Y,$=R.heading+(_%3-1)*.14;w[_%M.length].push({x:j,y:V/2,z:q,ry:$,sx:L,sy:V,sz:D}),A.push({x:j,y:V+.16,z:q,ry:$,sx:L+.5,sy:.32,sz:D+.5})}let v=new Xe(1,1,1);for(let _=0;_<w.length;_+=1)Ee(t,v,E[_],w[_],!1,"keep");Ee(t,v,y,A,!1,"keep")}function Zy(i,e,t){let n=i.width/2,s=mn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(M=>{M.k%2===0?r.push({x:M.x,y:.35,z:M.z,ry:M.ry}):o.push({x:M.x,y:.35,z:M.z,ry:M.ry})});let a=new Xe(.35,.7,2.6);Ee(t,a,new pe({color:15789540,roughness:.65}),r,!0,"keep"),Ee(t,a,new pe({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let M=0;M<c;M+=1){let E=M%2===0?-1:1,w=i.samples[Math.floor(M/c*i.samples.length)],A=Et(w,E,n+6+M*11%16),N=1.2+M*7%18/10;l.push({x:A.x,y:N*.35,z:A.z,ry:M*1.7,scale:N})}Ee(t,new Gn(1,0),new pe({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let M=0;M<h;M+=1){let E=M%2===0?-1:1,w=i.samples[Math.floor(M/h*i.samples.length)],A=Et(w,E,n+4+M*7%10),N=.8+M*5%7/10;u.push({x:A.x,y:2.3*N,z:A.z,ry:M*.7,rz:(M%5-2)*.04,scale:N}),f.push({x:A.x+(M%3-1)*.2,y:5.1*N,z:A.z,ry:M*.9,scale:N})}Ee(t,new xt(.16,.28,4.8,6),new pe({color:7031344,roughness:.95}),u,!1,"keep");let d=new pe({color:3111492,roughness:.9});Ee(t,new zt(1.7,1.2,6),d,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],p=[];for(let M=0;M<g;M+=1){let E=M%2===0?-1:1,w=i.samples[Math.floor(M/g*i.samples.length)],A=Et(w,E,n+2.2);x.push({x:A.x,y:3.3,z:A.z,ry:A.ry}),p.push({x:A.x,y:6.75,z:A.z,ry:A.ry})}Ee(t,new xt(.1,.14,6.6,6),new pe({color:4931640,roughness:.7}),x,!1,"lampKeep"),Ee(t,new Xe(1.1,.24,.5),new pe({color:16769704,emissive:16766346,emissiveIntensity:1.8}),p,!1,"lampKeep");let m=i.bounds,b=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[];for(let M=0;M<7;M+=1){let E=M/7*Math.PI*2+.35,w=b*.72+60+M%3*24;y.push({x:m.cx+Math.sin(E)*w,y:6+M%3*3,z:m.cz+Math.cos(E)*w,ry:M*.7,sx:1.6+M%3*.5,sy:.5+M%2*.25,sz:1.3+(M+1)%3*.4})}Ee(t,new zt(34,26,7),new pe({color:3103836,roughness:1}),y,!1)}function Ky(i,e,t){let n=i.width/2,s=mn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),Ee(t,new Xe(.2,1.3,.2),new pe({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new zt(1.15,4.6,6),a=new pe({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=Gs(l),h=[],u=[],f=[new Ve("#1f4a36"),new Ve("#2a5d42"),new Ve("#1b4030")];for(let y=0;y<c.length;y+=1){let M=c[y],E=M%2===0?-1:1,w=i.samples[Math.floor(M/l*i.samples.length)],A=Et(w,E,n+4.5+M*13%20),N=.75+M*7%10/10;h.push({x:A.x,y:2.2*N,z:A.z,ry:M*.9,scale:N}),u.push(f[M%f.length])}h.length&&Pc(t,o,a,h,u,!1,"keep");let d=[];for(let y=0;y<28;y+=1){let M=y%2===0?1:-1,E=i.samples[Math.floor(y/28*i.samples.length)],w=Et(E,M,n+5+y*17%18),A=.8+y*5%14/10;d.push({x:w.x,y:A*.3,z:w.z,ry:y*1.3,scale:A})}Ee(t,new Gn(1,0),new pe({color:7766667,roughness:1}),d,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],p=[];for(let y=0;y<g;y+=1){let M=y%2===0?-1:1,E=i.samples[Math.floor(y/g*i.samples.length)],w=Et(E,M,n+2.1);x.push({x:w.x,y:2.9,z:w.z,ry:w.ry}),p.push({x:w.x,y:5.85,z:w.z,ry:w.ry})}Ee(t,new xt(.1,.14,5.8,6),new pe({color:4936796,roughness:.7}),x,!1,"lampKeep"),Ee(t,new Xe(.8,.26,.5),new pe({color:16774358,emissive:16769704,emissiveIntensity:2}),p,!1,"lampKeep");let m=new zt(52,70,6),b=[];for(let y=0;y<9;y+=1){let M=y/9*Math.PI*2+.3,E=190+y%3*28,w=.7+y%3*.25;b.push({x:i.bounds.cx+Math.sin(M)*E,y:30*w,z:i.bounds.cz+Math.cos(M)*E,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}Ee(t,m,new pe({color:10467273,roughness:1}),b,!1)}function Jf(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new Xe(2.5,2.6,6.2);a.translate(0,1.3,0);let l=mn(i,10,n+.9),c=l.left.concat(l.right).map(I=>({x:I.x,y:.45,z:I.z,ry:I.ry}));Ee(t,new Xe(.5,.9,2.6),new pe({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let I=-1;I<=1;I+=2)for(let Y=0;Y<u;Y+=1){let L=r[Math.floor(Y/u*o)],D=Et(L,I,n+3.4),V=h[(Y+(I>0?2:0))%h.length];V.push({x:D.x,y:0,z:D.z,ry:D.ry+(Y%2*.18-.09)}),Y%4===1&&V.push({x:D.x,y:2.6,z:D.z,ry:D.ry+.12})}for(let I=0;I<s.length;I+=1)h[I].length&&Ee(t,a,new pe({color:s[I],roughness:.75,metalness:.2}),h[I],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],d=new Xe(1,1,1),g=new pe({color:1317150,roughness:.9}),x=f.map(()=>[]),p=[],m=Math.max(6,Math.round(i.length/55));for(let I=0;I<m;I+=1){let Y=r[Math.floor((I+.4)/m*o)],L=Xi(i,Y),D=n+20+I*7%9,V=12+I%3*3,j=8+I%2*3,q=5+I%3*2,$=Y.x+L.x*D,X=Y.z+L.z*D,G=Y.heading+(I%3-1)*.1;x[I%f.length].push({x:$,y:q/2,z:X,ry:G,sx:V,sy:q,sz:j}),p.push({x:$,y:q+.22,z:X,ry:G,sx:V+.5,sy:.44,sz:j+.5})}for(let I=0;I<x.length;I+=1)Ee(t,d,new pe({color:f[I],roughness:.85,metalness:.15}),x[I],!1,"keep");Ee(t,d,g,p,!1,"keep");let b=new pe({color:2763565,roughness:.85}),y=new pe({color:16765578,emissive:16757575,emissiveIntensity:2.2}),M=new Xe(.24,8,.24),E=new Xe(1.4,.28,.7),w=new Ot(1,1);w.rotateX(-Math.PI/2);let A=new dt({map:qs(),color:16757575,transparent:!0,opacity:.18,blending:Ft,depthWrite:!1}),N=[],v=[],_=[],R=Math.max(5,Math.round(i.length/62));for(let I=0;I<R;I+=1){let Y=I%2===0?-1:1,L=r[Math.floor(I/R*o)],D=Et(L,Y,n+2.2);N.push({x:D.x,y:4,z:D.z,ry:D.ry}),v.push({x:D.x,y:8.15,z:D.z,ry:D.ry}),_.push({x:D.x,y:.05,z:D.z,ry:0,scale:15})}Ee(t,M,b,N,!1,"lampKeep"),Ee(t,E,y,v,!1,"lampKeep"),Ee(t,w,A,_,!1,"lampKeep"),Yi(t,v.map(I=>({x:I.x,y:I.y-.15,z:I.z})),"#ffb347",3.2,.55)}function Jy(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,l=n.maxZ+s,c=t.height||26,h=t.count||320,u=new Float32Array(h*3);for(let x=0;x<h;x+=1)u[x*3]=r+Math.random()*(o-r),u[x*3+1]=Math.random()*c,u[x*3+2]=a+Math.random()*(l-a);let f=new mt;f.setAttribute("position",new st(u,3));let d=new ks({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new wr(f,d);f.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:l,height:c,speed:t.speed,driftX:t.driftX||0}}function $y(i,e,t){let n=i.width/2,s=mn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(N=>{r.push({x:N.x,y:.55,z:N.z,ry:N.ry}),N.k%3===0&&o.push({x:N.x,y:1.12,z:N.z,ry:N.ry})}),Ee(t,new Xe(.28,1.1,2.8),new pe({color:7031350,roughness:.9}),r,!0,"keep"),Ee(t,new Xe(.3,.16,.5),new pe({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new xt(.3,.38,3.6,6),l=new xt(.16,.18,1.5,6),c=new pe({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let N=0;N<f;N+=1){let v=N%2===0?-1:1,_=i.samples[Math.floor(N/f*i.samples.length)],R=Et(_,v,n+4+N*11%18),I=.8+N*7%10/10;h.push({x:R.x,y:1.8*I,z:R.z,ry:N*1.1,scale:I}),u.push({x:R.x+v*.42*I,y:2.3*I,z:R.z,ry:0,scale:I}),N%3===0&&u.push({x:R.x-v*.38*I,y:2.7*I,z:R.z+.2,ry:0,scale:I})}Ee(t,a,c,h,!0,"keep"),Ee(t,l,c,u,!0,"keep");let d=[],g=Math.max(20,Math.round(i.length/11));for(let N=0;N<g;N+=1){let v=N%2===0?1:-1,_=i.samples[Math.floor(N/g*i.samples.length)],R=Et(_,v,n+7+N*17%22),I=1.1+N*5%16/10;d.push({x:R.x,y:I*.4,z:R.z,ry:N*1.4,scale:I})}Ee(t,new Gn(1,0),new pe({color:11034426,roughness:1}),d,!0,"keep");let x=new pe({color:9063480,roughness:1}),p=new xt(18,26,34,7),m=[];for(let N=0;N<7;N+=1){let v=N/7*Math.PI*2+.4,_=190+N%3*30,R=.6+N%3*.25;m.push({x:i.bounds.cx+Math.sin(v)*_,y:16*R,z:i.bounds.cz+Math.cos(v)*_,ry:0,sx:.8+N%2*.4,sy:R,sz:.8+(N+1)%2*.4})}Ee(t,p,x,m,!1);let b=new pe({color:3813163,roughness:.8}),y=new pe({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),M=Math.max(4,Math.round(i.length/110)),E=[],w=[];for(let N=0;N<M;N+=1){let v=i.samples[Math.floor((N+.5)/M*i.samples.length)],_=Et(v,N%2===0?-1:1,n+3.2);E.push({x:_.x,y:2.7,z:_.z,ry:_.ry}),w.push({x:_.x,y:5.1,z:_.z,ry:_.ry})}Ee(t,new Xe(.22,5.4,.22),b,E,!1,"keep"),Ee(t,new Xe(3.2,1.3,.14),y,w,!1,"keep");let A=new He(new Us(24,24),new dt({color:16761466,fog:!1}));A.position.set(i.bounds.cx-130,42,i.bounds.cz-150),A.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(A)}function jy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=mn(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(F=>{F.k%3===0?c.push({x:F.x,y:.45,z:F.z,ry:F.ry}):l.push({x:F.x,y:.45,z:F.z,ry:F.ry})});let h=new Xe(.4,.9,2.4);Ee(t,h,new pe({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),Ee(t,h,new pe({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new Xe(2.5,2.6,6.2);f.translate(0,1.3,0);let d=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let F=-1;F<=1;F+=2)for(let le=0;le<g;le+=1){let ge=s[Math.floor(le/g*r)],oe=Et(ge,F,n+3.6),Me=d[(le+(F>0?2:0))%d.length];Me.push({x:oe.x,y:0,z:oe.z,ry:oe.ry+(le%2*.16-.08)}),le%5===2&&Me.push({x:oe.x,y:2.6,z:oe.z,ry:oe.ry+.1})}for(let F=0;F<u.length;F+=1)d[F].length&&Ee(t,f,new pe({color:u[F],roughness:.45,metalness:.35}),d[F],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],p=new Xe(1,1,1),m=new pe({color:1120801,roughness:.9}),b=x.map(()=>[]),y=[],M=Math.max(6,Math.round(i.length/55));for(let F=0;F<M;F+=1){let le=s[Math.floor((F+.4)/M*r)],ge=Xi(i,le),oe=n+20+F*7%9,Me=12+F%3*3,Se=8+F%2*3,Te=5+F%3*2,Ze=le.x+ge.x*oe,U=le.z+ge.z*oe,_e=le.heading+(F%3-1)*.1;b[F%x.length].push({x:Ze,y:Te/2,z:U,ry:_e,sx:Me,sy:Te,sz:Se}),y.push({x:Ze,y:Te+.24,z:U,ry:_e,sx:Me+.6,sy:.48,sz:Se+.6})}for(let F=0;F<b.length;F+=1)Ee(t,p,new pe({color:x[F],roughness:.75,metalness:.15}),b[F],!1,"keep");Ee(t,p,m,y,!1,"keep");let E=i.bounds,w=new pe({color:531240,roughness:.12,metalness:.78}),A=new Ot(160,Math.max(220,E.maxZ-E.minZ+220));A.rotateX(-Math.PI/2),[-1,1].forEach(F=>{let le=new He(A,w);le.position.set(F<0?E.minX-84:E.maxX+84,.008,E.cz),t.add(le)});let N=new Ot(1,1);N.rotateX(-Math.PI/2);let v=new dt({color:o,transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}),_=[];for(let F=0;F<16;F+=1){let le=F%2===0?-1:1,ge=E.minZ+F*37%Math.max(1,E.maxZ-E.minZ),oe=le<0?E.minX-84+(F%5*18-36):E.maxX+84+(F%5*18-36);_.push({x:oe,y:.02,z:ge,ry:0,sx:2.2,sz:26})}Ee(t,N,v,_,!1,"keep");let R=new Xe(.24,8.4,.24),I=new Xe(1.5,.28,.72),Y=new pe({color:2765627,roughness:.7,metalness:.4}),L=new pe({color:o,emissive:o,emissiveIntensity:2.6}),D=qs(),V=new Ot(1,1);V.rotateX(-Math.PI/2);let j=new dt({map:D,color:o,transparent:!0,opacity:.26,blending:Ft,depthWrite:!1}),q=new dt({map:D,color:o,transparent:!0,opacity:.35,blending:Ft,depthWrite:!1}),$=Math.max(6,Math.round(i.length/40)),X=[],G=[],te=[],Z=[];for(let F=0;F<$;F+=1){let le=F%2===0?-1:1,ge=s[Math.floor(F/$*r)],oe=Et(ge,le,n+2.3);X.push({x:oe.x,y:4.2,z:oe.z,ry:oe.ry}),G.push({x:oe.x,y:8.55,z:oe.z,ry:oe.ry}),te.push({x:oe.x,y:.06,z:oe.z,ry:0,scale:16}),Z.push({x:ge.x,y:.062,z:ge.z,ry:ge.heading,sx:2.6,sz:16})}Ee(t,R,Y,X,!1,"lampKeep"),Ee(t,I,L,G,!1,"lampKeep"),Ee(t,V,j,te,!1,"lampKeep"),Ee(t,V,q,Z,!1,"lampKeep"),Yi(t,G.map(F=>({x:F.x,y:F.y-.2,z:F.z})),o,3.6,.65)}function Qy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=mn(i,8,n+1.5);a.left.concat(a.right).forEach((y,M)=>{let E=1.4+M*7%10/10;o.push({x:y.x,y:.35*E,z:y.z,ry:M*1.1,scale:E})}),Ee(t,new na(1,1),new pe({color:15397624,roughness:.95}),o,!0,"keep");let l=mn(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));Ee(t,new Xe(.16,3,.16),new pe({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=Gs(h),f=[],d=[],g=[],x=[new Ve("#1c4034"),new Ve("#245244"),new Ve("#18362c")];for(let y=0;y<u.length;y+=1){let M=u[y],E=M%2===0?-1:1,w=s[Math.floor(M/h*r)],A=Et(w,E,n+5+M*13%22),N=.75+M*7%10/10;f.push({x:A.x,y:2.3*N,z:A.z,ry:M*.9,scale:N}),d.push({x:A.x,y:3.7*N,z:A.z,ry:M*.9,scale:N}),g.push(x[M%x.length])}if(f.length){let y=new zt(1.15,4.8,7),M=new pe({color:16777215,roughness:.95}),E=new zt(.78,2.4,7),w=new pe({color:15923452,roughness:.9});Pc(t,y,M,f,g,!1,"keep"),Pc(t,E,w,d,d.map(function(){return null}),!1,"keep")}let p=[];for(let y=0;y<26;y+=1){let M=y%2===0?1:-1,E=s[Math.floor(y/26*r)],w=Et(E,M,n+6+y*17%20),A=.8+y*5%14/10;p.push({x:w.x,y:A*.3,z:w.z,ry:y*1.3,scale:A})}Ee(t,new Gn(1,0),new pe({color:10465987,roughness:1}),p,!0,"keep");let m=new zt(50,76,6),b=[];for(let y=0;y<8;y+=1){let M=y/8*Math.PI*2+.2,E=190+y%3*26,w=.7+y%3*.25;b.push({x:i.bounds.cx+Math.sin(M)*E,y:32*w,z:i.bounds.cz+Math.cos(M)*E,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}Ee(t,m,new pe({color:15003382,roughness:1}),b,!1)}function e2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=mn(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(G=>{l.push({x:G.x,y:.55,z:G.z,ry:G.ry}),G.k%3===0&&c.push({x:G.x,y:.15,z:G.z,ry:G.ry})}),Ee(t,new Xe(.3,.55,2.2),new pe({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),Ee(t,new Xe(.3,.18,.6),new pe({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new Xe(.24,9,.24),u=new Xe(1.8,.28,.7),f=new pe({color:2830908,roughness:.7,metalness:.4}),d=new pe({color:o,emissive:o,emissiveIntensity:2.8}),g=qs(),x=new Ot(1,1);x.rotateX(-Math.PI/2);let p=new dt({map:g,color:o,transparent:!0,opacity:.2,blending:Ft,depthWrite:!1}),m=Math.max(8,Math.round(i.length/38)),b=[],y=[],M=[];for(let G=0;G<m;G+=1){let te=G%2===0?-1:1,Z=s[Math.floor(G/m*r)],F=Et(Z,te,n+2.4);b.push({x:F.x,y:4.5,z:F.z,ry:F.ry}),y.push({x:F.x,y:9.15,z:F.z,ry:F.ry}),M.push({x:F.x,y:.055,z:F.z,ry:0,scale:19})}Ee(t,h,f,b,!1,"lampKeep"),Ee(t,u,d,y,!1,"lampKeep"),Ee(t,x,p,M,!1,"lampKeep"),Yi(t,y.map(G=>({x:G.x,y:G.y-.2,z:G.z})),o,3.8,.65);let E=new pe({color:4871523,roughness:.55,metalness:.5}),w=new pe({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),A=new pe({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),N=Math.max(3,Math.round(i.length/170)),v=[],_=[],R=[],I=[];for(let G=0;G<N;G+=1){let te=s[Math.floor((G+.5)/N*r)],Z=Math.sin(te.heading),F=Math.cos(te.heading),le=Math.cos(te.heading),ge=-Math.sin(te.heading);[-1,1].forEach(oe=>{v.push({x:te.x+le*oe*(n+1.2),y:4.1,z:te.z+ge*oe*(n+1.2),ry:te.heading})}),_.push({x:te.x,y:8,z:te.z,ry:te.heading}),R.push({x:te.x,y:6.4,z:te.z,ry:te.heading}),I.push({x:te.x+Z*.02,y:5.55,z:te.z+F*.02,ry:te.heading})}Ee(t,new Xe(.45,8.2,.45),E,v,!1,"keep"),Ee(t,new Xe(i.width+3.2,.7,.7),E,_,!1,"keep"),Ee(t,new Xe(6.2,2.1,.18),w,R,!1,"keep"),Ee(t,new Xe(5.4,.16,.22),A,I,!1,"keep");let Y=Lc(e),L=new pe({color:527122,roughness:.95}),D=e.buildingColors||["#101626","#151b2a","#0b101d"],V=D.map(G=>new pe({color:G,roughness:.85,emissive:16777215,emissiveMap:Y,emissiveIntensity:1.35})),j=new Xe(1,1,1),q=D.map(()=>[]),$=[],X=Math.max(18,Math.round(i.length/19));for(let G=0;G<X;G+=1){let te=s[Math.floor(G/X*r)],Z=Xi(i,te),F=n+22+G*11%18,le=9+G*5%7,ge=9+G*3%6,oe=16+G*13%28,Me=te.x+Z.x*F,Se=te.z+Z.z*F,Te=te.heading+(G%3-1)*.12;q[G%D.length].push({x:Me,y:oe/2,z:Se,ry:Te,sx:le,sy:oe,sz:ge}),$.push({x:Me,y:oe+.2,z:Se,ry:Te,sx:le+.6,sy:.4,sz:ge+.6})}for(let G=0;G<q.length;G+=1)Ee(t,j,V[G],q[G],!1,"keep");Ee(t,j,L,$,!1,"keep")}function t2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=mn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));Ee(t,new Xe(.55,.76,1.8),new pe({color:10127984,roughness:.95}),a,!0,"keep");let l=Lc(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new pe({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),u=c.map(()=>[]),f=[],d=Math.max(14,Math.round(i.length/12)),g=new Xe(1,1,1);for(let v=0;v<d;v+=1){let _=s[Math.floor(v/d*r)],R=Xi(i,_),I=n+9+v*5%7,Y=7+v*5%5,L=7+v*3%4,D=8+v*11%13,V=_.x+R.x*I,j=_.z+R.z*I,q=_.heading+(v%3-1)*.08;u[v%c.length].push({x:V,y:D/2,z:j,ry:q,sx:Y,sy:D,sz:L}),f.push({x:V,y:D+.15+D*.14,z:j,ry:q+Math.PI/4,sx:Y*.78,sy:D*.32,sz:L*.78})}for(let v=0;v<u.length;v+=1)Ee(t,g,h[v],u[v],!1,"keep");Ee(t,new zt(1,1,4),new pe({color:7028528,roughness:.95}),f,!1,"keep");let x=[],p=[],m=Math.max(8,Math.round(i.length/26));for(let v=0;v<m;v+=1){let _=v%2===0?-1:1,R=s[Math.floor(v/m*r)],I=Et(R,_,n+5.2+v%3*1.1),Y=2.4+v%3*.5;x.push({x:I.x,y:Y*.42,z:I.z,ry:0,sx:1,sy:Y*.85,sz:1}),p.push({x:I.x,y:Y+1,z:I.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}Ee(t,new xt(.18,.26,1,5),new pe({color:5980464,roughness:.95}),x,!1,"keep"),Ee(t,new zt(1,1,6),new pe({color:5208634,roughness:.95}),p,!1,"keep");let b=new Xe(.18,4.8,.18),y=new Xe(1,.24,.5),M=new pe({color:3090982,roughness:.8}),E=new pe({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),w=Math.max(6,Math.round(i.length/46)),A=[],N=[];for(let v=0;v<w;v+=1){let _=v%2===0?-1:1,R=s[Math.floor(v/w*r)],I=Et(R,_,n+2.1);A.push({x:I.x,y:2.4,z:I.z,ry:I.ry}),N.push({x:I.x,y:4.85,z:I.z,ry:I.ry})}Ee(t,b,M,A,!1,"lampKeep"),Ee(t,y,E,N,!1,"lampKeep"),Yi(t,N.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function n2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=mn(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(R=>{a.push({x:R.x,y:.55,z:R.z,ry:R.ry}),R.k%2===0&&l.push({x:R.x,y:.72,z:R.z,ry:R.ry})}),Ee(t,new Xe(.2,1.1,.2),new pe({color:8018490,roughness:.95}),a,!0,"keep"),Ee(t,new Xe(.14,.18,3.6),new pe({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let R=0;R<u;R+=1){let I=R%2===0?-1:1,Y=s[Math.floor(R/u*r)],L=Et(Y,I,n+8+R*7%16),D=3.2+R%4*.8;c.push({x:L.x,y:D*.4,z:L.z,ry:0,sx:1,sy:D*.8,sz:1}),h.push({x:L.x,y:D+1.7,z:L.z,ry:R*.6,sx:2.7,sy:4.6,sz:2.7})}Ee(t,new xt(.24,.34,1,5),new pe({color:5915184,roughness:.95}),c,!1,"keep"),Ee(t,new zt(1,1,6),new pe({color:4157496,roughness:.95}),h,!1,"keep");let f=new zt(1,1,7),d=[];for(let R=0;R<12;R+=1){let I=R/12*Math.PI*2+.2,Y=245+R%3*34;d.push({x:i.bounds.cx+Math.sin(I)*Y,y:0,z:i.bounds.cz+Math.cos(I)*Y,ry:0,sx:70+R%4*18,sy:24+R%5*9,sz:70+(R+1)%4*18})}Ee(t,f,new pe({color:7182946,roughness:1}),d,!1);let g=[],x=[],p=7;for(let R=0;R<p;R+=1){let I=s[Math.floor((R+.5)/p*r)],Y=Xi(i,I),L=n+26+R*11%22,D=6+R%3*2,V=8+R%2*3,j=4.2+R%3,q=I.x+Y.x*L,$=I.z+Y.z*L;g.push({x:q,y:j/2,z:$,ry:I.heading,sx:D,sy:j,sz:V}),x.push({x:q,y:j+1.2,z:$,ry:I.heading+Math.PI/4,sx:D*.78,sy:2.4,sz:V*.78})}Ee(t,new Xe(1,1,1),new pe({color:10701370,roughness:.95}),g,!1,"keep"),Ee(t,new zt(1,1,4),new pe({color:4865332,roughness:.95}),x,!1,"keep");let m=i.bounds,b=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[],M=[],E=[];for(let R=0;R<8;R+=1){let I=R/8*Math.PI*2+.2,Y=b*.7+55+R%3*20,L=m.cx+Math.sin(I)*Y,D=m.cz+Math.cos(I)*Y,V=30+R%3*6;y.push({x:L,y:V/2,z:D,ry:0,sx:1,sy:V,sz:1}),M.push({x:L,y:V+.6,z:D,ry:0}),E.push({x:L,y:V+.6,z:D,ry:I*2.3,scale:1})}Ee(t,new xt(.7,1.3,1,6),new pe({color:15262936,roughness:.7}),y,!1),Ee(t,new Xe(.5,.5,.5),new pe({color:14210248,roughness:.6}),M,!1);let w=new Xe(18,.5,.9),A=new pe({color:15921126,roughness:.6}),N=new Mn(w,A,E.length*3),v=new At,_=0;for(let R=0;R<E.length;R+=1){let I=E[R];for(let Y=0;Y<3;Y+=1)v.position.set(I.x,I.y,I.z),v.rotation.set(0,I.ry,Y/3*Math.PI),v.scale.set(1,1,1),v.translateX(8.4),v.updateMatrix(),N.setMatrixAt(_,v.matrix),_+=1}N.instanceMatrix.needsUpdate=!0,N.computeBoundingSphere(),N.receiveShadow=!0,t.add(N)}function i2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=mn(i,10,n+1),a=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.65,z:d.z,ry:d.ry})}),Ee(t,new Xe(.3,1.3,.3),new pe({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let d=0;d<c;d+=1){let g=d%2===0?-1:1,x=s[Math.floor(d/c*r)],p=Et(x,g,n+7+d*7%14),m=1.2+d%4*.55;l.push({x:p.x,y:m*.7,z:p.z,ry:d*.7,sx:m,sy:m*1.1,sz:m*.9})}Ee(t,new Gn(1,0),new pe({color:11033654,roughness:1}),l,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let d=0;d<u;d+=1){let g=d%2===0?1:-1,x=s[Math.floor((d+.5)/u*r)],p=Et(x,g,n+4+d*5%9);h.push({x:p.x,y:.55,z:p.z,ry:d*.9,sx:1.3,sy:1,sz:1.3})}Ee(t,new Gn(1,0),new pe({color:7305794,roughness:1}),h,!1);let f=[];for(let d=0;d<12;d+=1){let g=d/12*Math.PI*2+.35,x=225+d%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+d%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:d*.5,sx:36+d%4*12,sy:38+d%5*10,sz:32+(d+1)%4*10})}Ee(t,new xt(.8,1,1,6),new pe({color:10245684,roughness:1}),f,!1)}function s2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=mn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),Ee(t,new Xe(.7,.9,2.4),new pe({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let p=x%2===0?-1:1,m=s[Math.floor(x/c*r)],b=Et(m,p,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:b.x,y:y*.55,z:b.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}Ee(t,new Gn(1,0),new pe({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let p=x/10*Math.PI*2+.15,m=58+x%3*22,b=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(p)*m,y:b*.32,z:i.bounds.cz+Math.cos(p)*m,ry:x,sx:b,sy:b*.65,sz:b})}Ee(t,new zt(1,1,7),new pe({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let p=x/12*Math.PI*2+.4,m=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(p)*m,y:12+x%3*5,z:i.bounds.cz+Math.cos(p)*m,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}Ee(t,new xt(.76,1,1,7),new pe({color:8420466,roughness:1}),u,!1);let f=[],d=[],g=8;for(let x=0;x<g;x+=1){let p=s[Math.floor((x+.5)/g*r)],m=Xi(i,p),b=n+5,y=p.x+m.x*b,M=p.z+m.z*b;f.push({x:y,y:4.5,z:M,ry:p.heading}),d.push({x:y,y:9.2,z:M,ry:p.heading})}Ee(t,new xt(.16,.24,9,5),new pe({color:5065541,roughness:.7,metalness:.3}),f,!1),Ee(t,new Xe(1.8,.45,.7),new pe({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),d,!1),Yi(t,d.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function r2(i,e,t,n,s){e.props==="city"?qy(i,e,t):e.props==="coast"?Zy(i,e,t):e.props==="mountain"?Ky(i,e,t):e.props==="dock"?Jf(i,e,t):e.props==="desert"?$y(i,e,t):e.props==="harbor"?jy(i,e,t):e.props==="snow"?Qy(i,e,t):e.props==="motorway"?e2(i,e,t):e.props==="oldtown"?t2(i,e,t):e.props==="valley"?n2(i,e,t):e.props==="canyon"?i2(i,e,t):e.props==="quarry"?s2(i,e,t):Jf(i,e,t),Xy(t,i,e,n);let r=zf(i,s);r&&Jy(t,i,r)}function o2(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function jf(i){let e=new Oi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=gc(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=ac;let s=new Ds;s.background=new Ve(Bs.night),s.fog=new Sr("#0c1426",110,240);let r=new He(new Hi(500,32,16),new dt({color:659219,side:sn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Qt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Os(13229292,1316634,1.05);s.add(a);let l=new Ai(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Ai(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let u=new At;s.add(u),l.target=u;let f=new B(38,62,26),d=NaN,g=NaN;function x(S,T){S===d&&T===g||(d=S,g=T,u.position.set(S,0,T),l.position.set(S+f.x,f.y,T+f.z),u.updateMatrixWorld(),l.updateMatrixWorld())}let p=new pe({color:2830131,roughness:.96,metalness:.02}),m=new He(new Ot(Yf,Yf),p);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let b=null,y=null,M=null,E=0,w=null,A=null,N=0,v=!1,_=.5,R=[],I=null,Y=0,L=bc(0),D=[],V=null,j=null,q=1;function $(){let S=!v&&N<1;y&&y.traverse(function(T){T.userData&&T.userData.lux&&(T.visible=S)}),c.intensity=S?_:0}function X(){L=bc(Y);for(let S=0;S<R.length;S+=1){let T=R[S],O=L[T.key]!=null?L[T.key]:L.keep;T.mesh.count=_c(T.total,O)}if(I&&I.applyProfile(L),M){let S=M.points.geometry.attributes.position.count;M.points.geometry.setDrawRange(0,_c(S,L.weatherKeep))}}function G(S,T){if(!S||!S.theme)return;let O=Bf(S,T),K=ha(O);M=null,w=null,A=null,R=[],I=null,D=[],V=O,j=K,q=1,y&&(s.remove(y),o2(y)),r.material.map=Zf(O,K,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Ve(O.sky),s.fog=new Sr(O.fog,O.fogNear,O.fogFar),e.toneMappingExposure=K.exposure,a.color.set(O.hemiSky),a.groundColor.set(O.hemiGround),a.intensity=O.hemiInt,l.color.set(O.sunColor),l.intensity=O.sunInt,f.set(O.sunPos[0],O.sunPos[1],O.sunPos[2]),d=NaN,g=NaN,x(S.start?S.start.x:S.bounds.cx,S.start?S.start.z:S.bounds.cz),_=K.fill,c.color.set(K.secondary),c.intensity=_,c.position.set(-O.sunPos[0],42,-O.sunPos[2]),b=Uy(O),p.map=b,p.color.set("#ffffff"),p.needsUpdate=!0,y=new Pt,y.userData={},y.add(Yy(S,O,K)),Fr=R,xa=D,Cc=S.bounds,r2(S,O,y,K,T),Fr=null,I=Xf(S,O,T),y.add(I.group),w=I.group.userData.animate||null,xa=null,Cc=null,I.group.traverse(function(z){!z.isMesh&&!z.isPoints||(z.isInstancedMesh?z.boundingSphere||z.computeBoundingSphere():z.geometry&&!z.geometry.boundingSphere&&z.geometry.computeBoundingSphere(),D.push(z))}),s.add(y),M=y.userData.weather||null,E=performance.now(),$(),X()}function te(){let S=window.innerWidth,T=window.innerHeight;e.setSize(S,T,!1),o.aspect=S/T,o.updateProjectionMatrix()}function Z(S){N=Math.max(0,S||0),$(),Y=Math.max(0,Math.min(3,Math.round(Number.isFinite(S)?S:0))),X();let T=xc(Y);V&&T.skyDetail!==q&&(q=T.skyDetail,r.material.map=Zf(V,j,q),r.material.needsUpdate=!0);let O=T.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-O)>1e-6&&(e.setPixelRatio(O),te());let K=T.shadows&&Ce;e.shadowMap.enabled!==K&&(e.shadowMap.enabled=K,l.castShadow=K,s.traverse(function(z){if(!z.material)return;let xe=Array.isArray(z.material)?z.material:[z.material];for(let me=0;me<xe.length;me+=1)xe[me].needsUpdate=!0}))}let F=0,le=.5;function ge(S,T){F=Math.max(F,S),T!=null&&(le=Math.max(le,T))}let oe=new B,Me=!1,Se=0,Te=0;function Ze(S,T,O,K){let z=K||{},xe=Math.sin(S.heading),me=Math.cos(S.heading),we=O&&!!z.nitro,Fe=z.throttle||0,Oe=T>0?T:0;if(O&&Oe>0){let Ye=bf(S.speed,Fe),Ue=Ye>Se?9:3.2;Se+=(Ye-Se)*(1-Math.exp(-Ue*Oe))}else O||(Se=0);let he=we?1.15:0,Ie=9.5+(O?_f(S.speed,we,Se)+he:0),ee=O?Mf(S.speed,we):6.75,Ge=Oe>0?1-Math.exp(-ee*Oe):1;o.position.x+=(S.x-xe*Ie-o.position.x)*Ge,o.position.z+=(S.z-me*Ie-o.position.z)*Ge,o.position.y+=(4.7+(O?Hs(S.speed)*.28:0)-o.position.y)*Ge;let fe=O?vf(S.speed,we):7.5,Pe=S.x+xe*fe,Be=S.z+me*fe;if(!Me)oe.set(Pe,1.15,Be),Me=!0;else{let Ye=Oe>0?1-Math.exp(-12*Oe):1;oe.x+=(Pe-oe.x)*Ye,oe.y+=(1.15-oe.y)*Ye,oe.z+=(Be-oe.z)*Ye}o.lookAt(oe),x(oe.x,oe.z);let $e=O?yf(S.speed,we,!!z.rush)+(we?9:0):62;if(o.fov+=($e-o.fov)*Ge,o.updateProjectionMatrix(),O&&F>0){F-=T;let Ye=Math.min(.5,F)*le;o.position.x+=(Math.random()-.5)*Ye,o.position.y+=(Math.random()-.5)*Ye}else O||(F=0);if(O&&Oe>0){let Ye=Hs(S.speed);if(Ye>.45){let Ue=(Ye-.45)/.55,ve=Ue*Ue*(we?.06:.03);Te+=Oe,o.position.y+=Math.sin(Te*41)*ve,o.position.x+=Math.cos(Te*33)*ve*.5}}}function U(S,T,O){o.position.set(S.x,S.y,S.z),oe.set(T.x,T.y,T.z),Me=!0,o.lookAt(oe),x(T.x,T.z),O!=null&&o.fov!==O&&(o.fov=O,o.updateProjectionMatrix())}function _e(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function Q(){let S=s.fog&&s.fog.far?s.fog.far:240;for(let T=0;T<D.length;T+=1){let O=D[T];if(O.userData&&O.userData.lux)continue;if(!O.isInstancedMesh&&O.geometry&&O.geometry.drawRange&&O.geometry.drawRange.count===0){O.visible=!1;continue}let K=O.isInstancedMesh?O.boundingSphere:O.geometry&&O.geometry.boundingSphere;if(!K)continue;let z=S+K.radius,xe=K.center.x-o.position.x,me=K.center.z-o.position.z;O.visible=xe*xe+me*me<=z*z}}function de(S){A=S?{lit:Math.max(0,Math.min(5,S.lit|0)),green:!!S.green}:null,w&&w(performance.now()/1e3,A)}function ce(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),E=performance.now()}function Ne(){Q();let S=performance.now(),T=Math.min(.05,(S-E)/1e3);if(E=S,w&&w(S/1e3,A),M&&T>0){let O=M.points.geometry.attributes.position,K=O.array;for(let z=0;z<K.length;z+=3)K[z]+=M.driftX*T,K[z+1]-=M.speed*T,K[z+1]<0&&(K[z+1]=M.height,K[z]=M.minX+Math.random()*(M.maxX-M.minX),K[z+2]=M.minZ+Math.random()*(M.maxZ-M.minZ)),K[z]>M.maxX&&(K[z]=M.minX);O.needsUpdate=!0}e.render(s,o)}let Ce=!0;function C(S){v=S==="low";let T=df(e,l,S,window.devicePixelRatio||1,t);return $(),T.shadows!==Ce&&(s.traverse(function(O){if(!O||!O.material)return;(Array.isArray(O.material)?O.material:[O.material]).forEach(function(z){z.needsUpdate=!0})}),Ce=T.shadows),T}return te(),{renderer:e,scene:s,camera:o,resize:te,follow:Ze,shake:ge,render:Ne,setTrack:G,setStartLights:de,setQuality:C,setEffectsLevel:Z,prewarm:ce,setCameraPose:U,getCameraPose:_e}}var Dc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var Qf={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var a2={city:[9800,11500,13300],coast:[6800,8600,10400],mountain:[1900,2500,3150],dock:[6900,7700,8500],desert:[5200,5700,6200],harbor:[6200,7500,8900],snow:[2050,2650,3250],motorway:[3350,3650,3950],oldtown:[2100,3e3,3950],valley:[1600,1750,1850],canyon:[610,800,1e3],quarry:[2e3,2400,2850]};function l2(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function c2(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],u=i[(l+1)%t],f=i[(l+2)%t];for(let d=0;d<e;d+=1)n.push(l2(c,h,u,f,d/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],u=h[0]-c[0],f=h[1]-c[1],d=Math.hypot(u,f)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=u/d,x=f/d;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function h2(i){let{samples:e,length:t}=c2(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let p=0;p<n;p+=1)s=Math.min(s,e[p].x),r=Math.max(r,e[p].x),o=Math.min(o,e[p].z),a=Math.max(a,e[p].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let p=0;p<n;p+=1)if(e[p].s>=t-6){h=p;break}let u=e[h],f=e[0],d={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(p=>Math.floor(n*p));return{...i,starThresholds:a2[i.id]||Dc.starThresholds,samples:e,length:t,bounds:c,start:d,finish:g,checkpoints:x,startIndex:h}}var u2=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:12610,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9860,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:2970,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:8140,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:5870,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:8440,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:3070,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],ed=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:3750,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"cobble",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:3760,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:1770,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:940,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"gravel",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function f2(i){return{...i,extra:!0,pending:!0}}var a_=ed.map(function(i){return i.id}),Nc=u2.map(h2).concat(ed.map(f2));var h_=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var f_=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var d2=3;var x_=Object.freeze({version:d2,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var p2=10,M_=1/p2;var m2=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],td={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},g2=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function kc(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function nd(i){let e=kc(m2,i);if(e)return e;let t=Object.keys(td);for(let n=0;n<t.length;n+=1){let s=kc(td[t[n]],i);if(s)return s}return null}function id(i){return kc(g2,i)}var sd=6,x2=15,y2=13,E_={free:{label:"Free run",blurb:"90 seconds. Solo drift run, no opponents.",intro:"90 seconds alone on the lot. No rivals or traffic. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time, no opponents.",intro:"One lap against the clock. No rivals or traffic. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+sd+" gates to win.",intro:"Start with "+x2+" seconds. Each gate adds "+y2+" more. Reach "+sd+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var R_=Object.freeze({city:24.94,coast:26.27,mountain:32.36,dock:32.33,desert:29.33,harbor:29.79,snow:39.78,motorway:29.5,oldtown:40.46,valley:36.48,canyon:49.2,quarry:43.97});var _2=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less, run slower and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more, run faster and drive sharper. You need more points to win; cash stays the same."})]),P_=Object.freeze(_2.map(i=>i.id));var Sb=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var M2=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function v2(){return M2[0]}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Zs(i){let e=v2(),t={...Qf,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),l=Math.max(a+.16,t.bodyY+t.bodyH*.5),c=Math.max(l+.24,t.roofY),h=t.wheelScale||1,u=un(.32*h,.23,.42),f={hatch:.92,coupe:.88,sprint:.94,rally:.84,sedan:.88,classic:.88,muscle:.88,bull:.82,van:.88,pickup:.84,roadster:.8,hyper:.76,super:.76,hypercar:.7},d=un((Number(t.wheelY)||.38)*h*(f[n]||.86),.29,.45),g=2*d+.065,x=a,p=l,m=c,b=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(p=Math.max(g,l-.14),m=Math.max(1.9,p+.72),x=Math.max(a,p-.12)):n==="pickup"?(p=Math.max(g,l),m=Math.max(c,p+.58),x=Math.max(a,p-.22)):b?(p=Math.max(g,l),m=Math.max(c,p+(n==="muscle"?.31:n==="classic"?.33:.36)),x=Math.max(a,p-(n==="bull"?.19:.17))):y?(p=Math.max(g,l),m=Math.max(c,p+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31)),x=Math.max(a,p-.22)):(p=Math.max(g,l),m=Math.max(c,p+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,p-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,p-.12),m=Math.max(m,p+.28);let M=Math.max(.04,d*.13),E=o-d-M-.085,w=o-d-(n==="pickup"?.24:n==="van"?.2:b?.18:y?.16:.22),A=un(Math.max(un(t.wheelZ,.6,o-.35),w),.6,Math.max(.6,E)),N=-A,v=un(t.wheelX,r*.35,r*.58),_=un(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),R=un(t.cabinZ-t.cabinL*.5,-o+.35,_-.35);n==="van"?(_=o-.34,R=-o+.03):n==="pickup"?(_=Math.min(_,o-.7),R=un(R,-o+.3,_-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(_=Math.max(_,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),R=-o+(n==="sprint"?.22:.29)):n==="coupe"?(_=Math.max(_,o-s*.29),R=Math.min(R,-o+.68)):n==="sedan"?R=Math.min(R,-o+.92):n==="muscle"?(_=Math.min(_,o-s*.44),R=Math.max(R,-o+.86)):(n==="classic"||n==="bull")&&(_=Math.min(_,o-s*.43),R=Math.max(R,-o+.9)),_=un(_,-o+.5,o-Math.max(.38,d*.7)),R=un(R,-o+.05,_-.85);let I=Math.max(.24,m-p),Y={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},L={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},D=Y[n]||[1,.8],V=Math.max(.2,(_-R)*.48),j=_-un(I*D[0],.12,V),q=R+un(I*D[1],.06,V);if(j-q<.3){let oe=(j+q)/2;j=oe+.15,q=oe-.15}j=un(j,R+.26,_-.06),q=un(q,R+.02,j-.26);let $=L[n]||L.hatch,X=r*$[0],G=Math.min(X*.94,r*$[1]),te=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",Z=t.spoilerOn===!1?"none":te||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip",F=y||n==="coupe"||n==="sedan"||n==="sprint",le=n==="hatch"||n==="rally"||n==="sprint"||b,ge=n==="muscle"?"#15171d":n==="classic"?"#f2e5c6":n==="bull"?"#f1ece2":n==="rally"?"#f4f1e6":n==="sprint"?"#1d2f2b":"#f2e8d8";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,headlight:F?"#e8f8ff":"#fff3d2",taillight:F?"#ff2f45":"#ff2a1a",stripe:ge,stripes:le,glass:n==="van"||n==="pickup"?"#0a1014":"#0b1522",shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:p,roofHeight:m,cabinFront:_,cabinRear:R,roofFront:j,roofRear:q,cabinWidth:X,roofWidth:G,spoiler:Z,wheelRadius:d,wheelWidth:u,wheelFront:A,wheelRear:N,wheelX:v}}}function Ks(i){let e=Zs(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}var Dn=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function _a(i){return i?{lamp:5.2,halo:1,haloScale:1.32,beam:.42}:{lamp:2.8,halo:.2,haloScale:.6,beam:.2}}function od(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var ad=.45;function Uc(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var S2=14,Fc=1.1,ld=.3,ba=null;function Oc(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Gt(t);return o.colorSpace=ut,o}function w2(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Gt(i);return n.colorSpace=ut,n}function T2(){return Oc(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function A2(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#1a2c42"),t.addColorStop(.28,"#456a8c"),t.addColorStop(.44,"#8fb0c9"),t.addColorStop(.49,"#d8c7a8"),t.addColorStop(.52,"#5d6b7d"),t.addColorStop(.68,"#1c242e"),t.addColorStop(1,"#070a10"),e.fillStyle=t,e.fillRect(0,0,256,128);function n(r,o,a,l,c,h){let u=e.createLinearGradient(r-o,0,r+o,0);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.5,c),u.addColorStop(1,"rgba(255,255,255,0)"),e.globalAlpha=h,e.fillStyle=u,e.fillRect(r-o,a,o*2,l-a),e.globalAlpha=1}n(44,20,16,62,"#ffffff",.48),n(128,26,10,60,"#fff1d2",.55),n(208,18,20,62,"#b9e6ff",.48),e.fillStyle="rgba(255,244,220,0.32)",e.fillRect(0,62,256,2),e.fillStyle="rgba(8,12,18,0.32)",e.fillRect(0,70,256,6);let s=new Gt(i);return s.mapping=_r,s.colorSpace=ut,s}function Bc(){return ba||(ba={glow:Oc(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:Oc(128,[[0,"rgba(0,0,0,0.95)"],[.45,"rgba(0,0,0,0.68)"],[.78,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]),beam:w2(),smoke:T2(),env:A2()},ba)}var Ma=null;function E2(){if(Ma)return Ma;let i=Bc();return Ma={rubber:new pe({color:724241,roughness:.95}),trim:new pe({color:1119515,roughness:.55,metalness:.22,envMap:i.env,envMapIntensity:.35}),trimFlat:new pe({color:1119515,roughness:.55,metalness:.22}),chrome:new pe({color:13095128,roughness:.2,metalness:.94,envMap:i.env,envMapIntensity:.9}),chromeFlat:new pe({color:13095128,roughness:.2,metalness:.94}),plate:new pe({color:15265265,roughness:.55}),blob:new dt({map:i.shadow,color:0,transparent:!0,opacity:.58,depthWrite:!1})},Ma}function R2(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,l=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(l*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let c=new Float32Array(l*3);c.fill(1),i.col.push(c)}i.vertices+=l,s.dispose()}function Js(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new gt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let u=new gt().multiplyMatrices(s,a.matrixWorld);R2(h,a.geometry,u,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let d=0;d<o.pos.length;d+=1)a.set(o.pos[d],h*3),l.set(o.nor[d],h*3),c.set(o.uv[d],h*2),h+=o.pos[d].length/3;let u=new mt;if(u.setAttribute("position",new st(a,3)),u.setAttribute("normal",new st(l,3)),u.setAttribute("uv",new st(c,2)),o.wantColor){let d=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)d.set(o.col[x],g*3),g+=o.col[x].length/3;u.setAttribute("color",new st(d,3))}u.computeBoundingSphere();let f=new He(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function bt(i,e,t,n,s,r,o,a,l){let c=new He(new Xe(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function Nn(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Vt(i,e,t){return i+(e-i)*t}function qi(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Ar;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let l=new ta(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return l.translate(0,0,-t/2),l.computeVertexNormals(),l}function cd(i,e,t,n,s,r){let o=Math.max(.04,t),a=[{z:-o*.5,w:i*s,h:e*r},{z:-o*.5+Math.min(.035,o*.25),w:i*.985,h:e*.995},{z:o*.5,w:i,h:e}];return zc(a,function(l){let c=l.w*.5,h=l.h*.5,u=Math.max(.008,Math.min(n||.05,c*.42,h*.42));return[[0,-h],[c-u,-h],[c,-h+u],[c,h-u],[c-u,h],[0,h],[-c+u,h],[-c,h-u],[-c,-h+u],[-c+u,-h]]})}function zc(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let u=i[h],f=n[h];for(let d=0;d<s;d+=1){let g=f[d][0],x=f[d][1];if(r.push(g,x,u.z),o){let p=t(g,x,u.z,u);o.push(p[0],p[1],p[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let u=0;u<s;u+=1){let f=(u+1)%s,d=h*s+u,g=h*s+f,x=(h+1)*s+u,p=(h+1)*s+f;a.push(d,g,x,g,p,x)}function l(h,u,f){let d=r.length/3,g=0,x=0;for(let m=0;m<s;m+=1)g+=u[m][0],x+=u[m][1];g/=s,x/=s;let p=h.z;if(r.push(g,x,p),o){let m=t(g,x,p,h);o.push(m[0],m[1],m[2])}for(let m=0;m<s;m+=1){let b=u[m],y=u[(m+1)%s],M=r.length/3;if(r.push(b[0],b[1],p),o){let E=t(b[0],b[1],p,h);o.push(E[0],E[1],E[2])}if(r.push(y[0],y[1],p),o){let E=t(y[0],y[1],p,h);o.push(E[0],E[1],E[2])}f?a.push(d,M,M+1):a.push(d,M+1,M)}}l(i[0],n[0],!1),l(i[i.length-1],n[n.length-1],!0);let c=new mt;return c.setAttribute("position",new st(new Float32Array(r),3)),o&&c.setAttribute("color",new st(new Float32Array(o),3)),c.setIndex(a),c.computeVertexNormals(),c}function C2(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let l=i[o][a];n.push(l[0],l[1],l[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let l=o*t+a,c=l+1,h=l+t,u=h+1;s.push(l,h,c,c,h,u)}let r=new mt;return r.setAttribute("position",new st(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function hd(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let l=i[a],c=l.y+n;s.push(e-t,c,l.z,e+t,c,l.z)}for(let a=0;a<i.length-1;a+=1){let l=a*2,c=l+1,h=l+2,u=l+3;r.push(l,h,c,c,h,u)}let o=new mt;return o.setAttribute("position",new st(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function va(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=Bc(),a=E2(),l=new Pt,c=[],h=new Set,u=!!t.showroom&&!t.simple,f=u?o.env:null,d=t.simple?new pe({color:i.paint,roughness:.3,metalness:.52,vertexColors:!0,envMap:f,envMapIntensity:.5}):new Pr({color:i.paint,roughness:.26,metalness:.5,clearcoat:1,clearcoatRoughness:.075,envMap:f,envMapIntensity:.68,vertexColors:!0}),g=new pe({color:i.paintDark,roughness:.44,metalness:.38,envMap:f,envMapIntensity:.42}),x=new pe({color:i.stripe,roughness:.36,metalness:.22,emissive:i.stripe,emissiveIntensity:.06,envMap:f,envMapIntensity:.4,side:Ut}),p=new Ve(i.glass).lerp(new Ve(5996452),.26),m=t.simple?new pe({color:p,roughness:.08,metalness:.4,side:Ut,envMap:f,envMapIntensity:.75}):new Pr({color:p,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMap:f,envMapIntensity:1.5,emissive:793390,emissiveIntensity:.08,side:Ut}),b=a.rubber,y=u?a.trim:a.trimFlat,M=u?a.chrome:a.chromeFlat,E=a.plate,w=new pe({color:i.rim,roughness:.3,metalness:.62,envMap:f,envMapIntensity:.8}),A=new pe({color:i.headlight,emissive:i.headlight,emissiveIntensity:_a(!1).lamp,roughness:.2,metalness:.05,envMap:f,envMapIntensity:.25}),N=new pe({color:Bs.tailDim,emissive:i.taillight,emissiveIntensity:yc(!1),roughness:.22,metalness:.1,envMap:f,envMapIntensity:.25}),v=!!t.shadows,_=n.wheelRadius,R=n.wheelWidth,I=Math.max(.18,Math.min(.25,_*.55)),Y=Math.max(.028,Math.min(_*.095,Math.max(.028,n.beltHeight-.055-2*_))),L=_+Y,D=n.beltHeight,V=n.noseHeight,j=n.roofHeight,q=Math.min(n.cabinFront,r-.15),$=Math.max(n.cabinRear,-r+.03),X=n.roofFront,G=n.roofRear,te=(n.cabinWidth||n.width*.42)/2,Z=Math.min(te*.95,(n.roofWidth||te*1.64)/2),F=n.wheelFront,le=n.wheelRear,ge=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",oe=ge||s==="sprint"||s==="coupe",Me=s==="muscle"||s==="classic"||s==="bull",Se=s==="van",Te=s==="pickup",Ze=s==="rally",U=Math.max(I+.28,D-.3),_e=D-.055;function Q(k,W){return W!=null&&c.push({mesh:k,min:W}),k}function de(k,W,re,ae,be,ue,De,tt,ct,rt){let yt=new He(qi(k,W,re,ae),be);return yt.position.set(ue,De,tt),ct&&(yt.castShadow=!0),rt!=null&&c.push({mesh:yt,min:rt}),l.add(yt),yt}function ce(k){if(k>=q){let W=Math.max(0,Math.min(1,(k-q)/Math.max(.05,r-q))),re=Vt(D-.025,V-.025,Nn(W)),ae=Me?.034:oe?.016:0;return re+=Math.sin(Math.PI*W)*ae,re}if(k<=$){if(Te){if(k<=$-.18)return U;let re=Math.max(0,Math.min(1,($-k)/.18));return Vt(D-.025,U,Nn(re))}let W=Math.max(0,Math.min(1,($-k)/Math.max(.05,$+r)));return Vt(D-.025,D-.035,Nn(W))}return D-.025}function Ne(k){let W=I,re=[F,le];for(let ae=0;ae<re.length;ae+=1){let be=Math.abs(k-re[ae]);if(be<L){let ue=_+Math.sqrt(Math.max(0,L*L-be*be));ue>W&&(W=ue)}}return W}function Ce(k){let W=n.width/2,re=W,ae=Nn((k-(r-.42))/.42),be=Nn((-r+.34-k)/.34);re*=1-.11*ae-.08*be;let ue=(k-F)/(_*1.06),De=(k-le)/(_*1.06),tt=Math.exp(-ue*ue),ct=Math.exp(-De*De),rt=ge?.036:oe?.032:Me?.019:Ze||Te?.025:.022,yt=Me?.075:ge?.054:oe?.038:Ze||Te?.032:.028,Xt=Math.min(1,W*.6);return re+=tt*rt*Xt+ct*yt*Xt,(Me||ge||s==="coupe"||s==="classic"||s==="bull")&&(re+=.018*Nn((F-k)/Math.max(.5,F-le))),re}function C(k){return Math.max(.4,Ce(k)-R*.5-.006)}function S(k){let W=Ne(k),re=Math.max(ce(k),W+.055);return{z:k,yb:W,yt:re,w:Ce(k)}}let T=[F,le],O=[];function K(k){k>=-r&&k<=r&&O.push(k)}K(-r),K(r);for(let k=0;k<=12;k+=1)K(-r+k/12*2*r);for(let k=0;k<T.length;k+=1){let W=T[k],re=[-1,-.72,-.38,0,.38,.72,1];for(let ae=0;ae<re.length;ae+=1)K(W+re[ae]*L);K(W-L-.035),K(W+L+.035)}K(q),K($),K(X),K(G),O.sort(function(k,W){return k-W});let z=[];for(let k=0;k<O.length;k+=1){let W=O[k];z.length&&W-z[z.length-1].z<.022||z.push(S(W))}z[z.length-1].z<r-.001&&z.push(S(r)),z[0].z>-r+.001&&z.unshift(S(-r));function xe(k,W,re,ae){let be=Math.max(.12,D-I),De=.42+.58*Math.pow(Math.max(0,Math.min(1,(W-I)/be)),.72);return[De*.96,De*.985,De]}function me(k){let W=k.w,re=k.yb,ae=k.yt,be=Math.max(.05,ae-re),ue=W*.8,De=W*.84,tt=be*.032,ct=re+be*.56,rt=[[ue*.5,re],[ue*.95,re+be*.025],[ue,re+be*.12],[W*.9,re+be*.3],[W*.922,ct-.055],[W*.958,ct-.032],[W*.998,ct-.012],[W*.994,ct+.05],[W*.965,re+be*.78],[W*.925,re+be*.905],[De,ae-Math.min(.036,be*.075)],[De*.62,ae]],yt=rt.slice().reverse().map(function(Xt){return[-Xt[0],Xt[1]]});return[[0,re]].concat(rt,[[0,ae+tt]],yt)}let we=zc(z,me,xe),Fe=new He(we,d);v&&(Fe.castShadow=!0),l.add(Fe);function Oe(k){let W=Ne(k),re=Math.max(ce(k),W+.045);return re+(re-W)*.04}function he(k){if(k>=X){let W=Math.max(0,Math.min(1,(k-X)/Math.max(.001,q-X)));return Vt(j,D+.022,Nn(W))}if(k<=G){let W=Math.max(0,Math.min(1,(G-k)/Math.max(.001,G-$)));return Vt(j,D+.022,Nn(W))}return j}function Ie(k){if(k>=X){let W=Math.max(0,Math.min(1,(k-X)/Math.max(.001,q-X)));return Vt(Z,te*.95,W)}if(k<=G){let W=Math.max(0,Math.min(1,(G-k)/Math.max(.001,G-$)));return Vt(Z,te*.96,W)}return Z}let ee=q-.012,Ge=$+.016,fe=[],Pe=10;for(let k=0;k<=Pe;k+=1)fe.push(Vt(Ge,ee,k/Pe));fe.push(X-.06,X,X+.06,G-.06,G,G+.06),fe.sort(function(k,W){return k-W});let Be=[];for(let k=0;k<fe.length;k+=1){let W=Math.max(Ge,Math.min(ee,fe[k]));Be.length&&W-Be[Be.length-1].z<.02||Be.push({z:W})}let $e=D-.028;function Ye(k,W,re){let ae=Math.max(0,Math.min(1,(W-$e)/Math.max(.12,j-$e))),be=.78+.22*Nn(ae);return[be,be*.995,be]}function Ue(k){let W=$e,re=Math.max(W+.04,he(k.z)),ae=re-W,be=Ie(k.z),ue=Math.max(be*.74,Z*.97),De=ae*.045,tt=[[be*.74,W],[be*.94,W+ae*.08],[be,W+ae*.24],[be*.955,W+ae*.48],[be*.86,W+ae*.72],[ue,W+ae*.9],[ue*.58,re]],ct=tt.slice().reverse().map(function(rt){return[-rt[0],rt[1]]});return[[0,W]].concat(tt,[[0,re+De]],ct)}let ve=zc(Be,Ue,Ye),H=new He(ve,d);v&&(H.castShadow=!0),l.add(H);function Ae(k){let W=new He(C2(k),m);return l.add(W),W}let Re=Math.max(.1,q-X),We=Math.max(.08,G-$),ze=Math.max(.2,j-D),at=Se?.055:Te?.08:.085,ft=Se?.045:Te?.06:.065;(function(){let W=q-(Se?.055:.075),re=Math.min(W-.18,X+(Se?.05:.085)),ae=Se?.88:Te?.72:oe?.78:.76,be=te*ae,ue=Z*Math.min(.94,ae+.02),De=4,tt=Se?.03:.026,ct=Se?.024:.02,rt=Se?.026:.016,yt=[];for(let Xt=0;Xt<=De;Xt+=1){let fn=Xt/De,An=Vt(W,re,fn),En=he(An)+ct,fi=Vt(be,ue,Nn(fn)),Yn=[];for(let Fn=0;Fn<=4;Fn+=1){let qn=-1+Fn*.5,Yr=rt*(1-qn*qn)*(1-.35*fn);Yn.push([qn*fi,En,An+tt+Yr])}yt.push(Yn)}Ae(yt)})(),(function(){let W=$+(Se?.06:.08),re=Math.max(W+.16,G-(Se?.06:.08)),ae=Te?.7:Se?.86:oe?.78:.76,be=te*ae,ue=Z*Math.min(.94,ae+.02),De=4,tt=-.026,ct=.02,rt=[];for(let yt=0;yt<=De;yt+=1){let Xt=yt/De,fn=Vt(W,re,Xt),An=he(fn)+ct,En=Vt(be,ue,Nn(Xt)),fi=[];for(let Yn=0;Yn<=4;Yn+=1){let Fn=-1+Yn*.5,qn=.014*(1-Fn*Fn)*(1-.35*Xt);fi.push([Fn*En,An,fn+tt-qn])}rt.push(fi)}Ae(rt)})();function Lt(k,W){let re=Ie(k),ae=$e,be=Math.max(ae+.04,he(k)),ue=Math.max(.04,be-ae),De=Math.max(re*.74,Z*.97),tt=[[0,re*.74],[.08,re*.94],[.24,re],[.48,re*.955],[.72,re*.86],[.9,De],[1,De*.58]],ct=Math.max(0,Math.min(1,(W-ae)/ue));for(let rt=1;rt<tt.length;rt+=1)if(ct<=tt[rt][0]){let yt=(ct-tt[rt-1][0])/(tt[rt][0]-tt[rt-1][0]);return Vt(tt[rt-1][1],tt[rt][1],yt)}return tt[tt.length-1][1]}function Bt(k){let W=D+Math.max(.034,ze*.09),re=j-Math.max(.036,ze*.09);if(re<=W+.05)return;let ae=(W-D)/ze,be=Math.max(0,Math.min(1,(re-D)/ze)),ue=q-Re*ae-.07,De=q-Re*be-.075,tt=$+We*ae+.07,ct=$+We*be+.085;if(ue-tt<.22)return;function rt(yt,Xt){if(Xt-yt<.04)return;let fn=4,An=3,En=[];for(let fi=0;fi<=An;fi+=1){let Yn=fi/An,Fn=[];for(let qn=0;qn<=fn;qn+=1){let Yr=Vt(yt,Xt,qn/fn),Pd=Vt(tt,ue,Yr),rh=Vt(ct,De,Yr),oh=Vt(Pd,rh,Yn),Id=Math.max(W+.055,Math.min(re,he(rh)-.04)),ah=Vt(W,Id,Yn);Fn.push([k*(Lt(oh,ah)+.026),ah,oh])}En.push(Fn)}Ae(En)}Se?rt(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(rt(0,.45),rt(.55,1)):rt(0,1)}Bt(-1),Bt(1);function Qe(k,W,re,ae,be,ue){if(W-k<.12)return;let De=7,tt=[];for(let rt=0;rt<=De;rt+=1){let yt=Vt(k,W,rt/De);tt.push({z:yt,y:be(yt)})}let ct=new He(hd(tt,re,ae,.014),x);ue!=null&&c.push({mesh:ct,min:ue}),l.add(ct)}let Dt=i.stripes!==!1,Wt=Me?.062:.042,Sn=n.width*.11,gn=Math.min(q+.05,r-.16),ci=r-.11;Dt&&ci-gn>.2&&(Qe(gn,ci,Sn,Wt,Oe,.5),Qe(gn,ci,-Sn,Wt,Oe,.5));let Zi=X-.07,hi=G+.07,$s=function(){return j+(j-D)*.045};if(Dt&&Zi-hi>.2&&(Qe(hi,Zi,Sn*.85,Wt,$s,.5),Qe(hi,Zi,-Sn*.85,Wt,$s,.5)),Dt&&!Te&&!Se){let k=-r+.13,W=$-.18;W-k>.2&&(Qe(k,W,Sn,Wt,Oe,.5),Qe(k,W,-Sn,Wt,Oe,.5))}function js(k,W,re){let ae=Math.min(q+.1,r-.22),be=r-.17;if(be-ae<.2)return;let ue=[];for(let tt=0;tt<=6;tt+=1){let ct=Vt(ae,be,tt/6);ue.push({z:ct,y:Oe(ct)})}let De=new He(hd(ue,k,W,.011),d);re!=null&&c.push({mesh:De,min:re}),l.add(De)}let Or=n.width*.215,zr=Me?.038:.026;js(Or,zr,.5),js(-Or,zr,.5);let wn=null,P=null,J=null,ie=function(){return!1};if(!t.simple){P=document.createElement("canvas"),P.width=P.height=256,J=new Gt(P),J.colorSpace=ut;let k=new Ot(1,1);k.rotateX(-Math.PI/2);let W=new pe({map:J,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});wn=new He(k,W),wn.visible=!1,wn.renderOrder=3,l.add(wn),ie=function(re){let ae=P.getContext("2d");if(!ae||typeof ae.clearRect!="function"||(ae.clearRect(0,0,256,256),!re||re==="none"))return J.needsUpdate=!0,!1;let be="#f4f7f9";if(ae.fillStyle=be,ae.strokeStyle=be,re==="stripe")ae.fillRect(22,0,24,256),ae.fillRect(210,0,24,256);else if(re==="twin")ae.fillRect(86,0,28,256),ae.fillRect(142,0,28,256);else if(re==="racer"){ae.font="bold 42px sans-serif",ae.textAlign="center",ae.textBaseline="middle";let ue=[46,128,210];for(let De=0;De<ue.length;De+=1){let tt=ue[De];ae.fillStyle=be,ae.beginPath(),ae.arc(128,tt,42,0,Math.PI*2),ae.fill(),ae.fillStyle="#101418",ae.fillText("07",128,tt+4)}}else if(re==="chevron"){ae.lineWidth=18,ae.lineJoin="miter";for(let ue=0;ue<4;ue+=1){let De=42+ue*48;ae.beginPath(),ae.moveTo(De,32),ae.lineTo(De+28,128),ae.lineTo(De,224),ae.stroke()}}else if(re==="checker")for(let ue=0;ue<8;ue+=1)for(let De=0;De<8;De+=1)(De+ue)%2===0&&ae.fillRect(48+De*20,48+ue*20,20,20);else return J.needsUpdate=!0,!1;return J.needsUpdate=!0,!0}}let se=I,ne=Math.max(V,I+.3),ke=Math.max(.28,ne-se),qe=Math.max(.2,ke-.035),je=(ne+se)*.5-.005,et=new He(cd(n.width*.94,qe,.16,Me||Se?.045:.055,.92,.98),d);et.position.set(0,je,r-.01),v&&(et.castShadow=!0),l.add(et);let Ke=r+.062,nt=Math.max(.11,I*.78),ot=n.width*(ge?.97:Me?.95:.92);if(de(ot,.055,ge?.3:Me?.28:.26,.022,g,0,nt,r-.03,v,.75),!t.simple&&(ge||Me||Ze))for(let k=-1;k<=1;k+=2)Q(bt(l,.05,ge?.11:.08,.13,g,k*n.width*.435,nt+(ge?.07:.05),r+.035,!1),.75);let kt=n.width*(Se?.48:Me?.42:ge?.56:oe?.5:.38),St=Math.min(Se?.2:Me?.18:ge?.16:.14,Math.max(oe?.112:.09,ke*(Me||Se?.32:oe?.31:.26))),jt=se+ke*(Me||Se?.47:.5);de(kt,St,.03,.02,y,0,jt,Ke-.006,!1);let wt=Me||Se||s==="classic"||s==="bull";if(!t.simple)if(wt){for(let k=-1;k<=1;k+=1)Q(bt(l,kt*.86,.016,.016,M,0,jt+k*St*.27,Ke+.004,!1),.75);de(kt+.032,.02,.026,.008,M,0,jt+St*.5+.012,Ke+.002,!1,.75),de(kt+.032,.02,.026,.008,M,0,jt-St*.5-.012,Ke+.002,!1,.75);for(let k=-1;k<=1;k+=2)de(.02,St+.026,.026,.008,M,k*(kt*.5+.014),jt,Ke+.002,!1,.75)}else{for(let k=-1;k<=1;k+=2)Q(bt(l,kt*.82,.01,.012,y,0,jt+k*St*.27,Ke+.006,!1),.75);de(kt*.48,.016,.02,.007,M,0,jt,Ke+.006,!1,.75)}if(de(n.width*(Se?.54:Me?.5:ge?.56:oe?.52:.46),Math.max(oe?.072:.055,qe*(oe?.2:.17)),.03,.022,y,0,se+qe*(oe||ge?.19:.17),Ke-.008,!1),Me&&(de(n.width*.96,.078,.1,.022,M,0,se+qe*.19,Ke-.03,!1),!t.simple))for(let k=-1;k<=1;k+=2)Q(bt(l,.085,.1,.06,M,k*n.width*.29,se+qe*.19,Ke-.005,!1),.75);let it=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",kn=ne-Math.min(Me?.17:Se?.19:.155,ke*(Se?.3:.34)),Rt=n.width*(Se?.335:Me?.325:.31),en=Me?.106:.094,Qs=new xt(en,en,.028,16);Qs.rotateX(Math.PI/2);let ui=new xt(en+.02,en+.02,.032,16);ui.rotateX(Math.PI/2);let Ki=new xt(en*.28,en*.28,.018,12);Ki.rotateX(Math.PI/2);let Zt=new li(en*.56,en*.055,4,12),Tn=oe?.34:.3,er=qi(Tn,.056,.026,.022),cn=qi(Tn+.05,.104,.03,.032),tr=qi(.065,.024,.018,.01),Sa=qi(.28,.14,.028,.045),Br=qi(.32,.175,.032,.055),md=it?Qs:Se?Sa:er,gd=it?ui:Se?Br:cn,xd=it?Ki:tr,Hr=_a(!1),Gc=new zi({map:o.glow,color:i.headlight,transparent:!0,opacity:Hr.halo,blending:Ft,depthWrite:!1}),wa=[];for(let k=-1;k<=1;k+=2){let W=k*Rt,re=new He(gd,y);re.position.set(W,kn,it?Ke-.002:Ke-.004),Q(re,.25),l.add(re);let ae=new He(md,A);if(ae.position.set(W,kn,it?Ke+.004:Ke+.003),l.add(ae),!t.simple&&it){let ue=new He(Zt,y);ue.position.set(W,kn,Ke+.018),Q(ue,.25),l.add(ue)}else if(!t.simple){let ue=new He(xd,y);ue.position.set(W+k*Tn*.26,kn,Ke+.01),Q(ue,.25),l.add(ue)}let be=new Ns(Gc);be.position.set(W,kn,Ke+.035),be.scale.set(Hr.haloScale,Hr.haloScale,1),l.add(be),wa.push(be)}i.id==="electric-sedan"&&de(n.width*.68,.032,.022,.013,A,0,kn,Ke+.004,!1,0);let Gr=null;if(t.player){Gr=new dt({map:o.beam,color:i.headlight,transparent:!0,opacity:Hr.beam,blending:Ft,depthWrite:!1});let k=new Ot(2.4,8.5);k.rotateX(-Math.PI/2);for(let W=-1;W<=1;W+=2){let re=new He(k,Gr);re.position.set(W*n.width*.28,.035,r+4.28),re.renderOrder=2,l.add(re)}}let Un=Te?_e:D-.04,Vc=I+.16,yd=Math.min(.3,Math.max(.22,Un-I-.22)),Ta=new He(cd(n.width*.94,yd,.16,Me||Se?.045:.055,.92,.98),d);Ta.position.set(0,Vc,-r+.01),v&&(Ta.castShadow=!0),l.add(Ta);let Ji=-r-.07;if(de(n.width*.82,.07,.14,.032,g,0,I+.032,-r+.005,v,.75),Me&&(de(n.width*.96,.078,.09,.022,M,0,I+.165,Ji+.025,!1),!t.simple))for(let k=-1;k<=1;k+=2)Q(bt(l,.085,.1,.065,M,k*n.width*.29,I+.165,Ji+.01,!1),.75);if(!t.simple&&(ge||Me))for(let k=-1;k<=1;k+=1)Q(bt(l,.032,.11,.13,y,k*n.width*.17,I+.08,Ji+.04,!1),.75);let nr=-r-.026,$i=Math.max(I+.3,Te?_e-.16:D-.16),Vr=n.width*.31,_d=Me?.17:Se||Te?.31:oe?.075:.115,bd=Se||Te?n.width*.8:Me?n.width*.68:n.width*.8;if(de(bd,_d,.022,.018,y,0,$i+(Se||Te?.02:0),-r-.008,!1,0),Me)for(let k=-1;k<=1;k+=2)for(let W=0;W<2;W+=1){let re=k*(Vr+(W===0?-.082:.082));Q(de(.132,.105,.032,.018,N,re,$i,nr-.004,!1),0)}else if(Se||Te)for(let k=-1;k<=1;k+=2)Q(de(.085,.26,.032,.018,N,k*n.width*.36,$i+.02,nr-.004,!1),0);else for(let k=-1;k<=1;k+=2)Q(de(oe?.36:.3,oe?.052:.09,.032,.018,N,k*Vr,$i,nr-.004,!1),0);Q(de(n.width*(Me?.38:.48),oe?.026:.036,.028,.013,N,0,$i,nr-.008,!1),0),!t.simple&&Se&&Q(bt(l,.03,.44,.03,g,0,D+.26,$-.02,!1),1);let Wc=new zi({map:o.glow,color:i.taillight,transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}),Aa=[],Xc=t.simple?[0]:[-Vr,Vr];for(let k=0;k<Xc.length;k+=1){let W=new Ns(Wc);W.position.set(Xc[k],$i,nr-.12),W.scale.set(.7,.7,1),l.add(W),Aa.push(W)}if(Q(de(.44,.12,.022,.012,E,0,Vc+.005,Me?Ji-.03:Ji+.004,!1),.75),!t.simple&&i.id!=="electric-sedan"){let k=Se||Te?.054:.048,W=new xt(k,k,.16,12);W.rotateX(Math.PI/2);let re=Se||Te?[n.width*.24]:[-n.width*.24,n.width*.24];for(let ae=0;ae<re.length;ae+=1){let be=new He(W,M);be.position.set(re[ae],I+.075,Ji+.055),Q(be,.75),l.add(be)}}for(let k=-1;k<=1;k+=2){let W=le+L+.05,re=F-L-.05;if(re-W>.5){let ct=(W+re)*.5;if(Q(bt(l,.09,.105,re-W,g,k*(Ce(ct)*.815),I+.06,ct,!1),.75),!t.simple&&(ge||Me)&&Q(bt(l,.035,.035,re-W,d,k*(Ce(ct)*.865),I+.125,ct,!1),.75),!t.simple&&(ge||oe)){let rt=F-L-.26,yt=k*(Ce(rt)*.994+.003);Q(bt(l,.022,.11,.22,y,yt,I+.23,rt,!1),.75)}}let ae=k*(te+.06),be=D+.066,ue=q-.18;Q(de(Se?.17:.15,.075,.13,.035,d,ae,be,ue,!1),.75),Q(bt(l,.06,.03,.1,y,k*(te+.012),D+.024,ue,!1),.75),Q(bt(l,.1,.052,.012,m,ae,be,ue-.066,!1),.75);let De=s==="van"||Te?q-.34:(q+$)*.5-.06,tt=k*(Ce(De)*.965+.012);Q(de(.035,.028,.14,.012,Me||Se?M:y,tt,D-.13,De,!1),1)}let Md=Me||ge?.036:oe?.032:Ze||Te?.035:.03,Yc=new li(L+.008,Md,4,14,Math.PI);Yc.rotateY(Math.PI/2);let vd=new Us(L*.965,12),Sd=Ze||Te?y:d;for(let k=0;k<T.length;k+=1){let W=T[k],re=C(W);for(let ae=-1;ae<=1;ae+=2){let be=new He(Yc,Sd);be.position.set(ae*(Ce(W)*.994+.004),_,W),v&&(be.castShadow=!0),l.add(be);let ue=new He(vd,y);ue.position.set(ae*(re-R*.5-.012),_,W),ue.rotation.y=ae>0?Math.PI/2:-Math.PI/2,l.add(ue)}}if(!t.simple){if(Me){let k=q+(r-q)*.45,W=Oe(k)-.012;Q(de(.4,.055,.5,.04,g,0,W+.025,k,v),.75),Q(bt(l,.3,.028,.04,y,0,W+.035,k+.24,!1),.75)}if(Ze){let k=qi(.26,.06,.24,.025),W=new He(k,g);W.position.set(0,j+.055,X-.22),Q(W,.75),l.add(W);for(let De=-1;De<=1;De+=2)Q(bt(l,.05,.06,X-G-.28,g,De*Z*.74,j+.055,(X+G)*.5,!1),1),Q(bt(l,.11,.22,.035,y,De*(C(-F)+R*.05),_-.02,-F-L-.04,!1),1);let re=j+.126,ae=X-.1;Q(de(.52,.036,.06,.014,y,0,re-.068,ae,!1),0);let be=new xt(.086,.086,.05,10);be.rotateX(Math.PI/2);let ue=new xt(.058,.058,.03,10);ue.rotateX(Math.PI/2);for(let De=0;De<4;De+=1){let tt=-.21+De*.14,ct=new He(be,y);ct.position.set(tt,re,ae+.018),Q(ct,0),l.add(ct);let rt=new He(ue,A);rt.position.set(tt,re,ae+.03),Q(rt,0),l.add(rt)}}if(Se)for(let k=-1;k<=1;k+=2)Q(bt(l,.055,.06,X-G-.24,g,k*Z*.72,j+.055,(X+G)*.5,!1),.75),Q(bt(l,.035,.035,q-$-.5,y,k*(te*.97),D-.045,(q+$)*.5-.2,!1),1);if(Te){let k=-r+.11,W=$-.16,re=(k+W)*.5;for(let be=-1;be<=1;be+=2)Q(bt(l,.1,.085,W-k,g,be*(n.width*.425),_e,re,!1),.75),Q(bt(l,.08,.3,.1,y,be*(n.width*.42),_e-.17,-r+.1,!1),.75);Q(bt(l,n.width*.86,.1,W-k,g,0,_e,re,!1),.75),Q(bt(l,n.width*.72,.02,W-k-.06,y,0,U+.024,re,!1),.75);let ae=$-.55;for(let be=-1;be<=1;be+=2)Q(bt(l,.075,.6,.075,y,be*n.width*.33,_e+.28,ae,!1),.75);Q(bt(l,n.width*.69,.07,.085,y,0,_e+.57,ae,!1),.75)}if(oe&&s!=="sprint")for(let k=-1;k<=1;k+=2){let W=le+L+.22;Q(bt(l,.045,.15,.3,y,k*(Ce(W)*.955+.01),D-.24,W,!1),.75)}}let Wr=R*.5,qc=new Qo([new ye(0,-Wr),new ye(_*.62,-Wr),new ye(_,-R*.3),new ye(_,R*.3),new ye(_*.62,Wr),new ye(0,Wr)],12);qc.rotateZ(Math.PI/2);let Ea=_*.7,Zc=new xt(_*.6,_*.6,R*.88,16,1);Zc.rotateZ(Math.PI/2);let Kc=new xt(Ea,Ea,R+.03,16,1);Kc.rotateZ(Math.PI/2);let Jc=new li(Ea,_*.044,4,16);Jc.rotateY(Math.PI/2);let $c=new xt(_*.16,_*.16,.04,12,1);$c.rotateZ(Math.PI/2);let jc=new Xe(Math.max(.022,_*.072),_*.56,_*.085);jc.translate(0,_*.39,0);let Qc=[],eh=[],Ra=[],Ca=[[-1,F],[1,F],[-1,le],[1,le]];for(let k=0;k<Ca.length;k+=1){let W=Ca[k][0],re=Ca[k][1],ae=new Pt;ae.userData.wheel=!0,ae.position.set(W*C(re),_,re);let be=new Pt,ue=new He(qc,b);if(v&&(ue.castShadow=!0),be.add(ue),t.simple){let De=new He(Kc,w);be.add(De),Ra.push(De)}else{let De=new He(Zc,y);be.add(De);let tt=W*(R/2+.004),ct=[],rt=new He(Jc,w);rt.position.set(tt,0,0),be.add(rt),ct.push(rt);let yt=new He($c,w);yt.position.set(tt,0,0),be.add(yt),ct.push(yt);for(let fn=0;fn<5;fn+=1)for(let An=-1;An<=1;An+=2){let En=new He(jc,w);En.position.set(tt,0,0),En.rotation.x=fn/5*Math.PI*2+An*.15,be.add(En),ct.push(En)}let Xt=Js(be,ct,null);Xt.length&&Ra.push(Xt[0].mesh)}ae.add(be),l.add(ae),Qc.push(be),k<2&&eh.push(ae)}let hn={wing:[],lip:[],ducktail:[]};{let k=Math.max(D+.24,Un+.14),W=-r+.17,re=de(n.width*.88,.052,.34,.03,g,0,k,W,v);hn.wing.push(re);for(let ue=-1;ue<=1;ue+=2)hn.wing.push(bt(l,.062,Math.max(.16,k-Un-.02),.1,g,ue*n.width*.32,(k+Un)*.5-.02,W+.04,!1)),hn.wing.push(bt(l,.032,.11,.36,g,ue*n.width*.44,k+.02,W,!1));hn.lip.push(de(n.width*.84,.048,.17,.03,g,0,Math.max(D+.02,Un+.005),-r+.09,v));let ae=Un+.1,be=de(n.width*.9,.07,.32,.038,g,0,ae,-r+.16,v);hn.ducktail.push(be),hn.ducktail.push(de(n.width*.93,.09,.07,.026,g,0,ae+.075,-r+.02,v));for(let ue=-1;ue<=1;ue+=2)hn.ducktail.push(bt(l,.075,.15,.12,g,ue*n.width*.31,ae-.095,-r+.23,!1))}Object.keys(hn).forEach(function(k){hn[k].forEach(function(W){h.add(W)})});function th(k){return k==="lip"?"lip":k==="none"?"none":k==="ducktail"?"ducktail":"wing"}let Xr=th(n.spoiler);function ir(k){Xr=k||"none";for(let W of Object.keys(hn)){let re=W===Xr;hn[W].forEach(function(ae){ae.visible=re})}}ir(Xr);let ji=de(n.width*.84,.06,.19,.032,g,0,Math.max(D+.02,Un+.01),-r+.09,v);ji.visible=!1;let Pa=Math.max(D+.34,Un+.22),Qi=de(n.width*.9,.065,.36,.036,g,0,Pa,-r+.23,v);Qi.visible=!1;let sr=[];for(let k=-1;k<=1;k+=2){let W=bt(l,.075,Math.max(.2,Pa-Un-.04),.1,g,k*n.width*.32,(Pa+Un)*.5-.02,-r+.24,!1);W.visible=!1,sr.push(W)}h.add(ji),h.add(Qi),sr.forEach(function(k){h.add(k)});let nh=new Ot(n.width*1.48,n.length*1.06);nh.rotateX(-Math.PI/2);let Ia=new He(nh,a.blob);if(Ia.position.y=.022,Ia.renderOrder=1,l.add(Ia),t.player&&i.underglow){let k=new dt({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ft,depthWrite:!1}),W=new Ot(n.width*1.5,n.length*1.24);W.rotateX(-Math.PI/2);let re=new He(W,k);re.position.y=.03,re.renderOrder=2,l.add(re)}function wd(){if(t.simple){let ue=[];l.traverseVisible(function(De){De.isMesh&&ue.push(De)}),Js(l,ue,null);return}let k=new Map;for(let ue=0;ue<c.length;ue+=1)k.set(c[ue].mesh,c[ue].min);let W=[],re=[];l.updateMatrixWorld(!0),l.traverseVisible(function(ue){if(!ue.isMesh||ue===wn||h.has(ue))return;let De=ue.parent,tt=!1;for(;De&&De!==l;){if(De.userData&&De.userData.wheel){tt=!0;break}De=De.parent}if(tt){k.has(ue)&&re.push({mesh:ue,min:k.get(ue)});return}W.push(ue)});let ae=Js(l,W,function(ue){return k.get(ue)||0});c.length=0;for(let ue=0;ue<re.length;ue+=1)c.push(re[ue]);for(let ue=0;ue<ae.length;ue+=1)ae[ue].min>0&&c.push(ae[ue]);for(let ue of Object.keys(hn)){let De=Js(l,hn[ue],null);hn[ue]=De.map(function(tt){return tt.mesh})}ji=Js(l,[ji],null)[0].mesh,Qi=Js(l,[Qi].concat(sr),null)[0].mesh,sr.length=0,ji.visible=!1,Qi.visible=!1,ir(Xr)}wd();let ih=0;function Td(k){ih=Math.max(0,Math.min(3,Math.round(Number.isFinite(k)?k:0)));let W=ff(ih);for(let re=0;re<c.length;re+=1){let ae=c[re];ae.mesh.visible=W>=ae.min-1e-9}}function Ad(k,W){let re=W&&W.paint?nd(W.paint):null;re&&re.color?(d.color.set(re.color),g.color.set(re.dark||re.color)):k&&k.color?(d.color.set(k.color),g.color.set(k.dark||i.paintDark)):(d.color.set(i.paint),g.color.set(i.paintDark));let ae=W&&W.rims||id("stock");if(ae){w.color.set(ae.color),ae.metalness!=null&&(w.metalness=ae.metalness),ae.roughness!=null&&(w.roughness=ae.roughness);let ue=ae.radius||1;Ra.forEach(function(De){De.scale.set(1,ue,ue)})}let be=W&&W.spoiler||"stock";if(be==="stock"?k&&k.design&&k.design.spoilerOn===!1?ir("none"):ir(th(n.spoiler)):ir("none"),ji.visible=be==="lip",Qi.visible=be==="wing",sr.forEach(function(ue){ue.visible=be==="wing"}),wn){let ue=ie(W&&W.decal||"none");wn.visible=ue,ue&&(wn.position.set(0,j+(j-D)*.05,(X+G)*.5),wn.scale.set(Z*1.34,1,Math.max(.4,(X-G)*.84)))}}let sh=!1;function Ed(k){let W=!!k;if(W===sh)return;sh=W,N.emissiveIntensity=yc(W),N.emissive.set(gf(W)),Wc.opacity=W?.9:.3;let re=mf(W);for(let ae=0;ae<Aa.length;ae+=1)Aa[ae].scale.set(.7*re,.7*re,1)}function Rd(){l.parent&&l.parent.remove(l);let k=new Set,W=new Set;l.traverse(function(re){re.geometry&&!k.has(re.geometry)&&(k.add(re.geometry),typeof re.geometry.dispose=="function"&&re.geometry.dispose());let ae=re.material?Array.isArray(re.material)?re.material:[re.material]:[];for(let be=0;be<ae.length;be+=1){let ue=ae[be];!ue||W.has(ue)||(W.add(ue),!(ue===a.rubber||ue===a.blob||ue===a.trim||ue===a.chrome||ue===a.plate)&&typeof ue.dispose=="function"&&ue.dispose())}}),J&&typeof J.dispose=="function"&&J.dispose()}let La=!1;function Cd(k){let W=!!k;if(W===La)return;La=W;let re=_a(La);A.emissiveIntensity=re.lamp,Gc.opacity=re.halo;for(let ae=0;ae<wa.length;ae+=1)wa[ae].scale.set(re.haloScale,re.haloScale,1);Gr&&(Gr.opacity=re.beam)}return{group:l,wheels:Qc,steerPivots:eh,setBrake:Ed,setNight:Cd,setDetail:Td,radius:_,paintMat:d,darkMat:g,applyLook:Ad,dispose:Rd}}function Hc(i,e){let t=Zs(null),n=va(t,{shadows:!0,player:!0}),s=Ks(null),r=new Pt;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new zt(.18,1.05,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.525);let a=new dt({color:3123455,transparent:!0,opacity:.72,blending:Ft,depthWrite:!1}),l=new dt({color:14678015,transparent:!0,opacity:.92,blending:Ft,depthWrite:!1}),c=new Pt;[-.45,.45].forEach(T=>{let O=new He(o,a);O.position.set(T,.42,0),c.add(O);let K=new He(o,l);K.position.set(T,.42,0),K.scale.set(.42,.42,.55),c.add(K)}),c.position.z=-t.shape.length/2-.06,c.visible=!1,r.add(c);let h=null,u=1,f=0,d=0,g=0,x=1,p=0;function m(T){h=T||null}function b(){if(!h){u=1,f=0,d=0,g=0,x=0,p=1;return}h.updateMatrixWorld();let T=h.matrixWorld.elements;u=T[0],f=T[1],d=T[2],g=T[4],x=T[5],p=T[6]}function y(T,O,K){let z=new Float32Array(T*18),xe=new Float32Array(T*24),me=K?new Float32Array(T*12):null,we=new mt;we.setAttribute("position",new st(z,3)),we.setAttribute("color",new st(xe,4)),me&&we.setAttribute("uv",new st(me,2)),we.setDrawRange(0,0);let Fe=new He(we,O);return Fe.frustumCulled=!1,Fe.visible=!1,i.add(Fe),{geo:we,mesh:Fe,pos:z,col:xe,uv:me,count:0,shown:0}}function M(T,O,K,z,xe,me,we,Fe,Oe,he,Ie,ee,Ge,fe,Pe,Be,$e,Ye,Ue,ve,H,Ae){let Re=T.pos,We=T.col,ze=O*18,at=O*24,ft=[K,me,Oe,K,Oe,ee],Lt=[z,we,he,z,he,Ge],Bt=[xe,Fe,Ie,xe,Ie,fe];for(let Qe=0;Qe<6;Qe+=1)Re[ze+Qe*3]=ft[Qe],Re[ze+Qe*3+1]=Lt[Qe],Re[ze+Qe*3+2]=Bt[Qe],We[at+Qe*4]=Pe,We[at+Qe*4+1]=Be,We[at+Qe*4+2]=$e,We[at+Qe*4+3]=Ye;if(T.uv){let Qe=T.uv,Dt=O*12,Wt=[Ue,H,H,Ue,H,Ue],Sn=[ve,ve,Ae,ve,Ae,Ae];for(let gn=0;gn<6;gn+=1)Qe[Dt+gn*2]=Wt[gn],Qe[Dt+gn*2+1]=Sn[gn]}}function E(T,O){if(T.count=O,T.geo.attributes.position&&(T.geo.attributes.position.needsUpdate=!0,T.geo.attributes.color.needsUpdate=!0,T.geo.attributes.uv&&(T.geo.attributes.uv.needsUpdate=!0)),O<=0){T.shown=0,T.geo.setDrawRange(0,0),T.mesh.visible=!1;return}T.shown=O,T.geo.setDrawRange(0,O*6),T.mesh.visible=!0}let w=y(Dn.skidMarks,new dt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);w.mesh.renderOrder=1;let A=[];for(let T=0;T<Dn.skidMarks;T+=1)A.push({x:0,z:0,heading:0,life:0,alpha:.55});let N=0,v=0;function _(T,O,K,z){let xe=A[N];N=(N+1)%A.length,xe.x=T,xe.z=O,xe.heading=K,xe.life=S2,xe.alpha=z??.55,v+=1}let R=y(Dn.smokePuffs,new dt({map:Bc().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);R.mesh.renderOrder=3;let I=[];for(let T=0;T<Dn.smokePuffs;T+=1)I.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:Fc,drift:0});let Y=0,L=0;function D(T,O,K){let z=K||{},xe=I[Y];Y=(Y+1)%I.length,xe.x=T,xe.y=z.y!=null?z.y:.45,xe.z=O,xe.size=z.size!=null?z.size:1.5,xe.alpha=z.alpha!=null?z.alpha:.3,xe.life=Fc,xe.lifeMax=Fc,xe.drift=(Math.random()-.5)*.5,L+=1}let V=Dn.sparks!=null?Dn.sparks:36,j=y(Dn.trailGhosts+V,new dt({color:16777215,vertexColors:!0,transparent:!0,blending:Ft,depthWrite:!1}),!1);j.mesh.renderOrder=4;let q=[];for(let T=0;T<Dn.trailGhosts;T+=1)q.push({x:0,z:0,heading:0,life:0});let $=0,X=0;function G(T,O,K){let z=q[$];$=($+1)%q.length,z.x=T,z.z=O,z.heading=K,z.life=ld}let te=[];for(let T=0;T<V;T+=1)te.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let Z=0;function F(T,O,K,z,xe,me){let we=Math.max(1,Math.min(z!=null?z|0:12,te.length)),Fe=Math.max(.2,xe??1);for(let Oe=0;Oe<we;Oe+=1){let he=te[Z];Z=(Z+1)%te.length;let Ie=K+(Math.random()-.5)*3,ee=2.4+Math.random()*4.2+Fe*2.4;he.x=T+(Math.random()-.5)*.5,he.y=.35+Math.random()*.5,he.z=O+(Math.random()-.5)*.5,he.vx=Math.sin(Ie)*ee,he.vy=1.4+Math.random()*3.2*Fe,he.vz=Math.cos(Ie)*ee,he.lifeMax=.26+Math.random()*.36+Fe*.08,he.life=he.lifeMax,he.size=.075+Math.random()*.075,he.warm=me??.75}}function le(T,O){r.position.set(T.x,0,T.z),r.rotation.y=T.heading,Se=wf(T.driftAngle,O);for(let K=0;K<n.steerPivots.length;K+=1)n.steerPivots[K].rotation.y=O*.42}let ge=0,oe=0,Me=0,Se=0;function Te(T,O,K){let z=K&&typeof K=="object"?K:{braking:!!K};if(ge+=T,n.setBrake(!!z.braking),O&&T>0){let Ie=od(O.speed,T,n.radius);for(let ee=0;ee<n.wheels.length;ee+=1)n.wheels[ee].rotation.x+=Ie}let xe=Sf(z.throttle||0,z.braking?1:0,O?O.speed:0);T>0&&(oe+=(xe-oe)*Math.min(1,T*9),Me+=(Se-Me)*Math.min(1,T*10)),r.rotation.x=oe,r.rotation.z=Me;for(let Ie=0;Ie<A.length;Ie+=1){let ee=A[Ie];ee.life<=0||(ee.life-=T,ee.life<0&&(ee.life=0))}for(let Ie=0;Ie<I.length;Ie+=1){let ee=I[Ie];ee.life<=0||(ee.life-=T,ee.life<0&&(ee.life=0),ee.y+=T*1.55,ee.x+=ee.drift*T)}let me=!!(z.feel&&O);me&&O.speed>10&&!z.nitro?(X-=T,X<=0&&(X=.045,G(O.x,O.z,O.heading))):X=0;for(let Ie=0;Ie<q.length;Ie+=1){let ee=q[Ie];if(!(ee.life<=0)&&(ee.life-=T,ee.life<=0||!me)){ee.life=0;continue}}for(let Ie=0;Ie<te.length;Ie+=1){let ee=te[Ie];ee.life<=0||(ee.life-=T,ee.life<0&&(ee.life=0),ee.vy-=11*T,ee.x+=ee.vx*T,ee.y+=ee.vy*T,ee.z+=ee.vz*T,ee.y<.05&&(ee.y=.05,ee.vy*=-.35,ee.vx*=.55,ee.vz*=.55))}b();let we=0;for(let Ie=0;Ie<A.length;Ie+=1){let ee=A[Ie];if(ee.life<=0)continue;let Ge=Math.min(1,ee.life/1.4),fe=Math.cos(ee.heading),Pe=-Math.sin(ee.heading),Be=Math.sin(ee.heading),$e=Math.cos(ee.heading),Ye=.17,Ue=.9,ve=ee.x-fe*Ye+Be*Ue,H=ee.z-Pe*Ye+$e*Ue,Ae=ee.x+fe*Ye+Be*Ue,Re=ee.z+Pe*Ye+$e*Ue,We=ee.x+fe*Ye-Be*Ue,ze=ee.z+Pe*Ye-$e*Ue,at=ee.x-fe*Ye-Be*Ue,ft=ee.z-Pe*Ye-$e*Ue;M(w,we,ve,.048,H,Ae,.048,Re,We,.048,ze,at,.048,ft,.025,.031,.045,.66*ee.alpha*Ge),we+=1}E(w,we);let Fe=0;for(let Ie=0;Ie<I.length;Ie+=1){let ee=I[Ie];if(ee.life<=0)continue;let Ge=ee.life/ee.lifeMax,fe=ee.size*(1+(1-Ge)*1.85)*.5,Pe=ee.x-u*fe-g*fe,Be=ee.y-f*fe-x*fe,$e=ee.z-d*fe-p*fe,Ye=ee.x+u*fe-g*fe,Ue=ee.y+f*fe-x*fe,ve=ee.z+d*fe-p*fe,H=ee.x+u*fe+g*fe,Ae=ee.y+f*fe+x*fe,Re=ee.z+d*fe+p*fe,We=ee.x-u*fe+g*fe,ze=ee.y-f*fe+x*fe,at=ee.z-d*fe+p*fe,ft=ee.alpha*Math.pow(Math.max(0,Ge),1.2);M(R,Fe,Pe,Be,$e,Ye,Ue,ve,H,Ae,Re,We,ze,at,.8,.86,.94,ft,0,0,1,1),Fe+=1}E(R,Fe);let Oe=0;for(let Ie=0;Ie<q.length;Ie+=1){let ee=q[Ie];if(ee.life<=0||!me)continue;let Ge=ee.life/ld,fe=Math.cos(ee.heading),Pe=-Math.sin(ee.heading),Be=Math.sin(ee.heading),$e=Math.cos(ee.heading),Ye=.95,Ue=1.9,ve=ee.x-fe*Ye+Be*Ue,H=ee.z-Pe*Ye+$e*Ue,Ae=ee.x+fe*Ye+Be*Ue,Re=ee.z+Pe*Ye+$e*Ue,We=ee.x+fe*Ye-Be*Ue,ze=ee.z+Pe*Ye-$e*Ue,at=ee.x-fe*Ye-Be*Ue,ft=ee.z-Pe*Ye-$e*Ue;M(j,Oe,ve,.05,H,Ae,.05,Re,We,.05,ze,at,.05,ft,1,.4,.2,.2*Ge),Oe+=1}for(let Ie=0;Ie<te.length;Ie+=1){let ee=te[Ie];if(ee.life<=0)continue;let Ge=ee.life/ee.lifeMax,fe=ee.size*(.35+Ge*.65)*.5,Pe=ee.x-u*fe-g*fe,Be=ee.y-f*fe-x*fe,$e=ee.z-d*fe-p*fe,Ye=ee.x+u*fe-g*fe,Ue=ee.y+f*fe-x*fe,ve=ee.z+d*fe-p*fe,H=ee.x+u*fe+g*fe,Ae=ee.y+f*fe+x*fe,Re=ee.z+d*fe+p*fe,We=ee.x-u*fe+g*fe,ze=ee.y-f*fe+x*fe,at=ee.z-d*fe+p*fe;M(j,Oe,Pe,Be,$e,Ye,Ue,ve,H,Ae,Re,We,ze,at,1,.55+ee.warm*.35,.18+ee.warm*.3,Ge),Oe+=1}E(j,Oe);let he=!!z.nitro;if(c.visible=he,he){let Ie=.9+Math.sin(ge*47)*.16+Math.random()*.25;c.scale.set(1.05,1.05,Ie*1.05),me&&(X-=T,X<=0&&(X=.03,G(O.x,O.z,O.heading)))}}let Ze=!1,U=0;function _e(T,O){let K=Ks(T||null);if(K!==s){let z=Zs(T||null),xe=va(z,{shadows:!0,player:!0});r.add(xe.group),r.remove(n.group),n.dispose(),n=xe,t=z,s=K,c.position.z=-z.shape.length/2-.06,n.setNight(Ze),n.setDetail(U)}n.applyLook(T,O)}function Q(T){Ze=!!T,n.setNight(Ze)}function de(T){U=T,n.setDetail(U)}_e(null,null);let ce=e||{};(ce.color||ce.dark)&&_e({color:ce.color||t.paint,dark:ce.dark||t.paintDark},null);let Ne=null;function Ce(T,O){if(!T){Ne&&(Ne.visible=!1);return}let K=document.createElement("canvas");K.width=256,K.height=64;let z=K.getContext("2d"),xe=O||"#f4f7fb";z.clearRect(0,0,256,64),z.fillStyle="rgba(6,9,17,0.82)",z.fillRect(6,8,244,48),z.strokeStyle=xe,z.lineWidth=4,z.strokeRect(8,10,240,44),z.font="bold 32px system-ui, sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillStyle=xe,z.fillText(String(T).toUpperCase(),128,34);let me=new Gt(K);if(me.colorSpace=ut,!Ne)Ne=new Ns(new zi({map:me,transparent:!0,depthWrite:!1})),Ne.position.set(0,2.4,0),Ne.scale.set(2.4,.6,1),Ne.renderOrder=6,r.add(Ne);else{let we=Ne.material.map;Ne.material.map=me,Ne.material.needsUpdate=!0,we&&we!==me&&we.dispose(),Ne.visible=!0}}function C(){for(let T=0;T<A.length;T+=1)A[T].life=0;for(let T=0;T<I.length;T+=1)I[T].life=0;for(let T=0;T<q.length;T+=1)q[T].life=0;for(let T=0;T<te.length;T+=1)te[T].life=0}function S(){let T=0;for(let z=0;z<A.length;z+=1)A[z].life>0&&(T+=1);let O=0;for(let z=0;z<I.length;z+=1)I[z].life>0&&(O+=1);let K=0;for(let z=0;z<te.length;z+=1)te[z].life>0&&(K+=1);return{skids:{pooled:A.length,active:T,cap:Dn.skids,dropped:v},smoke:{pooled:I.length,active:O,cap:Dn.smoke,puffed:L},sparks:{pooled:te.length,active:K,cap:V},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:le,setCamera:m,setDesign:_e,setNight:Q,setDetail:de,setLabel:Ce,dropSkid:_,puff:D,burst:F,clearEffects:C,update:Te,stats:S}}function ud(i){let e=new Xe(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],u=h.color||[1,1,1],f=c*s,d=c*t.length;for(let g=0;g<s;g+=1){let x=g*3,p=t[x+1],m=p+.5,b=h.topX!=null?1+(h.topX-1)*m:1,y=h.topZ!=null?1+(h.topZ-1)*m:1;r[d+x]=t[x]*h.w*b+h.x,r[d+x+1]=p*h.h+h.y,r[d+x+2]=t[x+2]*h.d*y+h.z,o[d+x]=n[x],o[d+x+1]=n[x+1],o[d+x+2]=n[x+2];let M=(f+g)*3;a[M]=u[0],a[M+1]=u[1],a[M+2]=u[2]}}e.dispose();let l=new mt;return l.setAttribute("position",new st(r,3)),l.setAttribute("normal",new st(o,3)),l.setAttribute("color",new st(a,3)),i.some(c=>c.topX!=null||c.topZ!=null)&&l.computeVertexNormals(),l.computeBoundingSphere(),l}function fd(i){let e=new Pt;e.visible=!1,i.add(e);let t=ud([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new dt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new He(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function dd(i,e=20){let t=Math.max(1,Math.floor(e)),n=new Pt;n.visible=!1,i.add(n);let s=[1,1,1],r=[.07,.1,.14],o=[.03,.03,.035],a=[.34,.36,.4],l=[24,14,8],c=[14,.2,.1],u=ud([{w:1.86,h:.42,d:4,x:0,y:.6,z:0,color:s},{w:1.74,h:.12,d:1.25,x:0,y:.86,z:1.25,color:s},{w:1.74,h:.1,d:.82,x:0,y:.85,z:-1.55,color:s},{w:1.6,h:.44,d:1.9,x:0,y:1.06,z:-.18,color:r,topX:.8,topZ:.66},{w:1.32,h:.08,d:1.28,x:0,y:1.3,z:-.2,color:s},{w:1.72,h:.07,d:.34,x:0,y:.99,z:-1.94,color:[.06,.07,.09]},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:1.22,color:o},{w:.52,h:.22,d:.06,x:-.9,y:.4,z:1.22,color:a},{w:.52,h:.22,d:.06,x:.9,y:.4,z:1.22,color:a},{w:.42,h:.11,d:.06,x:-.54,y:.74,z:2,color:l},{w:.42,h:.11,d:.06,x:.54,y:.74,z:2,color:l},{w:.48,h:.1,d:.06,x:-.54,y:.76,z:-2,color:c},{w:.48,h:.1,d:.06,x:.54,y:.76,z:-2,color:c}]),f=new sa({vertexColors:!0}),d=new Mn(u,f,t);d.count=0,d.frustumCulled=!1,d.renderOrder=2,n.add(d);let g=new gt,x=new Ve;function p(b){let y=Array.isArray(b)?b:[],M=Math.min(t,y.length);if(M<=0){d.count=0,n.visible=!1;return}d.count=M,n.visible=!0;for(let E=0;E<M;E+=1){let w=y[E],A=Number.isFinite(w.x)?w.x:0,N=Number.isFinite(w.z)?w.z:0,v=Number.isFinite(w.heading)?w.heading:0,_=typeof w.color=="string"&&w.color?w.color:"#3a8fd0",R=(E*3+_.length)%6,I=R===0?1.13:R===2?.92:1,Y=R===0?1.08:R===2?.94:1;g.makeRotationY(v),g.scale({x:1,y:Y,z:I}),g.setPosition(A,0,N),d.setMatrixAt(E,g);try{x.set(_)}catch{x.set("#3a8fd0")}d.setColorAt(E,x)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}function m(){n.visible=!1}return{group:n,mesh:d,setCars:p,hide:m}}var pd=.66,P2=15*Math.PI/180,I2=5.6;function L2(i){if(!i)return null;let e=new Oi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Ds,n=new Qt(34,1,.1,40),s=new Os(15004159,1909804,.9);t.add(s);let r=new Ai(16777215,1.95);r.position.set(4.5,7.5,6),t.add(r);let o=new Ai(9426175,1.45);o.position.set(-6,4.5,-5),t.add(o);let a=new Pt,l=new He(new xt(2.35,2.5,.14,48),new pe({color:1778219,roughness:.32,metalness:.6}));l.position.y=-.07,a.add(l);let c=new ia(2.28,2.36,64);c.rotateX(-Math.PI/2);let h=new He(c,new dt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let u=new Pt;t.add(u);let f="high",d=Uc(f),g=!1,x=0,p=0,m=-1,b=null,y="",M=4.15,E=.78;function w(){d=Uc(f);let D=window.devicePixelRatio||1,V=Math.min(D,d.pixelRatioCap);e.getPixelRatio()!==V&&e.setPixelRatio(V),o.visible=d.lights>=3,m=-1}function A(){let D=Math.max(1,i.clientWidth||i.width||320),V=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(D*e.getPixelRatio())||i.height!==Math.round(V*e.getPixelRatio()))&&e.setSize(D,V,!1);let j=D/V;n.aspect!==j&&(n.aspect=j,n.updateProjectionMatrix());let q=Math.max(.86,Math.min(1.18,M/4.15)),$=Math.max(1,1.18/j),X=I2*q*$;n.position.set(Math.sin(pd)*X,Math.tan(P2)*X,Math.cos(pd)*X),n.lookAt(0,E*Math.min(1,$),0)}function N(D){let V=D==="low"?"low":"high";V!==f&&(f=V,w())}function v(D){let V=b,j=Zs(D||null),q=va(j,{shadows:!1,player:!1,showroom:!0});q.group.position.y=.02,q.setNight(!1),q.setBrake(!1),b=q,y=Ks(D||null);let $=j.shape||{};M=$.length||4.15,E=.48+($.roofHeight||1.35)*.22,u.add(q.group),V&&typeof V.dispose=="function"&&V.dispose()}function _(D,V){let j=Ks(D||null);(!b||j!==y)&&v(D||null),b.applyLook(D||null,V||null),g&&(m=-1)}function R(){b&&b.setNight(!1)}function I(D){g=!!D,p=0,m=-1,g&&(b||v(null),x=0,A(),b.setBrake(!1))}function Y(D){if(!g||!b||(p===0&&(p=D),m>=0&&D-m<1e3/d.fpsCap-.5))return!1;let V=Math.min(.1,Math.max(0,(D-p)/1e3));return p=D,m=D,x+=V,u.rotation.y=-.14+Math.sin(x*ad*1.15)*.22,b.setBrake(!1),A(),e.render(t,n),!0}function L(){g&&(A(),m=-1)}return w(),_(null,null),{setActive:I,setQuality:N,setCar:_,setNight:R,render:Y,resize:L}}function lM(i){let e=jf(i),t=Hc(e.scene);t.setCamera(e.camera);let n=fd(e.scene),s=dd(e.scene,20);s.hide();let r=Hc(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{L2 as createShowroom,lM as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
