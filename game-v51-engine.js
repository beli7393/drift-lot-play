var xd=0,$c=1,yd=2;var Cu=1,jl=2,$n=3,_i=0,tn=1,Ut=2;var gi=0,Ts=1,Ft=2,jc=3,Qc=4,_d=5,ki=100,bd=101,Md=102,eh=103,th=104,vd=200,Sd=201,wd=202,Td=203,rl=204,ol=205,Ad=206,Ed=207,Rd=208,Cd=209,Pd=210,Id=211,Ld=212,Dd=213,Nd=214,kd=0,Ud=1,Fd=2,vo=3,Od=4,zd=5,Bd=6,Hd=7,Ql=0,Gd=1,Vd=2,xi=0,Wd=1,Xd=2,Yd=3,Lr=4,qd=5,Zd=6;var Pu=300,Rs=301,Cs=302,al=303,ll=304,ta=306,kn=1e3,an=1001,cl=1002,on=1003,nh=1004;var Sa=1005;var bn=1006,Kd=1007;var br=1008;var yi=1009,Jd=1010,$d=1011,ec=1012,Iu=1013,pi=1014,mi=1015,Mr=1016,Lu=1017,Du=1018,Fi=1020,jd=1021,Cn=1023,Qd=1024,ep=1025,Oi=1026,Ps=1027,tp=1028,Nu=1029,np=1030,ku=1031,Uu=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,ih=35840,sh=35841,rh=35842,oh=35843,Fu=36196,ah=37492,lh=37496,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,yh=37817,_h=37818,bh=37819,Mh=37820,vh=37821,Ra=36492,Sh=36494,wh=36495,ip=36283,Th=36284,Ah=36285,Eh=36286;var So=2300,wo=2301,Ca=2302,Rh=2400,Ch=2401,Ph=2402;var Ou=3e3,zi=3001,sp=3200,rp=3201,tc=0,op=1,Mn="",ut="srgb",ni="srgb-linear",nc="display-p3",na="display-p3-linear",To="linear",Tt="srgb",Ao="rec709",Eo="p3";var es=7680;var Ih=519,ap=512,lp=513,cp=514,zu=515,hp=516,up=517,fp=518,dp=519,hl=35044;var Lh="300 es",ul=1035,ei=2e3,Ro=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,fl=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function pp(i,e){return(i%e+e)%e}function Ia(i,e,t){return(1-t)*i+t*e}function Dh(i){return(i&i-1)===0&&i!==0}function dl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],y=s[4],b=s[7],R=s[2],w=s[5],A=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*m+a*y+l*w,r[6]=o*p+a*b+l*A,r[1]=c*x+h*M+f*R,r[4]=c*m+h*y+f*w,r[7]=c*p+h*b+f*A,r[2]=u*x+d*M+g*R,r[5]=u*m+d*y+g*w,r[8]=u*p+d*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},La=new lt;function Bu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=Co("canvas");return i.style.display="block",i}var Nh={};function mr(i){i in Nh||(Nh[i]=!0)}var kh=new lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uh=new lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vr={[ni]:{transfer:To,primaries:Ao,toReference:i=>i,fromReference:i=>i},[ut]:{transfer:Tt,primaries:Ao,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[na]:{transfer:To,primaries:Eo,toReference:i=>i.applyMatrix3(Uh),fromReference:i=>i.applyMatrix3(kh)},[nc]:{transfer:Tt,primaries:Eo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Uh),fromReference:i=>i.applyMatrix3(kh).convertLinearToSRGB()}},gp=new Set([ni,na]),Mt={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!gp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Vr[e].toReference,s=Vr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Vr[i].primaries},getTransfer:function(i){return i===Mn?To:Vr[i].transfer}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Po=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=Co("canvas")),ts.width=e.width,ts.height=e.height;let n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},xp=0,Io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ti(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var yp=0,vn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=bn,o=br,a=Cn,l=yi,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ti(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===zi?ut:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?zi:Ou}set encoding(e){mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===zi?ut:Mn}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Pu;vn.DEFAULT_ANISOTROPY=1;var Zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(d+1)/2,R=(p+1)/2,w=(h+u)/4,A=(f+x)/4,D=(g+m)/4;return y>b&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===zi?ut:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Io(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ml=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),w=Math.atan2(R,p*M);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let b=a*M;if(l=l*m+u*b,c=c*m+d*b,h=h*m+g*b,f=f*m+x*b,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-a*d,e[t+2]=c*g+h*d+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new H,Fh=new Un,si=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Xr.subVectors(this.max,or),ns.subVectors(e.a,or),is.subVectors(e.b,or),ss.subVectors(e.c,or),ci.subVectors(is,ns),hi.subVectors(ss,is),Pi.subVectors(ns,ss);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Pi.y,Pi.x,0];return!Ua(t,ns,is,ss,Xr)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,ns,is,ss,Xr))?!1:(Yr.crossVectors(ci,hi),t=[Yr.x,Yr.y,Yr.z],Ua(t,ns,is,ss,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new H,new H,new H,new H,new H,new H,new H,new H],An=new H,Wr=new si,ns=new H,is=new H,ss=new H,ci=new H,hi=new H,Pi=new H,or=new H,Xr=new H,Yr=new H,Ii=new H;function Ua(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);let a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _p=new si,ar=new H,Fa=new H,Mi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_p.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Fa)),this.expandByPoint(ar.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new H,Oa=new H,qr=new H,ui=new H,za=new H,Zr=new H,Ba=new H,Do=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oa.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qr),a=ui.dot(this.direction),l=-ui.dot(qr),c=ui.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oa).addScaledVector(qr,u),d}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){za.subVectors(t,e),Zr.subVectors(n,e),Ba.crossVectors(za,Zr);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let l=a*this.direction.dot(Zr.crossVectors(ui,Zr));if(l<0)return null;let c=a*this.direction.dot(za.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Mp)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),fi.crossVectors(n,fn),fi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),fi.crossVectors(n,fn)),fi.normalize(),Kr.crossVectors(fn,fi),s[0]=fi.x,s[4]=Kr.x,s[8]=fn.x,s[1]=fi.y,s[5]=Kr.y,s[9]=fn.y,s[2]=fi.z,s[6]=Kr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],y=n[7],b=n[11],R=n[15],w=s[0],A=s[4],D=s[8],v=s[12],_=s[1],E=s[5],L=s[9],V=s[13],I=s[2],O=s[6],z=s[10],Z=s[14],Y=s[3],J=s[7],q=s[11],W=s[15];return r[0]=o*w+a*_+l*I+c*Y,r[4]=o*A+a*E+l*O+c*J,r[8]=o*D+a*L+l*z+c*q,r[12]=o*v+a*V+l*Z+c*W,r[1]=h*w+f*_+u*I+d*Y,r[5]=h*A+f*E+u*O+d*J,r[9]=h*D+f*L+u*z+d*q,r[13]=h*v+f*V+u*Z+d*W,r[2]=g*w+x*_+m*I+p*Y,r[6]=g*A+x*E+m*O+p*J,r[10]=g*D+x*L+m*z+p*q,r[14]=g*v+x*V+m*Z+p*W,r[3]=M*w+y*_+b*I+R*Y,r[7]=M*A+y*E+b*O+R*J,r[11]=M*D+y*L+b*z+R*q,r[15]=M*v+y*V+b*Z+R*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+x*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,b=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,R=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,w=t*M+n*y+s*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=M*A,e[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*A,e[4]=y*A,e[5]=(h*m*r-g*u*r+g*s*d-t*m*d-h*s*p+t*u*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*A,e[8]=b*A,e[9]=(g*f*r-h*x*r-g*n*d+t*x*d+h*n*p-t*f*p)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=R*A,e[13]=(h*x*s-g*f*s+g*n*u-t*x*u-h*n*m+t*f*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*u+t*a*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,M=l*c,y=l*h,b=l*f,R=n.x,w=n.y,A=n.z;return s[0]=(1-(x+p))*R,s[1]=(d+b)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(u+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+y)*A,s[9]=(m-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let c=1/r,h=1/o,f=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,g;if(a===ei)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ro)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),u=(t+e)*c,d=(n+s)*h,g,x;if(a===ei)g=(o+r)*f,x=-2*f;else if(a===Ro)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new H,En=new pt,bp=new H(0,0,0),Mp=new H(1,1,1),fi=new H,Kr=new H,fn=new H,Oh=new pt,zh=new Un,Is=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,Bh=new H,os=new Un,Zn=new pt,Jr=new H,lr=new H,Sp=new H,wp=new Un,Hh=new H(1,0,0),Gh=new H(0,1,0),Vh=new H(0,0,1),Tp={type:"added"},Ap={type:"removed"},At=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Is,n=new Un,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new lt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(lr,Jr,this.up):Zn.lookAt(Jr,lr,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Zn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Tp)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new H(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new H,Kn=new H,Ha=new H,Jn=new H,as=new H,ls=new H,Wh=new H,Ga=new H,Va=new H,Wa=new H,$r=!1,Ui=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Kn.subVectors(n,t),Ha.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(Kn),l=Rn.dot(Ha),c=Kn.dot(Kn),h=Kn.dot(Ha),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getUV(e,t,n,s,r,o,a,l){return $r===!1&&($r=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Kn.subVectors(e,t),Rn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return $r===!1&&($r=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,n),ls.subVectors(r,n),Ga.subVectors(e,n);let l=as.dot(Ga),c=ls.dot(Ga);if(l<=0&&c<=0)return t.copy(n);Va.subVectors(e,s);let h=as.dot(Va),f=ls.dot(Va);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(as,o);Wa.subVectors(e,r);let d=as.dot(Wa),g=ls.dot(Wa);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ls,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Wh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Wh,a);let p=1/(m+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=pp(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xa(o,r,e+1/3),this.g=Xa(o,r,e),this.b=Xa(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Hu[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Mt.fromWorkingColorSpace(en.copy(this),e),Math.round(Jt(en.r*255,0,255))*65536+Math.round(Jt(en.g*255,0,255))*256+Math.round(Jt(en.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=ut){Mt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(jr);let n=Ia(di.h,jr.h,t),s=Ia(di.s,jr.s,t),r=Ia(di.l,jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Be;Be.NAMES=Hu;var Ep=0,Fn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Ts,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ft=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new H,Qr=new Ae,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}};var ko=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Rp=0,_n=new pt,Ya=new At,cs=new H,dn=new si,cr=new si,qt=new H,mt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bu(e)?Uo:ko)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(dn.min,cr.min),dn.expandByPoint(qt),qt.addVectors(dn.max,cr.max),dn.expandByPoint(qt)):(dn.expandByPoint(cr.min),dn.expandByPoint(cr.max))}dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),qt.add(cs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let _=0;_<a;_++)c[_]=new H,h[_]=new H;let f=new H,u=new H,d=new H,g=new Ae,x=new Ae,m=new Ae,p=new H,M=new H;function y(_,E,L){f.fromArray(s,_*3),u.fromArray(s,E*3),d.fromArray(s,L*3),g.fromArray(o,_*2),x.fromArray(o,E*2),m.fromArray(o,L*2),u.sub(f),d.sub(f),x.sub(g),m.sub(g);let V=1/(x.x*m.y-m.x*x.y);isFinite(V)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(V),M.copy(d).multiplyScalar(x.x).addScaledVector(u,-m.x).multiplyScalar(V),c[_].add(p),c[E].add(p),c[L].add(p),h[_].add(M),h[E].add(M),h[L].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let _=0,E=b.length;_<E;++_){let L=b[_],V=L.start,I=L.count;for(let O=V,z=V+I;O<z;O+=3)y(n[O+0],n[O+1],n[O+2])}let R=new H,w=new H,A=new H,D=new H;function v(_){A.fromArray(r,_*3),D.copy(A);let E=c[_];R.copy(E),R.sub(A.multiplyScalar(A.dot(E))).normalize(),w.crossVectors(D,E);let V=w.dot(h[_])<0?-1:1;l[_*4]=R.x,l[_*4+1]=R.y,l[_*4+2]=R.z,l[_*4+3]=V}for(let _=0,E=b.length;_<E;++_){let L=b[_],V=L.start,I=L.count;for(let O=V,z=V+I;O<z;O+=3)v(n[O+0]),v(n[O+1]),v(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new st(u,h,f)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new pt,Li=new Do,eo=new Mi,Yh=new H,hs=new H,us=new H,fs=new H,qa=new H,to=new H,no=new Ae,io=new Ae,so=new Ae,qh=new H,Zh=new H,Kh=new H,ro=new H,oo=new H,Ye=class extends At{constructor(e=new mt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qa.fromBufferAttribute(f,e),o?to.addScaledVector(qa,h):to.addScaledVector(qa.sub(t),h))}t.add(to)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(eo.containsPoint(Li.origin)===!1&&(Li.intersectSphere(eo,Yh)===null||Li.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,R=y;b<R;b+=3){let w=a.getX(b),A=a.getX(b+1),D=a.getX(b+2);s=ao(this,p,e,n,c,h,f,w,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=ao(this,o,e,n,c,h,f,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,R=y;b<R;b+=3){let w=b,A=b+1,D=b+2;s=ao(this,p,e,n,c,h,f,w,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,y=m+1,b=m+2;s=ao(this,o,e,n,c,h,f,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cp(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oo);return c<t.near||c>t.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,hs),i.getVertexPosition(l,us),i.getVertexPosition(c,fs);let h=Cp(i,e,t,n,hs,us,fs,ro);if(h){s&&(no.fromBufferAttribute(s,a),io.fromBufferAttribute(s,l),so.fromBufferAttribute(s,c),h.uv=Ui.getInterpolation(ro,hs,us,fs,no,io,so,new Ae)),r&&(no.fromBufferAttribute(r,a),io.fromBufferAttribute(r,l),so.fromBufferAttribute(r,c),h.uv1=Ui.getInterpolation(ro,hs,us,fs,no,io,so,new Ae),h.uv2=h.uv1),o&&(qh.fromBufferAttribute(o,a),Zh.fromBufferAttribute(o,l),Kh.fromBufferAttribute(o,c),h.normal=Ui.getInterpolation(ro,hs,us,fs,qh,Zh,Kh,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};Ui.getNormal(hs,us,fs,f.normal),h.face=f}return h}var Ge=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function g(x,m,p,M,y,b,R,w,A,D,v){let _=b/A,E=R/D,L=b/2,V=R/2,I=w/2,O=A+1,z=D+1,Z=0,Y=0,J=new H;for(let q=0;q<z;q++){let W=q*E-V;for(let ee=0;ee<O;ee++){let K=ee*_-L;J[x]=K*M,J[m]=W*y,J[p]=I,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=w>0?1:-1,h.push(J.x,J.y,J.z),f.push(ee/A),f.push(1-q/D),Z+=1}}for(let q=0;q<D;q++)for(let W=0;W<A;W++){let ee=u+W+O*q,K=u+W+O*(q+1),U=u+(W+1)+O*(q+1),ae=u+(W+1)+O*q;l.push(ee,K,ae),l.push(K,U,ae),Y+=6}a.addGroup(d,Y,v),d+=Y,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gu(i){return i.getRenderTarget()===null?i.outputColorSpace:Mt.workingColorSpace}var Ip={clone:Ls,merge:rn},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fo=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$t=class extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,gl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ds,ps,e,t);s.layers=this.layers,this.add(s);let r=new $t(ds,ps,e,t);r.layers=this.layers,this.add(r);let o=new $t(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new $t(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new $t(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new $t(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oo=class extends vn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xl=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===zi?ut:Mn),this.texture=new Oo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:gi});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===br&&(t.minFilter=bn),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Za=new H,Np=new H,kp=new lt,jn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Za.subVectors(n,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kp.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Mi,lo=new H,vr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,u-c,m-d,b-p).normalize(),n[1].setComponents(l+r,u+c,m+d,b+p).normalize(),n[2].setComponents(l+o,u+h,m+g,b+M).normalize(),n[3].setComponents(l-o,u-h,m-g,b-M).normalize(),n[4].setComponents(l-a,u-f,m-x,b-y).normalize(),t===ei)n[5].setComponents(l+a,u+f,m+x,b+y).normalize();else if(t===Ro)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Up(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let f=c.array,u=c.usage,d=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,u),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,f){let u=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(f,c),d.count===-1&&g.length===0&&i.bufferSubData(f,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var Ot=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let y=0;y<c;y++){let b=y*f-r;g.push(b,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let y=M+c*p,b=M+c*(p+1),R=M+1+c*(p+1),w=M+1+c*p;d.push(y,b,w),d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`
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
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:zp,alphamap_pars_fragment:Bp,alphatest_fragment:Hp,alphatest_pars_fragment:Gp,aomap_fragment:Vp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:Yp,begin_vertex:qp,beginnormal_vertex:Zp,bsdfs:Kp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:P0,envmap_vertex:_0,fog_vertex:b0,fog_pars_vertex:M0,fog_fragment:v0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_fragment:T0,lightmap_pars_fragment:A0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:k0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:z0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:Y0,map_particle_pars_fragment:q0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:K0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:_m,shadowmap_vertex:bm,shadowmask_pars_fragment:Mm,skinbase_vertex:vm,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Em,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:km,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:Bm,cube_frag:Hm,depth_vert:Gm,depth_frag:Vm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:Ym,equirect_frag:qm,linedashed_vert:Zm,linedashed_frag:Km,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},Ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Nn={basic:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:rn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:rn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:rn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:rn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:rn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:rn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:rn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:rn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:rn([Ie.common,Ie.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:rn([Ie.lights,Ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Nn.physical={uniforms:rn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var co={r:0,b:0,g:0};function gg(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(m,p){let M=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ta)?(h===void 0&&(h=new Ye(new Ge(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ls(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Tt,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ye(new Ot(2,2),new ri({name:"BackgroundMaterial",uniforms:Ls(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(co,Gu(i)),n.buffers.color.setClear(co.r,co.g,co.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function xg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function f(I,O,z,Z,Y){let J=!1;if(o){let q=x(Z,z,O);c!==q&&(c=q,d(c.object)),J=p(I,Z,z,Y),J&&M(I,Z,z,Y)}else{let q=O.wireframe===!0;(c.geometry!==Z.id||c.program!==z.id||c.wireframe!==q)&&(c.geometry=Z.id,c.program=z.id,c.wireframe=q,J=!0)}Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,D(I,O,z,Z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,O,z){let Z=z.wireframe===!0,Y=a[I.id];Y===void 0&&(Y={},a[I.id]=Y);let J=Y[O.id];J===void 0&&(J={},Y[O.id]=J);let q=J[Z];return q===void 0&&(q=m(u()),J[Z]=q),q}function m(I){let O=[],z=[],Z=[];for(let Y=0;Y<s;Y++)O[Y]=0,z[Y]=0,Z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:Z,object:I,attributes:{},index:null}}function p(I,O,z,Z){let Y=c.attributes,J=O.attributes,q=0,W=z.getAttributes();for(let ee in W)if(W[ee].location>=0){let U=Y[ee],ae=J[ee];if(ae===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),U===void 0||U.attribute!==ae||ae&&U.data!==ae.data)return!0;q++}return c.attributesNum!==q||c.index!==Z}function M(I,O,z,Z){let Y={},J=O.attributes,q=0,W=z.getAttributes();for(let ee in W)if(W[ee].location>=0){let U=J[ee];U===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(U=I.instanceColor));let ae={};ae.attribute=U,U&&U.data&&(ae.data=U.data),Y[ee]=ae,q++}c.attributes=Y,c.attributesNum=q,c.index=Z}function y(){let I=c.newAttributes;for(let O=0,z=I.length;O<z;O++)I[O]=0}function b(I){R(I,0)}function R(I,O){let z=c.newAttributes,Z=c.enabledAttributes,Y=c.attributeDivisors;z[I]=1,Z[I]===0&&(i.enableVertexAttribArray(I),Z[I]=1),Y[I]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),Y[I]=O)}function w(){let I=c.newAttributes,O=c.enabledAttributes;for(let z=0,Z=O.length;z<Z;z++)O[z]!==I[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function A(I,O,z,Z,Y,J,q){q===!0?i.vertexAttribIPointer(I,O,z,Y,J):i.vertexAttribPointer(I,O,z,Z,Y,J)}function D(I,O,z,Z){if(n.isWebGL2===!1&&(I.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let Y=Z.attributes,J=z.getAttributes(),q=O.defaultAttributeValues;for(let W in J){let ee=J[W];if(ee.location>=0){let K=Y[W];if(K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let U=K.normalized,ae=K.itemSize,_e=t.get(K);if(_e===void 0)continue;let se=_e.buffer,be=_e.type,Ne=_e.bytesPerElement,Le=n.isWebGL2===!0&&(be===i.INT||be===i.UNSIGNED_INT||K.gpuType===Iu);if(K.isInterleavedBufferAttribute){let Ze=K.data,N=Ze.stride,he=K.offset;if(Ze.isInstancedInterleavedBuffer){for(let re=0;re<ee.locationSize;re++)R(ee.location+re,Ze.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let re=0;re<ee.locationSize;re++)b(ee.location+re);i.bindBuffer(i.ARRAY_BUFFER,se);for(let re=0;re<ee.locationSize;re++)A(ee.location+re,ae/ee.locationSize,be,U,N*Ne,(he+ae/ee.locationSize*re)*Ne,Le)}else{if(K.isInstancedBufferAttribute){for(let Ze=0;Ze<ee.locationSize;Ze++)R(ee.location+Ze,K.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ze=0;Ze<ee.locationSize;Ze++)b(ee.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Ze=0;Ze<ee.locationSize;Ze++)A(ee.location+Ze,ae/ee.locationSize,be,U,ae*Ne,ae/ee.locationSize*Ze*Ne,Le)}}else if(q!==void 0){let U=q[W];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(ee.location,U);break;case 3:i.vertexAttrib3fv(ee.location,U);break;case 4:i.vertexAttrib4fv(ee.location,U);break;default:i.vertexAttrib1fv(ee.location,U)}}}}w()}function v(){L();for(let I in a){let O=a[I];for(let z in O){let Z=O[z];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete O[z]}delete a[I]}}function _(I){if(a[I.id]===void 0)return;let O=a[I.id];for(let z in O){let Z=O[z];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete O[z]}delete a[I.id]}function E(I){for(let O in a){let z=a[O];if(z[I.id]===void 0)continue;let Z=z[I.id];for(let Y in Z)g(Z[Y].object),delete Z[Y];delete z[I.id]}}function L(){V(),h=!0,c!==l&&(c=l,d(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:L,resetDefaultState:V,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:b,disableUnusedAttributes:w}}function yg(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,f){i.drawArrays(r,h,f),t.update(f,r,1)}function l(h,f,u){if(u===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null)return;d[g](r,h,f,u),t.update(f,r,u)}function c(h,f,u){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{d.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=f[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function _g(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,b=o||e.has("OES_texture_float"),R=y&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,b=p.clippingState||null;l.value=b,b=h(g,u,y,d);for(let R=0;R!==y;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=d;y!==x;++y,b+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Mg(i){let e=new WeakMap;function t(o,a){return a===al?o.mapping=Rs:a===ll&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xl(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zo=class extends Fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,Jh=[.125,.215,.35,.446,.526,.582],vs=20,Ka=new zo,$h=new Be,Ja=null,$a=0,ja=0,Ni=(1+Math.sqrt(5))/2,ms=1/Ni,jh=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Ni,ms),new H(0,Ni,-ms),new H(ms,0,Ni),new H(-ms,0,Ni),new H(Ni,ms,0),new H(-Ni,ms,0)],Bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,$a,ja),e.scissorTest=!1,ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Mr,format:Cn,colorSpace:ni,depthBuffer:!1},s=Qh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Ka)}_sceneToCubeUV(e,t,n,s){let a=new $t(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor($h),h.toneMapping=xi,h.autoClear=!1;let d=new ft({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Ye(new Ge,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy($h),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;ho(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rs||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ho(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ka)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jh[(s-1)%jh.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,f=new Ye(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs;let p=[],M=0;for(let A=0;A<vs;++A){let D=A/x,v=Math.exp(-D*D/2);p.push(v),A===0?M+=v:A<m&&(M+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let b=this._sizeLods[s],R=3*b*(s>y-Ms?s-y+Ms:0),w=4*(this._cubeSize-b);ho(t,R,w,3*b,2*b),l.setRenderTarget(t),l.render(f,Ka)}};function vg(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+Jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ms?l=Jh[o-i+Ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,D=w>2?0:-1,v=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];M.set(v,x*g*w),y.set(u,m*g*w);let _=[w,w,w,w,w,w];b.set(_,p*g*w)}let R=new mt;R.setAttribute("position",new st(M,x)),R.setAttribute("uv",new st(y,m)),R.setAttribute("faceIndex",new st(b,p)),e.push(R),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qh(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){let n=new Float32Array(vs),s=new H(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function eu(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function tu(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function wg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===al||l===ll,h=l===Rs||l===Cs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new Bo(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){t===null&&(t=new Bo(i));let u=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function Ag(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,b=M.length;y<b;y+=3){let R=M[y+0],w=M[y+1],A=M[y+2];u.push(R,w,w,A,A,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let R=y+0,w=y+1,A=y+2;u.push(R,w,w,A,A,R)}}else return;let m=new(Bu(u)?Uo:ko)(u,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Eg(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),t.update(g,r,1)}function f(d,g,x){if(x===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null)return;m[p](r,g,a,d*l,x),t.update(g,r,x)}function u(d,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let M=0;M<x;M++)p+=g[M];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function Rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,e){return i[0]-e[0]}function Pg(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Ig(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new Zt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){L.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],D=0;M===!0&&(D=1),y===!0&&(D=2),b===!0&&(D=3);let v=h.attributes.position.count*D,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*_*4*g),L=new Lo(E,v,_,g);L.type=mi,L.needsUpdate=!0;let V=D*4;for(let O=0;O<g;O++){let z=R[O],Z=w[O],Y=A[O],J=v*_*4*O;for(let q=0;q<z.count;q++){let W=q*V;M===!0&&(o.fromBufferAttribute(z,q),E[J+W+0]=o.x,E[J+W+1]=o.y,E[J+W+2]=o.z,E[J+W+3]=0),y===!0&&(o.fromBufferAttribute(Z,q),E[J+W+4]=o.x,E[J+W+5]=o.y,E[J+W+6]=o.z,E[J+W+7]=0),b===!0&&(o.fromBufferAttribute(Y,q),E[J+W+8]=o.x,E[J+W+9]=o.y,E[J+W+10]=o.z,E[J+W+11]=Y.itemSize===4?o.w:1)}}x={count:g,texture:L,size:new Ae(v,_)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let M=0;M<u.length;M++)m+=u[M];let p=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let b=g[y];b[0]=y,b[1]=u[y]}g.sort(Pg);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Cg);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let b=a[y],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+y)!==x[R]&&h.setAttribute("morphTarget"+y,x[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),s[y]=w,p+=w):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",M),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Lg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ho=class extends vn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=pi),n===void 0&&h===Ps&&(n=Fi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wu=new vn,Xu=new Ho(1,1);Xu.compareFunction=zu;var Yu=new Lo,qu=new ml,Zu=new Oo,nu=[],iu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nu[s];if(r===void 0&&(r=new Float32Array(s),nu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ia(i,e){let t=iu[e];t===void 0&&(t=new Int32Array(e),iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ou.set(n),i.uniformMatrix2fv(this.addr,!1,ou),Wt(t,n)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),Wt(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;su.set(n),i.uniformMatrix4fv(this.addr,!1,su),Wt(t,n)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Xu:Wu;t.setTexture2D(e||r,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qu,s)}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zu,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return kg;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return Yg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return $g}}function Qg(i,e){i.uniform1fv(this.addr,e)}function e1(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function t1(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function n1(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function i1(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s1(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r1(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o1(i,e){i.uniform1iv(this.addr,e)}function a1(i,e){i.uniform2iv(this.addr,e)}function l1(i,e){i.uniform3iv(this.addr,e)}function c1(i,e){i.uniform4iv(this.addr,e)}function h1(i,e){i.uniform1uiv(this.addr,e)}function u1(i,e){i.uniform2uiv(this.addr,e)}function f1(i,e){i.uniform3uiv(this.addr,e)}function d1(i,e){i.uniform4uiv(this.addr,e)}function p1(i,e,t){let n=this.cache,s=e.length,r=ia(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Wu,r[o])}function m1(i,e,t){let n=this.cache,s=e.length,r=ia(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qu,r[o])}function g1(i,e,t){let n=this.cache,s=e.length,r=ia(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zu,r[o])}function x1(i,e,t){let n=this.cache,s=e.length,r=ia(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yu,r[o])}function y1(i){switch(i){case 5126:return Qg;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}var yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y1(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function au(i,e){i.seq.push(e),i.map[e.id]=e}function _1(i,e,t){let n=i.name,s=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),o=Qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){au(t,c===void 0?new yl(a,i,e):new _l(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new bl(a),au(t,f)),t=f}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function lu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var b1=37297,M1=0;function v1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function S1(i){let e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(i),n;switch(e===t?n="":e===Eo&&t===Ao?n="LinearDisplayP3ToLinearSRGB":e===Ao&&t===Eo&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case na:return[n,"LinearTransferOETF"];case ut:case nc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+v1(i.getShaderSource(e),o)}else return s}function w1(i,e){let t=S1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function T1(i,e){let t;switch(e){case Wd:t="Linear";break;case Xd:t="Reinhard";break;case Yd:t="OptimizedCineon";break;case Lr:t="ACESFilmic";break;case Zd:t="AgX";break;case qd:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function A1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ss).join(`
`)}function R1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ss(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(P1,L1)}var I1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L1(i,e){let t=at[e];if(t===void 0){let n=I1.get(e);if(n!==void 0)t=at[n];else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(i){return i.replace(D1,N1)}function N1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function k1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function U1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function O1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case Gd:e="ENVMAP_BLENDING_MIX";break;case Vd:e="ENVMAP_BLENDING_ADD";break}return e}function z1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k1(t),c=U1(t),h=F1(t),f=O1(t),u=z1(t),d=t.isWebGL2?"":A1(t),g=E1(t),x=R1(r),m=s.createProgram(),p,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),M.length>0&&(M+=`
`)):(p=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),M=[d,du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?at.tonemapping_pars_fragment:"",t.toneMapping!==xi?T1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,w1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Ml(o),o=hu(o,t),o=uu(o,t),a=Ml(a),a=hu(a,t),a=uu(a,t),o=fu(o),a=fu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=y+p+o,R=y+M+a,w=lu(s,s.VERTEX_SHADER,b),A=lu(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(A).trim(),z=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,A);else{let Y=cu(s,w,"vertex"),J=cu(s,A,"fragment")}else V!==""||(I===""||O==="")&&(Z=!1);Z&&(L.diagnostics={runnable:z,programLog:V,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:M}})}s.deleteShader(w),s.deleteShader(A),v=new Es(s,m),_=C1(s,m)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let _;this.getAttributes=function(){return _===void 0&&D(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,b1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}var H1=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}};function G1(i,e,t,n,s,r,o){let a=new No,l=new vl,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,_,E,L,V){let I=L.fog,O=V.geometry,z=v.isMeshStandardMaterial?L.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||z),Y=Z&&Z.mapping===ta?Z.image.height:null,J=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),v.precision);let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,W=q!==void 0?q.length:0,ee=0;O.morphAttributes.position!==void 0&&(ee=1),O.morphAttributes.normal!==void 0&&(ee=2),O.morphAttributes.color!==void 0&&(ee=3);let K,U,ae,_e;if(J){let Rt=Nn[J];K=Rt.vertexShader,U=Rt.fragmentShader}else K=v.vertexShader,U=v.fragmentShader,l.update(v),ae=l.getVertexShaderID(v),_e=l.getFragmentShaderID(v);let se=i.getRenderTarget(),be=V.isInstancedMesh===!0,Ne=V.isBatchedMesh===!0,Le=!!v.map,Ze=!!v.matcap,N=!!Z,he=!!v.aoMap,re=!!v.lightMap,Me=!!v.bumpMap,ce=!!v.normalMap,De=!!v.displacementMap,Re=!!v.emissiveMap,C=!!v.metalnessMap,S=!!v.roughnessMap,T=v.anisotropy>0,F=v.clearcoat>0,$=v.iridescence>0,G=v.sheen>0,ge=v.transmission>0,me=T&&!!v.anisotropyMap,xe=F&&!!v.clearcoatMap,ke=F&&!!v.clearcoatNormalMap,Fe=F&&!!v.clearcoatRoughnessMap,fe=$&&!!v.iridescenceMap,Ce=$&&!!v.iridescenceThicknessMap,Q=G&&!!v.sheenColorMap,ze=G&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Ee=!!v.specularColorMap,Ve=!!v.specularIntensityMap,$e=ge&&!!v.transmissionMap,We=ge&&!!v.thicknessMap,Ue=!!v.gradientMap,ye=!!v.alphaMap,B=v.alphaTest>0,Te=!!v.alphaHash,Se=!!v.extensions,Xe=!!O.attributes.uv1,He=!!O.attributes.uv2,rt=!!O.attributes.uv3,ct=xi;return v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ct=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:U,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ne,instancing:be,instancingColor:be&&V.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ni,map:Le,matcap:Ze,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:Y,aoMap:he,lightMap:re,bumpMap:Me,normalMap:ce,displacementMap:u&&De,emissiveMap:Re,normalMapObjectSpace:ce&&v.normalMapType===op,normalMapTangentSpace:ce&&v.normalMapType===tc,metalnessMap:C,roughnessMap:S,anisotropy:T,anisotropyMap:me,clearcoat:F,clearcoatMap:xe,clearcoatNormalMap:ke,clearcoatRoughnessMap:Fe,iridescence:$,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:G,sheenColorMap:Q,sheenRoughnessMap:ze,specularMap:ue,specularColorMap:Ee,specularIntensityMap:Ve,transmission:ge,transmissionMap:$e,thicknessMap:We,gradientMap:Ue,opaque:v.transparent===!1&&v.blending===Ts,alphaMap:ye,alphaTest:B,alphaHash:Te,combine:v.combine,mapUv:Le&&x(v.map.channel),aoMapUv:he&&x(v.aoMap.channel),lightMapUv:re&&x(v.lightMap.channel),bumpMapUv:Me&&x(v.bumpMap.channel),normalMapUv:ce&&x(v.normalMap.channel),displacementMapUv:De&&x(v.displacementMap.channel),emissiveMapUv:Re&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:S&&x(v.roughnessMap.channel),anisotropyMapUv:me&&x(v.anisotropyMap.channel),clearcoatMapUv:xe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ke&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(v.sheenRoughnessMap.channel),specularMapUv:ue&&x(v.specularMap.channel),specularColorMapUv:Ee&&x(v.specularColorMap.channel),specularIntensityMapUv:Ve&&x(v.specularIntensityMap.channel),transmissionMapUv:$e&&x(v.transmissionMap.channel),thicknessMapUv:We&&x(v.thicknessMap.channel),alphaMapUv:ye&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ce||T),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Xe,vertexUv2s:He,vertexUv3s:rt,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(Le||ye),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ee,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&Mt.getTransfer(v.map.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Se&&v.extensions.derivatives===!0,extensionFragDepth:Se&&v.extensions.fragDepth===!0,extensionDrawBuffers:Se&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)_.push(E),_.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(M(_,v),y(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){a.disableAll(),_.isWebGL2&&a.enable(0),_.supportsVertexTextures&&a.enable(1),_.instancing&&a.enable(2),_.instancingColor&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.skinning&&a.enable(4),_.morphTargets&&a.enable(5),_.morphNormals&&a.enable(6),_.morphColors&&a.enable(7),_.premultipliedAlpha&&a.enable(8),_.shadowMapEnabled&&a.enable(9),_.useLegacyLights&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let _=g[v.type],E;if(_){let L=Nn[_];E=Ip.clone(L.uniforms)}else E=v.uniforms;return E}function R(v,_){let E;for(let L=0,V=c.length;L<V;L++){let I=c[L];if(I.cacheKey===_){E=I,++E.usedTimes;break}}return E===void 0&&(E=new B1(i,_,v,r),c.push(E)),E}function w(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),v.destroy()}}function A(v){l.remove(v)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:D}}function V1(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function W1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||W1),n.length>1&&n.sort(u||pu),s.length>1&&s.sort(u||pu)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function X1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new mu,i.set(n,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function K1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J1(i,e){let t=new Y1,n=q1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new H);let r=new H,o=new pt,a=new pt;function l(h,f){let u=0,d=0,g=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let x=0,m=0,p=0,M=0,y=0,b=0,R=0,w=0,A=0,D=0,v=0;h.sort(K1);let _=f===!0?Math.PI:1;for(let L=0,V=h.length;L<V;L++){let I=h[L],O=I.color,z=I.intensity,Z=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*z*_,d+=O.g*z*_,g+=O.b*z*_;else if(I.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(I.sh.coefficients[J],z);v++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*_),I.castShadow){let q=I.shadow,W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.directionalShadow[x]=W,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=I.shadow.matrix,b++}s.directional[x]=J,x++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(O).multiplyScalar(z*_),J.distance=Z,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,s.spot[p]=J;let q=I.shadow;if(I.map&&(s.spotLightMap[A]=I.map,A++,q.updateMatrices(I),I.castShadow&&D++),s.spotLightMatrix[p]=q.matrix,I.castShadow){let W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.spotShadow[p]=W,s.spotShadowMap[p]=Y,w++}p++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(O).multiplyScalar(z),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=J,M++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*_),J.distance=I.distance,J.decay=I.decay,I.castShadow){let q=I.shadow,W=n.get(I);W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=I.shadow.matrix,R++}s.point[m]=J,m++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(z*_),J.groundColor.copy(I.groundColor).multiplyScalar(z*_),s.hemi[y]=J,y++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2)),s.ambient[0]=u,s.ambient[1]=d,s.ambient[2]=g;let E=s.hash;(E.directionalLength!==x||E.pointLength!==m||E.spotLength!==p||E.rectAreaLength!==M||E.hemiLength!==y||E.numDirectionalShadows!==b||E.numPointShadows!==R||E.numSpotShadows!==w||E.numSpotMaps!==A||E.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=M,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+A-D,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=v,E.directionalLength=x,E.pointLength=m,E.spotLength=p,E.rectAreaLength=M,E.hemiLength=y,E.numDirectionalShadows=b,E.numPointShadows=R,E.numSpotShadows=w,E.numSpotMaps=A,E.numLightProbes=v,s.version=Z1++)}function c(h,f){let u=0,d=0,g=0,x=0,m=0,p=f.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let b=h[M];if(b.isDirectionalLight){let R=s.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),u++}else if(b.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=s.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function gu(i,e){let t=new J1(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function l(f){t.setup(n,f)}function c(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $1(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new gu(i,e),t.set(r,[l])):o>=a.length?(l=new gu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var wl=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function ex(i,e,t){let n=new vr,s=new Ae,r=new Ae,o=new Zt,a=new wl({depthPacking:rp}),l=new Tl,c={},h=t.maxTextureSize,f={[_i]:tn,[tn]:_i,[Ut]:Ut},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:j1,fragmentShader:Q1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let p=this.type;this.render=function(w,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=p!==$n&&this.type===$n,I=p===$n&&this.type!==$n;for(let O=0,z=w.length;O<z;O++){let Z=w[O],Y=Z.shadow;if(Y===void 0||Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let J=Y.getFrameExtents();if(s.multiply(J),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||I===!0){let W=this.type!==$n?{minFilter:on,magFilter:on}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ii(s.x,s.y,W),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let q=Y.getViewportCount();for(let W=0;W<q;W++){let ee=Y.getViewport(W);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),L.viewport(o),Y.updateMatrices(Z,W),n=Y.getFrustum(),b(A,D,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===$n&&M(Y,D),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,E)};function M(w,A){let D=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ii(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,D,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,D,d,x,null)}function y(w,A,D,v){let _=null,E=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)_=E;else if(_=D.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=_.uuid,V=A.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let O=I[V];O===void 0&&(O=_.clone(),I[V]=O,A.addEventListener("dispose",R)),_=O}if(_.visible=A.visible,_.wireframe=A.wireframe,v===$n?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=D}return _}function b(w,A,D,v,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===$n)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let V=e.update(w),I=w.material;if(Array.isArray(I)){let O=V.groups;for(let z=0,Z=O.length;z<Z;z++){let Y=O[z],J=I[Y.materialIndex];if(J&&J.visible){let q=y(w,J,v,_);w.onBeforeShadow(i,w,A,D,V,q,Y),i.renderBufferDirect(D,null,V,q,w,Y),w.onAfterShadow(i,w,A,D,V,q,Y)}}}else if(I.visible){let O=y(w,I,v,_);w.onBeforeShadow(i,w,A,D,V,O,null),i.renderBufferDirect(D,null,V,O,w,null),w.onAfterShadow(i,w,A,D,V,O,null)}}let L=w.children;for(let V=0,I=L.length;V<I;V++)b(L[V],A,D,v,_)}function R(w){w.target.removeEventListener("dispose",R);for(let D in c){let v=c[D],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}function tx(i,e,t){let n=t.isWebGL2;function s(){let B=!1,Te=new Zt,Se=null,Xe=new Zt(0,0,0,0);return{setMask:function(He){Se!==He&&!B&&(i.colorMask(He,He,He,He),Se=He)},setLocked:function(He){B=He},setClear:function(He,rt,ct,vt,Rt){Rt===!0&&(He*=vt,rt*=vt,ct*=vt),Te.set(He,rt,ct,vt),Xe.equals(Te)===!1&&(i.clearColor(He,rt,ct,vt),Xe.copy(Te))},reset:function(){B=!1,Se=null,Xe.set(-1,0,0,0)}}}function r(){let B=!1,Te=null,Se=null,Xe=null;return{setTest:function(He){He?Ne(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(He){Te!==He&&!B&&(i.depthMask(He),Te=He)},setFunc:function(He){if(Se!==He){switch(He){case kd:i.depthFunc(i.NEVER);break;case Ud:i.depthFunc(i.ALWAYS);break;case Fd:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case Od:i.depthFunc(i.EQUAL);break;case zd:i.depthFunc(i.GEQUAL);break;case Bd:i.depthFunc(i.GREATER);break;case Hd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=He}},setLocked:function(He){B=He},setClear:function(He){Xe!==He&&(i.clearDepth(He),Xe=He)},reset:function(){B=!1,Te=null,Se=null,Xe=null}}}function o(){let B=!1,Te=null,Se=null,Xe=null,He=null,rt=null,ct=null,vt=null,Rt=null;return{setTest:function(je){B||(je?Ne(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(je){Te!==je&&!B&&(i.stencilMask(je),Te=je)},setFunc:function(je,kt,jt){(Se!==je||Xe!==kt||He!==jt)&&(i.stencilFunc(je,kt,jt),Se=je,Xe=kt,He=jt)},setOp:function(je,kt,jt){(rt!==je||ct!==kt||vt!==jt)&&(i.stencilOp(je,kt,jt),rt=je,ct=kt,vt=jt)},setLocked:function(je){B=je},setClear:function(je){Rt!==je&&(i.clearStencil(je),Rt=je)},reset:function(){B=!1,Te=null,Se=null,Xe=null,He=null,rt=null,ct=null,vt=null,Rt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap,u={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,y=null,b=null,R=null,w=null,A=null,D=null,v=new Be(0,0,0),_=0,E=!1,L=null,V=null,I=null,O=null,z=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=J>=2);let W=null,ee={},K=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),ae=new Zt().fromArray(K),_e=new Zt().fromArray(U);function se(B,Te,Se,Xe){let He=new Uint8Array(4),rt=i.createTexture();i.bindTexture(B,rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Se;ct++)n&&(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)?i.texImage3D(Te,0,i.RGBA,1,1,Xe,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(Te+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return rt}let be={};be[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(be[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ne(i.DEPTH_TEST),l.setFunc(vo),Re(!1),C($c),Ne(i.CULL_FACE),ce(gi);function Ne(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Le(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ze(B,Te){return d[B]!==Te?(i.bindFramebuffer(B,Te),d[B]=Te,n&&(B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Te),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Te)),!0):!1}function N(B,Te){let Se=x,Xe=!1;if(B)if(Se=g.get(Te),Se===void 0&&(Se=[],g.set(Te,Se)),B.isWebGLMultipleRenderTargets){let He=B.texture;if(Se.length!==He.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,ct=He.length;rt<ct;rt++)Se[rt]=i.COLOR_ATTACHMENT0+rt;Se.length=He.length,Xe=!0}}else Se[0]!==i.COLOR_ATTACHMENT0&&(Se[0]=i.COLOR_ATTACHMENT0,Xe=!0);else Se[0]!==i.BACK&&(Se[0]=i.BACK,Xe=!0);Xe&&(t.isWebGL2?i.drawBuffers(Se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Se))}function he(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let re={[ki]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Md]:i.FUNC_REVERSE_SUBTRACT};if(n)re[eh]=i.MIN,re[th]=i.MAX;else{let B=e.get("EXT_blend_minmax");B!==null&&(re[eh]=B.MIN_EXT,re[th]=B.MAX_EXT)}let Me={[vd]:i.ZERO,[Sd]:i.ONE,[wd]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(B,Te,Se,Xe,He,rt,ct,vt,Rt,je){if(B===gi){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(Ne(i.BLEND),p=!0),B!==_d){if(B!==M||je!==E){if((y!==ki||w!==ki)&&(i.blendEquation(i.FUNC_ADD),y=ki,w=ki),je)switch(B){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(B){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ft:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}b=null,R=null,A=null,D=null,v.set(0,0,0),_=0,M=B,E=je}return}He=He||Te,rt=rt||Se,ct=ct||Xe,(Te!==y||He!==w)&&(i.blendEquationSeparate(re[Te],re[He]),y=Te,w=He),(Se!==b||Xe!==R||rt!==A||ct!==D)&&(i.blendFuncSeparate(Me[Se],Me[Xe],Me[rt],Me[ct]),b=Se,R=Xe,A=rt,D=ct),(vt.equals(v)===!1||Rt!==_)&&(i.blendColor(vt.r,vt.g,vt.b,Rt),v.copy(vt),_=Rt),M=B,E=!1}function De(B,Te){B.side===Ut?Le(i.CULL_FACE):Ne(i.CULL_FACE);let Se=B.side===tn;Te&&(Se=!Se),Re(Se),B.blending===Ts&&B.transparent===!1?ce(gi):ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),a.setMask(B.colorWrite);let Xe=B.stencilWrite;c.setTest(Xe),Xe&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),T(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ne(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function C(B){B!==xd?(Ne(i.CULL_FACE),B!==V&&(B===$c?i.cullFace(i.BACK):B===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),V=B}function S(B){B!==I&&(Y&&i.lineWidth(B),I=B)}function T(B,Te,Se){B?(Ne(i.POLYGON_OFFSET_FILL),(O!==Te||z!==Se)&&(i.polygonOffset(Te,Se),O=Te,z=Se)):Le(i.POLYGON_OFFSET_FILL)}function F(B){B?Ne(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function $(B){B===void 0&&(B=i.TEXTURE0+Z-1),W!==B&&(i.activeTexture(B),W=B)}function G(B,Te,Se){Se===void 0&&(W===null?Se=i.TEXTURE0+Z-1:Se=W);let Xe=ee[Se];Xe===void 0&&(Xe={type:void 0,texture:void 0},ee[Se]=Xe),(Xe.type!==B||Xe.texture!==Te)&&(W!==Se&&(i.activeTexture(Se),W=Se),i.bindTexture(B,Te||be[B]),Xe.type=B,Xe.texture=Te)}function ge(){let B=ee[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function me(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function xe(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function ke(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Fe(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch{}}function ze(){try{i.texStorage3D.apply(i,arguments)}catch{}}function ue(){try{i.texImage2D.apply(i,arguments)}catch{}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch{}}function Ve(B){ae.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ae.copy(B))}function $e(B){_e.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),_e.copy(B))}function We(B,Te){let Se=f.get(Te);Se===void 0&&(Se=new WeakMap,f.set(Te,Se));let Xe=Se.get(B);Xe===void 0&&(Xe=i.getUniformBlockIndex(Te,B.name),Se.set(B,Xe))}function Ue(B,Te){let Xe=f.get(Te).get(B);h.get(Te)!==Xe&&(i.uniformBlockBinding(Te,Xe,B.__bindingPointIndex),h.set(Te,Xe))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,ee={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,y=null,b=null,R=null,w=null,A=null,D=null,v=new Be(0,0,0),_=0,E=!1,L=null,V=null,I=null,O=null,z=null,ae.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ne,disable:Le,bindFramebuffer:Ze,drawBuffers:N,useProgram:he,setBlending:ce,setMaterial:De,setFlipSided:Re,setCullFace:C,setLineWidth:S,setPolygonOffset:T,setScissorTest:F,activeTexture:$,bindTexture:G,unbindTexture:ge,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:ue,texImage3D:Ee,updateUBOMapping:We,uniformBlockBinding:Ue,texStorage2D:Q,texStorage3D:ze,texSubImage2D:ke,texSubImage3D:Fe,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ce,scissor:Ve,viewport:$e,reset:ye}}function nx(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):Co("canvas")}function x(C,S,T,F){let $=1;if((C.width>F||C.height>F)&&($=F/Math.max(C.width,C.height)),$<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let G=S?dl:Math.floor,ge=G($*C.width),me=G($*C.height);f===void 0&&(f=g(ge,me));let xe=T?g(ge,me):f;return xe.width=ge,xe.height=me,xe.getContext("2d").drawImage(C,0,0,ge,me),xe}else return"data"in C,C;return C}function m(C){return Dh(C.width)&&Dh(C.height)}function p(C){return a?!1:C.wrapS!==an||C.wrapT!==an||C.minFilter!==on&&C.minFilter!==bn}function M(C,S){return C.generateMipmaps&&S&&C.minFilter!==on&&C.minFilter!==bn}function y(C){i.generateMipmap(C)}function b(C,S,T,F,$=!1){if(a===!1)return S;if(C!==null&&i[C]!==void 0)return i[C];let G=S;if(S===i.RED&&(T===i.FLOAT&&(G=i.R32F),T===i.HALF_FLOAT&&(G=i.R16F),T===i.UNSIGNED_BYTE&&(G=i.R8)),S===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(G=i.R8UI),T===i.UNSIGNED_SHORT&&(G=i.R16UI),T===i.UNSIGNED_INT&&(G=i.R32UI),T===i.BYTE&&(G=i.R8I),T===i.SHORT&&(G=i.R16I),T===i.INT&&(G=i.R32I)),S===i.RG&&(T===i.FLOAT&&(G=i.RG32F),T===i.HALF_FLOAT&&(G=i.RG16F),T===i.UNSIGNED_BYTE&&(G=i.RG8)),S===i.RGBA){let ge=$?To:Mt.getTransfer(F);T===i.FLOAT&&(G=i.RGBA32F),T===i.HALF_FLOAT&&(G=i.RGBA16F),T===i.UNSIGNED_BYTE&&(G=ge===Tt?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function R(C,S,T){return M(C,T)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){return C===on||C===nh||C===Sa?i.NEAREST:i.LINEAR}function A(C){let S=C.target;S.removeEventListener("dispose",A),v(S),S.isVideoTexture&&h.delete(S)}function D(C){let S=C.target;S.removeEventListener("dispose",D),E(S)}function v(C){let S=n.get(C);if(S.__webglInit===void 0)return;let T=C.source,F=u.get(T);if(F){let $=F[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&_(C),Object.keys(F).length===0&&u.delete(T)}n.remove(C)}function _(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let T=C.source,F=u.get(T);delete F[S.__cacheKey],o.memory.textures--}function E(C){let S=C.texture,T=n.get(C),F=n.get(S);if(F.__webglTexture!==void 0&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let G=0;G<T.__webglFramebuffer[$].length;G++)i.deleteFramebuffer(T.__webglFramebuffer[$][G]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let $=0,G=S.length;$<G;$++){let ge=n.get(S[$]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(S[$])}n.remove(S),n.remove(C)}let L=0;function V(){L=0}function I(){let C=L;return C>=s.maxTextures,L+=1,C}function O(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function z(C,S){let T=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&T.__version!==C.version){let F=C.image;if(F!==null){if(F.complete!==!1){ae(T,C,S);return}}}t.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+S)}function Z(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){ae(T,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+S)}function Y(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){ae(T,C,S);return}t.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+S)}function J(C,S){let T=n.get(C);if(C.version>0&&T.__version!==C.version){_e(T,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+S)}let q={[kn]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},W={[on]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},ee={[ap]:i.NEVER,[dp]:i.ALWAYS,[lp]:i.LESS,[zu]:i.LEQUAL,[cp]:i.EQUAL,[fp]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function K(C,S,T){if(T?(i.texParameteri(C,i.TEXTURE_WRAP_S,q[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,W[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,W[S.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),S.wrapS!==an||S.wrapT,i.texParameteri(C,i.TEXTURE_MAG_FILTER,w(S.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,w(S.minFilter)),S.minFilter!==on&&S.minFilter),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===on||S.minFilter!==Sa&&S.minFilter!==br||S.type===mi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Mr&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function U(C,S){let T=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));let F=S.source,$=u.get(F);$===void 0&&($={},u.set(F,$));let G=O(S);if(G!==C.__cacheKey){$[G]===void 0&&($[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),$[G].usedTimes++;let ge=$[C.__cacheKey];ge!==void 0&&($[C.__cacheKey].usedTimes--,ge.usedTimes===0&&_(S)),C.__cacheKey=G,C.__webglTexture=$[G].texture}return T}function ae(C,S,T){let F=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(F=i.TEXTURE_3D);let $=U(C,S),G=S.source;t.bindTexture(F,C.__webglTexture,i.TEXTURE0+T);let ge=n.get(G);if(G.version!==ge.__version||$===!0){t.activeTexture(i.TEXTURE0+T);let me=Mt.getPrimaries(Mt.workingColorSpace),xe=S.colorSpace===Mn?null:Mt.getPrimaries(S.colorSpace),ke=S.colorSpace===Mn||me===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Fe=p(S)&&m(S.image)===!1,fe=x(S.image,Fe,!1,s.maxTextureSize);fe=Re(S,fe);let Ce=m(fe)||a,Q=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),ue=b(S.internalFormat,Q,ze,S.colorSpace,S.isVideoTexture);K(F,S,Ce);let Ee,Ve=S.mipmaps,$e=a&&S.isVideoTexture!==!0&&ue!==Fu,We=ge.__version===void 0||$===!0,Ue=R(S,fe,Ce);if(S.isDepthTexture)ue=i.DEPTH_COMPONENT,a?S.type===mi?ue=i.DEPTH_COMPONENT32F:S.type===pi?ue=i.DEPTH_COMPONENT24:S.type===Fi?ue=i.DEPTH24_STENCIL8:ue=i.DEPTH_COMPONENT16:S.type,S.format===Oi&&ue===i.DEPTH_COMPONENT&&S.type!==ec&&S.type!==pi&&(S.type=pi,ze=r.convert(S.type)),S.format===Ps&&ue===i.DEPTH_COMPONENT&&(ue=i.DEPTH_STENCIL,S.type!==Fi&&(S.type=Fi,ze=r.convert(S.type))),We&&($e?t.texStorage2D(i.TEXTURE_2D,1,ue,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ue,fe.width,fe.height,0,Q,ze,null));else if(S.isDataTexture)if(Ve.length>0&&Ce){$e&&We&&t.texStorage2D(i.TEXTURE_2D,Ue,ue,Ve[0].width,Ve[0].height);for(let ye=0,B=Ve.length;ye<B;ye++)Ee=Ve[ye],$e?t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Q,ze,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,ue,Ee.width,Ee.height,0,Q,ze,Ee.data);S.generateMipmaps=!1}else $e?(We&&t.texStorage2D(i.TEXTURE_2D,Ue,ue,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Q,ze,fe.data)):t.texImage2D(i.TEXTURE_2D,0,ue,fe.width,fe.height,0,Q,ze,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$e&&We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ue,Ve[0].width,Ve[0].height,fe.depth);for(let ye=0,B=Ve.length;ye<B;ye++)Ee=Ve[ye],S.format!==Cn?Q!==null&&($e?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,fe.depth,Q,Ee.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ue,Ee.width,Ee.height,fe.depth,0,Ee.data,0,0)):$e?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,fe.depth,Q,ze,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ue,Ee.width,Ee.height,fe.depth,0,Q,ze,Ee.data)}else{$e&&We&&t.texStorage2D(i.TEXTURE_2D,Ue,ue,Ve[0].width,Ve[0].height);for(let ye=0,B=Ve.length;ye<B;ye++)Ee=Ve[ye],S.format!==Cn?Q!==null&&($e?t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Q,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ue,Ee.width,Ee.height,0,Ee.data)):$e?t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Q,ze,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,ue,Ee.width,Ee.height,0,Q,ze,Ee.data)}else if(S.isDataArrayTexture)$e?(We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ue,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Q,ze,fe.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,fe.width,fe.height,fe.depth,0,Q,ze,fe.data);else if(S.isData3DTexture)$e?(We&&t.texStorage3D(i.TEXTURE_3D,Ue,ue,fe.width,fe.height,fe.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Q,ze,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ue,fe.width,fe.height,fe.depth,0,Q,ze,fe.data);else if(S.isFramebufferTexture){if(We)if($e)t.texStorage2D(i.TEXTURE_2D,Ue,ue,fe.width,fe.height);else{let ye=fe.width,B=fe.height;for(let Te=0;Te<Ue;Te++)t.texImage2D(i.TEXTURE_2D,Te,ue,ye,B,0,Q,ze,null),ye>>=1,B>>=1}}else if(Ve.length>0&&Ce){$e&&We&&t.texStorage2D(i.TEXTURE_2D,Ue,ue,Ve[0].width,Ve[0].height);for(let ye=0,B=Ve.length;ye<B;ye++)Ee=Ve[ye],$e?t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Q,ze,Ee):t.texImage2D(i.TEXTURE_2D,ye,ue,Q,ze,Ee);S.generateMipmaps=!1}else $e?(We&&t.texStorage2D(i.TEXTURE_2D,Ue,ue,fe.width,fe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,ze,fe)):t.texImage2D(i.TEXTURE_2D,0,ue,Q,ze,fe);M(S,Ce)&&y(F),ge.__version=G.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function _e(C,S,T){if(S.image.length!==6)return;let F=U(C,S),$=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+T);let G=n.get($);if($.version!==G.__version||F===!0){t.activeTexture(i.TEXTURE0+T);let ge=Mt.getPrimaries(Mt.workingColorSpace),me=S.colorSpace===Mn?null:Mt.getPrimaries(S.colorSpace),xe=S.colorSpace===Mn||ge===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ke=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let ye=0;ye<6;ye++)!ke&&!Fe?fe[ye]=x(S.image[ye],!1,!0,s.maxCubemapSize):fe[ye]=Fe?S.image[ye].image:S.image[ye],fe[ye]=Re(S,fe[ye]);let Ce=fe[0],Q=m(Ce)||a,ze=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),Ee=b(S.internalFormat,ze,ue,S.colorSpace),Ve=a&&S.isVideoTexture!==!0,$e=G.__version===void 0||F===!0,We=R(S,Ce,Q);K(i.TEXTURE_CUBE_MAP,S,Q);let Ue;if(ke){Ve&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Ee,Ce.width,Ce.height);for(let ye=0;ye<6;ye++){Ue=fe[ye].mipmaps;for(let B=0;B<Ue.length;B++){let Te=Ue[B];S.format!==Cn?ze!==null&&(Ve?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B,0,0,Te.width,Te.height,ze,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B,Ee,Te.width,Te.height,0,Te.data)):Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B,0,0,Te.width,Te.height,ze,ue,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B,Ee,Te.width,Te.height,0,ze,ue,Te.data)}}}else{Ue=S.mipmaps,Ve&&$e&&(Ue.length>0&&We++,t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Ee,fe[0].width,fe[0].height));for(let ye=0;ye<6;ye++)if(Fe){Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,fe[ye].width,fe[ye].height,ze,ue,fe[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ee,fe[ye].width,fe[ye].height,0,ze,ue,fe[ye].data);for(let B=0;B<Ue.length;B++){let Se=Ue[B].image[ye].image;Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B+1,0,0,Se.width,Se.height,ze,ue,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B+1,Ee,Se.width,Se.height,0,ze,ue,Se.data)}}else{Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ze,ue,fe[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ee,ze,ue,fe[ye]);for(let B=0;B<Ue.length;B++){let Te=Ue[B];Ve?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B+1,0,0,ze,ue,Te.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,B+1,Ee,ze,ue,Te.image[ye])}}}M(S,Q)&&y(i.TEXTURE_CUBE_MAP),G.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function se(C,S,T,F,$,G){let ge=r.convert(T.format,T.colorSpace),me=r.convert(T.type),xe=b(T.internalFormat,ge,me,T.colorSpace);if(!n.get(S).__hasExternalTextures){let Fe=Math.max(1,S.width>>G),fe=Math.max(1,S.height>>G);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,G,xe,Fe,fe,S.depth,0,ge,me,null):t.texImage2D($,G,xe,Fe,fe,0,ge,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,$,n.get(T).__webglTexture,0,Me(S)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,$,n.get(T).__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,S,T){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let F=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(T||ce(S)){let $=S.depthTexture;$&&$.isDepthTexture&&($.type===mi?F=i.DEPTH_COMPONENT32F:$.type===pi&&(F=i.DEPTH_COMPONENT24));let G=Me(S);ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,F,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,G,F,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,F,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let F=Me(S);T&&ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,i.DEPTH24_STENCIL8,S.width,S.height):ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let F=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let $=0;$<F.length;$++){let G=F[$],ge=r.convert(G.format,G.colorSpace),me=r.convert(G.type),xe=b(G.internalFormat,ge,me,G.colorSpace),ke=Me(S);T&&ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,xe,S.width,S.height):ce(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);let F=n.get(S.depthTexture).__webglTexture,$=Me(S);if(S.depthTexture.format===Oi)ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(S.depthTexture.format===Ps)ce(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Le(C){let S=n.get(C),T=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");Ne(S.__webglFramebuffer,C)}else if(T){S.__webglDepthbuffer=[];for(let F=0;F<6;F++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[F]),S.__webglDepthbuffer[F]=i.createRenderbuffer(),be(S.__webglDepthbuffer[F],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),be(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,S,T){let F=n.get(C);S!==void 0&&se(F.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&Le(C)}function N(C){let S=C.texture,T=n.get(C),F=n.get(S);C.addEventListener("dispose",D),C.isWebGLMultipleRenderTargets!==!0&&(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=S.version,o.memory.textures++);let $=C.isWebGLCubeRenderTarget===!0,G=C.isWebGLMultipleRenderTargets===!0,ge=m(C)||a;if($){T.__webglFramebuffer=[];for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer[me]=[];for(let xe=0;xe<S.mipmaps.length;xe++)T.__webglFramebuffer[me][xe]=i.createFramebuffer()}else T.__webglFramebuffer[me]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){T.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)T.__webglFramebuffer[me]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(G&&s.drawBuffers){let me=C.texture;for(let xe=0,ke=me.length;xe<ke;xe++){let Fe=n.get(me[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&C.samples>0&&ce(C)===!1){let me=G?S:[S];T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let xe=0;xe<me.length;xe++){let ke=me[xe];T.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[xe]);let Fe=r.convert(ke.format,ke.colorSpace),fe=r.convert(ke.type),Ce=b(ke.internalFormat,Fe,fe,ke.colorSpace,C.isXRRenderTarget===!0),Q=Me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,T.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),be(T.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),K(i.TEXTURE_CUBE_MAP,S,ge);for(let me=0;me<6;me++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)se(T.__webglFramebuffer[me][xe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else se(T.__webglFramebuffer[me],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);M(S,ge)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){let me=C.texture;for(let xe=0,ke=me.length;xe<ke;xe++){let Fe=me[xe],fe=n.get(Fe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),K(i.TEXTURE_2D,Fe,ge),se(T.__webglFramebuffer,C,Fe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),M(Fe,ge)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&a&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,F.__webglTexture),K(me,S,ge),a&&S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)se(T.__webglFramebuffer[xe],C,S,i.COLOR_ATTACHMENT0,me,xe);else se(T.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,me,0);M(S,ge)&&y(me),t.unbindTexture()}C.depthBuffer&&Le(C)}function he(C){let S=m(C)||a,T=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let F=0,$=T.length;F<$;F++){let G=T[F];if(M(G,S)){let ge=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,me=n.get(G).__webglTexture;t.bindTexture(ge,me),y(ge),t.unbindTexture()}}}function re(C){if(a&&C.samples>0&&ce(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],T=C.width,F=C.height,$=i.COLOR_BUFFER_BIT,G=[],ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(C),xe=C.isWebGLMultipleRenderTargets===!0;if(xe)for(let ke=0;ke<S.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ke=0;ke<S.length;ke++){G.push(i.COLOR_ATTACHMENT0+ke),C.depthBuffer&&G.push(ge);let Fe=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(Fe===!1&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),xe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ke]),Fe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ge]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ge])),xe){let fe=n.get(S[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,T,F,0,0,T,F,$,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let ke=0;ke<S.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,me.__webglColorRenderbuffer[ke]);let Fe=n.get(S[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function Me(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Re(C,S){let T=C.colorSpace,F=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ul||T!==ni&&T!==Mn&&Mt.getTransfer(T)===Tt&&a===!1&&(e.has("EXT_sRGB")===!0&&F===Cn?(C.format=ul,C.minFilter=bn,C.generateMipmaps=!1):S=Po.sRGBToLinear(S)),S}this.allocateTextureUnit=I,this.resetTextureUnits=V,this.setTexture2D=z,this.setTexture2DArray=Z,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=Ze,this.setupRenderTarget=N,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ce}function ix(i,e,t){let n=t.isWebGL2;function s(r,o=Mn){let a,l=Mt.getTransfer(o);if(r===yi)return i.UNSIGNED_BYTE;if(r===Lu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Du)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Jd)return i.BYTE;if(r===$d)return i.SHORT;if(r===ec)return i.UNSIGNED_SHORT;if(r===Iu)return i.INT;if(r===pi)return i.UNSIGNED_INT;if(r===mi)return i.FLOAT;if(r===Mr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===jd)return i.ALPHA;if(r===Cn)return i.RGBA;if(r===Qd)return i.LUMINANCE;if(r===ep)return i.LUMINANCE_ALPHA;if(r===Oi)return i.DEPTH_COMPONENT;if(r===Ps)return i.DEPTH_STENCIL;if(r===ul)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===tp)return i.RED;if(r===Nu)return i.RED_INTEGER;if(r===np)return i.RG;if(r===ku)return i.RG_INTEGER;if(r===Uu)return i.RGBA_INTEGER;if(r===wa||r===Ta||r===Aa||r===Ea)if(l===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ta)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ih||r===sh||r===rh||r===oh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ih)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===oh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ah||r===lh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ah)return l===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===lh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ch||r===hh||r===uh||r===fh||r===dh||r===ph||r===mh||r===gh||r===xh||r===yh||r===_h||r===bh||r===Mh||r===vh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ch)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ph)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_h)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vh)return l===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ra||r===Sh||r===wh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ra)return l===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ip||r===Th||r===Ah||r===Eh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Th)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ah)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Eh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Al=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},El=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=t.getContextAttributes(),m=null,p=null,M=[],y=[],b=new Ae,R=null,w=new $t;w.layers.enable(1),w.viewport=new Zt;let A=new $t;A.layers.enable(2),A.viewport=new Zt;let D=[w,A],v=new Al;v.layers.enable(1),v.layers.enable(2);let _=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let U=M[K];return U===void 0&&(U=new gr,M[K]=U),U.getTargetRaySpace()},this.getControllerGrip=function(K){let U=M[K];return U===void 0&&(U=new gr,M[K]=U),U.getGripSpace()},this.getHand=function(K){let U=M[K];return U===void 0&&(U=new gr,M[K]=U),U.getHandSpace()};function L(K){let U=y.indexOf(K.inputSource);if(U===-1)return;let ae=M[U];ae!==void 0&&(ae.update(K.inputSource,K.frame,c||o),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",I);for(let K=0;K<M.length;K++){let U=y[K];U!==null&&(y[K]=null,M[K].disconnect(U))}_=null,E=null,e.setRenderTarget(m),d=null,u=null,f=null,s=null,p=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting},this.setReferenceSpaceType=function(K){a=K,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",V),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let U={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,U),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ii(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let U=null,ae=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=x.stencil?Ps:Oi,ae=x.stencil?Fi:pi);let se={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new ii(u.textureWidth,u.textureHeight,{format:Cn,type:yi,depthTexture:new Ho(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let be=e.properties.get(p);be.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(K){for(let U=0;U<K.removed.length;U++){let ae=K.removed[U],_e=y.indexOf(ae);_e>=0&&(y[_e]=null,M[_e].disconnect(ae))}for(let U=0;U<K.added.length;U++){let ae=K.added[U],_e=y.indexOf(ae);if(_e===-1){for(let be=0;be<M.length;be++)if(be>=y.length){y.push(ae),_e=be;break}else if(y[be]===null){y[be]=ae,_e=be;break}if(_e===-1)break}let se=M[_e];se&&se.connect(ae)}}let O=new H,z=new H;function Z(K,U,ae){O.setFromMatrixPosition(U.matrixWorld),z.setFromMatrixPosition(ae.matrixWorld);let _e=O.distanceTo(z),se=U.projectionMatrix.elements,be=ae.projectionMatrix.elements,Ne=se[14]/(se[10]-1),Le=se[14]/(se[10]+1),Ze=(se[9]+1)/se[5],N=(se[9]-1)/se[5],he=(se[8]-1)/se[0],re=(be[8]+1)/be[0],Me=Ne*he,ce=Ne*re,De=_e/(-he+re),Re=De*-he;U.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Re),K.translateZ(De),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let C=Ne+De,S=Le+De,T=Me-Re,F=ce+(_e-Re),$=Ze*Le/S*C,G=N*Le/S*C;K.projectionMatrix.makePerspective(T,F,$,G,C,S),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Y(K,U){U===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(U.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.near=A.near=w.near=K.near,v.far=A.far=w.far=K.far,(_!==v.near||E!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),_=v.near,E=v.far);let U=K.parent,ae=v.cameras;Y(v,U);for(let _e=0;_e<ae.length;_e++)Y(ae[_e],U);ae.length===2?Z(v,w,A):v.projectionMatrix.copy(w.projectionMatrix),J(K,v,U)};function J(K,U,ae){ae===null?K.matrix.copy(U.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(U.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(U.projectionMatrix),K.projectionMatrixInverse.copy(U.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=fl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)};let q=null;function W(K,U){if(h=U.getViewerPose(c||o),g=U,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let _e=!1;ae.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let se=0;se<ae.length;se++){let be=ae[se],Ne=null;if(d!==null)Ne=d.getViewport(be);else{let Ze=f.getViewSubImage(u,be);Ne=Ze.viewport,se===0&&(e.setRenderTargetTextures(p,Ze.colorTexture,u.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(p))}let Le=D[se];Le===void 0&&(Le=new $t,Le.layers.enable(se),Le.viewport=new Zt,D[se]=Le),Le.matrix.fromArray(be.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(be.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),se===0&&(v.matrix.copy(Le.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Le)}}for(let ae=0;ae<M.length;ae++){let _e=y[ae],se=M[ae];_e!==null&&se!==void 0&&se.update(_e,U,c||o)}q&&q(K,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let ee=new Vu;ee.setAnimationLoop(W),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}};function rx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let b=y.program;n.uniformBlockBinding(M,b)}function c(M,y){let b=s[M.id];b===void 0&&(g(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(M,R);let w=e.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){let y=f();M.__bindingPointIndex=y;let b=i.createBuffer(),R=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return 0}function u(M){let y=s[M.id],b=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=b.length;w<A;w++){let D=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,_=D.length;v<_;v++){let E=D[v];if(d(E,w,v,R)===!0){let L=E.__offset,V=Array.isArray(E.value)?E.value:[E.value],I=0;for(let O=0;O<V.length;O++){let z=V[O],Z=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+I,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,b,R){let w=M.value,A=y+"_"+b;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{let D=R[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return R[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(M){let y=M.uniforms,b=0,R=16;for(let A=0,D=y.length;A<D;A++){let v=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,E=v.length;_<E;_++){let L=v[_],V=Array.isArray(L.value)?L.value:[L.value];for(let I=0,O=V.length;I<O;I++){let z=V[I],Z=x(z),Y=b%R;Y!==0&&R-Y<Z.boundary&&(b+=R-Y),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=Z.storage}}}let w=b%R;return w>0&&(b+=R-w),M.__size=b,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture,y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bi=class{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=xi,this.toneMappingExposure=1;let y=this,b=!1,R=0,w=0,A=null,D=-1,v=null,_=new Zt,E=new Zt,L=null,V=new Be(0),I=0,O=t.width,z=t.height,Z=1,Y=null,J=null,q=new Zt(0,0,O,z),W=new Zt(0,0,O,z),ee=!1,K=new vr,U=!1,ae=!1,_e=null,se=new pt,be=new Ae,Ne=new H,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return A===null?Z:1}let N=n;function he(P,j){for(let te=0;te<P.length;te++){let oe=P[te],ne=t.getContext(oe,j);if(ne!==null)return ne}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let j=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&j.shift(),N=he(j,P),N===null)throw he(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext,N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw P}let re,Me,ce,De,Re,C,S,T,F,$,G,ge,me,xe,ke,Fe,fe,Ce,Q,ze,ue,Ee,Ve,$e;function We(){re=new Tg(N),Me=new _g(N,re,e),re.init(Me),Ee=new ix(N,re,Me),ce=new tx(N,re,Me),De=new Rg(N),Re=new V1,C=new nx(N,re,ce,Re,Me,Ee,De),S=new Mg(y),T=new wg(y),F=new Up(N,Me),Ve=new xg(N,re,F,Me),$=new Ag(N,F,De,Ve),G=new Lg(N,$,F,De),Q=new Ig(N,Me,C),Fe=new bg(Re),ge=new G1(y,S,T,re,Me,Ve,Fe),me=new rx(y,Re),xe=new X1,ke=new $1(re,Me),Ce=new gg(y,S,T,ce,G,u,l),fe=new ex(y,G,Me),$e=new ox(N,De,Me,ce),ze=new yg(N,re,De,Me),ue=new Eg(N,re,De,Me),De.programs=ge.programs,y.capabilities=Me,y.extensions=re,y.properties=Re,y.renderLists=xe,y.shadowMap=fe,y.state=ce,y.info=De}We();let Ue=new El(y,N);this.xr=Ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=re.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=re.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(O,z,!1))},this.getSize=function(P){return P.set(O,z)},this.setSize=function(P,j,te=!0){Ue.isPresenting||(O=P,z=j,t.width=Math.floor(P*Z),t.height=Math.floor(j*Z),te===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j))},this.getDrawingBufferSize=function(P){return P.set(O*Z,z*Z).floor()},this.setDrawingBufferSize=function(P,j,te){O=P,z=j,Z=te,t.width=Math.floor(P*te),t.height=Math.floor(j*te),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(_)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,j,te,oe){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,j,te,oe),ce.viewport(_.copy(q).multiplyScalar(Z).floor())},this.getScissor=function(P){return P.copy(W)},this.setScissor=function(P,j,te,oe){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,j,te,oe),ce.scissor(E.copy(W).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){ce.setScissorTest(ee=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(P=!0,j=!0,te=!0){let oe=0;if(P){let ne=!1;if(A!==null){let Pe=A.texture.format;ne=Pe===Uu||Pe===ku||Pe===Nu}if(ne){let Pe=A.texture.type,qe=Pe===yi||Pe===pi||Pe===ec||Pe===Fi||Pe===Lu||Pe===Du,Je=Ce.getClearColor(),tt=Ce.getClearAlpha(),nt=Je.r,Qe=Je.g,et=Je.b;qe?(d[0]=nt,d[1]=Qe,d[2]=et,d[3]=tt,N.clearBufferuiv(N.COLOR,0,d)):(g[0]=nt,g[1]=Qe,g[2]=et,g[3]=tt,N.clearBufferiv(N.COLOR,0,g))}else oe|=N.COLOR_BUFFER_BIT}j&&(oe|=N.DEPTH_BUFFER_BIT),te&&(oe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),xe.dispose(),ke.dispose(),Re.dispose(),S.dispose(),T.dispose(),G.dispose(),Ve.dispose(),$e.dispose(),ge.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Rt),Ue.removeEventListener("sessionend",je),_e&&(_e.dispose(),_e=null),kt.stop()};function ye(P){P.preventDefault(),b=!0}function B(){b=!1;let P=De.autoReset,j=fe.enabled,te=fe.autoUpdate,oe=fe.needsUpdate,ne=fe.type;We(),De.autoReset=P,fe.enabled=j,fe.autoUpdate=te,fe.needsUpdate=oe,fe.type=ne}function Te(P){}function Se(P){let j=P.target;j.removeEventListener("dispose",Se),Xe(j)}function Xe(P){He(P),Re.remove(P)}function He(P){let j=Re.get(P).programs;j!==void 0&&(j.forEach(function(te){ge.releaseProgram(te)}),P.isShaderMaterial&&ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,te,oe,ne,Pe){j===null&&(j=Le);let qe=ne.isMesh&&ne.matrixWorld.determinant()<0,Je=Ei(P,j,te,oe,ne);ce.setMaterial(oe,qe);let tt=te.index,nt=1;if(oe.wireframe===!0){if(tt=$.getWireframeAttribute(te),tt===void 0)return;nt=2}let Qe=te.drawRange,et=te.attributes.position,Lt=Qe.start*nt,Kt=(Qe.start+Qe.count)*nt;Pe!==null&&(Lt=Math.max(Lt,Pe.start*nt),Kt=Math.min(Kt,(Pe.start+Pe.count)*nt)),tt!==null?(Lt=Math.max(Lt,0),Kt=Math.min(Kt,tt.count)):et!=null&&(Lt=Math.max(Lt,0),Kt=Math.min(Kt,et.count));let Dt=Kt-Lt;if(Dt<0||Dt===1/0)return;Ve.setup(ne,oe,Je,te,tt);let Tn,_t=ze;if(tt!==null&&(Tn=F.get(tt),_t=ue,_t.setIndex(Tn)),ne.isMesh)oe.wireframe===!0?(ce.setLineWidth(oe.wireframeLinewidth*Ze()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(ne.isLine){let ot=oe.linewidth;ot===void 0&&(ot=1),ce.setLineWidth(ot*Ze()),ne.isLineSegments?_t.setMode(N.LINES):ne.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else ne.isPoints?_t.setMode(N.POINTS):ne.isSprite&&_t.setMode(N.TRIANGLES);if(ne.isBatchedMesh)_t.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)_t.renderInstances(Lt,Dt,ne.count);else if(te.isInstancedBufferGeometry){let ot=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ki=Math.min(te.instanceCount,ot);_t.renderInstances(Lt,Dt,Ki)}else _t.render(Lt,Dt)};function rt(P,j,te){P.transparent===!0&&P.side===Ut&&P.forceSinglePass===!1?(P.side=tn,P.needsUpdate=!0,Ai(P,j,te),P.side=_i,P.needsUpdate=!0,Ai(P,j,te),P.side=Ut):Ai(P,j,te)}this.compile=function(P,j,te=null){te===null&&(te=P),m=ke.get(te),m.init(),M.push(m),te.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),P!==te&&P.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights(y._useLegacyLights);let oe=new Set;return P.traverse(function(ne){let Pe=ne.material;if(Pe)if(Array.isArray(Pe))for(let qe=0;qe<Pe.length;qe++){let Je=Pe[qe];rt(Je,te,ne),oe.add(Je)}else rt(Pe,te,ne),oe.add(Pe)}),M.pop(),m=null,oe},this.compileAsync=function(P,j,te=null){let oe=this.compile(P,j,te);return new Promise(ne=>{function Pe(){if(oe.forEach(function(qe){Re.get(qe).currentProgram.isReady()&&oe.delete(qe)}),oe.size===0){ne(P);return}setTimeout(Pe,10)}re.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ct=null;function vt(P){ct&&ct(P)}function Rt(){kt.stop()}function je(){kt.start()}let kt=new Vu;kt.setAnimationLoop(vt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(P){ct=P,Ue.setAnimationLoop(P),P===null?kt.stop():kt.start()},Ue.addEventListener("sessionstart",Rt),Ue.addEventListener("sessionend",je),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0||b===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(j),j=Ue.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,j,A),m=ke.get(P,M.length),m.init(),M.push(m),se.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),K.setFromProjectionMatrix(se),ae=this.localClippingEnabled,U=Fe.init(this.clippingPlanes,ae),x=xe.get(P,p.length),x.init(),p.push(x),jt(P,j,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(Y,J),this.info.render.frame++,U===!0&&Fe.beginShadows();let te=m.state.shadowsArray;if(fe.render(te,P,j),U===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ce.render(x,P),m.setupLights(y._useLegacyLights),j.isArrayCamera){let oe=j.cameras;for(let ne=0,Pe=oe.length;ne<Pe;ne++){let qe=oe[ne];oi(x,P,qe,qe.viewport)}}else oi(x,P,j);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,j),Ve.resetDefaultState(),D=-1,v=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function jt(P,j,te,oe){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){oe&&Ne.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);let qe=G.update(P),Je=P.material;Je.visible&&x.push(P,qe,Je,te,Ne.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){let qe=G.update(P),Je=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ne.copy(P.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Ne.copy(qe.boundingSphere.center)),Ne.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(Je)){let tt=qe.groups;for(let nt=0,Qe=tt.length;nt<Qe;nt++){let et=tt[nt],Lt=Je[et.materialIndex];Lt&&Lt.visible&&x.push(P,qe,Lt,te,Ne.z,et)}}else Je.visible&&x.push(P,qe,Je,te,Ne.z,null)}}let Pe=P.children;for(let qe=0,Je=Pe.length;qe<Je;qe++)jt(Pe[qe],j,te,oe)}function oi(P,j,te,oe){let ne=P.opaque,Pe=P.transmissive,qe=P.transparent;m.setupLightsView(te),U===!0&&Fe.setGlobalState(y.clippingPlanes,te),Pe.length>0&&mn(ne,Pe,j,te),oe&&ce.viewport(_.copy(oe)),ne.length>0&&Ti(ne,j,te),Pe.length>0&&Ti(Pe,j,te),qe.length>0&&Ti(qe,j,te),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function mn(P,j,te,oe){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;let Pe=Me.isWebGL2;_e===null&&(_e=new ii(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?Mr:yi,minFilter:br,samples:Pe?4:0})),y.getDrawingBufferSize(be),Pe?_e.setSize(be.x,be.y):_e.setSize(dl(be.x),dl(be.y));let qe=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(V),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Je=y.toneMapping;y.toneMapping=xi,Ti(P,te,oe),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e);let tt=!1;for(let nt=0,Qe=j.length;nt<Qe;nt++){let et=j[nt],Lt=et.object,Kt=et.geometry,Dt=et.material,Tn=et.group;if(Dt.side===Ut&&Lt.layers.test(oe.layers)){let _t=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,js(Lt,te,oe,Kt,Dt,Tn),Dt.side=_t,Dt.needsUpdate=!0,tt=!0}}tt===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e)),y.setRenderTarget(qe),y.setClearColor(V,I),y.toneMapping=Je}function Ti(P,j,te){let oe=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,Pe=P.length;ne<Pe;ne++){let qe=P[ne],Je=qe.object,tt=qe.geometry,nt=oe===null?qe.material:oe,Qe=qe.group;Je.layers.test(te.layers)&&js(Je,j,te,tt,nt,Qe)}}function js(P,j,te,oe,ne,Pe){P.onBeforeRender(y,j,te,oe,ne,Pe),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(y,j,te,oe,P,Pe),ne.transparent===!0&&ne.side===Ut&&ne.forceSinglePass===!1?(ne.side=tn,ne.needsUpdate=!0,y.renderBufferDirect(te,j,oe,ne,P,Pe),ne.side=_i,ne.needsUpdate=!0,y.renderBufferDirect(te,j,oe,ne,P,Pe),ne.side=Ut):y.renderBufferDirect(te,j,oe,ne,P,Pe),P.onAfterRender(y,j,te,oe,ne,Pe)}function Ai(P,j,te){j.isScene!==!0&&(j=Le);let oe=Re.get(P),ne=m.state.lights,Pe=m.state.shadowsArray,qe=ne.state.version,Je=ge.getParameters(P,ne.state,Pe,j,te),tt=ge.getProgramCacheKey(Je),nt=oe.programs;oe.environment=P.isMeshStandardMaterial?j.environment:null,oe.fog=j.fog,oe.envMap=(P.isMeshStandardMaterial?T:S).get(P.envMap||oe.environment),nt===void 0&&(P.addEventListener("dispose",Se),nt=new Map,oe.programs=nt);let Qe=nt.get(tt);if(Qe!==void 0){if(oe.currentProgram===Qe&&oe.lightsStateVersion===qe)return gn(P,Je),Qe}else Je.uniforms=ge.getUniforms(P),P.onBuild(te,Je,y),P.onBeforeCompile(Je,y),Qe=ge.acquireProgram(Je,tt),nt.set(tt,Qe),oe.uniforms=Je.uniforms;let et=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=Fe.uniform),gn(P,Je),oe.needsLights=Or(P),oe.lightsStateVersion=qe,oe.needsLights&&(et.ambientLightColor.value=ne.state.ambient,et.lightProbe.value=ne.state.probe,et.directionalLights.value=ne.state.directional,et.directionalLightShadows.value=ne.state.directionalShadow,et.spotLights.value=ne.state.spot,et.spotLightShadows.value=ne.state.spotShadow,et.rectAreaLights.value=ne.state.rectArea,et.ltc_1.value=ne.state.rectAreaLTC1,et.ltc_2.value=ne.state.rectAreaLTC2,et.pointLights.value=ne.state.point,et.pointLightShadows.value=ne.state.pointShadow,et.hemisphereLights.value=ne.state.hemi,et.directionalShadowMap.value=ne.state.directionalShadowMap,et.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,et.spotShadowMap.value=ne.state.spotShadowMap,et.spotLightMatrix.value=ne.state.spotLightMatrix,et.spotLightMap.value=ne.state.spotLightMap,et.pointShadowMap.value=ne.state.pointShadowMap,et.pointShadowMatrix.value=ne.state.pointShadowMatrix),oe.currentProgram=Qe,oe.uniformsList=null,Qe}function Qs(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=Es.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function gn(P,j){let te=Re.get(P);te.outputColorSpace=j.outputColorSpace,te.batching=j.batching,te.instancing=j.instancing,te.instancingColor=j.instancingColor,te.skinning=j.skinning,te.morphTargets=j.morphTargets,te.morphNormals=j.morphNormals,te.morphColors=j.morphColors,te.morphTargetsCount=j.morphTargetsCount,te.numClippingPlanes=j.numClippingPlanes,te.numIntersection=j.numClipIntersection,te.vertexAlphas=j.vertexAlphas,te.vertexTangents=j.vertexTangents,te.toneMapping=j.toneMapping}function Ei(P,j,te,oe,ne){j.isScene!==!0&&(j=Le),C.resetTextureUnits();let Pe=j.fog,qe=oe.isMeshStandardMaterial?j.environment:null,Je=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ni,tt=(oe.isMeshStandardMaterial?T:S).get(oe.envMap||qe),nt=oe.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Qe=!!te.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!te.morphAttributes.position,Lt=!!te.morphAttributes.normal,Kt=!!te.morphAttributes.color,Dt=xi;oe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Dt=y.toneMapping);let Tn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_t=Tn!==void 0?Tn.length:0,ot=Re.get(oe),Ki=m.state.lights;if(U===!0&&(ae===!0||P!==v)){let nn=P===v&&oe.id===D;Fe.setState(oe,P,nn)}let Ct=!1;oe.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Ki.state.version||ot.outputColorSpace!==Je||ne.isBatchedMesh&&ot.batching===!1||!ne.isBatchedMesh&&ot.batching===!0||ne.isInstancedMesh&&ot.instancing===!1||!ne.isInstancedMesh&&ot.instancing===!0||ne.isSkinnedMesh&&ot.skinning===!1||!ne.isSkinnedMesh&&ot.skinning===!0||ne.isInstancedMesh&&ot.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ot.instancingColor===!1&&ne.instanceColor!==null||ot.envMap!==tt||oe.fog===!0&&ot.fog!==Pe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Fe.numPlanes||ot.numIntersection!==Fe.numIntersection)||ot.vertexAlphas!==nt||ot.vertexTangents!==Qe||ot.morphTargets!==et||ot.morphNormals!==Lt||ot.morphColors!==Kt||ot.toneMapping!==Dt||Me.isWebGL2===!0&&ot.morphTargetsCount!==_t)&&(Ct=!0):(Ct=!0,ot.__version=oe.version);let Gn=ot.currentProgram;Ct===!0&&(Gn=Ai(oe,j,ne));let zr=!1,Ri=!1,er=!1,Yt=Gn.getUniforms(),Vn=ot.uniforms;if(ce.useProgram(Gn.program)&&(zr=!0,Ri=!0,er=!0),oe.id!==D&&(D=oe.id,Ri=!0),zr||v!==P){Yt.setValue(N,"projectionMatrix",P.projectionMatrix),Yt.setValue(N,"viewMatrix",P.matrixWorldInverse);let nn=Yt.map.cameraPosition;nn!==void 0&&nn.setValue(N,Ne.setFromMatrixPosition(P.matrixWorld)),Me.logarithmicDepthBuffer&&Yt.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Yt.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Ri=!0,er=!0)}if(ne.isSkinnedMesh){Yt.setOptional(N,ne,"bindMatrix"),Yt.setOptional(N,ne,"bindMatrixInverse");let nn=ne.skeleton;nn&&Me.floatVertexTextures&&(nn.boneTexture===null&&nn.computeBoneTexture(),Yt.setValue(N,"boneTexture",nn.boneTexture,C))}ne.isBatchedMesh&&(Yt.setOptional(N,ne,"batchingTexture"),Yt.setValue(N,"batchingTexture",ne._matricesTexture,C));let ai=te.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0&&Me.isWebGL2===!0)&&Q.update(ne,te,Gn),(Ri||ot.receiveShadow!==ne.receiveShadow)&&(ot.receiveShadow=ne.receiveShadow,Yt.setValue(N,"receiveShadow",ne.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Vn.envMap.value=tt,Vn.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),Ri&&(Yt.setValue(N,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&xn(Vn,er),Pe&&oe.fog===!0&&me.refreshFogUniforms(Vn,Pe),me.refreshMaterialUniforms(Vn,oe,Z,z,_e),Es.upload(N,Qs(ot),Vn,C)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Es.upload(N,Qs(ot),Vn,C),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Yt.setValue(N,"center",ne.center),Yt.setValue(N,"modelViewMatrix",ne.modelViewMatrix),Yt.setValue(N,"normalMatrix",ne.normalMatrix),Yt.setValue(N,"modelMatrix",ne.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let nn=oe.uniformsGroups;for(let Ci=0,Ji=nn.length;Ci<Ji;Ci++)if(Me.isWebGL2){let hn=nn[Ci];$e.update(hn,Gn),$e.bind(hn,Gn)}}return Gn}function xn(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Or(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,j,te){Re.get(P.texture).__webglTexture=j,Re.get(P.depthTexture).__webglTexture=te;let oe=Re.get(P);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=te===void 0,oe.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,j){let te=Re.get(P);te.__webglFramebuffer=j,te.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,te=0){A=P,R=j,w=te;let oe=!0,ne=null,Pe=!1,qe=!1;if(P){let tt=Re.get(P);tt.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(N.FRAMEBUFFER,null),oe=!1):tt.__webglFramebuffer===void 0?C.setupRenderTarget(P):tt.__hasExternalTextures&&C.rebindTextures(P,Re.get(P.texture).__webglTexture,Re.get(P.depthTexture).__webglTexture);let nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(qe=!0);let Qe=Re.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qe[j])?ne=Qe[j][te]:ne=Qe[j],Pe=!0):Me.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?ne=Re.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?ne=Qe[te]:ne=Qe,_.copy(P.viewport),E.copy(P.scissor),L=P.scissorTest}else _.copy(q).multiplyScalar(Z).floor(),E.copy(W).multiplyScalar(Z).floor(),L=ee;if(ce.bindFramebuffer(N.FRAMEBUFFER,ne)&&Me.drawBuffers&&oe&&ce.drawBuffers(P,ne),ce.viewport(_),ce.scissor(E),ce.setScissorTest(L),Pe){let tt=Re.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt.__webglTexture,te)}else if(qe){let tt=Re.get(P.texture),nt=j||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.__webglTexture,te||0,nt)}D=-1},this.readRenderTargetPixels=function(P,j,te,oe,ne,Pe,qe){if(!(P&&P.isWebGLRenderTarget))return;let Je=Re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){ce.bindFramebuffer(N.FRAMEBUFFER,Je);try{let tt=P.texture,nt=tt.format,Qe=tt.type;if(nt!==Cn&&Ee.convert(nt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT))return;let et=Qe===Mr&&(re.has("EXT_color_buffer_half_float")||Me.isWebGL2&&re.has("EXT_color_buffer_float"));if(Qe!==yi&&Ee.convert(Qe)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qe===mi&&(Me.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!et)return;j>=0&&j<=P.width-oe&&te>=0&&te<=P.height-ne&&N.readPixels(j,te,oe,ne,Ee.convert(nt),Ee.convert(Qe),Pe)}finally{let tt=A!==null?Re.get(A).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,tt)}}},this.copyFramebufferToTexture=function(P,j,te=0){let oe=Math.pow(2,-te),ne=Math.floor(j.image.width*oe),Pe=Math.floor(j.image.height*oe);C.setTexture2D(j,0),N.copyTexSubImage2D(N.TEXTURE_2D,te,0,0,P.x,P.y,ne,Pe),ce.unbindTexture()},this.copyTextureToTexture=function(P,j,te,oe=0){let ne=j.image.width,Pe=j.image.height,qe=Ee.convert(te.format),Je=Ee.convert(te.type);C.setTexture2D(te,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,te.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,te.unpackAlignment),j.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,oe,P.x,P.y,ne,Pe,qe,Je,j.image.data):j.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,oe,P.x,P.y,j.mipmaps[0].width,j.mipmaps[0].height,qe,j.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,oe,P.x,P.y,qe,Je,j.image),oe===0&&te.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(P,j,te,oe,ne=0){if(y.isWebGL1Renderer)return;let Pe=P.max.x-P.min.x+1,qe=P.max.y-P.min.y+1,Je=P.max.z-P.min.z+1,tt=Ee.convert(oe.format),nt=Ee.convert(oe.type),Qe;if(oe.isData3DTexture)C.setTexture3D(oe,0),Qe=N.TEXTURE_3D;else if(oe.isDataArrayTexture||oe.isCompressedArrayTexture)C.setTexture2DArray(oe,0),Qe=N.TEXTURE_2D_ARRAY;else return;N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,oe.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,oe.unpackAlignment);let et=N.getParameter(N.UNPACK_ROW_LENGTH),Lt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Kt=N.getParameter(N.UNPACK_SKIP_PIXELS),Dt=N.getParameter(N.UNPACK_SKIP_ROWS),Tn=N.getParameter(N.UNPACK_SKIP_IMAGES),_t=te.isCompressedTexture?te.mipmaps[ne]:te.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,P.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,P.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,P.min.z),te.isDataTexture||te.isData3DTexture?N.texSubImage3D(Qe,ne,j.x,j.y,j.z,Pe,qe,Je,tt,nt,_t.data):te.isCompressedArrayTexture?N.compressedTexSubImage3D(Qe,ne,j.x,j.y,j.z,Pe,qe,Je,tt,_t.data):N.texSubImage3D(Qe,ne,j.x,j.y,j.z,Pe,qe,Je,tt,nt,_t),N.pixelStorei(N.UNPACK_ROW_LENGTH,et),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Tn),ne===0&&oe.generateMipmaps&&N.generateMipmap(Qe),ce.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){R=0,w=0,A=null,ce.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===nc?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===na?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ut?zi:Ou}set outputEncoding(e){this.outputColorSpace=e===zi?ut:ni}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Rl=class extends Bi{};Rl.prototype.isWebGL1Renderer=!0;var Sr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new H,Go=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hi=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gs,hr=new H,xs=new H,ys=new H,_s=new Ae,ur=new Ae,Ku=new pt,uo=new H,fr=new H,fo=new H,xu=new Ae,el=new Ae,yu=new Ae,Ns=class extends At{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cl(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Go(n,3,0,!1)),gs.setAttribute("uv",new Go(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera,xs.setFromMatrixScale(this.matrixWorld),Ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;po(uo.set(-.5,-.5,0),ys,o,xs,s,r),po(fr.set(.5,-.5,0),ys,o,xs,s,r),po(fo.set(.5,.5,0),ys,o,xs,s,r),xu.set(0,0),el.set(1,0),yu.set(1,1);let a=e.ray.intersectTriangle(uo,fr,fo,!1,hr);if(a===null&&(po(fr.set(-.5,.5,0),ys,o,xs,s,r),el.set(0,1),a=e.ray.intersectTriangle(uo,fo,fr,!1,hr),a===null))return;let l=e.ray.origin.distanceTo(hr);l<e.near||l>e.far||t.push({distance:l,point:hr.clone(),uv:Ui.getInterpolation(hr,uo,fr,fo,xu,el,yu,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function po(i,e,t,n,s,r){_s.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*_s.x-s*_s.y,ur.y=s*_s.x+r*_s.y):ur.copy(_s),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Ku)}var Vo=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new pt,_u=new pt,mo=[],bu=new si,ax=new pt,dr=new Ye,pr=new Mi,Sn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),bu.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),pr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),_u.multiplyMatrices(n,bs),dr.matrixWorld=_u,dr.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){let l=mo[o];l.instanceId=r,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ks=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mu=new pt,Pl=new Do,go=new Mi,xo=new H,wr=class extends At{constructor(e=new mt,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Mu.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);xo.fromBufferAttribute(f,m),vu(xo,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)xo.fromBufferAttribute(f,g),vu(xo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vu(i,e,t,n,s,r,o){let a=Pl.distanceSqToPoint(i);if(a<t){let l=new H;Pl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Xt=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,s=[],r=[],o=[],a=new H,l=new pt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tr=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends Tr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var yo=new H,tl=new sc,nl=new sc,il=new sc,Ll=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),c=yo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),tl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),nl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),il.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),nl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),il.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(tl.calc(l),nl.calc(l),il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function lx(i,e){let t=1-i;return t*t*e}function cx(i,e){return 2*(1-i)*i*e}function hx(i,e){return i*i*e}function xr(i,e,t,n){return lx(i,e)+cx(i,t)+hx(i,n)}function ux(i,e){let t=1-i;return t*t*t*e}function fx(i,e){let t=1-i;return 3*t*t*i*e}function dx(i,e){return 3*(1-i)*i*i*e}function px(i,e){return i*i*i*e}function yr(i,e,t,n,s){return ux(i,e)+fx(i,t)+dx(i,n)+px(i,s)}var Wo=class extends wn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends wn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y),yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends wn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends wn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends wn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends wn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y),xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Su(a,l.x,c.x,h.x,f.x),Su(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ll,CubicBezierCurve:Wo,CubicBezierCurve3:Dl,EllipseCurve:Tr,LineCurve:Xo,LineCurve3:Nl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:kl,SplineCurve:qo}),Fl=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}},Zo=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xo(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Wo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Tr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Us=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yt=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function M(){let b=new H,R=new H,w=0,A=(t-e)/n;for(let D=0;D<=r;D++){let v=[],_=D/r,E=_*(t-e)+e;for(let L=0;L<=s;L++){let V=L/s,I=V*l+a,O=Math.sin(I),z=Math.cos(I);R.x=E*O,R.y=-_*n+m,R.z=E*z,f.push(R.x,R.y,R.z),b.set(O,A,z).normalize(),u.push(b.x,b.y,b.z),d.push(V,1-_),v.push(g++)}x.push(v)}for(let D=0;D<s;D++)for(let v=0;v<r;v++){let _=x[v][D],E=x[v+1][D],L=x[v+1][D+1],V=x[v][D+1];h.push(_,E,V),h.push(E,L,V),w+=6}c.addGroup(p,w,0),p+=w}function y(b){let R=g,w=new Ae,A=new H,D=0,v=b===!0?e:t,_=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*_,0),u.push(0,_,0),d.push(.5,.5),g++;let E=g;for(let L=0;L<=s;L++){let I=L/s*l+a,O=Math.cos(I),z=Math.sin(I);A.x=v*z,A.y=m*_,A.z=v*O,f.push(A.x,A.y,A.z),u.push(0,_,0),w.x=O*.5+.5,w.y=z*.5*_+.5,d.push(w.x,w.y),g++}for(let L=0;L<s;L++){let V=R+L,I=E+L;b===!0?h.push(I,I+1,V):h.push(I+1,I,V),D+=3}c.addGroup(p,D,b===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends yt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ko=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new H,b=new H,R=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],b),d(t[w+2],R),l(y,b,R,M)}function l(M,y,b,R){let w=R+1,A=[];for(let D=0;D<=w;D++){A[D]=[];let v=M.clone().lerp(b,D/w),_=y.clone().lerp(b,D/w),E=w-D;for(let L=0;L<=E;L++)L===0&&D===w?A[D][L]=v:A[D][L]=v.clone().lerp(_,L/E)}for(let D=0;D<w;D++)for(let v=0;v<2*(w-D)-1;v++){let _=Math.floor(v/2);v%2===0?(u(A[D][_+1]),u(A[D+1][_]),u(A[D][_])):(u(A[D][_+1]),u(A[D+1][_+1]),u(A[D+1][_]))}}function c(M){let y=new H;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(M),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let M=new H;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let b=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(b,1-R)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],b=o[M+2],R=o[M+4],w=Math.max(y,b,R),A=Math.min(y,b,R);w>.9&&A<.1&&(y<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let b=M*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let M=new H,y=new H,b=new H,R=new H,w=new Ae,A=new Ae,D=new Ae;for(let v=0,_=0;v<r.length;v+=9,_+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),w.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),D.set(o[_+4],o[_+5]),R.copy(M).add(y).add(b).divideScalar(3);let E=m(R);x(w,_+0,M,E),x(A,_+2,y,E),x(D,_+4,b,E)}}function x(M,y,b,R){R<0&&M.x===1&&(o[y]=M.x-1),b.x===0&&b.z===0&&(o[y]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},On=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ar=class extends Zo{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zo().fromJSON(s))}return this}},mx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ju(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=bx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)f=i[g],u=i[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Er(r,o,t,a,l,d,0),o}};function Ju(i,e,t,n,s){let r,o;if(s===Ix(i,e,t,n)>0)for(r=e;r<t;r+=n)o=wu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=wu(r,i[r],i[r+1],o);return o&&sa(o,o.next)&&(Cr(o),o=o.next),o}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sa(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Tx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?xx(i,n,s,r):gx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Cr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=yx(Gi(i),e,t),Er(i,e,t,n,s,r,2)):o===2&&_x(i,e,t,n,s,r):Er(Gi(i),e,t,n,s,r,1);break}}}function gx(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ws(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=Ol(d,g,e,t,n),M=Ol(x,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=p&&b&&b.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ws(a,h,l,f,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ws(a,h,l,f,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ws(a,h,l,f,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ws(a,h,l,f,c,u,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!sa(s,r)&&$u(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return Gi(n)}function _x(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rx(o,a)){let l=ju(o,a);o=Gi(o,o.next),l=Gi(l,l.next),Er(o,e,t,n,s,r,0),Er(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ju(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ex(c));for(s.sort(Mx),r=0;r<s.length;r++)t=vx(s[r],t);return t}function Mx(i,e){return i.x-e.x}function vx(i,e){let t=Sx(i,e);if(!t)return e;let n=ju(t,i);return Gi(n,n.next),Gi(t,t.next)}function Sx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ws(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Rr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&wx(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function wx(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Tx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ax(s)}function Ax(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Ol(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ex(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ws(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Rx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cx(i,e)&&(Rr(i,e)&&Rr(e,i)&&Px(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||sa(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sa(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){let s=bo(Nt(i,e,t)),r=bo(Nt(i,e,n)),o=bo(Nt(t,n,i)),a=bo(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&_o(i,t,e)||r===0&&_o(i,n,e)||o===0&&_o(t,i,n)||a===0&&_o(t,e,n))}function _o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bo(i){return i>0?1:i<0?-1:0}function Cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Px(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ju(i,e){let t=new zl(i.i,i.x,i.y),n=new zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wu(i,e,t,n){let s=new zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ix(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _r=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tu(e),Au(n,e);let o=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Au(n,t[l]);let a=mx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jo=class i extends mt{constructor(e=new Ar([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Lx,y,b=!1,R,w,A,D;p&&(y=p.getSpacedPoints(h),b=!0,u=!1,R=p.computeFrenetFrames(h,!1),w=new H,A=new H,D=new H),u||(m=0,d=0,g=0,x=0);let v=a.extractPoints(c),_=v.shape,E=v.holes;if(!_r.isClockWise(_)){_=_.reverse();for(let N=0,he=E.length;N<he;N++){let re=E[N];_r.isClockWise(re)&&(E[N]=re.reverse())}}let V=_r.triangulateShape(_,E),I=_;for(let N=0,he=E.length;N<he;N++){let re=E[N];_=_.concat(re)}function O(N,he,re){return N.clone().addScaledVector(he,re)}let z=_.length,Z=V.length;function Y(N,he,re){let Me,ce,De,Re=N.x-he.x,C=N.y-he.y,S=re.x-N.x,T=re.y-N.y,F=Re*Re+C*C,$=Re*T-C*S;if(Math.abs($)>Number.EPSILON){let G=Math.sqrt(F),ge=Math.sqrt(S*S+T*T),me=he.x-C/G,xe=he.y+Re/G,ke=re.x-T/ge,Fe=re.y+S/ge,fe=((ke-me)*T-(Fe-xe)*S)/(Re*T-C*S);Me=me+Re*fe-N.x,ce=xe+C*fe-N.y;let Ce=Me*Me+ce*ce;if(Ce<=2)return new Ae(Me,ce);De=Math.sqrt(Ce/2)}else{let G=!1;Re>Number.EPSILON?S>Number.EPSILON&&(G=!0):Re<-Number.EPSILON?S<-Number.EPSILON&&(G=!0):Math.sign(C)===Math.sign(T)&&(G=!0),G?(Me=-C,ce=Re,De=Math.sqrt(F)):(Me=Re,ce=C,De=Math.sqrt(F/2))}return new Ae(Me/De,ce/De)}let J=[];for(let N=0,he=I.length,re=he-1,Me=N+1;N<he;N++,re++,Me++)re===he&&(re=0),Me===he&&(Me=0),J[N]=Y(I[N],I[re],I[Me]);let q=[],W,ee=J.concat();for(let N=0,he=E.length;N<he;N++){let re=E[N];W=[];for(let Me=0,ce=re.length,De=ce-1,Re=Me+1;Me<ce;Me++,De++,Re++)De===ce&&(De=0),Re===ce&&(Re=0),W[Me]=Y(re[Me],re[De],re[Re]);q.push(W),ee=ee.concat(W)}for(let N=0;N<m;N++){let he=N/m,re=d*Math.cos(he*Math.PI/2),Me=g*Math.sin(he*Math.PI/2)+x;for(let ce=0,De=I.length;ce<De;ce++){let Re=O(I[ce],J[ce],Me);se(Re.x,Re.y,-re)}for(let ce=0,De=E.length;ce<De;ce++){let Re=E[ce];W=q[ce];for(let C=0,S=Re.length;C<S;C++){let T=O(Re[C],W[C],Me);se(T.x,T.y,-re)}}}let K=g+x;for(let N=0;N<z;N++){let he=u?O(_[N],ee[N],K):_[N];b?(A.copy(R.normals[0]).multiplyScalar(he.x),w.copy(R.binormals[0]).multiplyScalar(he.y),D.copy(y[0]).add(A).add(w),se(D.x,D.y,D.z)):se(he.x,he.y,0)}for(let N=1;N<=h;N++)for(let he=0;he<z;he++){let re=u?O(_[he],ee[he],K):_[he];b?(A.copy(R.normals[N]).multiplyScalar(re.x),w.copy(R.binormals[N]).multiplyScalar(re.y),D.copy(y[N]).add(A).add(w),se(D.x,D.y,D.z)):se(re.x,re.y,f/h*N)}for(let N=m-1;N>=0;N--){let he=N/m,re=d*Math.cos(he*Math.PI/2),Me=g*Math.sin(he*Math.PI/2)+x;for(let ce=0,De=I.length;ce<De;ce++){let Re=O(I[ce],J[ce],Me);se(Re.x,Re.y,f+re)}for(let ce=0,De=E.length;ce<De;ce++){let Re=E[ce];W=q[ce];for(let C=0,S=Re.length;C<S;C++){let T=O(Re[C],W[C],Me);b?se(T.x,T.y+y[h-1].y,y[h-1].x+re):se(T.x,T.y,f+re)}}}U(),ae();function U(){let N=s.length/3;if(u){let he=0,re=z*he;for(let Me=0;Me<Z;Me++){let ce=V[Me];be(ce[2]+re,ce[1]+re,ce[0]+re)}he=h+m*2,re=z*he;for(let Me=0;Me<Z;Me++){let ce=V[Me];be(ce[0]+re,ce[1]+re,ce[2]+re)}}else{for(let he=0;he<Z;he++){let re=V[he];be(re[2],re[1],re[0])}for(let he=0;he<Z;he++){let re=V[he];be(re[0]+z*h,re[1]+z*h,re[2]+z*h)}}n.addGroup(N,s.length/3-N,0)}function ae(){let N=s.length/3,he=0;_e(I,he),he+=I.length;for(let re=0,Me=E.length;re<Me;re++){let ce=E[re];_e(ce,he),he+=ce.length}n.addGroup(N,s.length/3-N,1)}function _e(N,he){let re=N.length;for(;--re>=0;){let Me=re,ce=re-1;ce<0&&(ce=N.length-1);for(let De=0,Re=h+m*2;De<Re;De++){let C=z*De,S=z*(De+1),T=he+Me+C,F=he+ce+C,$=he+ce+S,G=he+Me+S;Ne(T,F,$,G)}}}function se(N,he,re){l.push(N),l.push(he),l.push(re)}function be(N,he,re){Le(N),Le(he),Le(re);let Me=s.length/3,ce=M.generateTopUV(n,s,Me-3,Me-2,Me-1);Ze(ce[0]),Ze(ce[1]),Ze(ce[2])}function Ne(N,he,re,Me){Le(N),Le(he),Le(Me),Le(he),Le(re),Le(Me);let ce=s.length/3,De=M.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Ze(De[0]),Ze(De[1]),Ze(De[3]),Ze(De[1]),Ze(De[2]),Ze(De[3])}function Le(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Ze(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,e.options)}},Lx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,l),new Ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ae(o,1-l),new Ae(c,1-f),new Ae(u,1-g),new Ae(x,1-p)]:[new Ae(a,1-l),new Ae(h,1-f),new Ae(d,1-g),new Ae(m,1-p)]}};function Dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $o=class i extends Ko{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jo=class i extends mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new H,g=new Ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,b=M+n+1,R=M+n+2,w=M+1;a.push(y,b,w),a.push(b,R,w)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vi=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let w=R/t;f.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(w+b,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],b=h[p][M],R=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(y,b,w),(p!==n-1||l<Math.PI)&&d.push(b,R,w)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,f=new H,u=new H;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var de=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends de{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,a=2*t-n;break;case Ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:o=e,l=2*n-t;break;case Ph:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+M*o[c+R]+y*o[l+R]+b*o[f+R];return r}},Hl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Gl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mo(t,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mo(e.times,Array),values:Mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&Nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=wo;var Wi=class extends Pn{};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=So;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Pn{};Vl.prototype.ValueTypeName="color";var Wl=class extends Pn{};Wl.prototype.ValueTypeName="number";var Xl=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ir=class extends Pn{InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.DefaultInterpolation=wo;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Pn{};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=So;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Pn{};Yl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},kx=new ql,Zl=class{constructor(e){this.manager=e!==void 0?e:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Os=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sl=new pt,Eu=new H,Ru=new H,Kl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jl=class extends Kl{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Si=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rc="\\[\\]\\.:\\/",Ux=new RegExp("["+rc+"]","g"),oc="[^"+rc+"]",Fx="[^"+rc.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",oc),zx=/(WCOD+)?/.source.replace("WCOD",Fx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Gx=new RegExp("^"+Ox+zx+Bx+Hx+"$"),Vx=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Gx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=$l;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function ac(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Qu=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.94,edgeBlur:.9,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.8,edgeBlur:.8,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.68,edgeBlur:.7,carDetail:.35,shadows:!1,pixelRatio:1})]);function lc(i){let e=Math.max(0,Math.min(Qu.length-1,Math.round(Number.isFinite(i)?i:0)));return Qu[e]}function ef(i){return lc(i).carDetail}function Wx(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function tf(i,e,t,n,s){let r=Wx(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(ac(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Bs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},Xx=1.35,Yx=4.6;function zn(i){return i<0?0:i>1?1:i}function nf(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function qx(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function wt(i,e,t){let n=nf(i),s=nf(e),r=zn(Number.isFinite(t)?t:0);return qx({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function cc(i){return i?Yx:Xx}function sf(i){return i?1.45:1}function rf(i){return wt(Bs.tailDim,Bs.tail,i?1:.5)}var Zx=62;var Kx=14;function Hs(i){let e=Number.isFinite(i)?i:0;return zn((e-8)/22)}function af(i,e,t){let n=Number.isFinite(i)?i:0,s=zn((n-Kx)/14),r=e?1:0,o=t?1:0;return Zx+s*15+r*(2+s*5.5)+o*(1.2+s*4.2)}function lf(i,e,t){let n=Hs(i),s=e?1:0,r=zn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function cf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:zn(1-t/7)*zn(n)}function hf(i,e){let t=Hs(i),n=e?1:0;return 6.75-t*2.1-n*.6}function uf(i,e){return 7.5+Hs(i)*2.4+(e?.9:0)}function ff(i,e,t){let n=zn(Number.isFinite(i)?i:0),s=zn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=zn(r/10);return s*.055-n*.036*(.25+o*.75)}function df(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var of={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ra(i){let e=i&&i.props?i.props:"city",t=of[e]||of.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var Jx=["asphalt","concrete","wet","sand","snow","cobble","gravel"];function aa(i){let e=i&&i.theme?i.theme:{};return e.surface&&Jx.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"||e.props==="canyon"?"sand":e.props==="snow"?"snow":e.props==="oldtown"?"cobble":e.props==="quarry"?"gravel":"asphalt"}var pf=Object.freeze({city:Object.freeze({horizon:"skyline",shoulder:"sidewalk",roadside:"street",chevron:["#f2b705","#f4f7fb"]}),coast:Object.freeze({horizon:"islands",shoulder:"boardwalk",roadside:"beach",chevron:["#c94a34","#f4efe4"]}),mountain:Object.freeze({horizon:"peaks",shoulder:"gravel",roadside:"trail",chevron:["#3a4a52","#f4f7fb"]}),dock:Object.freeze({horizon:"cranes",shoulder:"steel",roadside:"yard",chevron:["#2a2e33","#ffb000"]}),desert:Object.freeze({horizon:"mesas",shoulder:"sand",roadside:"highway",chevron:["#a8553a","#f7e7c4"]}),harbor:Object.freeze({horizon:"harbor",shoulder:"wetdock",roadside:"quay",chevron:["#1f3340","#4ad7ff"]}),snow:Object.freeze({horizon:"snowpeaks",shoulder:"snow",roadside:"alpine",chevron:["#7fa7c9","#f4fbff"]}),motorway:Object.freeze({horizon:"ring",shoulder:"concrete",roadside:"motorway",chevron:["#20242c","#ff2e88"]}),oldtown:Object.freeze({horizon:"rooftops",shoulder:"cobble",roadside:"market",chevron:["#8a3b2a","#f0d8b0"]}),valley:Object.freeze({horizon:"hills",shoulder:"grass",roadside:"farm",chevron:["#2f8f6a","#f4f0e0"]}),canyon:Object.freeze({horizon:"canyon",shoulder:"dirt",roadside:"switchback",chevron:["#8a3d22","#f2d3a0"]}),quarry:Object.freeze({horizon:"terraces",shoulder:"gravel",roadside:"pit",chevron:["#55534c","#e8e2d0"]})});function Dr(i){let e=i&&i.props?i.props:"city";return pf[e]||pf.city}var mf={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function gf(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function xf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function $x(i,e){let{sample:t}=gf(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=xf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function jx(i){let e=i&&i.id;return(mf[e]||mf.city).map(n=>Object.assign({},n))}function yf(i){return jx(i).map(e=>$x(i,e))}function _f(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,f=-c.tx;for(let u=-1;u<=1;u+=2)a.push({x:c.x+h*u*(r+t),z:c.z+f*u*(r+t),ry:c.heading,color:l%2===0?0:1,side:u,k:l})}return a}function bf(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Gs(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function hc(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var Qx=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function uc(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return Qx[e]}function Mf(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function fc(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=oa(i,e,r[a],o[l]);if(Mf(i,c.x,c.z)>=s)return c}return oa(i,e,t,n)}var Ke=Object.freeze({postWidth:.75,postHeight:7,postOffset:1.35,plinthWidth:.95,plinthHeight:.45,postTileCount:5,postTileWidth:.5,postTileHeight:.34,postTileStep:.36,postTileY:.95,postStripWidth:.14,postStripHeight:4.3,postStripY:4.85,postFrontZ:-.42,beamY:7,beamHeight:.85,beamDepth:.7,beamOverhang:1.2,checkerInset:.5,checkerBlock:.55,checkerRows:2,checkerRowHeight:.36,checkerRowOffset:.2,checkerFaceZ:-.38,checkerDepth:.08,stripY:6.5,stripHeight:.14,stripInset:1,panelWidth:4.9,panelHeight:1,panelY:6.3,panelZ:-.36,panelDepth:.16,panelTrim:.08,panelTrimDepth:.08,panelTrimInset:.02,lightCount:5,lightSpacing:1,lightSize:.42,lightY:6.3,lightZ:-.52,lightDepth:.14});function dc(i){let e=i&&Number.isFinite(i.width)?i.width:12,n=Math.max(6,e)/2+Ke.postOffset,s=n*2+Ke.beamOverhang,r=s-Ke.checkerInset,o=2*Math.max(6,Math.round(r/(2*Ke.checkerBlock))),a=[];for(let f=0;f<Ke.lightCount;f+=1)a.push((f-(Ke.lightCount-1)/2)*Ke.lightSpacing);let l=Ke.panelY+Ke.panelHeight/2,c=Ke.panelY-Ke.panelHeight/2,h=Ke.panelZ-Ke.panelDepth/2;return{postSpan:n,postWidth:Ke.postWidth,postHeight:Ke.postHeight,plinthWidth:Ke.plinthWidth,plinthHeight:Ke.plinthHeight,postTileCount:Ke.postTileCount,postTileWidth:Ke.postTileWidth,postTileHeight:Ke.postTileHeight,postTileStep:Ke.postTileStep,postTileY:Ke.postTileY,postStripWidth:Ke.postStripWidth,postStripHeight:Ke.postStripHeight,postStripY:Ke.postStripY,postFrontZ:Ke.postFrontZ,beamWidth:s,beamY:Ke.beamY,beamHeight:Ke.beamHeight,beamDepth:Ke.beamDepth,checkerWidth:r,checkerCount:o,checkerBlockWidth:r/o,checkerRows:Ke.checkerRows,checkerRowHeight:Ke.checkerRowHeight,checkerRowOffset:Ke.checkerRowOffset,checkerFaceZ:Ke.checkerFaceZ,checkerDepth:Ke.checkerDepth,stripWidth:s-Ke.stripInset,stripY:Ke.stripY,stripHeight:Ke.stripHeight,panelWidth:Ke.panelWidth,panelHeight:Ke.panelHeight,panelY:Ke.panelY,panelZ:Ke.panelZ,panelDepth:Ke.panelDepth,panelTop:l,panelBottom:c,panelFrontZ:h,panelTrim:Ke.panelTrim,panelTrimDepth:Ke.panelTrimDepth,panelTrimZ:h-Ke.panelTrimInset,trimTopY:l-Ke.panelTrim/2,trimBottomY:c+Ke.panelTrim/2,lightCount:Ke.lightCount,lightOffsets:a,lightSize:Ke.lightSize,lightY:Ke.lightY,lightZ:Ke.lightZ,lightDepth:Ke.lightDepth,lightFrontZ:Ke.lightZ-Ke.lightDepth/2}}function vf(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>fc(i,e.s,e.side,e.offset))}function pc(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>fc(i,e.s,e.side,e.offset))}function oa(i,e,t,n){let{sample:s}=gf(i,e),r=xf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}function Sf(i){let e=i.samples,t=e.length,n=i.width/2,s=Math.max(3,Math.min(6,Math.round(t/70))),r=[];for(let f=0;f<t;f+=1){let u=e[(f-s+t)%t],d=e[(f+s)%t],g=u.tx*d.tz-u.tz*d.tx,x=Math.asin(Math.max(-1,Math.min(1,g)));r.push({i:f,angle:x})}let o=.14,a=Math.max(10,Math.round(t/13)),l=r.filter(f=>Math.abs(f.angle)>o).sort((f,u)=>Math.abs(u.angle)-Math.abs(f.angle)),c=[];for(let f=0;f<l.length&&c.length<8;f+=1){let u=l[f],d=!1;for(let g=0;g<c.length;g+=1){let x=Math.abs(c[g].i-u.i);if(Math.min(x,t-x)<a){d=!0;break}}d||c.push(u)}c.sort((f,u)=>f.i-u.i);let h=[];for(let f=0;f<c.length;f+=1){let u=c[f],d=e[u.i],g=e[(u.i-s+t)%t],x=e[(u.i+s)%t],m=(g.x+x.x)/2-d.x,p=(g.z+x.z)/2-d.z,M=d.tz,y=-d.tx,b=m*M+p*y>=0?1:-1,R=-b,w=null,A=[R,-R],D=[n+1.6,n+2.3,n+3.2];for(let v=0;v<A.length&&!w;v+=1)for(let _=0;_<D.length;_+=1){let E=d.x+M*A[v]*D[_],L=d.z+y*A[v]*D[_];if(Mf(i,E,L)>=n+1.3){w={x:E,z:L,side:A[v]};break}}w&&h.push({x:w.x,z:w.z,ry:d.heading,heading:d.heading,side:w.side,arrow:b===1?1:-1,strength:Math.abs(u.angle),index:u.i})}return h}function wf(i,e,t,n){let s=Math.max(1,e|0),r=Number.isFinite(n)?n:.5,o=[];for(let a=0;a<s;a+=1){let l=((a+r)/s%1+1)%1,c=a%2===0?1:-1,h=fc(i,l,c,t);o.push({x:h.x,z:h.z,ry:h.ry,heading:h.heading,fraction:l,k:a})}return o}var ey=Object.freeze(["base","dusk","night","rain"]),ty=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function Yi(i){return ey.indexOf(i)>=0?i:"base"}function Af(i){return ty[Yi(i)].label}function la(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function Ef(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Tf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function ny(i,e){let t=Yi(e);return t==="base"||t==="dusk"||t==="night"?la(i)?"snow":Tf(i)?"rain":null:la(i)?"snow":Ef(i)?"dust":"rain"}function Rf(i,e){let t=ny(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function Cf(i,e){let t=Yi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:wt(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:wt(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:wt(n.fog||"#b9cfe0","#d98a5a",.5),ground:wt(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:wt(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:wt(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:wt(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:wt(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:wt(n.sky||"#9bbbd6","#05070f",.78),skyTop:wt(n.skyTop||"#3d6a96","#02030a",.82),fog:wt(n.fog||"#b9cfe0","#070b18",.72),ground:wt(n.ground||"#d7e2e8","#0e1218",.65),shoulder:wt(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:wt(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:wt(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:wt(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=la(i),o=Ef(i),a=!r&&!o;return{...n,sky:wt(n.sky||"#9bbbd6","#16232e",.72),skyTop:wt(n.skyTop||"#3d6a96","#070d16",.78),fog:wt(n.fog||"#b9cfe0","#1a2a36",.68),ground:wt(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:wt(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:wt(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:wt(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:wt(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}function mc(i,e,t){let n=Math.max(0,i|0),s=Math.max(0,Math.min(n,e|0)),r=[];for(let o=0;o<n;o+=1)t?r.push("green"):r.push(n-1-o<s?"red":"off");return r}var Pf=new de({vertexColors:!0,roughness:.72,metalness:.12}),If=new ft({vertexColors:!0,toneMapped:!1}),Lf=new ft({vertexColors:!0,toneMapped:!1});for(let i of[Pf,If,Lf])i.userData.shared=!0;function Df(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Vs(){let i=[],e=[];function t(s,r,o,a,l,c,h,f,u){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:f,rz:u})}let n={box(s,r,o,a,l,c,h,f=0,u=0,d=0){return t(i,new Ge(r,o,a),s,l,c,h,f,u,d),n},glowBox(s,r,o,a,l,c,h,f=0,u=0,d=0){return t(e,new Ge(r,o,a),s,l,c,h,f,u,d),n},cyl(s,r,o,a,l,c,h,f,u=0,d=0,g=0){return t(i,new yt(r,o,a,l),s,c,h,f,g,u,d),n},glowCyl(s,r,o,a,l,c,h,f,u=0,d=0,g=0){return t(e,new yt(r,o,a,l),s,c,h,f,g,u,d),n},cone(s,r,o,a,l,c,h,f=0,u=0,d=0){return t(i,new zt(r,o,a),s,l,c,h,f,u,d),n},glowCone(s,r,o,a,l,c,h,f=0,u=0,d=0){return t(e,new zt(r,o,a),s,l,c,h,f,u,d),n},sphere(s,r,o,a,l,c,h=1,f=1,u=1){let d={geo:new Vi(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(d),(h!==1||f!==1||u!==1)&&d.geo.applyMatrix4(new pt().makeScale(h,f,u)),n},glowSphere(s,r,o,a,l,c){return t(e,new Vi(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,f,u,d=0,g=0,x=0){return t(i,new vi(r,o,a,l,c),s,h,f,u,g,d,x),n},glowTorus(s,r,o,a,l,c,h,f,u,d=0,g=0,x=0){return t(e,new vi(r,o,a,l,c),s,h,f,u,g,d,x),n},build(s){let r=new It;if(s){let l=gc(i.concat(e),Lf);return l&&r.add(l),r}let o=gc(i,Pf);o&&r.add(o);let a=gc(e,If);return a&&r.add(a),r}};return n}function gc(i,e){if(!i.length)return null;let t=[],n=new H,s=new Un,r=new Is,o=new H(1,1,1),a=new pt,l=0;for(let x=0;x<i.length;x+=1){let m=i[x],p=m.geo.index?m.geo.toNonIndexed():m.geo.clone();r.set(m.rx||0,m.ry||0,m.rz||0),s.setFromEuler(r),a.compose(n.set(m.x||0,m.y||0,m.z||0),s,o),p.applyMatrix4(a);let M=p.attributes.position.array,y=p.attributes.normal?p.attributes.normal.array:new Float32Array(M.length),b=p.attributes.uv?p.attributes.uv.array:new Float32Array(M.length/3*2),R=new Be(m.color),w=M.length/3;t.push({pos:M,nor:y,uv:b,color:R,vc:w}),l+=w,m.geo.dispose(),p.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l*2),u=new Float32Array(l*3),d=0;for(let x=0;x<t.length;x+=1){let m=t[x];c.set(m.pos,d*3),h.set(m.nor,d*3),f.set(m.uv,d*2);for(let p=0;p<m.vc;p+=1){let M=(d+p)*3;u[M]=m.color.r,u[M+1]=m.color.g,u[M+2]=m.color.b}d+=m.vc}let g=new mt;return g.setAttribute("position",new st(c,3)),g.setAttribute("normal",new st(h,3)),g.setAttribute("uv",new st(f,2)),g.setAttribute("color",new st(u,3)),g.computeBoundingSphere(),new Ye(g,e)}var xc=null,Nr=null,Bn=null;function iy(i,e,t){let n=Yi(t);if(Bn&&Bn.track===i&&Bn.atmosphere===n)return Bn;Bn&&(Bn.mat.dispose(),Bn.tex&&Bn.tex.dispose());let s=sy(i,e,n);s.userData.shared=!0;let r=new ft({map:s,toneMapped:!1,side:Ut});return r.userData.shared=!0,Bn={track:i,atmosphere:n,tex:s,mat:r},Bn}function sy(i,e,t){let n=Df(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let u=0;u<4;u+=1)for(let d=0;d<2;d+=1)(u+d)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+u*16,22+d*16,16,16),s.fillRect(496-(u+1)*16,22+d*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=Yi(t),l=a==="base"?"":" \xB7 "+Af(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let f=new Xt(n);return f.colorSpace=ut,f}function ry(){if(xc)return xc;let i=Df(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Xt(i);return t.colorSpace=ut,t.userData.shared=!0,xc=t,t}function oy(){return Nr||(Nr=new ft({map:ry(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Nr.userData.shared=!0,Nr)}function ay(i,e,t,n){let s=new Ot(e,t);return new Ye(s,n)}function ly(i,e,t){let n=Vs(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",f=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,u=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(d=>{n.box(h,1.1,l,1.1,d*a,l/2,0),n.glowBox(f,.22,l*.55,.25,d*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,d*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,d*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(f,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(u,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?f:u,.75,.9,.18,-2.2+d*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+d*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let d=0;d<5;d+=1)n.cone("#b5663c",.5+d%2*.25,1.6,5,-a+1+d*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let d=0;d<7;d+=1)n.box(d%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+d*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",2.6,8,10,.4,4,0),n.box("#10151c",.3,5.6,4.6,-.95,2.9,0),n.torus("#58626b",2.4,.45,5,12,Math.PI,-1.05,5.7,0,0,Math.PI/2,0),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,-1.05,3.2,a*3),n.glowSphere("#ffd58a",.35,6,-1.45,4.6,a*1.9)}),n.box("#5b3a24",.6,.55,7.2,-1.05,6.35,0),n.box("#6b747c",3.2,.7,10.6,.3,8.2,0),n.cone("#eef5fa",4.2,2.4,4,.4,9.8,0,Math.PI/4),n.box("#607a52",1.2,.8,9,-1.7,.4,0);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(f=>{n.box(a,.85,c,.85,h*6.2,c/2,f*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let f=a[(l+h+c)%a.length];n.box(f,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function cy(i,e){let t=Vs(),n=dc(i),s=e.accent||"#ffb703",r="#2b333d",o="#f4f7fb",a="#0a0f17";[-1,1].forEach(l=>{let c=l*n.postSpan;t.box(r,n.postWidth,n.postHeight,n.postWidth,c,n.postHeight/2,0),t.box(s,n.plinthWidth,n.plinthHeight,n.plinthWidth,c,n.plinthHeight/2,0);for(let h=0;h<n.postTileCount;h+=1)t.box(h%2===0?o:a,n.postTileWidth,n.postTileHeight,n.checkerDepth,c,n.postTileY+h*n.postTileStep,n.postFrontZ);t.glowBox(s,n.postStripWidth,n.postStripHeight,n.checkerDepth,c,n.postStripY,n.postFrontZ)}),t.box(r,n.beamWidth,n.beamHeight,n.beamDepth,0,n.beamY,0);for(let l=0;l<n.checkerRows;l+=1){let c=n.beamY+(l===0?n.checkerRowOffset:-n.checkerRowOffset);for(let h=0;h<n.checkerCount;h+=1){let f=-n.checkerWidth/2+(h+.5)*n.checkerBlockWidth,u=(h+l)%2===0;t.box(u?o:a,n.checkerBlockWidth,n.checkerRowHeight,n.checkerDepth,f,c,n.checkerFaceZ)}}return t.glowBox(s,n.stripWidth,n.stripHeight,n.beamDepth,0,n.stripY,0),t.box("#070b11",n.panelWidth,n.panelHeight,n.panelDepth,0,n.panelY,n.panelZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimTopY,n.panelTrimZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimBottomY,n.panelTrimZ),t.build(!0)}function hy(i){let e=new Ot(i.width,1.6);e.rotateX(-Math.PI/2);let t=new Ye(e,oy());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function uy(i,e){let t=Vs(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function fy(i,e,t,n){let s=Vs(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=ay(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function dy(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let f=t(o,a),u=c.index?c.toNonIndexed():c.clone();u.applyMatrix4(h);let d=u.attributes.position.array,g=u.attributes.normal?u.attributes.normal.array:new Float32Array(d.length),x=u.attributes.uv?u.attributes.uv.array:new Float32Array(d.length/3*2),m=u.attributes.color?u.attributes.color.array:null,p=d.length/3;f.pos.push(d),f.nor.push(g),f.uv.push(x),f.col.push(m),f.chunks.push({index:l,start:f.vertices,count:p}),f.vertices+=p,u.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let f=0;f<h.length;f+=1)n(h[f],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),f=new Float32Array(l.vertices*2),u=new Float32Array(l.vertices*3);u.fill(1);let d=0;for(let m=0;m<l.pos.length;m+=1)c.set(l.pos[m],d*3),h.set(l.nor[m],d*3),f.set(l.uv[m],d*2),l.col[m]&&u.set(l.col[m],d*3),d+=l.pos[m].length/3;let g=new mt;g.setAttribute("position",new st(c,3)),g.setAttribute("normal",new st(h,3)),g.setAttribute("uv",new st(f,2)),g.setAttribute("color",new st(u,3)),g.computeBoundingSphere();let x=new Ye(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function kr(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function py(i,e){let t=new It,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(q=>new Be(q));function o(q,W,ee){let K=Math.cos(q.ry),U=Math.sin(q.ry);return{x:q.x+W*K+ee*U,z:q.z-W*U+ee*K}}pc(i).forEach(function(q,W){for(let ee=0;ee<3;ee+=1)for(let K=0;K<14;K+=1){if((K+ee+W)%2===0)continue;let U=o(q,-1.2+ee*1.05,-6+K*.92);n.push({x:U.x,y:1.49+ee*.42,z:U.z,phase:(K*.7+ee*1.3+W)%6.28})}[-1,1].forEach(function(ee,K){let U=o(q,2.25,ee*6.1);s.push({x:U.x,y:2.35,z:U.z,ry:q.ry,phase:(W+K)*1.7})})}),[.18,.38,.58,.78].forEach(function(q,W){let ee=W%2===0?1:-1,K=oa(i,q,ee,4.6);for(let ae=0;ae<5;ae+=1){let _e=o(K,-1.2+ae*.6,ae%2*.7);n.push({x:_e.x,y:.02,z:_e.z,phase:(ae*1.1+W)%6.28})}let U=o(K,1.9,.2);s.push({x:U.x,y:2.35,z:U.z,ry:K.ry,phase:W*1.9})});let a=new Ge(.26,.5,.26).toNonIndexed(),l=new Ge(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,f=a.attributes.normal.array,u=l.attributes.normal.array,d=new Float32Array(c.length+h.length),g=new Float32Array(f.length+u.length);d.set(c,0),d.set(h,c.length),g.set(f,0),g.set(u,f.length);let x=new mt;x.setAttribute("position",new st(d,3)),x.setAttribute("normal",new st(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let m=new de({color:16777215,roughness:.9}),p=new Sn(x,m,n.length),M=new At;for(let q=0;q<n.length;q+=1){let W=n[q];M.position.set(W.x,W.y+.25,W.z),M.rotation.set(0,0,0),M.updateMatrix(),p.setMatrixAt(q,M.matrix),p.setColorAt(q,r[q%r.length])}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.computeBoundingSphere(),p.userData.lux=!0,t.add(p);let y=new Ot(.9,.55),b=new ft({color:16777215,side:Ut,toneMapped:!1}),R=new Sn(y,b,s.length);for(let q=0;q<s.length;q+=1){let W=s[q];M.position.set(W.x,W.y,W.z),M.rotation.set(0,W.ry,0),M.updateMatrix(),R.setMatrixAt(q,M.matrix),R.setColorAt(q,r[(q+2)%r.length])}R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),R.computeBoundingSphere(),R.userData.lux=!0,t.add(R);let w=dc(i),A=new Ge(w.lightSize,w.lightSize,w.lightDepth),D=new ft({color:16777215,toneMapped:!1}),v=new Sn(A,D,w.lightCount),_=i.finish,E=Math.cos(_.heading),L=-Math.sin(_.heading),V=Math.sin(_.heading),I=Math.cos(_.heading);for(let q=0;q<w.lightCount;q+=1){let W=w.lightOffsets[q];M.position.set(_.x+E*W+V*w.lightZ,w.lightY,_.z+L*W+I*w.lightZ),M.rotation.set(0,_.heading,0),M.updateMatrix(),v.setMatrixAt(q,M.matrix),v.setColorAt(q,new Be("#3a1111"))}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.computeBoundingSphere(),t.add(v);let O=new Be("#ff2f3f"),z=new Be("#4dff88"),Z=new Be("#3a1111"),Y=new At;function J(q,W){for(let U=0;U<n.length;U+=1){let ae=n[U],_e=Math.sin(q*2.2+ae.phase)*.035;M.position.set(ae.x,ae.y+.25+_e,ae.z),M.rotation.set(0,0,0),M.updateMatrix(),p.setMatrixAt(U,M.matrix)}p.instanceMatrix.needsUpdate=!0;for(let U=0;U<s.length;U+=1){let ae=s[U];Y.position.set(ae.x,ae.y,ae.z),Y.rotation.set(0,ae.ry+Math.sin(q*1.7+ae.phase)*.12,Math.sin(q*3.1+ae.phase)*.18),Y.updateMatrix(),R.setMatrixAt(U,Y.matrix)}R.instanceMatrix.needsUpdate=!0;let ee=w.lightCount,K;if(W)K=mc(ee,W.lit,W.green);else{let U=q%5,ae=U<3?Math.min(ee,Math.floor(U/.6)):ee;K=mc(ee,ae,ae===ee)}for(let U=0;U<ee;U+=1)v.setColorAt(U,K[U]==="green"?z:K[U]==="red"?O:Z);v.instanceColor&&(v.instanceColor.needsUpdate=!0)}return{group:t,animate:J}}function my(i,e){let t=Vs(),n=e.chevron[0],s=e.chevron[1];t.box("#1b222b",.26,2.3,.26,0,1.15,0),t.box("#141a22",2.9,1.6,.16,0,2.4,0),t.glowBox(n,2.98,.1,.2,0,3.16,0),t.glowBox(n,2.98,.1,.2,0,1.64,0);let r=i.arrow>=0?1:-1;for(let o=0;o<3;o+=1){let a=(-.82+o*.72)*r;t.glowBox(s,.9,.2,.1,a,2.4+.22,-.12,0,0,-r*Math.PI/4),t.glowBox(s,.9,.2,.1,a,2.4-.22,-.12,0,0,r*Math.PI/4)}return t.build()}function gy(i,e,t){let n=t%2?1:-1;e==="street"?(i.box("#2f4a3c",.7,1,.7,1,.5,.5),i.box("#b23a2e",.3,.8,.3,-.8,.4,-.6),i.glowBox("#ffd166",.4,.2,.4,-.8,.9,-.6),i.box("#3c4654",.5,.7,1.1,.5,.35,-1)):e==="beach"?(i.cyl("#e8e0cc",.06,.08,2.3,6,.6,1.15,.4),i.cone("#e4573d",1.4,.7,8,.6,2.3,.4),i.glowBox("#f7e7c4",.25,.06,1.5,.6,2.62,.4),i.box("#3aa7b8",1.3,.12,2,-.8,.06,.2,.25),i.box("#d8cfb8",.6,.5,.5,-.5,.25,-1.1)):e==="trail"?([-.6,0,.6].forEach((s,r)=>{i.cyl("#6b4a30",.32,.32,2.4,7,.4,.34+(r===1?.6:0),s,0,Math.PI/2,0)}),i.box("#3f4a52",.16,1.8,.16,-1,.9,.8),i.glowBox("#f2b705",.2,.3,.5,-1,1.65,.8),i.box("#e8e4d8",.2,1.2,.2,-.9,.6,-.9)):e==="yard"?(i.cyl("#b83b2f",.4,.4,1,8,.9,.5,.6),i.cyl("#1f6f8b",.4,.4,1,8,.9,.5,-.3),i.cyl("#d98c1f",.4,.4,1,8,.9,1.5,.15),i.box("#8a6a44",1.5,.16,1.7,-.6,.08,.2),i.box("#8a6a44",1.3,.16,1.5,-.6,.28,.2),i.cone("#ff8a2a",.3,.7,6,-.9,.35,-1)):e==="highway"?(i.cyl("#3f7a4a",.28,.34,2.4,7,.7,1.2,.3),i.cyl("#3f7a4a",.18,.2,1.1,6,.1,1.5,.3,0,Math.PI/2,0),i.cyl("#3f7a4a",.18,.2,.9,6,1.3,1.1,.3,0,Math.PI/2,0),i.box("#4a3a2a",.14,1.9,.14,-.9,.95,-.7),i.glowBox("#f2d3a0",.55,.55,.08,-.9,1.9,-.7,0,0,Math.PI/4),i.torus("#23262b",.5,.2,6,10,Math.PI*2,-.4,.25,1,Math.PI/2,0,0)):e==="quay"?([-1,1].forEach(s=>{i.cyl("#2a3038",.28,.34,.8,8,.8,.4,s*1.1),i.cyl("#2a3038",.14,.14,.2,6,.8,.86,s*1.1)}),i.box("#2b7a94",.9,.5,.7,-.7,.25,.2),i.box("#3a95b0",.8,.5,.6,-.7,.75,.25,.2),i.glowBox("#4ad7ff",.3,.16,.3,-.2,1.1,-1)):e==="alpine"?([-.7,.7].forEach(s=>{i.box("#3a4a52",.12,2.2,.12,.6,1.1,s),i.glowBox("#e74c3c",.16,.36,.16,.6,2.1,s)}),i.sphere("#f4fbff",.55,7,-.6,.4,.2,1.2,.8,1.1),i.sphere("#dfeef8",.36,6,-.7,.95,.3,1.1,.8,1),i.box("#8a3b2a",.7,.25,1.6,-.5,.14,-.9)):e==="motorway"?(i.box("#d9a514",.8,1.7,.6,.9,.85,.4),i.glowBox("#ffe08a",.5,.6,.1,.9,1.2,.05),i.box("#3a4450",.16,1.1,.16,-.8,.55,-.7),i.glowBox("#ff2e88",.22,.28,.2,-.8,1.18,-.7),i.cyl("#ff8a2a",.4,.4,.9,8,-.4,.45,.9),i.glowBox("#f4f7fb",.82,.2,.82,-.4,.56,.9)):e==="market"?(i.cyl("#7a5230",.42,.46,1,8,.8,.5,.6),i.cyl("#5a3c22",.46,.42,.12,8,.8,.55,.6),i.box("#8c6f5a",1.2,.5,1.6,-.8,.25,.3),i.sphere("#d9532f",.22,6,-.5,.68,.1,1,1,1),i.sphere("#f2b705",.2,6,-.9,.68,.4),i.sphere("#3f8f5a",.24,6,-.6,.68,.75),i.box("#2a2f36",.18,1.8,.18,-.2,.9,-1),i.glowBox("#ffe0a6",.34,.34,.34,-.2,1.9,-1)):e==="farm"?(i.cyl("#d9b45a",.7,.7,1.2,10,.8,.7,.2,0,Math.PI/2,0),i.box("#7a5a3a",.16,1.1,.16,-1,.55,.9),i.box("#7a5a3a",.16,1.1,.16,-1,.55,-.2),i.box("#8a6844",.12,.16,1.4,-1,.78,.35),i.box("#8a6844",.12,.16,1.4,-1,.5,.35),i.cyl("#b8bcc2",.26,.3,.7,8,-.2,.35,-1)):e==="switchback"?(i.sphere("#9a5530",.6,7,.8,.45,.5,1.2,.8,1.1),i.sphere("#b76a3e",.42,6,.7,1,.4),i.sphere("#7f4328",.3,6,.85,1.4,.5),i.box("#6a4226",.18,1.6,.18,-.8,.8,-.6),i.glowBox("#f2d3a0",.6,.6,.1,-.8,1.65,-.6,0,0,Math.PI/4),i.box("#7f4328",1.2,.7,1.4,-.4,.35,.9,.3)):e==="pit"?(i.sphere("#7d7a70",.7,6,.9,.5,.4,1.2,.8,1.1),i.sphere("#96928a",.5,6,.6,.95,.2),i.sphere("#615f58",.4,6,1,.35,.9),i.cyl("#e0a83c",.42,.42,.95,8,-.8,.48,-.5),i.glowBox("#f1efe6",.84,.2,.84,-.8,.58,-.5),i.box("#4a4a4a",.16,1.7,.16,-.4,.85,-1),i.glowBox("#e8c547",.66,.66,.1,-.4,1.75,-1,0,0,Math.PI/4)):i.box("#3c4654",.8+Math.abs(n)*.2,.8,.8,.6,.4,.2)}function Nf(i,e,t){let n=new It,s=iy(i,e,t),r=new de({color:16777215,roughness:.72}),o=_f(i),a=Gs(o.length),l=o.map((_,E)=>o[a[E]]),c=new Sn(new Ge(.36,.14,1.7),r,l.length),h=new At,f=bf(e).map(_=>new Be(_));for(let _=0;_<l.length;_+=1){let E=l[_];h.position.set(E.x,.075,E.z),h.rotation.set(0,E.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(_,h.matrix),c.setColorAt(_,f[E.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let u=dy(),d=hy(i);u.addGroup(d,"line",null);let g=cy(i,e);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,u.addGroup(g,"gate",null),vf(i).forEach(function(_,E){let L=fy(_,e,s.tex,s.mat);L.position.set(_.x,0,_.z),L.rotation.y=_.ry,u.addGroup(L,"sign",E)}),pc(i).forEach(function(_,E){let L=uy(_,e);L.position.set(_.x,0,_.z),L.rotation.y=_.ry,u.addGroup(L,"stand",E)}),yf(i).forEach(function(_,E){let L=ly(_,i,e);L.position.set(_.x,0,_.z),L.rotation.y=_.ry,_.scale&&_.scale!==1&&L.scale.setScalar(_.scale),u.addGroup(L,"landmark",E)});let x=Dr(e),m=Sf(i);m.forEach(function(_,E){let L=my(_,x);L.position.set(_.x,0,_.z),L.rotation.y=_.ry,u.addGroup(L,"chevron",E)});let p=10;wf(i,p,5.6,.5).forEach(function(_,E){let L=Vs();gy(L,x.roadside,E);let V=L.build();V.position.set(_.x,0,_.z),V.rotation.y=_.ry+(E%3-1)*.08,u.addGroup(V,"roadside",E)});let M=py(i,e);n.add(M.group),n.userData.animate=M.animate;let y=u.build(n),b=y.filter(function(_){return _.category==="landmark"}),R=y.filter(function(_){return _.category==="sign"}),w=y.filter(function(_){return _.category==="stand"}),A=y.filter(function(_){return _.category==="chevron"}),D=y.filter(function(_){return _.category==="roadside"});function v(_){for(let V=0;V<b.length;V+=1){let I=b[V];kr(I.mesh,I.chunks,_.landmarkCount)}for(let V=0;V<R.length;V+=1){let I=R[V];kr(I.mesh,I.chunks,_.signCount)}for(let V=0;V<w.length;V+=1){let I=w[V];kr(I.mesh,I.chunks,_.standCount)}let E=Math.max(1,Math.round(m.length*_.keep));for(let V=0;V<A.length;V+=1){let I=A[V];kr(I.mesh,I.chunks,E)}let L=Math.max(1,Math.round(p*_.keep));for(let V=0;V<D.length;V+=1){let I=D[V];kr(I.mesh,I.chunks,L)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*_.kerbKeep))),M.group.visible=_.standCount>0}return{group:n,kerbMesh:c,landmarks:b.map(function(_){return _.mesh}),signs:R.map(function(_){return _.mesh}),stands:w.map(function(_){return _.mesh}),applyProfile:v}}var kf=900,xy=Math.PI*2;function wi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Ws={},Uf=null,ca=null,ha=null;function vc(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Ys(i,e,t){if(i!==Uf){for(let n of Object.keys(Ws)){let s=Ws[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Ws[n]}Uf=i}return Ws[e]||(Ws[e]=vc(t())),Ws[e]}function Xs(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Hn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function yc(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function ua(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,Xs(e.sunGlow,.95)),o.addColorStop(.3,Xs(e.sunGlow,.5)),o.addColorStop(1,Xs(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function yy(i,e,t){let n=e||ra(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=wi(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let f=h.createLinearGradient(0,l,0,0);f.addColorStop(0,i.fog),f.addColorStop(.28,i.sky),f.addColorStop(1,i.skyTop),h.fillStyle=f,h.fillRect(0,0,a,l);let u=h.createLinearGradient(0,l,0,l*.42);if(u.addColorStop(0,Xs(n.skyGlow,.85)),u.addColorStop(.3,Xs(n.skyGlow,.26)),u.addColorStop(1,Xs(n.skyGlow,0)),h.fillStyle=u,h.fillRect(0,l*.42,a,l*.58),s==="night"){yc(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){yc(h,o,a,l);let g=s==="sunset"?360:120,x=172,m=h.createRadialGradient(g,x,8,g,x,150);m.addColorStop(0,"rgba(255,235,180,0.85)"),m.addColorStop(.35,"rgba(255,170,90,0.35)"),m.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=m,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let p=0;p<6;p+=1)h.fillRect(0,118+p*14,512,5)}else if(s==="rain"){yc(h,o,a,l);let g=Hn(23);for(let m=0;m<28;m+=1){let p=g()*512,M=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(p,M,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Hn(41);for(let x=0;x<24;x+=1){let m=g()*512,p=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(m,p,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),ua(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){ua(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Hn(67);for(let m=0;m<9;m+=1){let p=x()*512,M=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(p,M,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){ua(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let m=0;m<7;m+=1)h.fillRect(0,128+m*16,512,5);let x=Hn(71);for(let m=0;m<12;m+=1){let p=x()*512,M=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(p,M,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){ua(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let m=0;m<6;m+=1)h.fillRect(0,138+m*13,512,4+m%2);let x=Hn(83);for(let m=0;m<7;m+=1){let p=x()*512,M=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(p,M,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Hn(97);for(let m=0;m<30;m+=1){let p=g()*512,M=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(p,M,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let m=h.createRadialGradient(356,176,6,356,176,146);m.addColorStop(0,"rgba(255,244,214,0.75)"),m.addColorStop(.34,"rgba(255,216,164,0.28)"),m.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=m,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let p=Hn(59);for(let M=0;M<12;M+=1){let y=p()*512,b=40+p()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,b,46+p()*70,7+p()*6,0,0,Math.PI*2),h.fill()}}_y(h,Dr(i).horizon,a,l);let d=new Xt(c);return d.colorSpace=ut,d}function _y(i,e,t,n){let s=Hn(e.length*37+11|0),r=n*.9,o="rgba(12,18,30,0.72)",a="rgba(22,32,48,0.58)";if(i.save(),e==="skyline"){let l=-10;for(;l<t+10;){let c=16+s()*28,h=30+s()*78;i.fillStyle=l%3===0?o:a,i.fillRect(l,r-h,c,h+30),s()>.35&&i.fillRect(l+c*.4,r-h-12,3,12);for(let f=r-h+8;f<r-4;f+=11)for(let u=l+4;u<l+c-4;u+=8)s()>.42&&(i.fillStyle=s()>.5?"rgba(255,214,140,0.8)":"rgba(120,200,255,0.6)",i.fillRect(u,f,3,4));l+=c+2+s()*8}}else if(e==="islands")for(let l=0;l<4;l+=1){let c=l*150+40+s()*30,h=70+s()*70,f=22+s()*12;i.fillStyle="rgba(24,62,70,0.62)",i.beginPath(),i.ellipse(c,r+6,h,f,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(30,86,84,0.56)",i.beginPath(),i.ellipse(c+h*.35,r+8,h*.45,f*.7,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(10,34,40,0.8)",i.fillRect(c-2,r-f-12,3,18),i.beginPath(),i.ellipse(c+14,r-f-10,16,5,-.4,0,Math.PI*2),i.fill()}else if(e==="peaks"||e==="snowpeaks"){let l=e==="snowpeaks";for(let c=0;c<2;c+=1){i.fillStyle=c===0?"rgba(44,72,96,0.5)":l?"rgba(92,124,150,0.85)":"rgba(28,52,68,0.72)",i.beginPath(),i.moveTo(-20,r+20);let h=-20;for(;h<t+40;){let f=46+s()*70,u=(c===0?48:74)+s()*55;i.lineTo(h+f*.5,r-u),i.lineTo(h+f,r+6),h+=f*(.62+s()*.2)}if(i.lineTo(t+40,r+20),i.closePath(),i.fill(),c===1){i.fillStyle=l?"rgba(235,248,255,0.85)":"rgba(210,228,240,0.38)";for(let f=0;f<5;f+=1){let u=30+f*104+s()*30,d=26+s()*20;i.beginPath(),i.moveTo(u,r-84),i.lineTo(u-d*.6,r-84+d),i.lineTo(u+d*.6,r-84+d),i.closePath(),i.fill()}}}}else if(e==="cranes"){for(let l=0;l<5;l+=1){let c=30+l*108+s()*20,h=58+s()*28;i.strokeStyle="rgba(20,18,26,0.78)",i.lineWidth=4,i.beginPath(),i.moveTo(c,r+12),i.lineTo(c,r-h),i.lineTo(c+46,r-h),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(c,r-h+14),i.lineTo(c+30,r-h),i.stroke(),i.fillStyle="rgba(255,176,80,0.9)",i.fillRect(c+12,r-h+2,4,4)}for(let l=0;l<9;l+=1){let c=30+s()*44;i.fillStyle=l%2?"rgba(22,22,34,0.72)":"rgba(44,32,38,0.62)",i.fillRect(l*58-10,r-12-s()*14,c,28)}}else if(e==="mesas")for(let l=0;l<4;l+=1){let c=-30+l*148+s()*30,h=96+s()*60,f=42+s()*34;i.fillStyle="rgba(126,62,42,0.62)",i.beginPath(),i.moveTo(c,r+14),i.lineTo(c+14,r-f),i.lineTo(c+h-18,r-f),i.lineTo(c+h,r+14),i.closePath(),i.fill(),i.fillStyle="rgba(186,104,64,0.42)",i.fillRect(c+18,r-f+10,h-40,5),i.fillRect(c+12,r-f+24,h-28,4)}else if(e==="harbor"){i.fillStyle="rgba(16,34,48,0.76)",i.fillRect(0,r-8,t,40);for(let l=0;l<9;l+=1){let c=32+s()*46,h=16+s()*22,f=l*58+s()*14-10;i.fillStyle=l%2?"rgba(18,40,56,0.8)":"rgba(28,52,68,0.72)",i.fillRect(f,r-h,c,h+12);for(let u=0;u<3;u+=1)s()>.4&&(i.fillStyle="rgba(255,206,130,0.85)",i.fillRect(f+5+u*9,r-h+6,4,5))}i.fillStyle="rgba(74,215,255,0.7)";for(let l=0;l<6;l+=1)i.fillRect(50+l*86,r-14,5,5)}else if(e==="ring"){i.strokeStyle="rgba(18,20,36,0.72)",i.lineWidth=10,i.beginPath(),i.arc(t*.5,r+40,210,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.strokeStyle="rgba(255,46,136,0.75)",i.lineWidth=2,i.beginPath(),i.arc(t*.5,r+40,216,Math.PI*1.08,Math.PI*1.92),i.stroke();for(let l=0;l<11;l+=1){let c=Math.PI+l/10*Math.PI,h=t*.5+Math.cos(c)*210,f=r+40+Math.sin(c)*210;f<r+6&&(i.fillStyle=l%2?"rgba(255,214,120,0.9)":"rgba(150,210,255,0.85)",i.fillRect(h-2,f-8,4,4))}for(let l=0;l<6;l+=1){let c=30+s()*44;i.fillStyle="rgba(16,18,34,0.78)",i.fillRect(l*96-10,r-c,44,c+20),i.fillStyle="rgba(255,60,150,0.5)",i.fillRect(l*96+30,r-c+10,3,c-12)}}else if(e==="rooftops")for(let l=0;l<10;l+=1){let c=l*56-18+s()*10,h=40+s()*22,f=34+s()*30;i.fillStyle=l%2?"rgba(88,48,36,0.68)":"rgba(66,38,32,0.72)",i.fillRect(c,r-f,h,f+20),i.beginPath(),i.moveTo(c-4,r-f),i.lineTo(c+h*.5,r-f-20),i.lineTo(c+h+4,r-f),i.closePath(),i.fill(),i.fillRect(c+h*.7,r-f-26,7,16);for(let u=0;u<2;u+=1)s()>.3&&(i.fillStyle="rgba(255,224,150,0.85)",i.fillRect(c+8+u*16,r-f+10,6,8))}else if(e==="hills"){for(let l=0;l<2;l+=1){i.fillStyle=l===0?"rgba(52,92,82,0.5)":"rgba(38,78,66,0.72)",i.beginPath(),i.moveTo(-10,r+20);for(let c=-10;c<=t+20;c+=36){let h=r-(l===0?34:22)-Math.sin(c*.018+l)*20-Math.cos(c*.007)*12;i.lineTo(c,h)}i.lineTo(t+20,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(244,240,224,0.75)",i.lineWidth=2;for(let l=0;l<5;l+=1){let c=40+l*104,h=r-44-l%2*14;i.beginPath(),i.moveTo(c,h),i.lineTo(c,h-22),i.moveTo(c,h-22),i.lineTo(c-10,h-40),i.moveTo(c,h-22),i.lineTo(c+11,h-39),i.moveTo(c,h-22),i.lineTo(c-2,h-45),i.stroke()}}else if(e==="canyon")for(let l=0;l<5;l+=1){let c=-20+l*118+s()*26,h=74+s()*44,f=64+s()*44;i.fillStyle="rgba(124,54,30,0.66)",i.beginPath(),i.moveTo(c,r+16),i.lineTo(c+10,r-f),i.lineTo(c+h*.42,r-f-12),i.lineTo(c+h*.6,r-f+6),i.lineTo(c+h,r+16),i.closePath(),i.fill(),i.fillStyle="rgba(214,128,72,0.42)";for(let u=0;u<4;u+=1)i.fillRect(c+12,r-f+16+u*14,h-26,4)}else if(e==="terraces"){for(let l=0;l<4;l+=1){let c=r-l*14;i.fillStyle=l%2?"rgba(88,86,78,0.55)":"rgba(112,108,98,0.5)",i.beginPath(),i.moveTo(-10,r+20),i.lineTo(-10,c-8);for(let h=0;h<=t;h+=64)i.lineTo(h,c-8-(h/64+l)%2*10);i.lineTo(t+10,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(232,226,208,0.5)",i.lineWidth=2;for(let l=0;l<6;l+=1)i.beginPath(),i.moveTo(l*98-10,r-4),i.lineTo(l*98-10,r-46),i.stroke()}else i.fillStyle=a,i.fillRect(0,r-10,t,30);i.restore()}function Ff(i,e,t){return Ys(i,t!=null&&t<1?"skyLow":"sky",function(){return yy(i,e,t)})}function by(i){let e=wi(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Xt(e);return n.colorSpace=ut,n.wrapS=n.wrapT=kn,n.repeat.set(9,9),n.anisotropy=4,n}function My(i){return Ys(i,"ground",function(){return by(i)})}function vy(i,e){let s=wi(256,512),r=s.getContext("2d"),o=Hn(101),a=e||aa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let u=0;u<12;u+=1){let d=u/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,d,256*.875,2)}let c=a==="wet"?700:1500;for(let u=0;u<c;u+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let u=0;u<512;u+=128)r.fillRect(0,u,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let u=0;u<12;u+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let u=0;u<3;u+=1){let d=30+u*78;r.beginPath(),r.moveTo(d,0);for(let g=0;g<=512;g+=64)r.lineTo(d+Math.sin((g+u*40)*.02)*5,g);r.stroke()}for(let u=0;u<10;u+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let u=0;u<22;u+=1){let d=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(d,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(d-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let u=0;u<16;u+=1){let d=o()*256;r.beginPath(),r.ellipse(d,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let u=0;u<9;u+=1){let d=u*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=d+Math.sin((g+u*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="cobble"){r.fillStyle="rgba(24,20,18,0.55)",r.fillRect(0,0,256,512);let u=26,d=22;for(let g=0;g*d<512+d;g+=1)for(let x=-1;x*u<256+u;x+=1){let m=x*u+(g%2?u*.5:0),p=g*d,M=58+Math.floor(o()*34);r.fillStyle="rgb("+(M+12)+","+(M+4)+","+M+")";let y=2+o()*1.6;r.beginPath(),r.roundRect?r.roundRect(m+y,p+y,u-y*2,d-y*2,5):r.rect(m+y,p+y,u-y*2,d-y*2),r.fill(),r.fillStyle="rgba(255,232,196,0.13)",r.fillRect(m+y+3,p+y+2,u-y*2-8,2)}}else if(a==="gravel"){r.fillStyle="rgba(214,208,190,0.12)",r.fillRect(0,0,256,512);for(let u=0;u<1800;u+=1){let d=o()*256,g=o()*512,x=1+o()*2.6;r.fillStyle=o()>.45?"rgba(232,226,208,0.5)":"rgba(36,34,30,0.42)",r.beginPath(),r.arc(d,g,x,0,Math.PI*2),r.fill()}r.fillStyle="rgba(226,220,200,0.22)",r.fillRect(256*.24,0,20,512),r.fillRect(256*.68,0,20,512);for(let u=0;u<10;u+=1)r.fillStyle="rgba(90,86,78,0.16)",r.fillRect(0,o()*512,256,3)}else if(a==="snow"){let u=r.createLinearGradient(0,0,70,0);u.addColorStop(0,"rgba(244,251,255,0.92)"),u.addColorStop(.45,"rgba(228,242,250,0.55)"),u.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=u,r.fillRect(0,0,70,512);let d=r.createLinearGradient(256,0,186,0);d.addColorStop(0,"rgba(244,251,255,0.92)"),d.addColorStop(.45,"rgba(228,242,250,0.55)"),d.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=d,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let u=o()*12+4;r.fillRect(8,h,9,u),r.fillRect(239,h+20,9,u),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let f=new Xt(s);return f.colorSpace=ut,f.wrapS=an,f.wrapT=kn,f.anisotropy=8,f}function Sy(i,e){return Ys(i,"road",function(){return vy(i,e)})}function wy(i,e){let n=wi(256,256),s=n.getContext("2d"),r=Hn(e.length*29+7);if(s.fillStyle=i.shoulder,s.fillRect(0,0,256,256),e==="sidewalk"){s.strokeStyle="rgba(20,24,32,0.35)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",s.fillRect(r()*256,r()*256,3,3)}else if(e==="boardwalk"){s.strokeStyle="rgba(58,34,18,0.42)",s.lineWidth=3;for(let a=0;a<=256;a+=26)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<700;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.12)":"rgba(60,34,16,0.14)",s.fillRect(r()*256,Math.floor(r()*10)*26+3,10+r()*30,2)}else if(e==="gravel")for(let a=0;a<1900;a+=1)s.fillStyle=r()>.45?"rgba(240,236,222,0.5)":"rgba(40,38,34,0.42)",s.beginPath(),s.arc(r()*256,r()*256,1+r()*2.8,0,Math.PI*2),s.fill();else if(e==="steel"||e==="wetdock"||e==="concrete"){s.strokeStyle="rgba(0,0,0,0.3)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<900;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3);if(e==="wetdock")for(let a=0;a<14;a+=1)s.fillStyle="rgba(160,220,255,0.14)",s.beginPath(),s.ellipse(r()*256,r()*256,14+r()*30,6+r()*16,0,0,Math.PI*2),s.fill()}else if(e==="sand"||e==="dirt"){s.strokeStyle="rgba(255,224,170,0.16)",s.lineWidth=3;for(let a=0;a<16;a+=1){let l=a*17+5;s.beginPath();for(let c=0;c<=256;c+=24){let h=l+Math.sin((c+a*31)*.04)*4;c===0?s.moveTo(c,h):s.lineTo(c,h)}s.stroke()}for(let a=0;a<800;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.14)":"rgba(70,40,20,0.14)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3)}else if(e==="snow"){for(let a=0;a<24;a+=1)s.fillStyle="rgba(255,255,255,0.38)",s.beginPath(),s.ellipse(r()*256,r()*256,24+r()*44,8+r()*16,0,0,Math.PI*2),s.fill();for(let a=0;a<500;a+=1)s.fillStyle="rgba(150,185,215,0.25)",s.fillRect(r()*256,r()*256,2+r()*3,2)}else if(e==="cobble"){s.strokeStyle="rgba(40,28,18,0.4)",s.lineWidth=2;for(let a=0;a<=256;a+=24){s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let l=a/24%2?12:0;l<=256;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+24),s.stroke()}for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,232,190,0.12)":"rgba(50,32,18,0.12)",s.fillRect(r()*256,r()*256,4+r()*5,3)}else if(e==="grass")for(let a=0;a<2200;a+=1){s.strokeStyle=r()>.5?"rgba(220,244,170,0.28)":"rgba(30,74,34,0.3)",s.lineWidth=1.4;let l=r()*256,c=r()*256;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(r()-.5)*4,c-4-r()*6),s.stroke()}let o=new Xt(n);return o.colorSpace=ut,o.wrapS=kn,o.wrapT=kn,o.anisotropy=4,o}function Ty(i,e){return Ys(i,"shoulder",function(){return wy(i,e)})}function Ay(i,e){let t=wi(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Xt(t);return s.colorSpace=ut,s.wrapS=an,s.wrapT=kn,s.anisotropy=8,s}function Ey(i,e){return Ys(i,"kerb",function(){return Ay(i,e)})}function Of(){if(ha)return ha;let i=wi(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Xt(i);return n.colorSpace=ut,n.wrapS=an,n.wrapT=kn,ha=vc(n),ha}function Ry(i){let e=wi(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Xt(e);return n.colorSpace=ut,n}function Sc(i){return Ys(i,"window",function(){return Ry(i)})}function qs(){if(ca)return ca;let i=wi(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Xt(i);return n.colorSpace=ut,ca=vc(n),ca}function Ur(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let f=0;f<r;f+=1){let u=i[f],d=u.tz,g=-u.tx;o[f*6]=u.x+d*(c+e),o[f*6+1]=t,o[f*6+2]=u.z+g*(c+e),o[f*6+3]=u.x+d*(c-e),o[f*6+4]=t,o[f*6+5]=u.z+g*(c-e);let x=u.s/n;a[f*4]=0,a[f*4+1]=x,a[f*4+2]=1,a[f*4+3]=x}for(let f=0;f<r;f+=1){let u=(f+1)%r,d=f*2,g=f*2+1,x=u*2,m=u*2+1;l.push(d,g,x,g,m,x)}let h=new mt;return h.setAttribute("position",new st(o,3)),h.setAttribute("uv",new st(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Et(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function qi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Fr=null,fa=null,bc=null,_c=4;function Cy(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<_c;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/xy+.5)*_c)%_c;n[a].push(s)}return n.filter(function(s){return s.length>0})}function we(i,e,t,n,s,r){return n.length?Bf(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Mc(i,e,t,n,s,r,o){return n.length?Bf(i,e,t,n,s,s,r,o):null}function Bf(i,e,t,n,s,r,o,a){let l=Cy(n,bc),c=null;for(let h=0;h<l.length;h+=1){let f=l[h],u=a&&Fr?Gs(f.length):f.map(function(m,p){return p}),d=u.map(function(m){return n[f[m]]}),g=new Sn(e,t,d.length),x=new At;for(let m=0;m<d.length;m+=1){let p=d[m];x.position.set(p.x,p.y||0,p.z),x.rotation.set(p.rx||0,p.ry||0,p.rz||0);let M=p.scale||1;x.scale.set(p.sx||M,p.sy||M,p.sz||M),x.updateMatrix(),g.setMatrixAt(m,x.matrix);let y=r[f[u[m]]];y&&g.setColorAt(m,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),fa&&fa.push(g),a&&Fr&&Fr.push({mesh:g,total:d.length,key:a}),c||(c=g)}return c}function Zi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new mt;o.setAttribute("position",new st(r,3));let a=new ks({map:qs(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ft,depthWrite:!1,sizeAttenuation:!0}),l=new wr(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function Py(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],m=g%2===0?-1:1,p=Et(x,m,s+1.25),M={x:p.x,y:2.8+g%3*.8,z:p.z,ry:p.ry};(g%2===0?l:c).push(M)}let h=new Ge(.12,.32,2.4),f=new de({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),u=new de({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),d=i.children.length;we(i,h,f,l,!1),we(i,h,u,c,!1);for(let g=d;g<i.children.length;g+=1)i.children[g].userData.lux=!0;Zi(i,l.concat(c),n.secondary,2.4,.38)}function Iy(i,e,t){let n=new It,s=i.width/2,r=!!e.wet||aa(i)==="wet",o=aa(i),a=t||ra(e),l=Dr(e),c=new Ye(Ur(i.samples,s+2.4,.012,7),new de({color:16777215,roughness:r||l.shoulder==="wetdock"?.38:.98,metalness:r||l.shoulder==="steel"||l.shoulder==="wetdock"?.3:.02,side:Ut,map:Ty(e,l.shoulder)}));c.receiveShadow=!0,n.add(c);let h=new Ye(Ur(i.samples,s,.03,5.5),new de({map:Sy(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:Ut}));h.receiveShadow=!0,n.add(h);let f=new de({map:Ey(e,a),roughness:.5,metalness:.05,side:Ut});for(let u=-1;u<=1;u+=2){let d=new Ye(Ur(i.samples,.28,.046,1.8,u*(s-.3)),f);n.add(d)}if(r){let u=new Ye(Ur(i.samples,s*.96,.04,8),new ft({map:Of(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}));u.userData.lux=!0,n.add(u);let d=new ft({map:qs(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ft,depthWrite:!1,side:Ut}),g=new Ot(1,1);g.rotateX(-Math.PI/2);let x=i.samples.length,m=[];for(let M=0;M<14;M+=1){let y=i.samples[Math.floor(M/14*x)],b=y.tz,R=-y.tx,A=(M%2===0?1:-1)*(s*.35+M*7%3*.8);m.push({x:y.x+b*A,y:.052,z:y.z+R*A,ry:y.heading,sx:2.4+M%3,sz:5+M%4})}let p=n.children.length;we(n,g,d,m,!1,"keep");for(let M=p;M<n.children.length;M+=1)n.children[M].userData.lux=!0}else{let u=new Ye(Ur(i.samples,s*.92,.041,7),new ft({map:Of(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ft,depthWrite:!1}));u.userData.lux=!0,n.add(u)}return n}function pn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],f=Et(h,l,t);(l<0?o:a).push(Object.assign(f,{k:c}))}return{left:o,right:a,count:r}}function Ly(i,e,t){let n=i.width/2,s=pn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(_=>{_.k%4===0?o.push({x:_.x,y:.4,z:_.z,ry:_.ry}):r.push({x:_.x,y:.4,z:_.z,ry:_.ry})});let a=new Ge(.55,.8,3.2);we(t,a,new de({color:3422786,roughness:.9}),r,!0,"keep"),we(t,a,new de({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new Ge(.22,7.2,.22),c=new Ge(1.5,.26,.6),h=new de({color:2764598,roughness:.8}),f=new de({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),u=new Ot(1,1);u.rotateX(-Math.PI/2);let d=new ft({map:qs(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ft,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],m=[],p=[];for(let _=0;_<g;_+=1){let E=_%2===0?-1:1,L=i.samples[Math.floor(_/g*i.samples.length)],V=Et(L,E,n+2.3);x.push({x:V.x,y:3.6,z:V.z,ry:V.ry}),m.push({x:V.x,y:7.35,z:V.z,ry:V.ry}),p.push({x:V.x,y:.05,z:V.z,ry:0,scale:15})}we(t,l,h,x,!1,"lampKeep"),we(t,c,f,m,!1,"lampKeep"),we(t,u,d,p,!1,"lampKeep"),Zi(t,m.map(_=>({x:_.x,y:_.y-.2,z:_.z})),e.windowColor,3.4,.6);let M=Sc(e),y=new de({color:790551,roughness:.95}),b=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],R=b.map(_=>new de({color:_,roughness:.85,emissive:16777215,emissiveMap:M,emissiveIntensity:1.25})),w=b.map(()=>[]),A=[],D=Math.max(14,Math.round(i.length/17));for(let _=0;_<D;_+=1){let E=i.samples[Math.floor(_/D*i.samples.length)],L=qi(i,E),V=n+14+_*7%12,I=8+_*5%6,O=8+_*3%5,z=10+_*13%19,Z=E.x+L.x*V,Y=E.z+L.z*V,J=E.heading+(_%3-1)*.14;w[_%b.length].push({x:Z,y:z/2,z:Y,ry:J,sx:I,sy:z,sz:O}),A.push({x:Z,y:z+.16,z:Y,ry:J,sx:I+.5,sy:.32,sz:O+.5})}let v=new Ge(1,1,1);for(let _=0;_<w.length;_+=1)we(t,v,R[_],w[_],!1,"keep");we(t,v,y,A,!1,"keep")}function Dy(i,e,t){let n=i.width/2,s=pn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(b=>{b.k%2===0?r.push({x:b.x,y:.35,z:b.z,ry:b.ry}):o.push({x:b.x,y:.35,z:b.z,ry:b.ry})});let a=new Ge(.35,.7,2.6);we(t,a,new de({color:15789540,roughness:.65}),r,!0,"keep"),we(t,a,new de({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let b=0;b<c;b+=1){let R=b%2===0?-1:1,w=i.samples[Math.floor(b/c*i.samples.length)],A=Et(w,R,n+6+b*11%16),D=1.2+b*7%18/10;l.push({x:A.x,y:D*.35,z:A.z,ry:b*1.7,scale:D})}we(t,new On(1,0),new de({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),f=[],u=[];for(let b=0;b<h;b+=1){let R=b%2===0?-1:1,w=i.samples[Math.floor(b/h*i.samples.length)],A=Et(w,R,n+4+b*7%10),D=.8+b*5%7/10;f.push({x:A.x,y:2.3*D,z:A.z,ry:b*.7,rz:(b%5-2)*.04,scale:D}),u.push({x:A.x+(b%3-1)*.2,y:5.1*D,z:A.z,ry:b*.9,scale:D})}we(t,new yt(.16,.28,4.8,6),new de({color:7031344,roughness:.95}),f,!1,"keep");let d=new de({color:3111492,roughness:.9});we(t,new zt(1.7,1.2,6),d,u,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],m=[];for(let b=0;b<g;b+=1){let R=b%2===0?-1:1,w=i.samples[Math.floor(b/g*i.samples.length)],A=Et(w,R,n+2.2);x.push({x:A.x,y:3.3,z:A.z,ry:A.ry}),m.push({x:A.x,y:6.75,z:A.z,ry:A.ry})}we(t,new yt(.1,.14,6.6,6),new de({color:4931640,roughness:.7}),x,!1,"lampKeep"),we(t,new Ge(1.1,.24,.5),new de({color:16769704,emissive:16766346,emissiveIntensity:1.8}),m,!1,"lampKeep");let p=i.bounds,M=Math.max(p.maxX-p.minX,p.maxZ-p.minZ),y=[];for(let b=0;b<7;b+=1){let R=b/7*Math.PI*2+.35,w=M*.72+60+b%3*24;y.push({x:p.cx+Math.sin(R)*w,y:6+b%3*3,z:p.cz+Math.cos(R)*w,ry:b*.7,sx:1.6+b%3*.5,sy:.5+b%2*.25,sz:1.3+(b+1)%3*.4})}we(t,new zt(34,26,7),new de({color:3103836,roughness:1}),y,!1)}function Ny(i,e,t){let n=i.width/2,s=pn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),we(t,new Ge(.2,1.3,.2),new de({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new zt(1.15,4.6,6),a=new de({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=Gs(l),h=[],f=[],u=[new Be("#1f4a36"),new Be("#2a5d42"),new Be("#1b4030")];for(let y=0;y<c.length;y+=1){let b=c[y],R=b%2===0?-1:1,w=i.samples[Math.floor(b/l*i.samples.length)],A=Et(w,R,n+4.5+b*13%20),D=.75+b*7%10/10;h.push({x:A.x,y:2.2*D,z:A.z,ry:b*.9,scale:D}),f.push(u[b%u.length])}h.length&&Mc(t,o,a,h,f,!1,"keep");let d=[];for(let y=0;y<28;y+=1){let b=y%2===0?1:-1,R=i.samples[Math.floor(y/28*i.samples.length)],w=Et(R,b,n+5+y*17%18),A=.8+y*5%14/10;d.push({x:w.x,y:A*.3,z:w.z,ry:y*1.3,scale:A})}we(t,new On(1,0),new de({color:7766667,roughness:1}),d,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],m=[];for(let y=0;y<g;y+=1){let b=y%2===0?-1:1,R=i.samples[Math.floor(y/g*i.samples.length)],w=Et(R,b,n+2.1);x.push({x:w.x,y:2.9,z:w.z,ry:w.ry}),m.push({x:w.x,y:5.85,z:w.z,ry:w.ry})}we(t,new yt(.1,.14,5.8,6),new de({color:4936796,roughness:.7}),x,!1,"lampKeep"),we(t,new Ge(.8,.26,.5),new de({color:16774358,emissive:16769704,emissiveIntensity:2}),m,!1,"lampKeep");let p=new zt(52,70,6),M=[];for(let y=0;y<9;y+=1){let b=y/9*Math.PI*2+.3,R=190+y%3*28,w=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(b)*R,y:30*w,z:i.bounds.cz+Math.cos(b)*R,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}we(t,p,new de({color:10467273,roughness:1}),M,!1)}function zf(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new Ge(2.5,2.6,6.2);a.translate(0,1.3,0);let l=pn(i,10,n+.9),c=l.left.concat(l.right).map(L=>({x:L.x,y:.45,z:L.z,ry:L.ry}));we(t,new Ge(.5,.9,2.6),new de({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),f=Math.max(14,Math.round(i.length/12));for(let L=-1;L<=1;L+=2)for(let V=0;V<f;V+=1){let I=r[Math.floor(V/f*o)],O=Et(I,L,n+3.4),z=h[(V+(L>0?2:0))%h.length];z.push({x:O.x,y:0,z:O.z,ry:O.ry+(V%2*.18-.09)}),V%4===1&&z.push({x:O.x,y:2.6,z:O.z,ry:O.ry+.12})}for(let L=0;L<s.length;L+=1)h[L].length&&we(t,a,new de({color:s[L],roughness:.75,metalness:.2}),h[L],!0,"keep");let u=e.buildingColors||["#2a3138","#343c44","#222930"],d=new Ge(1,1,1),g=new de({color:1317150,roughness:.9}),x=u.map(()=>[]),m=[],p=Math.max(6,Math.round(i.length/55));for(let L=0;L<p;L+=1){let V=r[Math.floor((L+.4)/p*o)],I=qi(i,V),O=n+20+L*7%9,z=12+L%3*3,Z=8+L%2*3,Y=5+L%3*2,J=V.x+I.x*O,q=V.z+I.z*O,W=V.heading+(L%3-1)*.1;x[L%u.length].push({x:J,y:Y/2,z:q,ry:W,sx:z,sy:Y,sz:Z}),m.push({x:J,y:Y+.22,z:q,ry:W,sx:z+.5,sy:.44,sz:Z+.5})}for(let L=0;L<x.length;L+=1)we(t,d,new de({color:u[L],roughness:.85,metalness:.15}),x[L],!1,"keep");we(t,d,g,m,!1,"keep");let M=new de({color:2763565,roughness:.85}),y=new de({color:16765578,emissive:16757575,emissiveIntensity:2.2}),b=new Ge(.24,8,.24),R=new Ge(1.4,.28,.7),w=new Ot(1,1);w.rotateX(-Math.PI/2);let A=new ft({map:qs(),color:16757575,transparent:!0,opacity:.18,blending:Ft,depthWrite:!1}),D=[],v=[],_=[],E=Math.max(5,Math.round(i.length/62));for(let L=0;L<E;L+=1){let V=L%2===0?-1:1,I=r[Math.floor(L/E*o)],O=Et(I,V,n+2.2);D.push({x:O.x,y:4,z:O.z,ry:O.ry}),v.push({x:O.x,y:8.15,z:O.z,ry:O.ry}),_.push({x:O.x,y:.05,z:O.z,ry:0,scale:15})}we(t,b,M,D,!1,"lampKeep"),we(t,R,y,v,!1,"lampKeep"),we(t,w,A,_,!1,"lampKeep"),Zi(t,v.map(L=>({x:L.x,y:L.y-.15,z:L.z})),"#ffb347",3.2,.55)}function ky(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,l=n.maxZ+s,c=t.height||26,h=t.count||320,f=new Float32Array(h*3);for(let x=0;x<h;x+=1)f[x*3]=r+Math.random()*(o-r),f[x*3+1]=Math.random()*c,f[x*3+2]=a+Math.random()*(l-a);let u=new mt;u.setAttribute("position",new st(f,3));let d=new ks({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new wr(u,d);u.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:l,height:c,speed:t.speed,driftX:t.driftX||0}}function Uy(i,e,t){let n=i.width/2,s=pn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(D=>{r.push({x:D.x,y:.55,z:D.z,ry:D.ry}),D.k%3===0&&o.push({x:D.x,y:1.12,z:D.z,ry:D.ry})}),we(t,new Ge(.28,1.1,2.8),new de({color:7031350,roughness:.9}),r,!0,"keep"),we(t,new Ge(.3,.16,.5),new de({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new yt(.3,.38,3.6,6),l=new yt(.16,.18,1.5,6),c=new de({color:4156228,roughness:.9}),h=[],f=[],u=Math.max(18,Math.round(i.length/14));for(let D=0;D<u;D+=1){let v=D%2===0?-1:1,_=i.samples[Math.floor(D/u*i.samples.length)],E=Et(_,v,n+4+D*11%18),L=.8+D*7%10/10;h.push({x:E.x,y:1.8*L,z:E.z,ry:D*1.1,scale:L}),f.push({x:E.x+v*.42*L,y:2.3*L,z:E.z,ry:0,scale:L}),D%3===0&&f.push({x:E.x-v*.38*L,y:2.7*L,z:E.z+.2,ry:0,scale:L})}we(t,a,c,h,!0,"keep"),we(t,l,c,f,!0,"keep");let d=[],g=Math.max(20,Math.round(i.length/11));for(let D=0;D<g;D+=1){let v=D%2===0?1:-1,_=i.samples[Math.floor(D/g*i.samples.length)],E=Et(_,v,n+7+D*17%22),L=1.1+D*5%16/10;d.push({x:E.x,y:L*.4,z:E.z,ry:D*1.4,scale:L})}we(t,new On(1,0),new de({color:11034426,roughness:1}),d,!0,"keep");let x=new de({color:9063480,roughness:1}),m=new yt(18,26,34,7),p=[];for(let D=0;D<7;D+=1){let v=D/7*Math.PI*2+.4,_=190+D%3*30,E=.6+D%3*.25;p.push({x:i.bounds.cx+Math.sin(v)*_,y:16*E,z:i.bounds.cz+Math.cos(v)*_,ry:0,sx:.8+D%2*.4,sy:E,sz:.8+(D+1)%2*.4})}we(t,m,x,p,!1);let M=new de({color:3813163,roughness:.8}),y=new de({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),b=Math.max(4,Math.round(i.length/110)),R=[],w=[];for(let D=0;D<b;D+=1){let v=i.samples[Math.floor((D+.5)/b*i.samples.length)],_=Et(v,D%2===0?-1:1,n+3.2);R.push({x:_.x,y:2.7,z:_.z,ry:_.ry}),w.push({x:_.x,y:5.1,z:_.z,ry:_.ry})}we(t,new Ge(.22,5.4,.22),M,R,!1,"keep"),we(t,new Ge(3.2,1.3,.14),y,w,!1,"keep");let A=new Ye(new Us(24,24),new ft({color:16761466,fog:!1}));A.position.set(i.bounds.cx-130,42,i.bounds.cz-150),A.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(A)}function Fy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=pn(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(U=>{U.k%3===0?c.push({x:U.x,y:.45,z:U.z,ry:U.ry}):l.push({x:U.x,y:.45,z:U.z,ry:U.ry})});let h=new Ge(.4,.9,2.4);we(t,h,new de({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),we(t,h,new de({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let f=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],u=new Ge(2.5,2.6,6.2);u.translate(0,1.3,0);let d=f.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let U=-1;U<=1;U+=2)for(let ae=0;ae<g;ae+=1){let _e=s[Math.floor(ae/g*r)],se=Et(_e,U,n+3.6),be=d[(ae+(U>0?2:0))%d.length];be.push({x:se.x,y:0,z:se.z,ry:se.ry+(ae%2*.16-.08)}),ae%5===2&&be.push({x:se.x,y:2.6,z:se.z,ry:se.ry+.1})}for(let U=0;U<f.length;U+=1)d[U].length&&we(t,u,new de({color:f[U],roughness:.45,metalness:.35}),d[U],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],m=new Ge(1,1,1),p=new de({color:1120801,roughness:.9}),M=x.map(()=>[]),y=[],b=Math.max(6,Math.round(i.length/55));for(let U=0;U<b;U+=1){let ae=s[Math.floor((U+.4)/b*r)],_e=qi(i,ae),se=n+20+U*7%9,be=12+U%3*3,Ne=8+U%2*3,Le=5+U%3*2,Ze=ae.x+_e.x*se,N=ae.z+_e.z*se,he=ae.heading+(U%3-1)*.1;M[U%x.length].push({x:Ze,y:Le/2,z:N,ry:he,sx:be,sy:Le,sz:Ne}),y.push({x:Ze,y:Le+.24,z:N,ry:he,sx:be+.6,sy:.48,sz:Ne+.6})}for(let U=0;U<M.length;U+=1)we(t,m,new de({color:x[U],roughness:.75,metalness:.15}),M[U],!1,"keep");we(t,m,p,y,!1,"keep");let R=i.bounds,w=new de({color:531240,roughness:.12,metalness:.78}),A=new Ot(160,Math.max(220,R.maxZ-R.minZ+220));A.rotateX(-Math.PI/2),[-1,1].forEach(U=>{let ae=new Ye(A,w);ae.position.set(U<0?R.minX-84:R.maxX+84,.008,R.cz),t.add(ae)});let D=new Ot(1,1);D.rotateX(-Math.PI/2);let v=new ft({color:o,transparent:!0,opacity:.3,blending:Ft,depthWrite:!1}),_=[];for(let U=0;U<16;U+=1){let ae=U%2===0?-1:1,_e=R.minZ+U*37%Math.max(1,R.maxZ-R.minZ),se=ae<0?R.minX-84+(U%5*18-36):R.maxX+84+(U%5*18-36);_.push({x:se,y:.02,z:_e,ry:0,sx:2.2,sz:26})}we(t,D,v,_,!1,"keep");let E=new Ge(.24,8.4,.24),L=new Ge(1.5,.28,.72),V=new de({color:2765627,roughness:.7,metalness:.4}),I=new de({color:o,emissive:o,emissiveIntensity:2.6}),O=qs(),z=new Ot(1,1);z.rotateX(-Math.PI/2);let Z=new ft({map:O,color:o,transparent:!0,opacity:.26,blending:Ft,depthWrite:!1}),Y=new ft({map:O,color:o,transparent:!0,opacity:.35,blending:Ft,depthWrite:!1}),J=Math.max(6,Math.round(i.length/40)),q=[],W=[],ee=[],K=[];for(let U=0;U<J;U+=1){let ae=U%2===0?-1:1,_e=s[Math.floor(U/J*r)],se=Et(_e,ae,n+2.3);q.push({x:se.x,y:4.2,z:se.z,ry:se.ry}),W.push({x:se.x,y:8.55,z:se.z,ry:se.ry}),ee.push({x:se.x,y:.06,z:se.z,ry:0,scale:16}),K.push({x:_e.x,y:.062,z:_e.z,ry:_e.heading,sx:2.6,sz:16})}we(t,E,V,q,!1,"lampKeep"),we(t,L,I,W,!1,"lampKeep"),we(t,z,Z,ee,!1,"lampKeep"),we(t,z,Y,K,!1,"lampKeep"),Zi(t,W.map(U=>({x:U.x,y:U.y-.2,z:U.z})),o,3.6,.65)}function Oy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=pn(i,8,n+1.5);a.left.concat(a.right).forEach((y,b)=>{let R=1.4+b*7%10/10;o.push({x:y.x,y:.35*R,z:y.z,ry:b*1.1,scale:R})}),we(t,new $o(1,1),new de({color:15397624,roughness:.95}),o,!0,"keep");let l=pn(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));we(t,new Ge(.16,3,.16),new de({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),f=Gs(h),u=[],d=[],g=[],x=[new Be("#1c4034"),new Be("#245244"),new Be("#18362c")];for(let y=0;y<f.length;y+=1){let b=f[y],R=b%2===0?-1:1,w=s[Math.floor(b/h*r)],A=Et(w,R,n+5+b*13%22),D=.75+b*7%10/10;u.push({x:A.x,y:2.3*D,z:A.z,ry:b*.9,scale:D}),d.push({x:A.x,y:3.7*D,z:A.z,ry:b*.9,scale:D}),g.push(x[b%x.length])}if(u.length){let y=new zt(1.15,4.8,7),b=new de({color:16777215,roughness:.95}),R=new zt(.78,2.4,7),w=new de({color:15923452,roughness:.9});Mc(t,y,b,u,g,!1,"keep"),Mc(t,R,w,d,d.map(function(){return null}),!1,"keep")}let m=[];for(let y=0;y<26;y+=1){let b=y%2===0?1:-1,R=s[Math.floor(y/26*r)],w=Et(R,b,n+6+y*17%20),A=.8+y*5%14/10;m.push({x:w.x,y:A*.3,z:w.z,ry:y*1.3,scale:A})}we(t,new On(1,0),new de({color:10465987,roughness:1}),m,!0,"keep");let p=new zt(50,76,6),M=[];for(let y=0;y<8;y+=1){let b=y/8*Math.PI*2+.2,R=190+y%3*26,w=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(b)*R,y:32*w,z:i.bounds.cz+Math.cos(b)*R,ry:0,sx:.8+y%2*.4,sy:w,sz:.8+(y+1)%2*.4})}we(t,p,new de({color:15003382,roughness:1}),M,!1)}function zy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=pn(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(W=>{l.push({x:W.x,y:.55,z:W.z,ry:W.ry}),W.k%3===0&&c.push({x:W.x,y:.15,z:W.z,ry:W.ry})}),we(t,new Ge(.3,.55,2.2),new de({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),we(t,new Ge(.3,.18,.6),new de({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new Ge(.24,9,.24),f=new Ge(1.8,.28,.7),u=new de({color:2830908,roughness:.7,metalness:.4}),d=new de({color:o,emissive:o,emissiveIntensity:2.8}),g=qs(),x=new Ot(1,1);x.rotateX(-Math.PI/2);let m=new ft({map:g,color:o,transparent:!0,opacity:.2,blending:Ft,depthWrite:!1}),p=Math.max(8,Math.round(i.length/38)),M=[],y=[],b=[];for(let W=0;W<p;W+=1){let ee=W%2===0?-1:1,K=s[Math.floor(W/p*r)],U=Et(K,ee,n+2.4);M.push({x:U.x,y:4.5,z:U.z,ry:U.ry}),y.push({x:U.x,y:9.15,z:U.z,ry:U.ry}),b.push({x:U.x,y:.055,z:U.z,ry:0,scale:19})}we(t,h,u,M,!1,"lampKeep"),we(t,f,d,y,!1,"lampKeep"),we(t,x,m,b,!1,"lampKeep"),Zi(t,y.map(W=>({x:W.x,y:W.y-.2,z:W.z})),o,3.8,.65);let R=new de({color:4871523,roughness:.55,metalness:.5}),w=new de({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),A=new de({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),D=Math.max(3,Math.round(i.length/170)),v=[],_=[],E=[],L=[];for(let W=0;W<D;W+=1){let ee=s[Math.floor((W+.5)/D*r)],K=Math.sin(ee.heading),U=Math.cos(ee.heading),ae=Math.cos(ee.heading),_e=-Math.sin(ee.heading);[-1,1].forEach(se=>{v.push({x:ee.x+ae*se*(n+1.2),y:4.1,z:ee.z+_e*se*(n+1.2),ry:ee.heading})}),_.push({x:ee.x,y:8,z:ee.z,ry:ee.heading}),E.push({x:ee.x,y:6.4,z:ee.z,ry:ee.heading}),L.push({x:ee.x+K*.02,y:5.55,z:ee.z+U*.02,ry:ee.heading})}we(t,new Ge(.45,8.2,.45),R,v,!1,"keep"),we(t,new Ge(i.width+3.2,.7,.7),R,_,!1,"keep"),we(t,new Ge(6.2,2.1,.18),w,E,!1,"keep"),we(t,new Ge(5.4,.16,.22),A,L,!1,"keep");let V=Sc(e),I=new de({color:527122,roughness:.95}),O=e.buildingColors||["#101626","#151b2a","#0b101d"],z=O.map(W=>new de({color:W,roughness:.85,emissive:16777215,emissiveMap:V,emissiveIntensity:1.35})),Z=new Ge(1,1,1),Y=O.map(()=>[]),J=[],q=Math.max(18,Math.round(i.length/19));for(let W=0;W<q;W+=1){let ee=s[Math.floor(W/q*r)],K=qi(i,ee),U=n+22+W*11%18,ae=9+W*5%7,_e=9+W*3%6,se=16+W*13%28,be=ee.x+K.x*U,Ne=ee.z+K.z*U,Le=ee.heading+(W%3-1)*.12;Y[W%O.length].push({x:be,y:se/2,z:Ne,ry:Le,sx:ae,sy:se,sz:_e}),J.push({x:be,y:se+.2,z:Ne,ry:Le,sx:ae+.6,sy:.4,sz:_e+.6})}for(let W=0;W<Y.length;W+=1)we(t,Z,z[W],Y[W],!1,"keep");we(t,Z,I,J,!1,"keep")}function By(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=pn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));we(t,new Ge(.55,.76,1.8),new de({color:10127984,roughness:.95}),a,!0,"keep");let l=Sc(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new de({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),f=c.map(()=>[]),u=[],d=Math.max(14,Math.round(i.length/12)),g=new Ge(1,1,1);for(let v=0;v<d;v+=1){let _=s[Math.floor(v/d*r)],E=qi(i,_),L=n+9+v*5%7,V=7+v*5%5,I=7+v*3%4,O=8+v*11%13,z=_.x+E.x*L,Z=_.z+E.z*L,Y=_.heading+(v%3-1)*.08;f[v%c.length].push({x:z,y:O/2,z:Z,ry:Y,sx:V,sy:O,sz:I}),u.push({x:z,y:O+.15+O*.14,z:Z,ry:Y+Math.PI/4,sx:V*.78,sy:O*.32,sz:I*.78})}for(let v=0;v<f.length;v+=1)we(t,g,h[v],f[v],!1,"keep");we(t,new zt(1,1,4),new de({color:7028528,roughness:.95}),u,!1,"keep");let x=[],m=[],p=Math.max(8,Math.round(i.length/26));for(let v=0;v<p;v+=1){let _=v%2===0?-1:1,E=s[Math.floor(v/p*r)],L=Et(E,_,n+5.2+v%3*1.1),V=2.4+v%3*.5;x.push({x:L.x,y:V*.42,z:L.z,ry:0,sx:1,sy:V*.85,sz:1}),m.push({x:L.x,y:V+1,z:L.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}we(t,new yt(.18,.26,1,5),new de({color:5980464,roughness:.95}),x,!1,"keep"),we(t,new zt(1,1,6),new de({color:5208634,roughness:.95}),m,!1,"keep");let M=new Ge(.18,4.8,.18),y=new Ge(1,.24,.5),b=new de({color:3090982,roughness:.8}),R=new de({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),w=Math.max(6,Math.round(i.length/46)),A=[],D=[];for(let v=0;v<w;v+=1){let _=v%2===0?-1:1,E=s[Math.floor(v/w*r)],L=Et(E,_,n+2.1);A.push({x:L.x,y:2.4,z:L.z,ry:L.ry}),D.push({x:L.x,y:4.85,z:L.z,ry:L.ry})}we(t,M,b,A,!1,"lampKeep"),we(t,y,R,D,!1,"lampKeep"),Zi(t,D.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function Hy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=pn(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(E=>{a.push({x:E.x,y:.55,z:E.z,ry:E.ry}),E.k%2===0&&l.push({x:E.x,y:.72,z:E.z,ry:E.ry})}),we(t,new Ge(.2,1.1,.2),new de({color:8018490,roughness:.95}),a,!0,"keep"),we(t,new Ge(.14,.18,3.6),new de({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],f=Math.max(14,Math.round(i.length/21));for(let E=0;E<f;E+=1){let L=E%2===0?-1:1,V=s[Math.floor(E/f*r)],I=Et(V,L,n+8+E*7%16),O=3.2+E%4*.8;c.push({x:I.x,y:O*.4,z:I.z,ry:0,sx:1,sy:O*.8,sz:1}),h.push({x:I.x,y:O+1.7,z:I.z,ry:E*.6,sx:2.7,sy:4.6,sz:2.7})}we(t,new yt(.24,.34,1,5),new de({color:5915184,roughness:.95}),c,!1,"keep"),we(t,new zt(1,1,6),new de({color:4157496,roughness:.95}),h,!1,"keep");let u=new zt(1,1,7),d=[];for(let E=0;E<12;E+=1){let L=E/12*Math.PI*2+.2,V=245+E%3*34;d.push({x:i.bounds.cx+Math.sin(L)*V,y:0,z:i.bounds.cz+Math.cos(L)*V,ry:0,sx:70+E%4*18,sy:24+E%5*9,sz:70+(E+1)%4*18})}we(t,u,new de({color:7182946,roughness:1}),d,!1);let g=[],x=[],m=7;for(let E=0;E<m;E+=1){let L=s[Math.floor((E+.5)/m*r)],V=qi(i,L),I=n+26+E*11%22,O=6+E%3*2,z=8+E%2*3,Z=4.2+E%3,Y=L.x+V.x*I,J=L.z+V.z*I;g.push({x:Y,y:Z/2,z:J,ry:L.heading,sx:O,sy:Z,sz:z}),x.push({x:Y,y:Z+1.2,z:J,ry:L.heading+Math.PI/4,sx:O*.78,sy:2.4,sz:z*.78})}we(t,new Ge(1,1,1),new de({color:10701370,roughness:.95}),g,!1,"keep"),we(t,new zt(1,1,4),new de({color:4865332,roughness:.95}),x,!1,"keep");let p=i.bounds,M=Math.max(p.maxX-p.minX,p.maxZ-p.minZ),y=[],b=[],R=[];for(let E=0;E<8;E+=1){let L=E/8*Math.PI*2+.2,V=M*.7+55+E%3*20,I=p.cx+Math.sin(L)*V,O=p.cz+Math.cos(L)*V,z=30+E%3*6;y.push({x:I,y:z/2,z:O,ry:0,sx:1,sy:z,sz:1}),b.push({x:I,y:z+.6,z:O,ry:0}),R.push({x:I,y:z+.6,z:O,ry:L*2.3,scale:1})}we(t,new yt(.7,1.3,1,6),new de({color:15262936,roughness:.7}),y,!1),we(t,new Ge(.5,.5,.5),new de({color:14210248,roughness:.6}),b,!1);let w=new Ge(18,.5,.9),A=new de({color:15921126,roughness:.6}),D=new Sn(w,A,R.length*3),v=new At,_=0;for(let E=0;E<R.length;E+=1){let L=R[E];for(let V=0;V<3;V+=1)v.position.set(L.x,L.y,L.z),v.rotation.set(0,L.ry,V/3*Math.PI),v.scale.set(1,1,1),v.translateX(8.4),v.updateMatrix(),D.setMatrixAt(_,v.matrix),_+=1}D.instanceMatrix.needsUpdate=!0,D.computeBoundingSphere(),D.receiveShadow=!0,t.add(D)}function Gy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=pn(i,10,n+1),a=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.65,z:d.z,ry:d.ry})}),we(t,new Ge(.3,1.3,.3),new de({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let d=0;d<c;d+=1){let g=d%2===0?-1:1,x=s[Math.floor(d/c*r)],m=Et(x,g,n+7+d*7%14),p=1.2+d%4*.55;l.push({x:m.x,y:p*.7,z:m.z,ry:d*.7,sx:p,sy:p*1.1,sz:p*.9})}we(t,new On(1,0),new de({color:11033654,roughness:1}),l,!1,"keep");let h=[],f=Math.max(14,Math.round(i.length/26));for(let d=0;d<f;d+=1){let g=d%2===0?1:-1,x=s[Math.floor((d+.5)/f*r)],m=Et(x,g,n+4+d*5%9);h.push({x:m.x,y:.55,z:m.z,ry:d*.9,sx:1.3,sy:1,sz:1.3})}we(t,new On(1,0),new de({color:7305794,roughness:1}),h,!1);let u=[];for(let d=0;d<12;d+=1){let g=d/12*Math.PI*2+.35,x=225+d%3*32;u.push({x:i.bounds.cx+Math.sin(g)*x,y:16+d%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:d*.5,sx:36+d%4*12,sy:38+d%5*10,sz:32+(d+1)%4*10})}we(t,new yt(.8,1,1,6),new de({color:10245684,roughness:1}),u,!1)}function Vy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=pn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),we(t,new Ge(.7,.9,2.4),new de({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let m=x%2===0?-1:1,p=s[Math.floor(x/c*r)],M=Et(p,m,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:M.x,y:y*.55,z:M.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}we(t,new On(1,0),new de({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let m=x/10*Math.PI*2+.15,p=58+x%3*22,M=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(m)*p,y:M*.32,z:i.bounds.cz+Math.cos(m)*p,ry:x,sx:M,sy:M*.65,sz:M})}we(t,new zt(1,1,7),new de({color:9407360,roughness:1}),h,!1);let f=[];for(let x=0;x<12;x+=1){let m=x/12*Math.PI*2+.4,p=230+x%3*34;f.push({x:i.bounds.cx+Math.sin(m)*p,y:12+x%3*5,z:i.bounds.cz+Math.cos(m)*p,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}we(t,new yt(.76,1,1,7),new de({color:8420466,roughness:1}),f,!1);let u=[],d=[],g=8;for(let x=0;x<g;x+=1){let m=s[Math.floor((x+.5)/g*r)],p=qi(i,m),M=n+5,y=m.x+p.x*M,b=m.z+p.z*M;u.push({x:y,y:4.5,z:b,ry:m.heading}),d.push({x:y,y:9.2,z:b,ry:m.heading})}we(t,new yt(.16,.24,9,5),new de({color:5065541,roughness:.7,metalness:.3}),u,!1),we(t,new Ge(1.8,.45,.7),new de({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),d,!1),Zi(t,d.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function Wy(i,e,t,n,s){e.props==="city"?Ly(i,e,t):e.props==="coast"?Dy(i,e,t):e.props==="mountain"?Ny(i,e,t):e.props==="dock"?zf(i,e,t):e.props==="desert"?Uy(i,e,t):e.props==="harbor"?Fy(i,e,t):e.props==="snow"?Oy(i,e,t):e.props==="motorway"?zy(i,e,t):e.props==="oldtown"?By(i,e,t):e.props==="valley"?Hy(i,e,t):e.props==="canyon"?Gy(i,e,t):e.props==="quarry"?Vy(i,e,t):zf(i,e,t),Py(t,i,e,n);let r=Rf(i,s);r&&ky(t,i,r)}function Xy(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function Hf(i){let e=new Bi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=ac(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=jl;let s=new Ds;s.background=new Be(Bs.night),s.fog=new Sr("#0c1426",110,240);let r=new Ye(new Vi(500,32,16),new ft({color:659219,side:tn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new $t(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Os(13229292,1316634,1.05);s.add(a);let l=new Si(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Si(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let f=new At;s.add(f),l.target=f;let u=new H(38,62,26),d=NaN,g=NaN;function x(S,T){S===d&&T===g||(d=S,g=T,f.position.set(S,0,T),l.position.set(S+u.x,u.y,T+u.z),f.updateMatrixWorld(),l.updateMatrixWorld())}let m=new de({color:2830131,roughness:.96,metalness:.02}),p=new Ye(new Ot(kf,kf),m);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,s.add(p);let M=null,y=null,b=null,R=0,w=null,A=null,D=0,v=!1,_=.5,E=[],L=null,V=0,I=uc(0),O=[],z=null,Z=null,Y=1;function J(){let S=!v&&D<1;y&&y.traverse(function(T){T.userData&&T.userData.lux&&(T.visible=S)}),c.intensity=S?_:0}function q(){I=uc(V);for(let S=0;S<E.length;S+=1){let T=E[S],F=I[T.key]!=null?I[T.key]:I.keep;T.mesh.count=hc(T.total,F)}if(L&&L.applyProfile(I),b){let S=b.points.geometry.attributes.position.count;b.points.geometry.setDrawRange(0,hc(S,I.weatherKeep))}}function W(S,T){if(!S||!S.theme)return;let F=Cf(S,T),$=ra(F);b=null,w=null,A=null,E=[],L=null,O=[],z=F,Z=$,Y=1,y&&(s.remove(y),Xy(y)),r.material.map=Ff(F,$,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Be(F.sky),s.fog=new Sr(F.fog,F.fogNear,F.fogFar),e.toneMappingExposure=$.exposure,a.color.set(F.hemiSky),a.groundColor.set(F.hemiGround),a.intensity=F.hemiInt,l.color.set(F.sunColor),l.intensity=F.sunInt,u.set(F.sunPos[0],F.sunPos[1],F.sunPos[2]),d=NaN,g=NaN,x(S.start?S.start.x:S.bounds.cx,S.start?S.start.z:S.bounds.cz),_=$.fill,c.color.set($.secondary),c.intensity=_,c.position.set(-F.sunPos[0],42,-F.sunPos[2]),M=My(F),m.map=M,m.color.set("#ffffff"),m.needsUpdate=!0,y=new It,y.userData={},y.add(Iy(S,F,$)),Fr=E,fa=O,bc=S.bounds,Wy(S,F,y,$,T),Fr=null,L=Nf(S,F,T),y.add(L.group),w=L.group.userData.animate||null,fa=null,bc=null,L.group.traverse(function(G){!G.isMesh&&!G.isPoints||(G.isInstancedMesh?G.boundingSphere||G.computeBoundingSphere():G.geometry&&!G.geometry.boundingSphere&&G.geometry.computeBoundingSphere(),O.push(G))}),s.add(y),b=y.userData.weather||null,R=performance.now(),J(),q()}function ee(){let S=window.innerWidth,T=window.innerHeight;e.setSize(S,T,!1),o.aspect=S/T,o.updateProjectionMatrix()}function K(S){D=Math.max(0,S||0),J(),V=Math.max(0,Math.min(3,Math.round(Number.isFinite(S)?S:0))),q();let T=lc(V);z&&T.skyDetail!==Y&&(Y=T.skyDetail,r.material.map=Ff(z,Z,Y),r.material.needsUpdate=!0);let F=T.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-F)>1e-6&&(e.setPixelRatio(F),ee());let $=T.shadows&&Re;e.shadowMap.enabled!==$&&(e.shadowMap.enabled=$,l.castShadow=$,s.traverse(function(G){if(!G.material)return;let ge=Array.isArray(G.material)?G.material:[G.material];for(let me=0;me<ge.length;me+=1)ge[me].needsUpdate=!0}))}let U=0,ae=.5;function _e(S,T){U=Math.max(U,S),T!=null&&(ae=Math.max(ae,T))}let se=new H,be=!1,Ne=0,Le=0;function Ze(S,T,F,$){let G=$||{},ge=Math.sin(S.heading),me=Math.cos(S.heading),xe=F&&!!G.nitro,ke=G.throttle||0,Fe=T>0?T:0;if(F&&Fe>0){let We=cf(S.speed,ke),Ue=We>Ne?9:3.2;Ne+=(We-Ne)*(1-Math.exp(-Ue*Fe))}else F||(Ne=0);let fe=xe?1.15:0,Ce=9.5+(F?lf(S.speed,xe,Ne)+fe:0),Q=F?hf(S.speed,xe):6.75,ze=Fe>0?1-Math.exp(-Q*Fe):1;o.position.x+=(S.x-ge*Ce-o.position.x)*ze,o.position.z+=(S.z-me*Ce-o.position.z)*ze,o.position.y+=(4.7+(F?Hs(S.speed)*.28:0)-o.position.y)*ze;let ue=F?uf(S.speed,xe):7.5,Ee=S.x+ge*ue,Ve=S.z+me*ue;if(!be)se.set(Ee,1.15,Ve),be=!0;else{let We=Fe>0?1-Math.exp(-12*Fe):1;se.x+=(Ee-se.x)*We,se.y+=(1.15-se.y)*We,se.z+=(Ve-se.z)*We}o.lookAt(se),x(se.x,se.z);let $e=F?af(S.speed,xe,!!G.rush)+(xe?9:0):62;if(o.fov+=($e-o.fov)*ze,o.updateProjectionMatrix(),F&&U>0){U-=T;let We=Math.min(.5,U)*ae;o.position.x+=(Math.random()-.5)*We,o.position.y+=(Math.random()-.5)*We}else F||(U=0);if(F&&Fe>0){let We=Hs(S.speed);if(We>.45){let Ue=(We-.45)/.55,ye=Ue*Ue*(xe?.06:.03);Le+=Fe,o.position.y+=Math.sin(Le*41)*ye,o.position.x+=Math.cos(Le*33)*ye*.5}}}function N(S,T,F){o.position.set(S.x,S.y,S.z),se.set(T.x,T.y,T.z),be=!0,o.lookAt(se),x(T.x,T.z),F!=null&&o.fov!==F&&(o.fov=F,o.updateProjectionMatrix())}function he(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function re(){let S=s.fog&&s.fog.far?s.fog.far:240;for(let T=0;T<O.length;T+=1){let F=O[T];if(F.userData&&F.userData.lux)continue;if(!F.isInstancedMesh&&F.geometry&&F.geometry.drawRange&&F.geometry.drawRange.count===0){F.visible=!1;continue}let $=F.isInstancedMesh?F.boundingSphere:F.geometry&&F.geometry.boundingSphere;if(!$)continue;let G=S+$.radius,ge=$.center.x-o.position.x,me=$.center.z-o.position.z;F.visible=ge*ge+me*me<=G*G}}function Me(S){A=S?{lit:Math.max(0,Math.min(5,S.lit|0)),green:!!S.green}:null,w&&w(performance.now()/1e3,A)}function ce(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),R=performance.now()}function De(){re();let S=performance.now(),T=Math.min(.05,(S-R)/1e3);if(R=S,w&&w(S/1e3,A),b&&T>0){let F=b.points.geometry.attributes.position,$=F.array;for(let G=0;G<$.length;G+=3)$[G]+=b.driftX*T,$[G+1]-=b.speed*T,$[G+1]<0&&($[G+1]=b.height,$[G]=b.minX+Math.random()*(b.maxX-b.minX),$[G+2]=b.minZ+Math.random()*(b.maxZ-b.minZ)),$[G]>b.maxX&&($[G]=b.minX);F.needsUpdate=!0}e.render(s,o)}let Re=!0;function C(S){v=S==="low";let T=tf(e,l,S,window.devicePixelRatio||1,t);return J(),T.shadows!==Re&&(s.traverse(function(F){if(!F||!F.material)return;(Array.isArray(F.material)?F.material:[F.material]).forEach(function(G){G.needsUpdate=!0})}),Re=T.shadows),T}return ee(),{renderer:e,scene:s,camera:o,resize:ee,follow:Ze,shake:_e,render:De,setTrack:W,setStartLights:Me,setQuality:C,setEffectsLevel:K,prewarm:ce,setCameraPose:N,getCameraPose:he}}var wc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var Gf={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var Yy={city:[9500,12500,15e3],coast:[6500,9e3,11500],mountain:[1800,2600,3300],dock:[6500,8e3,9700],desert:[5200,6e3,7e3],harbor:[7500,9e3,10800],snow:[1800,2300,3200],motorway:[3e3,3600,4500],oldtown:[2400,3e3,3600],valley:[1900,2200,2700],canyon:[800,900,1050],quarry:[2600,3200,3800]};function qy(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function Zy(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],f=i[(l+1)%t],u=i[(l+2)%t];for(let d=0;d<e;d+=1)n.push(qy(c,h,f,u,d/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],f=h[0]-c[0],u=h[1]-c[1],d=Math.hypot(f,u)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=f/d,x=u/d;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function Ky(i){let{samples:e,length:t}=Zy(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let m=0;m<n;m+=1)s=Math.min(s,e[m].x),r=Math.max(r,e[m].x),o=Math.min(o,e[m].z),a=Math.max(a,e[m].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let m=0;m<n;m+=1)if(e[m].s>=t-6){h=m;break}let f=e[h],u=e[0],d={x:f.x,z:f.z,heading:f.heading},g={x:u.x,z:u.z,heading:u.heading,index:0},x=[.25,.5,.75].map(m=>Math.floor(n*m));return{...i,starThresholds:Yy[i.id]||wc.starThresholds,samples:e,length:t,bounds:c,start:d,finish:g,checkpoints:x,startIndex:h}}var Jy=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:4e3,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9e3,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:16e3,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:24e3,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:34e3,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:46e3,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:6e4,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],Vf=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:76e3,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"cobble",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:92e3,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:108e3,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:116e3,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"gravel",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function $y(i){return{...i,extra:!0,pending:!0}}var V2=Vf.map(function(i){return i.id}),Tc=Jy.map(Ky).concat(Vf.map($y));var Y2=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var Z2=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var jy=2;var Q2=Object.freeze({version:jy,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var Qy=10,i_=1/Qy;var e2=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],Wf={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},t2=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function Ac(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function Xf(i){let e=Ac(e2,i);if(e)return e;let t=Object.keys(Wf);for(let n=0;n<t.length;n+=1){let s=Ac(Wf[t[n]],i);if(s)return s}return null}function Yf(i){return Ac(t2,i)}var qf=6,c_={free:{label:"Free run",blurb:"90 seconds. Drift to build the chain.",intro:"90 seconds on the lot. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time.",intro:"One lap against the clock. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+qf+" gates to win.",intro:"Start with 15 seconds. Each gate adds 5 more. Reach "+qf+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var n2=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more and drive sharper. You need more points to win; cash stays the same."})]),u_=Object.freeze(n2.map(i=>i.id));var sb=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var s2=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function r2(){return s2[0]}function cn(i,e,t){return Math.max(e,Math.min(t,i))}function Zs(i){let e=r2(),t={...Gf,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),l=Math.max(a+.16,t.bodyY+t.bodyH*.5),c=Math.max(l+.24,t.roofY),h=t.wheelScale||1,f=cn(.32*h,.23,.42),u={hatch:1.18,coupe:1.18,sprint:1.18,rally:1.12,sedan:1.14,classic:1.13,muscle:1.15,bull:1.1,van:1.1,pickup:1.1,roadster:1.14,hyper:1.16,super:1.16,hypercar:1.19},d=cn((Number(t.wheelY)||.38)*h*(u[n]||1.15),.3,.49),g=2*d+.085,x=a,m=l,p=c,M=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(m=Math.max(g,l-.14),p=Math.max(1.9,m+.72),x=Math.max(a,m-.12)):n==="pickup"?(m=Math.max(g,l),p=Math.max(c,m+.58),x=Math.max(a,m-.22)):M?(m=Math.max(g,l),p=m+(n==="muscle"?.31:n==="classic"?.33:.36),x=Math.max(a,m-(n==="bull"?.19:.17))):y?(m=Math.max(g,l),p=m+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31),x=Math.max(a,m-.22)):(m=Math.max(g,l),p=Math.max(c,m+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,m-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,m-.12),p=Math.max(p,m+.28);let b=Math.max(.04,d*.13),R=o-d-b-.085,w=o-d-(n==="pickup"?.24:n==="van"?.2:M?.18:y?.16:.22),A=cn(Math.max(cn(t.wheelZ,.6,o-.35),w),.6,Math.max(.6,R)),D=-A,v=cn(t.wheelX,r*.35,r*.58),_=cn(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),E=cn(t.cabinZ-t.cabinL*.5,-o+.35,_-.35);n==="van"?(_=o-.34,E=-o+.03):n==="pickup"?(_=Math.min(_,o-.7),E=cn(E,-o+.3,_-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(_=Math.max(_,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),E=-o+(n==="sprint"?.22:.29)):n==="coupe"?(_=Math.max(_,o-s*.29),E=Math.min(E,-o+.68)):n==="sedan"?E=Math.min(E,-o+.92):n==="muscle"?(_=Math.min(_,o-s*.44),E=Math.max(E,-o+.86)):(n==="classic"||n==="bull")&&(_=Math.min(_,o-s*.43),E=Math.max(E,-o+.9)),_=cn(_,-o+.5,o-Math.max(.38,d*.7)),E=cn(E,-o+.05,_-.85);let L=Math.max(.24,p-m),V={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},I={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},O=V[n]||[1,.8],z=Math.max(.2,(_-E)*.48),Z=_-cn(L*O[0],.12,z),Y=E+cn(L*O[1],.06,z);if(Z-Y<.3){let U=(Z+Y)/2;Z=U+.15,Y=U-.15}Z=cn(Z,E+.26,_-.06),Y=cn(Y,E+.02,Z-.26);let J=I[n]||I.hatch,q=r*J[0],W=Math.min(q*.94,r*J[1]),ee=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",K=t.spoilerOn===!1?"none":ee||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:m,roofHeight:p,cabinFront:_,cabinRear:E,roofFront:Z,roofRear:Y,cabinWidth:q,roofWidth:W,spoiler:K,wheelRadius:d,wheelWidth:f,wheelFront:A,wheelRear:D,wheelX:v}}}function Ks(i){let e=Zs(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}function Kf(i){let e=Number.isFinite(i.wheelX)?i.wheelX:i.width/2-i.wheelWidth/2+.08,t=i.width/2-i.wheelWidth/2-.015;return Math.max(.4,Math.min(e,t))}var In=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function pa(i){return i?{lamp:4.6,halo:.95,haloScale:1.5,beam:.4}:{lamp:2.5,halo:.6,haloScale:1.15,beam:.22}}function Jf(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var $f=.45;function Ec(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var o2=14,Rc=1.1,jf=.3,ma=null;function Cc(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Xt(t);return o.colorSpace=ut,o}function a2(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Xt(i);return n.colorSpace=ut,n}function l2(){return Cc(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function Pc(){return ma||(ma={glow:Cc(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:Cc(128,[[0,"rgba(0,0,0,0.9)"],[.6,"rgba(0,0,0,0.55)"],[1,"rgba(0,0,0,0)"]]),beam:a2(),smoke:l2()},ma)}var ga=null;function c2(){if(ga)return ga;let i=Pc();return ga={rubber:new de({color:724241,roughness:.95}),trim:new de({color:1119515,roughness:.62,metalness:.18}),chrome:new de({color:13095128,roughness:.22,metalness:.92}),plate:new de({color:15265265,roughness:.6}),blob:new ft({map:i.shadow,color:0,transparent:!0,opacity:.62,depthWrite:!1})},ga}function h2(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,l=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(l*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let c=new Float32Array(l*3);c.fill(1),i.col.push(c)}i.vertices+=l,s.dispose()}function Js(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new pt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let f=new pt().multiplyMatrices(s,a.matrixWorld);h2(h,a.geometry,f,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let d=0;d<o.pos.length;d+=1)a.set(o.pos[d],h*3),l.set(o.nor[d],h*3),c.set(o.uv[d],h*2),h+=o.pos[d].length/3;let f=new mt;if(f.setAttribute("position",new st(a,3)),f.setAttribute("normal",new st(l,3)),f.setAttribute("uv",new st(c,2)),o.wantColor){let d=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)d.set(o.col[x],g*3),g+=o.col[x].length/3;f.setAttribute("color",new st(d,3))}f.computeBoundingSphere();let u=new Ye(f,o.material);u.castShadow=o.castShadow,u.receiveShadow=o.receiveShadow,u.renderOrder=o.renderOrder,i.add(u),r.push({mesh:u,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function gt(i,e,t,n,s,r,o,a,l){let c=new Ye(new Ge(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function Ln(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Ht(i,e,t){return i+(e-i)*t}function $s(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Ar;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let l=new Jo(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return l.translate(0,0,-t/2),l.computeVertexNormals(),l}function Qf(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let f=i[h],u=n[h];for(let d=0;d<s;d+=1){let g=u[d][0],x=u[d][1];if(r.push(g,x,f.z),o){let m=t(g,x,f.z,f);o.push(m[0],m[1],m[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let f=0;f<s;f+=1){let u=(f+1)%s,d=h*s+f,g=h*s+u,x=(h+1)*s+f,m=(h+1)*s+u;a.push(d,g,x,g,m,x)}function l(h,f,u){let d=r.length/3,g=0,x=0;for(let p=0;p<s;p+=1)g+=f[p][0],x+=f[p][1];g/=s,x/=s;let m=h.z;if(r.push(g,x,m),o){let p=t(g,x,m,h);o.push(p[0],p[1],p[2])}for(let p=0;p<s;p+=1){let M=f[p],y=f[(p+1)%s],b=r.length/3;if(r.push(M[0],M[1],m),o){let R=t(M[0],M[1],m,h);o.push(R[0],R[1],R[2])}if(r.push(y[0],y[1],m),o){let R=t(y[0],y[1],m,h);o.push(R[0],R[1],R[2])}u?a.push(d,b,b+1):a.push(d,b+1,b)}}l(i[0],n[0],!1),l(i[i.length-1],n[n.length-1],!0);let c=new mt;return c.setAttribute("position",new st(new Float32Array(r),3)),o&&c.setAttribute("color",new st(new Float32Array(o),3)),c.setIndex(a),c.computeVertexNormals(),c}function u2(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let l=i[o][a];n.push(l[0],l[1],l[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let l=o*t+a,c=l+1,h=l+t,f=h+1;s.push(l,h,c,c,h,f)}let r=new mt;return r.setAttribute("position",new st(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function ed(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let l=i[a],c=l.y+n;s.push(e-t,c,l.z,e+t,c,l.z)}for(let a=0;a<i.length-1;a+=1){let l=a*2,c=l+1,h=l+2,f=l+3;r.push(l,h,c,c,h,f)}let o=new mt;return o.setAttribute("position",new st(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function xa(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=Pc(),a=c2(),l=new It,c=[],h=new Set,f=t.simple?new de({color:i.paint,roughness:.3,metalness:.58,vertexColors:!0}):new Pr({color:i.paint,roughness:.25,metalness:.52,clearcoat:1,clearcoatRoughness:.07,vertexColors:!0}),u=new de({color:i.paintDark,roughness:.5,metalness:.35}),d=new de({color:i.stripe,roughness:.38,metalness:.28,emissive:i.stripe,emissiveIntensity:.2,side:Ut}),g=new Be(i.glass).lerp(new Be(5996452),.24),x=t.simple?new de({color:g,roughness:.09,metalness:.35,side:Ut}):new Pr({color:g,roughness:.04,metalness:.3,clearcoat:1,clearcoatRoughness:.02,emissive:924977,emissiveIntensity:.18,side:Ut}),m=a.rubber,p=a.trim,M=a.chrome,y=a.plate,b=new de({color:i.rim,roughness:.32,metalness:.45}),R=new de({color:i.headlight,emissive:i.headlight,emissiveIntensity:pa(!1).lamp,roughness:.26,metalness:.1}),w=new de({color:Bs.tailDim,emissive:i.taillight,emissiveIntensity:cc(!1),roughness:.32}),A=!!t.shadows,D=n.wheelRadius,v=n.wheelWidth,_=Kf(n),E=Math.max(.2,Math.min(.27,D*.55)),L=Math.max(.035,Math.min(D*.13,Math.max(.03,n.beltHeight-.035-2*D))),V=D+L,I=n.beltHeight,O=n.noseHeight,z=n.roofHeight,Z=Math.min(n.cabinFront,r-.15),Y=Math.max(n.cabinRear,-r+.03),J=n.roofFront,q=n.roofRear,W=(n.cabinWidth||n.width*.42)/2,ee=Math.min(W*.95,(n.roofWidth||W*1.64)/2),K=n.wheelFront,U=n.wheelRear,ae=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",_e=ae||s==="sprint"||s==="coupe",se=s==="muscle"||s==="classic"||s==="bull",be=s==="van",Ne=s==="pickup",Le=s==="rally",Ze=Math.max(E+.28,I-.3),N=I-.055;function he(k,X){return X!=null&&c.push({mesh:k,min:X}),k}function re(k,X,ie,le,ve,pe,Oe,it,dt,ht){let bt=new Ye($s(k,X,ie,le),ve);return bt.position.set(pe,Oe,it),dt&&(bt.castShadow=!0),ht!=null&&c.push({mesh:bt,min:ht}),l.add(bt),bt}function Me(k){if(k>=Z){let X=Math.max(0,Math.min(1,(k-Z)/Math.max(.05,r-Z))),ie=Ht(I-.025,O-.025,Ln(X)),le=se?.034:_e?.016:0;return ie+=Math.sin(Math.PI*X)*le,ie}if(k<=Y){if(Ne){if(k<=Y-.18)return Ze;let ie=Math.max(0,Math.min(1,(Y-k)/.18));return Ht(I-.025,Ze,Ln(ie))}let X=Math.max(0,Math.min(1,(Y-k)/Math.max(.05,Y+r)));return Ht(I-.025,I-.035,Ln(X))}return I-.025}function ce(k){let X=E,ie=[K,U];for(let le=0;le<ie.length;le+=1){let ve=Math.abs(k-ie[le]);if(ve<V){let pe=D+Math.sqrt(Math.max(0,V*V-ve*ve));pe>X&&(X=pe)}}return X}function De(k){let X=n.width/2,ie=X,le=Ln((k-(r-.42))/.42),ve=Ln((-r+.34-k)/.34);ie*=1-.11*le-.08*ve;let pe=(k-K)/(D*1.06),Oe=(k-U)/(D*1.06),it=Math.exp(-pe*pe),dt=Math.exp(-Oe*Oe),ht=ae?.036:_e?.032:se?.019:Le||Ne?.025:.022,bt=se?.075:ae?.054:_e?.038:Le||Ne?.032:.028,Gt=Math.min(1,X*.6);return ie+=it*ht*Gt+dt*bt*Gt,(se||ae||s==="coupe"||s==="classic"||s==="bull")&&(ie+=.018*Ln((K-k)/Math.max(.5,K-U))),ie}function Re(k){let X=ce(k),ie=Math.max(Me(k),X+.055);return{z:k,yb:X,yt:ie,w:De(k)}}let C=[K,U],S=[];function T(k){k>=-r&&k<=r&&S.push(k)}T(-r),T(r);for(let k=0;k<=12;k+=1)T(-r+k/12*2*r);for(let k=0;k<C.length;k+=1){let X=C[k],ie=[-1,-.82,-.55,-.25,0,.25,.55,.82,1];for(let le=0;le<ie.length;le+=1)T(X+ie[le]*V);T(X-V-.035),T(X+V+.035)}T(Z),T(Y),T(J),T(q),S.sort(function(k,X){return k-X});let F=[];for(let k=0;k<S.length;k+=1){let X=S[k];F.length&&X-F[F.length-1].z<.022||F.push(Re(X))}F[F.length-1].z<r-.001&&F.push(Re(r)),F[0].z>-r+.001&&F.unshift(Re(-r));function $(k,X,ie,le){let ve=Math.max(.12,I-E),Oe=.48+.52*Math.pow(Math.max(0,Math.min(1,(X-E)/ve)),.6);return[Oe*.955,Oe*.98,Oe]}function G(k){let X=k.w,ie=k.yb,le=k.yt,ve=Math.max(.05,le-ie),pe=X*.8,Oe=X*.84,it=ve*.032,dt=ie+ve*.56,ht=[[pe*.52,ie],[pe*.96,ie+ve*.03],[pe,ie+ve*.12],[X*.92,ie+ve*.32],[X*.925,dt-.03],[X*.995,dt-.026],[X,dt+.022],[X*.975,ie+ve*.76],[X*.94,ie+ve*.9],[Oe,le-Math.min(.05,ve*.1)],[Oe*.62,le]],bt=ht.slice().reverse().map(function(Gt){return[-Gt[0],Gt[1]]});return[[0,ie]].concat(ht,[[0,le+it]],bt)}let ge=Qf(F,G,$),me=new Ye(ge,f);A&&(me.castShadow=!0),l.add(me);function xe(k){let X=ce(k),ie=Math.max(Me(k),X+.045);return ie+(ie-X)*.04}function ke(k){if(k>=J){let X=Math.max(0,Math.min(1,(k-J)/Math.max(.001,Z-J)));return Ht(z,I+.022,Ln(X))}if(k<=q){let X=Math.max(0,Math.min(1,(q-k)/Math.max(.001,q-Y)));return Ht(z,I+.022,Ln(X))}return z}function Fe(k){if(k>=J){let X=Math.max(0,Math.min(1,(k-J)/Math.max(.001,Z-J)));return Ht(ee,W*.95,X)}if(k<=q){let X=Math.max(0,Math.min(1,(q-k)/Math.max(.001,q-Y)));return Ht(ee,W*.96,X)}return ee}let fe=Z-.012,Ce=Y+.016,Q=[],ze=10;for(let k=0;k<=ze;k+=1)Q.push(Ht(Ce,fe,k/ze));Q.push(J-.06,J,J+.06,q-.06,q,q+.06),Q.sort(function(k,X){return k-X});let ue=[];for(let k=0;k<Q.length;k+=1){let X=Math.max(Ce,Math.min(fe,Q[k]));ue.length&&X-ue[ue.length-1].z<.02||ue.push({z:X})}let Ee=I-.028;function Ve(k,X,ie){let le=Math.max(0,Math.min(1,(X-Ee)/Math.max(.12,z-Ee))),ve=.78+.22*Ln(le);return[ve,ve*.995,ve]}function $e(k){let X=Ee,ie=Math.max(X+.04,ke(k.z)),le=ie-X,ve=Fe(k.z),pe=Math.max(ve*.74,ee*.97),Oe=le*.045,it=[[ve*.74,X],[ve*.94,X+le*.08],[ve,X+le*.24],[ve*.955,X+le*.48],[ve*.86,X+le*.72],[pe,X+le*.9],[pe*.58,ie]],dt=it.slice().reverse().map(function(ht){return[-ht[0],ht[1]]});return[[0,X]].concat(it,[[0,ie+Oe]],dt)}let We=Qf(ue,$e,Ve),Ue=new Ye(We,f);A&&(Ue.castShadow=!0),l.add(Ue);function ye(k){let X=new Ye(u2(k),x);return l.add(X),X}let B=Math.max(.1,Z-J),Te=Math.max(.08,q-Y),Se=Math.max(.2,z-I),Xe=be?.055:Ne?.08:.085,He=be?.045:Ne?.06:.065;(function(){let X=Z-(be?.055:.075),ie=Math.min(X-.18,J+(be?.05:.085)),le=be?.88:Ne?.72:_e?.78:.76,ve=W*le,pe=ee*Math.min(.94,le+.02),Oe=4,it=be?.03:.026,dt=be?.024:.02,ht=be?.026:.016,bt=[];for(let Gt=0;Gt<=Oe;Gt+=1){let un=Gt/Oe,yn=Ht(X,ie,un),Qi=ke(yn)+dt,li=Ht(ve,pe,Ln(un)),Wn=[];for(let Dn=0;Dn<=4;Dn+=1){let Xn=-1+Dn*.5,Gr=ht*(1-Xn*Xn)*(1-.35*un);Wn.push([Xn*li,Qi,yn+it+Gr])}bt.push(Wn)}ye(bt)})(),(function(){let X=Y+(be?.06:.08),ie=Math.max(X+.16,q-(be?.06:.08)),le=Ne?.7:be?.86:_e?.78:.76,ve=W*le,pe=ee*Math.min(.94,le+.02),Oe=4,it=-.026,dt=.02,ht=[];for(let bt=0;bt<=Oe;bt+=1){let Gt=bt/Oe,un=Ht(X,ie,Gt),yn=ke(un)+dt,Qi=Ht(ve,pe,Ln(Gt)),li=[];for(let Wn=0;Wn<=4;Wn+=1){let Dn=-1+Wn*.5,Xn=.014*(1-Dn*Dn)*(1-.35*Gt);li.push([Dn*Qi,yn,un+it-Xn])}ht.push(li)}ye(ht)})();function rt(k,X){let ie=Fe(k),le=Ee,ve=Math.max(le+.04,ke(k)),pe=Math.max(.04,ve-le),Oe=Math.max(ie*.74,ee*.97),it=[[0,ie*.74],[.08,ie*.94],[.24,ie],[.48,ie*.955],[.72,ie*.86],[.9,Oe],[1,Oe*.58]],dt=Math.max(0,Math.min(1,(X-le)/pe));for(let ht=1;ht<it.length;ht+=1)if(dt<=it[ht][0]){let bt=(dt-it[ht-1][0])/(it[ht][0]-it[ht-1][0]);return Ht(it[ht-1][1],it[ht][1],bt)}return it[it.length-1][1]}function ct(k){let X=I+Math.max(.034,Se*.09),ie=z-Math.max(.036,Se*.09);if(ie<=X+.05)return;let le=(X-I)/Se,ve=Math.max(0,Math.min(1,(ie-I)/Se)),pe=Z-B*le-.07,Oe=Z-B*ve-.075,it=Y+Te*le+.07,dt=Y+Te*ve+.085;if(pe-it<.22)return;function ht(bt,Gt){if(Gt-bt<.04)return;let un=4,yn=3,Qi=[];for(let li=0;li<=yn;li+=1){let Wn=li/yn,Dn=[];for(let Xn=0;Xn<=un;Xn+=1){let Gr=Ht(bt,Gt,Xn/un),md=Ht(it,pe,Gr),Zc=Ht(dt,Oe,Gr),Kc=Ht(md,Zc,Wn),gd=Math.max(X+.055,Math.min(ie,ke(Zc)-.04)),Jc=Ht(X,gd,Wn);Dn.push([k*(rt(Kc,Jc)+.026),Jc,Kc])}Qi.push(Dn)}ye(Qi)}be?ht(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(ht(0,.45),ht(.55,1)):ht(0,1)}ct(-1),ct(1);function vt(k,X,ie,le,ve,pe){if(X-k<.12)return;let Oe=7,it=[];for(let ht=0;ht<=Oe;ht+=1){let bt=Ht(k,X,ht/Oe);it.push({z:bt,y:ve(bt)})}let dt=new Ye(ed(it,ie,le,.018),d);pe!=null&&c.push({mesh:dt,min:pe}),l.add(dt)}let Rt=se?.075:.055,je=n.width*.105,kt=Math.min(Z+.05,r-.16),jt=r-.11;jt-kt>.2&&(vt(kt,jt,je,Rt,xe,.5),vt(kt,jt,-je,Rt,xe,.5));let oi=J-.07,mn=q+.07,Ti=function(){return z+(z-I)*.045};if(oi-mn>.2&&(vt(mn,oi,je*.85,Rt,Ti,.5),vt(mn,oi,-je*.85,Rt,Ti,.5)),!Ne&&!be){let k=-r+.13,X=Y-.18;X-k>.2&&(vt(k,X,je,Rt,xe,.5),vt(k,X,-je,Rt,xe,.5))}function js(k,X,ie){let le=Math.min(Z+.1,r-.22),ve=r-.17;if(ve-le<.2)return;let pe=[];for(let it=0;it<=6;it+=1){let dt=Ht(le,ve,it/6);pe.push({z:dt,y:xe(dt)})}let Oe=new Ye(ed(pe,k,X,.011),f);ie!=null&&c.push({mesh:Oe,min:ie}),l.add(Oe)}let Ai=n.width*.215,Qs=se?.038:.026;js(Ai,Qs,.5),js(-Ai,Qs,.5);let gn=null,Ei=null,xn=null,Or=function(){return!1};if(!t.simple){Ei=document.createElement("canvas"),Ei.width=Ei.height=256,xn=new Xt(Ei),xn.colorSpace=ut;let k=new Ot(1,1);k.rotateX(-Math.PI/2);let X=new de({map:xn,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});gn=new Ye(k,X),gn.visible=!1,gn.renderOrder=3,l.add(gn),Or=function(ie){let le=Ei.getContext("2d");if(!le||typeof le.clearRect!="function"||(le.clearRect(0,0,256,256),!ie||ie==="none"))return xn.needsUpdate=!0,!1;let ve="#f4f7f9";if(le.fillStyle=ve,le.strokeStyle=ve,ie==="stripe")le.fillRect(22,0,24,256),le.fillRect(210,0,24,256);else if(ie==="twin")le.fillRect(86,0,28,256),le.fillRect(142,0,28,256);else if(ie==="racer"){le.font="bold 42px sans-serif",le.textAlign="center",le.textBaseline="middle";let pe=[46,128,210];for(let Oe=0;Oe<pe.length;Oe+=1){let it=pe[Oe];le.fillStyle=ve,le.beginPath(),le.arc(128,it,42,0,Math.PI*2),le.fill(),le.fillStyle="#101418",le.fillText("07",128,it+4)}}else if(ie==="chevron"){le.lineWidth=18,le.lineJoin="miter";for(let pe=0;pe<4;pe+=1){let Oe=42+pe*48;le.beginPath(),le.moveTo(Oe,32),le.lineTo(Oe+28,128),le.lineTo(Oe,224),le.stroke()}}else if(ie==="checker")for(let pe=0;pe<8;pe+=1)for(let Oe=0;Oe<8;Oe+=1)(Oe+pe)%2===0&&le.fillRect(48+Oe*20,48+pe*20,20,20);else return xn.needsUpdate=!0,!1;return xn.needsUpdate=!0,!0}}let P=E,j=Math.max(O,E+.3),te=Math.max(.28,j-P),oe=Math.max(.2,te-.035),ne=(j+P)*.5-.005;re(n.width*.9,oe,.2,se||be?.045:.06,f,0,ne,r-.045,A);let Pe=r+.072,qe=Math.max(.12,E*.8),Je=n.width*(ae?.98:se?.96:.93);if(re(Je,.06,ae?.38:se?.34:.3,.025,u,0,qe,r+(ae||se?.015:-.01),A,.75),!t.simple&&(ae||se||Le))for(let k=-1;k<=1;k+=2)he(gt(l,.055,ae?.13:.09,.18,u,k*n.width*.435,qe+(ae?.08:.06),r+.09,!1),.75);let nt=n.width*(be?.46:se?.4:ae?.5:_e?.44:.36),Qe=Math.min(be?.24:se?.2:.16,Math.max(.1,te*(se||be?.34:.26))),et=P+te*(se||be?.48:.5);re(nt,Qe,.045,.025,p,0,et,Pe+.006,!1);let Lt=se||be||s==="classic"||s==="bull";if(!t.simple)if(Lt){for(let k=-1;k<=1;k+=1)he(gt(l,nt*.86,.02,.02,M,0,et+k*Qe*.27,Pe+.036,!1),.75);re(nt+.035,.022,.045,.009,M,0,et+Qe*.5+.014,Pe+.028,!1,.75),re(nt+.035,.022,.045,.009,M,0,et-Qe*.5-.014,Pe+.028,!1,.75);for(let k=-1;k<=1;k+=2)re(.022,Qe+.03,.045,.009,M,k*(nt*.5+.016),et,Pe+.028,!1,.75)}else re(nt*.48,.018,.035,.008,M,0,et,Pe+.032,!1,.75);if(re(n.width*(be?.54:se?.5:.46),Math.max(.06,oe*.18),.04,.025,p,0,P+oe*.17,Pe+.008,!1),se&&(re(n.width*.96,.085,.14,.025,M,0,P+oe*.2,r+.022,!1),!t.simple))for(let k=-1;k<=1;k+=2)he(gt(l,.09,.11,.1,M,k*n.width*.29,P+oe*.2,r+.085,!1),.75);let Kt=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",Dt=j-Math.min(se?.13:be?.15:.12,te*(be?.22:.24)),Tn=n.width*(be?.335:se?.325:.31),_t=se?.115:.1,ot=new yt(_t,_t,.06,14);ot.rotateX(Math.PI/2);let Ki=new yt(_t+.022,_t+.022,.045,14);Ki.rotateX(Math.PI/2);let Ct=$s(_e?.32:.3,.075,.055,.03),Gn=$s(_e?.35:.33,.105,.04,.035),zr=$s(.3,.155,.055,.055),Ri=$s(.33,.19,.04,.06),er=Kt?ot:be?zr:Ct,Yt=Kt?Ki:be?Ri:Gn,Vn=Pe+(Kt?.03:.045),ai=pa(!1),nn=new Hi({map:o.glow,color:i.headlight,transparent:!0,opacity:ai.halo*.24,blending:Ft,depthWrite:!1}),Ci=[];for(let k=-1;k<=1;k+=2){let X=k*Tn,ie=new Ye(Yt,p);ie.position.set(X,Dt,Pe+.02),he(ie,.75),l.add(ie);let le=new Ye(er,R);le.position.set(X,Dt,Vn),l.add(le);let ve=new Ns(nn);ve.position.set(X,Dt,Pe+.1),ve.scale.set(ai.haloScale*.38,ai.haloScale*.38,1),l.add(ve),Ci.push(ve)}i.id==="electric-sedan"&&he(gt(l,n.width*.42,.045,.03,R,0,Dt,Pe+.05,!1),.75);let Ji=null;if(t.player){Ji=new ft({map:o.beam,color:i.headlight,transparent:!0,opacity:ai.beam,blending:Ft,depthWrite:!1});let k=new Ot(2.4,8.5);k.rotateX(-Math.PI/2);for(let X=-1;X<=1;X+=2){let ie=new Ye(k,Ji);ie.position.set(X*n.width*.28,.035,r+4.28),ie.renderOrder=2,l.add(ie)}}let hn=Ne?N:I-.04,Lc=E+.16;if(re(n.width*.9,Math.min(.3,Math.max(.22,hn-E-.22)),.2,se||be?.045:.06,f,0,Lc,-r+.05,A),re(n.width*.82,.075,.18,.035,u,0,E+.035,-r+.02,A,.75),se&&(re(n.width*.96,.085,.1,.025,M,0,E+.17,-r-.035,!1),!t.simple))for(let k=-1;k<=1;k+=2)he(gt(l,.09,.11,.09,M,k*n.width*.29,E+.17,-r-.07,!1),.75);if(!t.simple&&(ae||se))for(let k=-1;k<=1;k+=1)he(gt(l,.035,.12,.16,p,k*n.width*.17,E+.085,-r-.03,!1),.75);let tr=-r-.024,nr=Math.max(E+.3,Ne?N-.16:I-.16),Br=n.width*.31;if(se)for(let k=-1;k<=1;k+=2)for(let X=0;X<2;X+=1){let ie=k*(Br+(X===0?-.085:.085));he(gt(l,.145,.12,.055,w,ie,nr,tr,!1),.75)}else if(be||Ne)for(let k=-1;k<=1;k+=2)he(gt(l,.095,.27,.055,w,k*n.width*.36,nr+.02,tr,!1),.75);else for(let k=-1;k<=1;k+=2)he(gt(l,_e?.34:.3,_e?.07:.115,.055,w,k*Br,nr,tr,!1),.75);he(gt(l,n.width*.46,_e?.032:.05,.04,w,0,nr,tr-.004,!1),.75),!t.simple&&be&&he(gt(l,.035,.46,.035,u,0,I+.28,Y-.025,!1),1);let Dc=new Hi({map:o.glow,color:i.taillight,transparent:!0,opacity:.2,blending:Ft,depthWrite:!1}),ya=[],Nc=t.simple?[0]:[-Br,Br];for(let k=0;k<Nc.length;k+=1){let X=new Ns(Dc);X.position.set(Nc[k],nr,tr-.16),X.scale.set(.82,.82,1),l.add(X),ya.push(X)}if(he(re(.46,.13,.025,.012,y,0,Lc+.01,se?-r-.112:-r-.102,!1),.75),!t.simple&&i.id!=="electric-sedan"){let k=new yt(.062,.062,.2,10);k.rotateX(Math.PI/2);let X=be||Ne?[n.width*.24]:[-n.width*.24,n.width*.24];for(let ie=0;ie<X.length;ie+=1){let le=new Ye(k,M);le.position.set(X[ie],E+.075,-r-.085),he(le,.75),l.add(le)}}for(let k=-1;k<=1;k+=2){let X=U+V+.05,ie=K-V-.05;if(ie-X>.5){let dt=(X+ie)*.5;he(gt(l,.09,.105,ie-X,u,k*(De(dt)*.815),E+.06,dt,!1),.75),!t.simple&&(ae||se)&&he(gt(l,.035,.035,ie-X,f,k*(De(dt)*.865),E+.125,dt,!1),.75)}let le=k*(W+.08),ve=I+.07,pe=Z-.16;he(re(be?.18:.15,.09,.17,.04,f,le,ve,pe,!1),.75),he(gt(l,.055,.032,.11,p,k*(W+.028),I+.028,pe,!1),.75);let Oe=s==="van"||Ne?Z-.34:(Z+Y)*.5-.06,it=k*(De(Oe)*.965+.012);he(re(.035,.028,.14,.012,se||be?M:p,it,I-.13,Oe,!1),1)}let rd=se||ae?.052:_e?.046:Le||Ne?.048:.042,kc=new vi(V+.012,rd,4,18,Math.PI);kc.rotateY(Math.PI/2);let od=new Us(V*.975,14),ad=_-v/2-.015,ld=Le||Ne?p:f;for(let k=0;k<C.length;k+=1){let X=C[k];for(let ie=-1;ie<=1;ie+=2){let le=new Ye(kc,ld);le.position.set(ie*(De(X)*.992+.01),D,X),A&&(le.castShadow=!0),l.add(le);let ve=new Ye(od,p);ve.position.set(ie*ad,D,X),ve.rotation.y=ie>0?Math.PI/2:-Math.PI/2,l.add(ve)}}if(!t.simple){if(se){let k=Z+(r-Z)*.45,X=xe(k)-.012;he(re(.4,.055,.5,.04,u,0,X+.025,k,A),.75),he(gt(l,.3,.028,.04,p,0,X+.035,k+.24,!1),.75)}if(Le){let k=$s(.26,.06,.24,.025),X=new Ye(k,u);X.position.set(0,z+.055,J-.22),he(X,.75),l.add(X);for(let ie=-1;ie<=1;ie+=2)he(gt(l,.05,.06,J-q-.28,u,ie*ee*.74,z+.055,(J+q)*.5,!1),1),he(gt(l,.11,.22,.035,p,ie*(_+v*.05),D-.02,-K-V-.04,!1),1)}if(be)for(let k=-1;k<=1;k+=2)he(gt(l,.055,.06,J-q-.24,u,k*ee*.72,z+.055,(J+q)*.5,!1),.75),he(gt(l,.035,.035,Z-Y-.5,p,k*(W*.97),I-.045,(Z+Y)*.5-.2,!1),1);if(Ne){let k=-r+.11,X=Y-.16,ie=(k+X)*.5;for(let ve=-1;ve<=1;ve+=2)he(gt(l,.1,.085,X-k,u,ve*(n.width*.425),N,ie,!1),.75),he(gt(l,.08,.3,.1,p,ve*(n.width*.42),N-.17,-r+.1,!1),.75);he(gt(l,n.width*.86,.1,X-k,u,0,N,ie,!1),.75),he(gt(l,n.width*.72,.02,X-k-.06,p,0,Ze+.024,ie,!1),.75);let le=Y-.55;for(let ve=-1;ve<=1;ve+=2)he(gt(l,.075,.6,.075,p,ve*n.width*.33,N+.28,le,!1),.75);he(gt(l,n.width*.69,.07,.085,p,0,N+.57,le,!1),.75)}if(_e&&s!=="sprint")for(let k=-1;k<=1;k+=2){let X=U+V+.22;he(gt(l,.045,.15,.3,p,k*(De(X)*.955+.01),I-.24,X,!1),.75)}}let Uc=new yt(D,D,v,20,1);Uc.rotateZ(Math.PI/2);let Fc=new yt(D*.52,D*.52,v*.92,16,1);Fc.rotateZ(Math.PI/2);let Oc=new yt(D*.66,D*.66,v+.035,16,1);Oc.rotateZ(Math.PI/2);let zc=new vi(D*.66,D*.075,4,16);zc.rotateY(Math.PI/2);let Bc=new yt(D*.17,D*.17,.05,12,1);Bc.rotateZ(Math.PI/2);let Hc=new Ge(.036,D*.58,D*.1);Hc.translate(0,D*.38,0);let Gc=[],Vc=[],_a=[],ba=[[-1,K],[1,K],[-1,U],[1,U]];for(let k=0;k<ba.length;k+=1){let X=ba[k][0],ie=ba[k][1],le=new It;le.userData.wheel=!0,le.position.set(X*_,D,ie);let ve=new It,pe=new Ye(Uc,m);if(A&&(pe.castShadow=!0),ve.add(pe),t.simple){let Oe=new Ye(Oc,b);ve.add(Oe),_a.push(Oe)}else{let Oe=new Ye(Fc,p);ve.add(Oe);let it=X*(v/2+.008),dt=[],ht=new Ye(zc,b);ht.position.set(it,0,0),ve.add(ht),dt.push(ht);let bt=new Ye(Bc,b);bt.position.set(it,0,0),ve.add(bt),dt.push(bt);for(let un=0;un<5;un+=1){let yn=new Ye(Hc,b);yn.position.set(it,0,0),yn.rotation.x=un/5*Math.PI*2,ve.add(yn),dt.push(yn)}let Gt=Js(ve,dt,null);Gt.length&&_a.push(Gt[0].mesh)}le.add(ve),l.add(le),Gc.push(ve),k<2&&Vc.push(le)}let ln={wing:[],lip:[],ducktail:[]};{let k=Math.max(I+.3,hn+.17),X=-r+.17,ie=re(n.width*.95,.065,.42,.04,u,0,k,X,A);ln.wing.push(ie);for(let pe=-1;pe<=1;pe+=2)ln.wing.push(gt(l,.075,Math.max(.2,k-hn),.13,u,pe*n.width*.3,(k+hn)*.5-.04,X+.05,!1)),ln.wing.push(gt(l,.045,.2,.48,u,pe*n.width*.475,k+.045,X,!1));ln.lip.push(re(n.width*.88,.06,.22,.04,u,0,Math.max(I+.02,hn+.005),-r+.09,A));let le=hn+.13,ve=re(n.width*.95,.08,.38,.045,u,0,le,-r+.17,A);ln.ducktail.push(ve),ln.ducktail.push(re(n.width*.97,.12,.09,.03,u,0,le+.1,-r+.015,A));for(let pe=-1;pe<=1;pe+=2)ln.ducktail.push(gt(l,.09,.17,.14,u,pe*n.width*.31,le-.105,-r+.25,!1))}Object.keys(ln).forEach(function(k){ln[k].forEach(function(X){h.add(X)})});function Wc(k){return k==="lip"?"lip":k==="none"?"none":k==="ducktail"?"ducktail":"wing"}let Hr=Wc(n.spoiler);function ir(k){Hr=k||"none";for(let X of Object.keys(ln)){let ie=X===Hr;ln[X].forEach(function(le){le.visible=ie})}}ir(Hr);let $i=re(n.width*.86,.075,.24,.04,u,0,Math.max(I+.03,hn+.02),-r+.09,A);$i.visible=!1;let Ma=Math.max(I+.42,hn+.26),ji=re(n.width*.96,.08,.44,.045,u,0,Ma,-r+.23,A);ji.visible=!1;let sr=[];for(let k=-1;k<=1;k+=2){let X=gt(l,.085,Math.max(.24,Ma-hn-.06),.12,u,k*n.width*.3,(Ma+hn)*.5-.03,-r+.27,!1);X.visible=!1,sr.push(X)}h.add($i),h.add(ji),sr.forEach(function(k){h.add(k)});let Xc=new Ot(n.width*1.62,n.length*1.12);Xc.rotateX(-Math.PI/2);let va=new Ye(Xc,a.blob);if(va.position.y=.022,va.renderOrder=1,l.add(va),t.player&&i.underglow){let k=new ft({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ft,depthWrite:!1}),X=new Ot(n.width*1.5,n.length*1.24);X.rotateX(-Math.PI/2);let ie=new Ye(X,k);ie.position.y=.03,ie.renderOrder=2,l.add(ie)}function cd(){if(t.simple){let pe=[];l.traverseVisible(function(Oe){Oe.isMesh&&pe.push(Oe)}),Js(l,pe,null);return}let k=new Map;for(let pe=0;pe<c.length;pe+=1)k.set(c[pe].mesh,c[pe].min);let X=[],ie=[];l.updateMatrixWorld(!0),l.traverseVisible(function(pe){if(!pe.isMesh||pe===gn||h.has(pe))return;let Oe=pe.parent,it=!1;for(;Oe&&Oe!==l;){if(Oe.userData&&Oe.userData.wheel){it=!0;break}Oe=Oe.parent}if(it){k.has(pe)&&ie.push({mesh:pe,min:k.get(pe)});return}X.push(pe)});let le=Js(l,X,function(pe){return k.get(pe)||0});c.length=0;for(let pe=0;pe<ie.length;pe+=1)c.push(ie[pe]);for(let pe=0;pe<le.length;pe+=1)le[pe].min>0&&c.push(le[pe]);for(let pe of Object.keys(ln)){let Oe=Js(l,ln[pe],null);ln[pe]=Oe.map(function(it){return it.mesh})}$i=Js(l,[$i],null)[0].mesh,ji=Js(l,[ji].concat(sr),null)[0].mesh,sr.length=0,$i.visible=!1,ji.visible=!1,ir(Hr)}cd();let Yc=0;function hd(k){Yc=Math.max(0,Math.min(3,Math.round(Number.isFinite(k)?k:0)));let X=ef(Yc);for(let ie=0;ie<c.length;ie+=1){let le=c[ie];le.mesh.visible=X>=le.min-1e-9}}function ud(k,X){let ie=X&&X.paint?Xf(X.paint):null;ie&&ie.color?(f.color.set(ie.color),u.color.set(ie.dark||ie.color)):k&&k.color?(f.color.set(k.color),u.color.set(k.dark||i.paintDark)):(f.color.set(i.paint),u.color.set(i.paintDark));let le=X&&X.rims||Yf("stock");if(le){b.color.set(le.color),le.metalness!=null&&(b.metalness=le.metalness),le.roughness!=null&&(b.roughness=le.roughness);let pe=le.radius||1;_a.forEach(function(Oe){Oe.scale.set(1,pe,pe)})}let ve=X&&X.spoiler||"stock";if(ve==="stock"?k&&k.design&&k.design.spoilerOn===!1?ir("none"):ir(Wc(n.spoiler)):ir("none"),$i.visible=ve==="lip",ji.visible=ve==="wing",sr.forEach(function(pe){pe.visible=ve==="wing"}),gn){let pe=Or(X&&X.decal||"none");gn.visible=pe,pe&&(gn.position.set(0,z+(z-I)*.05,(J+q)*.5),gn.scale.set(ee*1.34,1,Math.max(.4,(J-q)*.84)))}}let qc=!1;function fd(k){let X=!!k;if(X===qc)return;qc=X,w.emissiveIntensity=cc(X),w.emissive.set(rf(X)),Dc.opacity=X?.85:.2;let ie=sf(X);for(let le=0;le<ya.length;le+=1)ya[le].scale.set(.82*ie,.82*ie,1)}function dd(){l.parent&&l.parent.remove(l);let k=new Set,X=new Set;l.traverse(function(ie){ie.geometry&&!k.has(ie.geometry)&&(k.add(ie.geometry),typeof ie.geometry.dispose=="function"&&ie.geometry.dispose());let le=ie.material?Array.isArray(ie.material)?ie.material:[ie.material]:[];for(let ve=0;ve<le.length;ve+=1){let pe=le[ve];!pe||X.has(pe)||(X.add(pe),!(pe===a.rubber||pe===a.blob||pe===a.trim||pe===a.chrome||pe===a.plate)&&typeof pe.dispose=="function"&&pe.dispose())}}),xn&&typeof xn.dispose=="function"&&xn.dispose()}let rr=!1;function pd(k){let X=!!k;if(X===rr)return;rr=X;let ie=pa(rr);R.emissiveIntensity=ie.lamp;let le=rr?1:.24/.72,ve=rr?1:.38/.78;nn.opacity=ie.halo*le;for(let pe=0;pe<Ci.length;pe+=1)Ci[pe].scale.set(ie.haloScale*ve,ie.haloScale*ve,1);Ji&&(Ji.opacity=ie.beam)}return{group:l,wheels:Gc,steerPivots:Vc,setBrake:fd,setNight:pd,setDetail:hd,radius:D,paintMat:f,darkMat:u,applyLook:ud,dispose:dd}}function Ic(i,e){let t=Zs(null),n=xa(t,{shadows:!0,player:!0}),s=Ks(null),r=new It;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new zt(.18,1.05,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.525);let a=new ft({color:3123455,transparent:!0,opacity:.72,blending:Ft,depthWrite:!1}),l=new ft({color:14678015,transparent:!0,opacity:.92,blending:Ft,depthWrite:!1}),c=new It;[-.45,.45].forEach(T=>{let F=new Ye(o,a);F.position.set(T,.42,0),c.add(F);let $=new Ye(o,l);$.position.set(T,.42,0),$.scale.set(.42,.42,.55),c.add($)}),c.position.z=-t.shape.length/2-.06,c.visible=!1,r.add(c);let h=null,f=1,u=0,d=0,g=0,x=1,m=0;function p(T){h=T||null}function M(){if(!h){f=1,u=0,d=0,g=0,x=0,m=1;return}h.updateMatrixWorld();let T=h.matrixWorld.elements;f=T[0],u=T[1],d=T[2],g=T[4],x=T[5],m=T[6]}function y(T,F,$){let G=new Float32Array(T*18),ge=new Float32Array(T*24),me=$?new Float32Array(T*12):null,xe=new mt;xe.setAttribute("position",new st(G,3)),xe.setAttribute("color",new st(ge,4)),me&&xe.setAttribute("uv",new st(me,2)),xe.setDrawRange(0,0);let ke=new Ye(xe,F);return ke.frustumCulled=!1,ke.visible=!1,i.add(ke),{geo:xe,mesh:ke,pos:G,col:ge,uv:me,count:0,shown:0}}function b(T,F,$,G,ge,me,xe,ke,Fe,fe,Ce,Q,ze,ue,Ee,Ve,$e,We,Ue,ye,B,Te){let Se=T.pos,Xe=T.col,He=F*18,rt=F*24,ct=[$,me,Fe,$,Fe,Q],vt=[G,xe,fe,G,fe,ze],Rt=[ge,ke,Ce,ge,Ce,ue];for(let je=0;je<6;je+=1)Se[He+je*3]=ct[je],Se[He+je*3+1]=vt[je],Se[He+je*3+2]=Rt[je],Xe[rt+je*4]=Ee,Xe[rt+je*4+1]=Ve,Xe[rt+je*4+2]=$e,Xe[rt+je*4+3]=We;if(T.uv){let je=T.uv,kt=F*12,jt=[Ue,B,B,Ue,B,Ue],oi=[ye,ye,Te,ye,Te,Te];for(let mn=0;mn<6;mn+=1)je[kt+mn*2]=jt[mn],je[kt+mn*2+1]=oi[mn]}}function R(T,F){if(T.count=F,T.geo.attributes.position&&(T.geo.attributes.position.needsUpdate=!0,T.geo.attributes.color.needsUpdate=!0,T.geo.attributes.uv&&(T.geo.attributes.uv.needsUpdate=!0)),F<=0){T.shown=0,T.geo.setDrawRange(0,0),T.mesh.visible=!1;return}T.shown=F,T.geo.setDrawRange(0,F*6),T.mesh.visible=!0}let w=y(In.skidMarks,new ft({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);w.mesh.renderOrder=1;let A=[];for(let T=0;T<In.skidMarks;T+=1)A.push({x:0,z:0,heading:0,life:0,alpha:.55});let D=0,v=0;function _(T,F,$,G){let ge=A[D];D=(D+1)%A.length,ge.x=T,ge.z=F,ge.heading=$,ge.life=o2,ge.alpha=G??.55,v+=1}let E=y(In.smokePuffs,new ft({map:Pc().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);E.mesh.renderOrder=3;let L=[];for(let T=0;T<In.smokePuffs;T+=1)L.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:Rc,drift:0});let V=0,I=0;function O(T,F,$){let G=$||{},ge=L[V];V=(V+1)%L.length,ge.x=T,ge.y=G.y!=null?G.y:.45,ge.z=F,ge.size=G.size!=null?G.size:1.5,ge.alpha=G.alpha!=null?G.alpha:.3,ge.life=Rc,ge.lifeMax=Rc,ge.drift=(Math.random()-.5)*.5,I+=1}let z=In.sparks!=null?In.sparks:36,Z=y(In.trailGhosts+z,new ft({color:16777215,vertexColors:!0,transparent:!0,blending:Ft,depthWrite:!1}),!1);Z.mesh.renderOrder=4;let Y=[];for(let T=0;T<In.trailGhosts;T+=1)Y.push({x:0,z:0,heading:0,life:0});let J=0,q=0;function W(T,F,$){let G=Y[J];J=(J+1)%Y.length,G.x=T,G.z=F,G.heading=$,G.life=jf}let ee=[];for(let T=0;T<z;T+=1)ee.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let K=0;function U(T,F,$,G,ge,me){let xe=Math.max(1,Math.min(G!=null?G|0:12,ee.length)),ke=Math.max(.2,ge??1);for(let Fe=0;Fe<xe;Fe+=1){let fe=ee[K];K=(K+1)%ee.length;let Ce=$+(Math.random()-.5)*3,Q=2.4+Math.random()*4.2+ke*2.4;fe.x=T+(Math.random()-.5)*.5,fe.y=.35+Math.random()*.5,fe.z=F+(Math.random()-.5)*.5,fe.vx=Math.sin(Ce)*Q,fe.vy=1.4+Math.random()*3.2*ke,fe.vz=Math.cos(Ce)*Q,fe.lifeMax=.26+Math.random()*.36+ke*.08,fe.life=fe.lifeMax,fe.size=.075+Math.random()*.075,fe.warm=me??.75}}function ae(T,F){r.position.set(T.x,0,T.z),r.rotation.y=T.heading,Ne=df(T.driftAngle,F);for(let $=0;$<n.steerPivots.length;$+=1)n.steerPivots[$].rotation.y=F*.42}let _e=0,se=0,be=0,Ne=0;function Le(T,F,$){let G=$&&typeof $=="object"?$:{braking:!!$};if(_e+=T,n.setBrake(!!G.braking),F&&T>0){let Ce=Jf(F.speed,T,n.radius);for(let Q=0;Q<n.wheels.length;Q+=1)n.wheels[Q].rotation.x+=Ce}let ge=ff(G.throttle||0,G.braking?1:0,F?F.speed:0);T>0&&(se+=(ge-se)*Math.min(1,T*9),be+=(Ne-be)*Math.min(1,T*10)),r.rotation.x=se,r.rotation.z=be;for(let Ce=0;Ce<A.length;Ce+=1){let Q=A[Ce];Q.life<=0||(Q.life-=T,Q.life<0&&(Q.life=0))}for(let Ce=0;Ce<L.length;Ce+=1){let Q=L[Ce];Q.life<=0||(Q.life-=T,Q.life<0&&(Q.life=0),Q.y+=T*1.55,Q.x+=Q.drift*T)}let me=!!(G.feel&&F);me&&F.speed>10&&!G.nitro?(q-=T,q<=0&&(q=.045,W(F.x,F.z,F.heading))):q=0;for(let Ce=0;Ce<Y.length;Ce+=1){let Q=Y[Ce];if(!(Q.life<=0)&&(Q.life-=T,Q.life<=0||!me)){Q.life=0;continue}}for(let Ce=0;Ce<ee.length;Ce+=1){let Q=ee[Ce];Q.life<=0||(Q.life-=T,Q.life<0&&(Q.life=0),Q.vy-=11*T,Q.x+=Q.vx*T,Q.y+=Q.vy*T,Q.z+=Q.vz*T,Q.y<.05&&(Q.y=.05,Q.vy*=-.35,Q.vx*=.55,Q.vz*=.55))}M();let xe=0;for(let Ce=0;Ce<A.length;Ce+=1){let Q=A[Ce];if(Q.life<=0)continue;let ze=Math.min(1,Q.life/1.4),ue=Math.cos(Q.heading),Ee=-Math.sin(Q.heading),Ve=Math.sin(Q.heading),$e=Math.cos(Q.heading),We=.17,Ue=.9,ye=Q.x-ue*We+Ve*Ue,B=Q.z-Ee*We+$e*Ue,Te=Q.x+ue*We+Ve*Ue,Se=Q.z+Ee*We+$e*Ue,Xe=Q.x+ue*We-Ve*Ue,He=Q.z+Ee*We-$e*Ue,rt=Q.x-ue*We-Ve*Ue,ct=Q.z-Ee*We-$e*Ue;b(w,xe,ye,.048,B,Te,.048,Se,Xe,.048,He,rt,.048,ct,.025,.031,.045,.66*Q.alpha*ze),xe+=1}R(w,xe);let ke=0;for(let Ce=0;Ce<L.length;Ce+=1){let Q=L[Ce];if(Q.life<=0)continue;let ze=Q.life/Q.lifeMax,ue=Q.size*(1+(1-ze)*1.85)*.5,Ee=Q.x-f*ue-g*ue,Ve=Q.y-u*ue-x*ue,$e=Q.z-d*ue-m*ue,We=Q.x+f*ue-g*ue,Ue=Q.y+u*ue-x*ue,ye=Q.z+d*ue-m*ue,B=Q.x+f*ue+g*ue,Te=Q.y+u*ue+x*ue,Se=Q.z+d*ue+m*ue,Xe=Q.x-f*ue+g*ue,He=Q.y-u*ue+x*ue,rt=Q.z-d*ue+m*ue,ct=Q.alpha*Math.pow(Math.max(0,ze),1.2);b(E,ke,Ee,Ve,$e,We,Ue,ye,B,Te,Se,Xe,He,rt,.8,.86,.94,ct,0,0,1,1),ke+=1}R(E,ke);let Fe=0;for(let Ce=0;Ce<Y.length;Ce+=1){let Q=Y[Ce];if(Q.life<=0||!me)continue;let ze=Q.life/jf,ue=Math.cos(Q.heading),Ee=-Math.sin(Q.heading),Ve=Math.sin(Q.heading),$e=Math.cos(Q.heading),We=.95,Ue=1.9,ye=Q.x-ue*We+Ve*Ue,B=Q.z-Ee*We+$e*Ue,Te=Q.x+ue*We+Ve*Ue,Se=Q.z+Ee*We+$e*Ue,Xe=Q.x+ue*We-Ve*Ue,He=Q.z+Ee*We-$e*Ue,rt=Q.x-ue*We-Ve*Ue,ct=Q.z-Ee*We-$e*Ue;b(Z,Fe,ye,.05,B,Te,.05,Se,Xe,.05,He,rt,.05,ct,1,.4,.2,.2*ze),Fe+=1}for(let Ce=0;Ce<ee.length;Ce+=1){let Q=ee[Ce];if(Q.life<=0)continue;let ze=Q.life/Q.lifeMax,ue=Q.size*(.35+ze*.65)*.5,Ee=Q.x-f*ue-g*ue,Ve=Q.y-u*ue-x*ue,$e=Q.z-d*ue-m*ue,We=Q.x+f*ue-g*ue,Ue=Q.y+u*ue-x*ue,ye=Q.z+d*ue-m*ue,B=Q.x+f*ue+g*ue,Te=Q.y+u*ue+x*ue,Se=Q.z+d*ue+m*ue,Xe=Q.x-f*ue+g*ue,He=Q.y-u*ue+x*ue,rt=Q.z-d*ue+m*ue;b(Z,Fe,Ee,Ve,$e,We,Ue,ye,B,Te,Se,Xe,He,rt,1,.55+Q.warm*.35,.18+Q.warm*.3,ze),Fe+=1}R(Z,Fe);let fe=!!G.nitro;if(c.visible=fe,fe){let Ce=.9+Math.sin(_e*47)*.16+Math.random()*.25;c.scale.set(1.05,1.05,Ce*1.05),me&&(q-=T,q<=0&&(q=.03,W(F.x,F.z,F.heading)))}}let Ze=!1,N=0;function he(T,F){let $=Ks(T||null);if($!==s){let G=Zs(T||null),ge=xa(G,{shadows:!0,player:!0});r.add(ge.group),r.remove(n.group),n.dispose(),n=ge,t=G,s=$,c.position.z=-G.shape.length/2-.06,n.setNight(Ze),n.setDetail(N)}n.applyLook(T,F)}function re(T){Ze=!!T,n.setNight(Ze)}function Me(T){N=T,n.setDetail(N)}he(null,null);let ce=e||{};(ce.color||ce.dark)&&he({color:ce.color||t.paint,dark:ce.dark||t.paintDark},null);let De=null;function Re(T,F){if(!T){De&&(De.visible=!1);return}let $=document.createElement("canvas");$.width=256,$.height=64;let G=$.getContext("2d"),ge=F||"#f4f7fb";G.clearRect(0,0,256,64),G.fillStyle="rgba(6,9,17,0.82)",G.fillRect(6,8,244,48),G.strokeStyle=ge,G.lineWidth=4,G.strokeRect(8,10,240,44),G.font="bold 32px system-ui, sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillStyle=ge,G.fillText(String(T).toUpperCase(),128,34);let me=new Xt($);if(me.colorSpace=ut,!De)De=new Ns(new Hi({map:me,transparent:!0,depthWrite:!1})),De.position.set(0,2.4,0),De.scale.set(2.4,.6,1),De.renderOrder=6,r.add(De);else{let xe=De.material.map;De.material.map=me,De.material.needsUpdate=!0,xe&&xe!==me&&xe.dispose(),De.visible=!0}}function C(){for(let T=0;T<A.length;T+=1)A[T].life=0;for(let T=0;T<L.length;T+=1)L[T].life=0;for(let T=0;T<Y.length;T+=1)Y[T].life=0;for(let T=0;T<ee.length;T+=1)ee[T].life=0}function S(){let T=0;for(let G=0;G<A.length;G+=1)A[G].life>0&&(T+=1);let F=0;for(let G=0;G<L.length;G+=1)L[G].life>0&&(F+=1);let $=0;for(let G=0;G<ee.length;G+=1)ee[G].life>0&&($+=1);return{skids:{pooled:A.length,active:T,cap:In.skids,dropped:v},smoke:{pooled:L.length,active:F,cap:In.smoke,puffed:I},sparks:{pooled:ee.length,active:$,cap:z},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:ae,setCamera:p,setDesign:he,setNight:re,setDetail:Me,setLabel:Re,dropSkid:_,puff:O,burst:U,clearEffects:C,update:Le,stats:S}}function td(i){let e=new Ge(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],f=h.color||[1,1,1],u=c*s,d=c*t.length;for(let g=0;g<s;g+=1){let x=g*3,m=t[x+1],p=m+.5,M=h.topX!=null?1+(h.topX-1)*p:1,y=h.topZ!=null?1+(h.topZ-1)*p:1;r[d+x]=t[x]*h.w*M+h.x,r[d+x+1]=m*h.h+h.y,r[d+x+2]=t[x+2]*h.d*y+h.z,o[d+x]=n[x],o[d+x+1]=n[x+1],o[d+x+2]=n[x+2];let b=(u+g)*3;a[b]=f[0],a[b+1]=f[1],a[b+2]=f[2]}}e.dispose();let l=new mt;return l.setAttribute("position",new st(r,3)),l.setAttribute("normal",new st(o,3)),l.setAttribute("color",new st(a,3)),i.some(c=>c.topX!=null||c.topZ!=null)&&l.computeVertexNormals(),l.computeBoundingSphere(),l}function nd(i){let e=new It;e.visible=!1,i.add(e);let t=td([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new ft({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new Ye(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function id(i,e=20){let t=Math.max(1,Math.floor(e)),n=new It;n.visible=!1,i.add(n);let s=[1,1,1],r=[.07,.1,.14],o=[.03,.03,.035],a=[.34,.36,.4],l=[24,14,8],c=[14,.2,.1],f=td([{w:1.86,h:.42,d:4,x:0,y:.6,z:0,color:s},{w:1.74,h:.12,d:1.25,x:0,y:.86,z:1.25,color:s},{w:1.74,h:.1,d:.82,x:0,y:.85,z:-1.55,color:s},{w:1.6,h:.44,d:1.9,x:0,y:1.06,z:-.18,color:r,topX:.8,topZ:.66},{w:1.32,h:.08,d:1.28,x:0,y:1.3,z:-.2,color:s},{w:1.72,h:.07,d:.34,x:0,y:.99,z:-1.94,color:[.06,.07,.09]},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:1.22,color:o},{w:.52,h:.22,d:.06,x:-.9,y:.4,z:1.22,color:a},{w:.52,h:.22,d:.06,x:.9,y:.4,z:1.22,color:a},{w:.42,h:.11,d:.06,x:-.54,y:.74,z:2,color:l},{w:.42,h:.11,d:.06,x:.54,y:.74,z:2,color:l},{w:.48,h:.1,d:.06,x:-.54,y:.76,z:-2,color:c},{w:.48,h:.1,d:.06,x:.54,y:.76,z:-2,color:c}]),u=new Qo({vertexColors:!0}),d=new Sn(f,u,t);d.count=0,d.frustumCulled=!1,d.renderOrder=2,n.add(d);let g=new pt,x=new Be;function m(M){let y=Array.isArray(M)?M:[],b=Math.min(t,y.length);if(b<=0){d.count=0,n.visible=!1;return}d.count=b,n.visible=!0;for(let R=0;R<b;R+=1){let w=y[R],A=Number.isFinite(w.x)?w.x:0,D=Number.isFinite(w.z)?w.z:0,v=Number.isFinite(w.heading)?w.heading:0,_=typeof w.color=="string"&&w.color?w.color:"#3a8fd0",E=(R*3+_.length)%6,L=E===0?1.13:E===2?.92:1,V=E===0?1.08:E===2?.94:1;g.makeRotationY(v),g.scale({x:1,y:V,z:L}),g.setPosition(A,0,D),d.setMatrixAt(R,g);try{x.set(_)}catch{x.set("#3a8fd0")}d.setColorAt(R,x)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}function p(){n.visible=!1}return{group:n,mesh:d,setCars:m,hide:p}}var sd=.66,f2=17*Math.PI/180,d2=5.75;function p2(i){if(!i)return null;let e=new Bi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ut,e.toneMapping=Lr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Ds,n=new $t(34,1,.1,40),s=new Os(15004159,1909804,.95);t.add(s);let r=new Si(16777215,2.7);r.position.set(4.5,7.5,6),t.add(r);let o=new Si(9426175,1.9);o.position.set(-6,4.5,-5),t.add(o);let a=new It,l=new Ye(new yt(2.35,2.5,.14,48),new de({color:1778219,roughness:.32,metalness:.6}));l.position.y=-.07,a.add(l);let c=new jo(2.28,2.36,64);c.rotateX(-Math.PI/2);let h=new Ye(c,new ft({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let f=new It;t.add(f);let u="high",d=Ec(u),g=!1,x=0,m=0,p=-1,M=!1,y=null,b="",R=4.15,w=.78;function A(){d=Ec(u);let z=window.devicePixelRatio||1,Z=Math.min(z,d.pixelRatioCap);e.getPixelRatio()!==Z&&e.setPixelRatio(Z),o.visible=d.lights>=3,p=-1}function D(){let z=Math.max(1,i.clientWidth||i.width||320),Z=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(z*e.getPixelRatio())||i.height!==Math.round(Z*e.getPixelRatio()))&&e.setSize(z,Z,!1);let Y=z/Z;n.aspect!==Y&&(n.aspect=Y,n.updateProjectionMatrix());let J=Math.max(.86,Math.min(1.18,R/4.15)),q=Math.max(1,1.18/Y),W=d2*J*q;n.position.set(Math.sin(sd)*W,Math.tan(f2)*W,Math.cos(sd)*W),n.lookAt(0,w*Math.min(1,q),0)}function v(z){let Z=z==="low"?"low":"high";Z!==u&&(u=Z,A())}function _(z){let Z=y,Y=Zs(z||null),J=xa(Y,{shadows:!1,player:!1});J.group.position.y=.02,J.setNight(M),J.setBrake(!1),y=J,b=Ks(z||null);let q=Y.shape||{};R=q.length||4.15,w=.48+(q.roofHeight||1.35)*.22,f.add(J.group),Z&&typeof Z.dispose=="function"&&Z.dispose()}function E(z,Z){let Y=Ks(z||null);(!y||Y!==b)&&_(z||null),y.applyLook(z||null,Z||null),g&&(p=-1)}function L(z){M=!!z,y&&y.setNight(M)}function V(z){g=!!z,m=0,p=-1,g&&(y||_(null),x=0,D(),y.setBrake(!1))}function I(z){if(!g||!y||(m===0&&(m=z),p>=0&&z-p<1e3/d.fpsCap-.5))return!1;let Z=Math.min(.1,Math.max(0,(z-m)/1e3));return m=z,p=z,x+=Z,f.rotation.y=-.14+Math.sin(x*$f*1.15)*.22,y.setBrake(!1),D(),e.render(t,n),!0}function O(){g&&(D(),p=-1)}return A(),E(null,null),{setActive:V,setQuality:v,setCar:E,setNight:L,render:I,resize:O}}function Vb(i){let e=Hf(i),t=Ic(e.scene);t.setCamera(e.camera);let n=nd(e.scene),s=id(e.scene,20);s.hide();let r=Ic(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{p2 as createShowroom,Vb as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
