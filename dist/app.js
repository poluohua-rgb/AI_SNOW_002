(()=>{var xl="170";var pf=0,th=1,mf=2;var Wo=1,gf=2,Vn=3,di=0,je=1,Wn=2,hi=0,ui=1,Mn=2,eh=3,nh=4,xf=5,Pi=100,_f=101,vf=102,yf=103,Mf=104,bf=200,Sf=201,wf=202,Ef=203,Wa=204,Xa=205,Af=206,Tf=207,Rf=208,Cf=209,If=210,Pf=211,Lf=212,Df=213,Uf=214,qa=0,Ya=1,$a=2,_s=3,Za=4,Ja=5,Ka=6,Qa=7,_l=0,Nf=1,Ff=2,fi=0,Of=1,Bf=2,zf=3,kf=4,Hf=5,Vf=6,Gf=7;var uu=300,vs=301,ys=302,ja=303,tc=304,Xo=306,rr=1e3,Di=1001,ec=1002,rn=1003,Wf=1004;var Tr=1005;var Cn=1006,ca=1007;var Ui=1008;var $n=1009,fu=1010,du=1011,or=1012,vl=1013,Ni=1014,In=1015,yr=1016,yl=1017,Ml=1018,Ms=1020,pu=35902,mu=1021,gu=1022,yn=1023,xu=1024,_u=1025,ms=1026,bs=1027,bl=1028,Sl=1029,vu=1030,wl=1031;var El=1033,so=33776,ro=33777,oo=33778,ao=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,yc=37819,Mc=37820,bc=37821,co=36492,Sc=36494,wc=36495,yu=36283,Ec=36284,Ac=36285,Tc=36286;var lo=2300,Rc=2301,la=2302,ih=2400,sh=2401,rh=2402;var Xf=3200,qf=3201;var Mu=0,Yf=1,ci="",We="srgb",Ts="srgb-linear",qo="linear",de="srgb";var $i=7680;var oh=519,$f=512,Zf=513,Jf=514,bu=515,Kf=516,Qf=517,jf=518,td=519,Cc=35044;var ah="300 es",Xn=2e3,ho=2001,pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,Ic=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function ed(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],M=s[4],v=s[7],O=s[2],R=s[5],C=s[8];return r[0]=o*x+a*y+c*O,r[3]=o*m+a*M+c*R,r[6]=o*d+a*v+c*C,r[1]=l*x+h*y+u*O,r[4]=l*m+h*M+u*R,r[7]=l*d+h*v+u*C,r[2]=f*x+p*y+g*O,r[5]=f*m+p*M+g*R,r[8]=f*d+p*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new Kt;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){let i=uo("canvas");return i.style.display="block",i}var ch={};function js(i){i in ch||(ch[i]=!0,console.warn(i))}function id(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lh=[.64,.33,.3,.6,.15,.06],hh=[.2126,.7152,.0722],uh=[.3127,.329],fh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Ts]:{primaries:lh,whitePoint:uh,transfer:qo,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:lh,whitePoint:uh,transfer:de,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var Zi,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=uo("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ad=0,tn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=Cn,o=Ui,a=yn,c=$n,l=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=qn(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=uu;tn.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(p+1)/2,O=(d+1)/2,R=(h+f)/4,C=(u+x)/4,D=(g+m)/4;return M>v&&M>O?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=C/n):v>O?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=D/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*x,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let O=Math.sqrt(M),R=Math.atan2(O,d*y);m=Math.sin(m*R)/O,a=Math.sin(a*R)/O}let v=a*y;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let O=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=O,l*=O,h*=O,u*=O}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new N,ph=new bn,Jn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Cr.subVectors(this.max,Gs),Ji.subVectors(t.a,Gs),Ki.subVectors(t.b,Gs),Qi.subVectors(t.c,Gs),ni.subVectors(Ki,Ji),ii.subVectors(Qi,Ki),wi.subVectors(Ji,Qi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-wi.z,wi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,wi.z,0,-wi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-wi.y,wi.x,0];return!ma(e,Ji,Ki,Qi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,Ji,Ki,Qi,Cr))?!1:(Ir.crossVectors(ni,ii),e=[Ir.x,Ir.y,Ir.z],ma(e,Ji,Ki,Qi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new N,new N,new N,new N,new N,new N,new N,new N],xn=new N,Rr=new Jn,Ji=new N,Ki=new N,Qi=new N,ni=new N,ii=new N,wi=new N,Gs=new N,Cr=new N,Ir=new N,Ei=new N;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ei.fromArray(i,r);let a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cd=new Jn,Ws=new N,ga=new N,mi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(ga)),this.expandByPoint(Ws.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new N,xa=new N,Pr=new N,si=new N,_a=new N,Lr=new N,va=new N,mo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pr),a=si.dot(this.direction),c=-si.dot(Pr),l=si.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xa).addScaledVector(Pr,f),p}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),Lr.subVectors(n,t),va.crossVectors(_a,Lr);let o=this.direction.dot(va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let c=a*this.direction.dot(Lr.crossVectors(si,Lr));if(c<0)return null;let l=a*this.direction.dot(_a.cross(si));if(l<0||c+l>o)return null;let h=-a*si.dot(va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,hd)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Dr.crossVectors(nn,ri),s[0]=ri.x,s[4]=Dr.x,s[8]=nn.x,s[1]=ri.y,s[5]=Dr.y,s[9]=nn.y,s[2]=ri.z,s[6]=Dr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],M=n[7],v=n[11],O=n[15],R=s[0],C=s[4],D=s[8],w=s[12],S=s[1],L=s[5],Y=s[9],B=s[13],Z=s[2],nt=s[6],J=s[10],dt=s[14],j=s[3],yt=s[7],pt=s[11],Pt=s[15];return r[0]=o*R+a*S+c*Z+l*j,r[4]=o*C+a*L+c*nt+l*yt,r[8]=o*D+a*Y+c*J+l*pt,r[12]=o*w+a*B+c*dt+l*Pt,r[1]=h*R+u*S+f*Z+p*j,r[5]=h*C+u*L+f*nt+p*yt,r[9]=h*D+u*Y+f*J+p*pt,r[13]=h*w+u*B+f*dt+p*Pt,r[2]=g*R+x*S+m*Z+d*j,r[6]=g*C+x*L+m*nt+d*yt,r[10]=g*D+x*Y+m*J+d*pt,r[14]=g*w+x*B+m*dt+d*Pt,r[3]=y*R+M*S+v*Z+O*j,r[7]=y*C+M*L+v*nt+O*yt,r[11]=y*D+M*Y+v*J+O*pt,r[15]=y*w+M*B+v*dt+O*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,M=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,O=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,R=e*y+n*M+s*v+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=y*C,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*C,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*C,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*C,t[8]=v*C,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*C,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*d+e*a*d)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*C,t[12]=O*C,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,y=c*l,M=c*h,v=c*u,O=n.x,R=n.y,C=n.z;return s[0]=(1-(x+d))*O,s[1]=(p+v)*O,s[2]=(g-M)*O,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(f+d))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+M)*C,s[9]=(m-y)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let l=1/r,h=1/o,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===Xn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ho)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,g,x;if(a===Xn)g=(o+r)*u,x=-2*u;else if(a===ho)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new N,_n=new ee,ld=new N(0,0,0),hd=new N(1,1,1),ri=new N,Dr=new N,nn=new N,mh=new ee,gh=new bn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,xh=new N,ts=new bn,zn=new ee,Ur=new N,Xs=new N,fd=new N,dd=new bn,_h=new N(1,0,0),vh=new N(0,1,0),yh=new N(0,0,1),Mh={type:"added"},pd={type:"removed"},es={type:"childadded",child:null},ya={type:"childremoved",child:null},ze=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new hn,n=new bn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Kt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Xs,Ur,this.up):zn.lookAt(Ur,Xs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(zn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new N(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new N,kn=new N,Ma=new N,Hn=new N,ns=new N,is=new N,bh=new N,ba=new N,Sa=new N,wa=new N,Ea=new me,Aa=new me,Ta=new me,li=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),kn.subVectors(n,e),Ma.subVectors(t,e);let o=vn.dot(vn),a=vn.dot(kn),c=vn.dot(Ma),l=kn.dot(kn),h=kn.dot(Ma),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ea.setScalar(0),Aa.setScalar(0),Ta.setScalar(0),Ea.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ea,r.x),o.addScaledVector(Aa,r.y),o.addScaledVector(Ta,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),kn.subVectors(t,e),vn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),vn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),ba.subVectors(t,n);let c=ns.dot(ba),l=is.dot(ba);if(c<=0&&l<=0)return e.copy(n);Sa.subVectors(t,s);let h=ns.dot(Sa),u=is.dot(Sa);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ns,o);wa.subVectors(t,r);let p=ns.dot(wa),g=is.dot(wa);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(bh,a);let d=1/(m+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ed(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ra(o,r,t+1/3),this.g=Ra(o,r,t),this.b=Ra(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return se.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Be(Ge.r*255,0,255))*65536+Math.round(Be(Ge.g*255,0,255))*256+Math.round(Be(Ge.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=We){se.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Nr);let n=ua(oi.h,Nr.h,e),s=ua(oi.s,Nr.s,e),r=ua(oi.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Yt;Yt.NAMES=wu;var md=0,Kn=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=qn(),this.name="",this.blending=ui,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ze=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new N,Fr=new xt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}};var xo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=0,ln=new ee,Ca=new ze,ss=new N,sn=new Jn,qs=new Jn,Oe=new N,Te=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?_o:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(sn.min,qs.min),sn.expandByPoint(Oe),Oe.addVectors(sn.max,qs.max),sn.expandByPoint(Oe)):(sn.expandByPoint(qs.min),sn.expandByPoint(qs.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),Oe.add(ss)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new N,c[D]=new N;let l=new N,h=new N,u=new N,f=new xt,p=new xt,g=new xt,x=new N,m=new N;function d(D,w,S){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[D].add(x),a[w].add(x),a[S].add(x),c[D].add(m),c[w].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,w=y.length;D<w;++D){let S=y[D],L=S.start,Y=S.count;for(let B=L,Z=L+Y;B<Z;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new N,v=new N,O=new N,R=new N;function C(D){O.fromBufferAttribute(s,D),R.copy(O);let w=a[D];M.copy(w),M.sub(O.multiplyScalar(O.dot(w))).normalize(),v.crossVectors(R,w);let L=v.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,L)}for(let D=0,w=y.length;D<w;++D){let S=y[D],L=S.start,Y=S.count;for(let B=L,Z=L+Y;B<Z;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new ee,Ai=new mo,Or=new mi,wh=new N,Br=new N,zr=new N,kr=new N,Ia=new N,Hr=new N,Eh=new N,Vr=new N,le=class extends ze{constructor(t=new Te,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ia.fromBufferAttribute(u,t),o?Hr.addScaledVector(Ia,h):Hr.addScaledVector(Ia.sub(e),h))}e.add(Hr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Or.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Or,wh)===null||Ai.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,O=M;v<O;v+=3){let R=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=Gr(this,d,t,n,l,h,u,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Gr(this,o,t,n,l,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,O=M;v<O;v+=3){let R=v,C=v+1,D=v+2;s=Gr(this,d,t,n,l,h,u,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,M=m+1,v=m+2;s=Gr(this,o,t,n,l,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xd(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vr);return l<e.near||l>e.far?null:{distance:l,point:Vr.clone(),object:i}}function Gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Br),i.getVertexPosition(c,zr),i.getVertexPosition(l,kr);let h=xd(i,t,e,n,Br,zr,kr,Eh);if(h){let u=new N;li.getBarycoord(Eh,Br,zr,kr,u),s&&(h.uv=li.getInterpolatedAttribute(s,a,c,l,u,new xt)),r&&(h.uv1=li.getInterpolatedAttribute(r,a,c,l,u,new xt)),o&&(h.normal=li.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};li.getNormal(Br,zr,kr,f.normal),h.face=f,h.barycoord=u}return h}var Fi=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,d,y,M,v,O,R,C,D,w){let S=v/C,L=O/D,Y=v/2,B=O/2,Z=R/2,nt=C+1,J=D+1,dt=0,j=0,yt=new N;for(let pt=0;pt<J;pt++){let Pt=pt*L-B;for(let Xt=0;Xt<nt;Xt++){let te=Xt*S-Y;yt[x]=te*y,yt[m]=Pt*M,yt[d]=Z,l.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[d]=R>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Xt/C),u.push(1-pt/D),dt+=1}}for(let pt=0;pt<D;pt++)for(let Pt=0;Pt<C;Pt++){let Xt=f+Pt+nt*pt,te=f+Pt+nt*(pt+1),ot=f+(Pt+1)+nt*(pt+1),vt=f+(Pt+1)+nt*pt;c.push(Xt,te,vt),c.push(te,ot,vt),j+=6}a.addGroup(p,j,w),p+=j,f+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function _d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var vd={clone:Ss,merge:$e},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new N,Ah=new xt,Th=new xt,Xe=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Th),e.subVectors(Th,Ah)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,Uc=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new Xe(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Xe(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Xe(rs,os,t,e);a.layers=this.layers,this.add(a);let c=new Xe(rs,os,t,e);c.layers=this.layers,this.add(c);let l=new Xe(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yo=class extends tn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:hi});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Cn),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pa=new N,bd=new N,Sd=new Kt,Gn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pa.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new mi,Wr=new N,ar=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+o,f+h,m+g,v+y).normalize(),n[3].setComponents(c-o,f-h,m-g,v-y).normalize(),n[4].setComponents(c-a,f-u,m-x,v-M).normalize(),e===Xn)n[5].setComponents(c+a,f+u,m+x,v+M).normalize();else if(e===ho)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Au(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gi=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let M=y+l*d,v=y+l*(d+1),O=y+1+l*(d+1),R=y+1+l*d;p.push(M,v,R),p.push(v,O,R)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Td,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Id,aomap_fragment:Pd,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:$d,cube_uv_reflection_fragment:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Qd,emissivemap_fragment:jd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:xp,envmap_vertex:ap,fog_vertex:cp,fog_pars_vertex:lp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:_p,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:bp,lights_physical_pars_fragment:Sp,lights_fragment_begin:wp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Ip,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Up,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Op,morphcolor_vertex:Bp,morphnormal_vertex:zp,morphtarget_pars_vertex:kp,morphtarget_vertex:Hp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:Qp,packing:jp,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:c0,shadowmask_pars_fragment:l0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:_0,transmission_pars_fragment:v0,uv_pars_fragment:y0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:w0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:T0,cube_vert:R0,cube_frag:C0,depth_vert:I0,depth_frag:P0,distanceRGBA_vert:L0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:z0,meshlambert_vert:k0,meshlambert_frag:H0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:$0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:K0,points_vert:Q0,points_frag:j0,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},wt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Tn={basic:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:$e([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:$e([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:$e([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:$e([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:$e([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:$e([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:$e([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:$e([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:$e([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:$e([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:$e([wt.lights,wt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Tn.physical={uniforms:$e([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Xr={r:0,b:0,g:0},Ri=new hn,sm=new ee;function rm(i,t,e,n,s,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1,v=g(y);v===null?d(a,c):v&&v.isColor&&(d(v,1),M=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Xo)?(h===void 0&&(h=new le(new Fi(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ss(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(M.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Ri)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==de,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new gi(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ss(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=se.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,M){y.getRGB(Xr,Eu(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:m}}function om(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,L,Y,B,Z){let nt=!1,J=u(B,Y,L);r!==J&&(r=J,l(r.object)),nt=p(S,B,Y,Z),nt&&g(S,B,Y,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,v(S,L,Y,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,Y){let B=Y.wireframe===!0,Z=n[S.id];Z===void 0&&(Z={},n[S.id]=Z);let nt=Z[L.id];nt===void 0&&(nt={},Z[L.id]=nt);let J=nt[B];return J===void 0&&(J=f(c()),nt[B]=J),J}function f(S){let L=[],Y=[],B=[];for(let Z=0;Z<e;Z++)L[Z]=0,Y[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,L,Y,B){let Z=r.attributes,nt=L.attributes,J=0,dt=Y.getAttributes();for(let j in dt)if(dt[j].location>=0){let pt=Z[j],Pt=nt[j];if(Pt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Pt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Pt=S.instanceColor)),pt===void 0||pt.attribute!==Pt||Pt&&pt.data!==Pt.data)return!0;J++}return r.attributesNum!==J||r.index!==B}function g(S,L,Y,B){let Z={},nt=L.attributes,J=0,dt=Y.getAttributes();for(let j in dt)if(dt[j].location>=0){let pt=nt[j];pt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor));let Pt={};Pt.attribute=pt,pt&&pt.data&&(Pt.data=pt.data),Z[j]=Pt,J++}r.attributes=Z,r.attributesNum=J,r.index=B}function x(){let S=r.newAttributes;for(let L=0,Y=S.length;L<Y;L++)S[L]=0}function m(S){d(S,0)}function d(S,L){let Y=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;Y[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),Z[S]!==L&&(i.vertexAttribDivisor(S,L),Z[S]=L)}function y(){let S=r.newAttributes,L=r.enabledAttributes;for(let Y=0,B=L.length;Y<B;Y++)L[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),L[Y]=0)}function M(S,L,Y,B,Z,nt,J){J===!0?i.vertexAttribIPointer(S,L,Y,Z,nt):i.vertexAttribPointer(S,L,Y,B,Z,nt)}function v(S,L,Y,B){x();let Z=B.attributes,nt=Y.getAttributes(),J=L.defaultAttributeValues;for(let dt in nt){let j=nt[dt];if(j.location>=0){let yt=Z[dt];if(yt===void 0&&(dt==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),dt==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),yt!==void 0){let pt=yt.normalized,Pt=yt.itemSize,Xt=t.get(yt);if(Xt===void 0)continue;let te=Xt.buffer,ot=Xt.type,vt=Xt.bytesPerElement,Et=ot===i.INT||ot===i.UNSIGNED_INT||yt.gpuType===vl;if(yt.isInterleavedBufferAttribute){let _=yt.data,V=_.stride,$=yt.offset;if(_.isInstancedInterleavedBuffer){for(let tt=0;tt<j.locationSize;tt++)d(j.location+tt,_.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_.meshPerAttribute*_.count)}else for(let tt=0;tt<j.locationSize;tt++)m(j.location+tt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let tt=0;tt<j.locationSize;tt++)M(j.location+tt,Pt/j.locationSize,ot,pt,V*vt,($+Pt/j.locationSize*tt)*vt,Et)}else{if(yt.isInstancedBufferAttribute){for(let _=0;_<j.locationSize;_++)d(j.location+_,yt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let _=0;_<j.locationSize;_++)m(j.location+_);i.bindBuffer(i.ARRAY_BUFFER,te);for(let _=0;_<j.locationSize;_++)M(j.location+_,Pt/j.locationSize,ot,pt,Pt*vt,Pt/j.locationSize*_*vt,Et)}}else if(J!==void 0){let pt=J[dt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(j.location,pt);break;case 3:i.vertexAttrib3fv(j.location,pt);break;case 4:i.vertexAttrib4fv(j.location,pt);break;default:i.vertexAttrib1fv(j.location,pt)}}}}y()}function O(){D();for(let S in n){let L=n[S];for(let Y in L){let B=L[Y];for(let Z in B)h(B[Z].object),delete B[Z];delete L[Y]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let Y in L){let B=L[Y];for(let Z in B)h(B[Z].object),delete B[Z];delete L[Y]}delete n[S.id]}function C(S){for(let L in n){let Y=n[L];if(Y[S.id]===void 0)continue;let B=Y[S.id];for(let Z in B)h(B[Z].object),delete B[Z];delete Y[S.id]}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function am(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==$n&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==In&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:O,maxSamples:R}}function lm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,M=y*4,v=d.clippingState||null;c.value=v,v=h(g,f,M,p);for(let O=0;O!==M;++O)v[O]=e[O];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=p;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hm(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=vs:a===tc&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===tc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mo=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,Rh=[.125,.215,.35,.446,.526,.582],Li=20,La=new Mo,Ch=new Yt,Da=null,Ua=0,Na=0,Fa=!1,Ii=(1+Math.sqrt(5))/2,as=1/Ii,Ih=[new N(-Ii,as,0),new N(Ii,as,0),new N(-as,0,Ii),new N(as,0,Ii),new N(0,Ii,-as),new N(0,Ii,as),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:yr,format:yn,colorSpace:Ts,depthBuffer:!1},s=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=fm(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,s){let a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ch),h.toneMapping=fi,h.autoClear=!1;let p=new Ze({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new le(new Fi,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Ch),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let M=this._cubeSize;qr(s,y*M,d>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,La)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(s-r-1)%Ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Li-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let d=[],y=0;for(let C=0;C<Li;++C){let D=C/x,w=Math.exp(-D*D/2);d.push(w),C===0?y+=w:C<m&&(y+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],O=3*v*(s>M-ds?s-M+ds:0),R=4*(this._cubeSize-v);qr(e,O,R,3*v,2*v),c.setRenderTarget(e),c.render(u,La)}};function um(i){let t=[],e=[],n=[],s=i,r=i-ds+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ds?c=Rh[o-i+ds-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),M=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,D=R>2?0:-1,w=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];y.set(w,x*g*R),M.set(f,m*g*R);let S=[R,R,R,R,R,R];v.set(S,d*g*R)}let O=new Te;O.setAttribute("position",new Ie(y,x)),O.setAttribute("uv",new Ie(M,m)),O.setAttribute("faceIndex",new Ie(v,d)),t.push(O),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ph(i,t,e){let n=new Zn(i,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fm(i,t,e){let n=new Float32Array(Li),s=new N(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Lh(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Dh(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function dm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===tc,h=c===vs||c===ys;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bo(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new bo(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mm(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let M=0,v=y.length;M<v;M+=3){let O=y[M+0],R=y[M+1],C=y[M+2];f.push(O,R,R,C,C,O)}}else if(g!==void 0){let y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let O=M+0,R=M+1,C=M+2;f.push(O,R,R,C,C,O)}}else return;let m=new(Su(f)?_o:xo)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*O*4*u),C=new po(R,v,O,u);C.type=In,C.needsUpdate=!0;let D=M*4;for(let S=0;S<u;S++){let L=m[S],Y=d[S],B=y[S],Z=v*O*4*S;for(let nt=0;nt<L.count;nt++){let J=nt*D;p===!0&&(s.fromBufferAttribute(L,nt),R[Z+J+0]=s.x,R[Z+J+1]=s.y,R[Z+J+2]=s.z,R[Z+J+3]=0),g===!0&&(s.fromBufferAttribute(Y,nt),R[Z+J+4]=s.x,R[Z+J+5]=s.y,R[Z+J+6]=s.z,R[Z+J+7]=0),x===!0&&(s.fromBufferAttribute(B,nt),R[Z+J+8]=s.x,R[Z+J+9]=s.y,R[Z+J+10]=s.z,R[Z+J+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new xt(v,O)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var So=class extends tn{constructor(t,e,n,s,r,o,a,c,l,h=ms){if(h!==ms&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ms&&(n=Ni),n===void 0&&h===bs&&(n=Ms),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tu=new tn,Uh=new So(1,1),Ru=new po,Cu=new Dc,Iu=new yo,Nh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yo(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Fe(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Fe(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Fe(e,n)}}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=bu,r=Uh):r=Tu,e.setTexture2D(t||r,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cu,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Iu,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ru,s)}function zm(i){switch(i){case 5126:return ym;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Tm;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}function km(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Gm(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Wm(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xm(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qm(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ym(i,t){i.uniform1iv(this.addr,t)}function $m(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function Jm(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tu,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cu,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Iu,r[o])}function sg(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ru,r[o])}function rg(i){switch(i){case 5126:return km;case 35664:return Hm;case 35665:return Vm;case 35666:return Gm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return $m;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return Qm;case 36295:return jm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}},Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function kh(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){let n=i.name,s=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),o=Oa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kh(e,l===void 0?new Fc(a,i,t):new Oc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Bc(a),kh(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);og(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ag=37297,cg=0;function lg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vh=new Kt;function hg(i){se._getMatrix(Vh,se.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case qo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(t),o)}else return s}function ug(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case Of:e="Linear";break;case Bf:e="Reinhard";break;case zf:e="Cineon";break;case kf:e="ACESFilmic";break;case Vf:e="AgX";break;case Gf:e="Neutral";break;case Hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yr=new N;function dg(){se.getLuminanceCoefficients(Yr);let i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function tr(i){return i!==""}function Wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(xg,vg)}var _g=new Map;function vg(i,t){let e=jt[t];if(e===void 0){let n=_g.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(yg,Mg)}function Mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Sg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case ys:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _l:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Ff:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=bg(e),l=Sg(e),h=wg(e),u=Eg(e),f=Ag(e),p=pg(e),g=mg(r),x=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),d.length>0&&(d+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),d=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?jt.tonemapping_pars_fragment:"",e.toneMapping!==fi?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=zc(o),o=Wh(o,e),o=Xh(o,e),a=zc(a),a=Wh(a,e),a=Xh(a,e),o=qh(o),a=qh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+m+o,v=y+d+a,O=Hh(s,s.VERTEX_SHADER,M),R=Hh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,O),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(O).trim(),Z=s.getShaderInfoLog(R).trim(),nt=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,R);else{let dt=Gh(s,O,"vertex"),j=Gh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+dt+`
`+j)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(B===""||Z==="")&&(J=!1);J&&(L.diagnostics={runnable:nt,programLog:Y,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:d}})}s.deleteShader(O),s.deleteShader(R),D=new xs(s,x),w=gg(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,ag)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=R,this}var Rg=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(i,t,e,n,s,r,o){let a=new go,c=new kc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,L,Y,B){let Z=Y.fog,nt=B.geometry,J=w.isMeshStandardMaterial?Y.environment:null,dt=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),j=dt&&dt.mapping===Xo?dt.image.height:null,yt=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let pt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Pt=pt!==void 0?pt.length:0,Xt=0;nt.morphAttributes.position!==void 0&&(Xt=1),nt.morphAttributes.normal!==void 0&&(Xt=2),nt.morphAttributes.color!==void 0&&(Xt=3);let te,ot,vt,Et;if(yt){let fe=Tn[yt];te=fe.vertexShader,ot=fe.fragmentShader}else te=w.vertexShader,ot=w.fragmentShader,c.update(w),vt=c.getVertexShaderID(w),Et=c.getFragmentShaderID(w);let _=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),$=B.isInstancedMesh===!0,tt=B.isBatchedMesh===!0,ct=!!w.map,H=!!w.matcap,q=!!dt,I=!!w.aoMap,ft=!!w.lightMap,st=!!w.bumpMap,ut=!!w.normalMap,mt=!!w.displacementMap,Ut=!!w.emissiveMap,St=!!w.metalnessMap,T=!!w.roughnessMap,b=w.anisotropy>0,X=w.clearcoat>0,E=w.dispersion>0,P=w.iridescence>0,U=w.sheen>0,it=w.transmission>0,at=b&&!!w.anisotropyMap,gt=X&&!!w.clearcoatMap,qt=X&&!!w.clearcoatNormalMap,ht=X&&!!w.clearcoatRoughnessMap,Tt=P&&!!w.iridescenceMap,Lt=P&&!!w.iridescenceThicknessMap,Vt=U&&!!w.sheenColorMap,Nt=U&&!!w.sheenRoughnessMap,ie=!!w.specularMap,Qt=!!w.specularColorMap,ge=!!w.specularIntensityMap,z=it&&!!w.transmissionMap,Rt=it&&!!w.thicknessMap,rt=!!w.gradientMap,lt=!!w.alphaMap,Dt=w.alphaTest>0,Ct=!!w.alphaHash,Zt=!!w.extensions,we=fi;w.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(we=i.toneMapping);let He={shaderID:yt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:ot,defines:w.defines,customVertexShaderID:vt,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:tt,batchingColor:tt&&B._colorsTexture!==null,instancing:$,instancingColor:$&&B.instanceColor!==null,instancingMorph:$&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_===null?i.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ts,alphaToCoverage:!!w.alphaToCoverage,map:ct,matcap:H,envMap:q,envMapMode:q&&dt.mapping,envMapCubeUVHeight:j,aoMap:I,lightMap:ft,bumpMap:st,normalMap:ut,displacementMap:f&&mt,emissiveMap:Ut,normalMapObjectSpace:ut&&w.normalMapType===Yf,normalMapTangentSpace:ut&&w.normalMapType===Mu,metalnessMap:St,roughnessMap:T,anisotropy:b,anisotropyMap:at,clearcoat:X,clearcoatMap:gt,clearcoatNormalMap:qt,clearcoatRoughnessMap:ht,dispersion:E,iridescence:P,iridescenceMap:Tt,iridescenceThicknessMap:Lt,sheen:U,sheenColorMap:Vt,sheenRoughnessMap:Nt,specularMap:ie,specularColorMap:Qt,specularIntensityMap:ge,transmission:it,transmissionMap:z,thicknessMap:Rt,gradientMap:rt,opaque:w.transparent===!1&&w.blending===ui&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:Dt,alphaHash:Ct,combine:w.combine,mapUv:ct&&x(w.map.channel),aoMapUv:I&&x(w.aoMap.channel),lightMapUv:ft&&x(w.lightMap.channel),bumpMapUv:st&&x(w.bumpMap.channel),normalMapUv:ut&&x(w.normalMap.channel),displacementMapUv:mt&&x(w.displacementMap.channel),emissiveMapUv:Ut&&x(w.emissiveMap.channel),metalnessMapUv:St&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:at&&x(w.anisotropyMap.channel),clearcoatMapUv:gt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(w.sheenRoughnessMap.channel),specularMapUv:ie&&x(w.specularMap.channel),specularColorMapUv:Qt&&x(w.specularColorMap.channel),specularIntensityMapUv:ge&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:Rt&&x(w.thicknessMap.channel),alphaMapUv:lt&&x(w.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ut||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!nt.attributes.uv&&(ct||lt),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:V,skinning:B.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:ct&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:Ut&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Wn,flipSided:w.side===je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&w.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let S=g[w.type],L;if(S){let Y=Tn[S];L=vd.clone(Y.uniforms)}else L=w.uniforms;return L}function O(w,S){let L;for(let Y=0,B=h.length;Y<B;Y++){let Z=h[Y];if(Z.cacheKey===S){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new Tg(i,S,w,r),h.push(L)),L}function R(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:O,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:D}}function Ig(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Pg),n.length>1&&n.sort(f||$h),s.length>1&&s.sort(f||$h)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Lg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Yt};break;case"SpotLight":e={position:new N,direction:new N,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ng=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Og(i){let t=new Dg,e=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new ee,o=new ee;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,M=0,v=0,O=0,R=0,C=0;l.sort(Fg);for(let w=0,S=l.length;w<S;w++){let L=l[w],Y=L.color,B=L.intensity,Z=L.distance,nt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=Y.r*B,u+=Y.g*B,f+=Y.b*B;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],B);C++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let dt=L.shadow,j=e.get(L);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=nt,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=J,p++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(Y).multiplyScalar(B),J.distance=Z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[x]=J;let dt=L.shadow;if(L.map&&(n.spotLightMap[O]=L.map,O++,dt.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=dt.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=nt,v++}x++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(Y).multiplyScalar(B),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=J,m++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let dt=L.shadow,j=e.get(L);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,j.shadowCameraNear=dt.camera.near,j.shadowCameraFar=dt.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=nt,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(B),J.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[d]=J,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==y||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==O||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=y,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=O,D.numLightProbes=C,n.version=Ng++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let M=l[d];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Jh(i){let t=new Og(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jh(i),t.set(s,[a])):r>=o.length?(a=new Jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vc=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zg=`void main() {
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
}`;function Hg(i,t,e){let n=new ar,s=new xt,r=new xt,o=new me,a=new Vc({depthPacking:qf}),c=new Gc,l={},h=e.maxTextureSize,u={[di]:je,[je]:di,[Wn]:Wn},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:zg,fragmentShader:kg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let d=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(hi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let B=d!==Vn&&this.type===Vn,Z=d===Vn&&this.type!==Vn;for(let nt=0,J=R.length;nt<J;nt++){let dt=R[nt],j=dt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let yt=j.getFrameExtents();if(s.multiply(yt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,j.mapSize.y=r.y)),j.map===null||B===!0||Z===!0){let Pt=this.type!==Vn?{minFilter:rn,magFilter:rn}:{};j.map!==null&&j.map.dispose(),j.map=new Zn(s.x,s.y,Pt),j.map.texture.name=dt.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let pt=j.getViewportCount();for(let Pt=0;Pt<pt;Pt++){let Xt=j.getViewport(Pt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),Y.viewport(o),j.updateMatrices(dt,Pt),n=j.getFrustum(),v(C,D,j.camera,dt,this.type)}j.isPointLightShadow!==!0&&this.type===Vn&&y(j,D),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,L)};function y(R,C){let D=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Zn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,f,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,p,x,null)}function M(R,C,D,w){let S=null,L=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=S.uuid,B=C.uuid,Z=l[Y];Z===void 0&&(Z={},l[Y]=Z);let nt=Z[B];nt===void 0&&(nt=S.clone(),Z[B]=nt,C.addEventListener("dispose",O)),S=nt}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Vn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=i.properties.get(S);Y.light=D}return S}function v(R,C,D,w,S){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Vn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let B=t.update(R),Z=R.material;if(Array.isArray(Z)){let nt=B.groups;for(let J=0,dt=nt.length;J<dt;J++){let j=nt[J],yt=Z[j.materialIndex];if(yt&&yt.visible){let pt=M(R,yt,w,S);R.onBeforeShadow(i,R,C,D,B,pt,j),i.renderBufferDirect(D,null,B,pt,R,j),R.onAfterShadow(i,R,C,D,B,pt,j)}}}else if(Z.visible){let nt=M(R,Z,w,S);R.onBeforeShadow(i,R,C,D,B,nt,null),i.renderBufferDirect(D,null,B,nt,R,null),R.onAfterShadow(i,R,C,D,B,nt,null)}}let Y=R.children;for(let B=0,Z=Y.length;B<Z;B++)v(Y[B],C,D,w,S)}function O(R){R.target.removeEventListener("dispose",O);for(let D in l){let w=l[D],S=R.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Vg={[qa]:Ya,[$a]:Ka,[Za]:Qa,[_s]:Ja,[Ya]:qa,[Ka]:$a,[Qa]:Za,[Ja]:_s};function Gg(i,t){function e(){let z=!1,Rt=new me,rt=null,lt=new me(0,0,0,0);return{setMask:function(Dt){rt!==Dt&&!z&&(i.colorMask(Dt,Dt,Dt,Dt),rt=Dt)},setLocked:function(Dt){z=Dt},setClear:function(Dt,Ct,Zt,we,He){He===!0&&(Dt*=we,Ct*=we,Zt*=we),Rt.set(Dt,Ct,Zt,we),lt.equals(Rt)===!1&&(i.clearColor(Dt,Ct,Zt,we),lt.copy(Rt))},reset:function(){z=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let z=!1,Rt=!1,rt=null,lt=null,Dt=null;return{setReversed:function(Ct){if(Rt!==Ct){let Zt=t.get("EXT_clip_control");Rt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let we=Dt;Dt=null,this.setClear(we)}Rt=Ct},getReversed:function(){return Rt},setTest:function(Ct){Ct?_(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!z&&(i.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(Rt&&(Ct=Vg[Ct]),lt!==Ct){switch(Ct){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Dt!==Ct&&(Rt&&(Ct=1-Ct),i.clearDepth(Ct),Dt=Ct)},reset:function(){z=!1,rt=null,lt=null,Dt=null,Rt=!1}}}function s(){let z=!1,Rt=null,rt=null,lt=null,Dt=null,Ct=null,Zt=null,we=null,He=null;return{setTest:function(fe){z||(fe?_(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(fe){Rt!==fe&&!z&&(i.stencilMask(fe),Rt=fe)},setFunc:function(fe,mn,Nn){(rt!==fe||lt!==mn||Dt!==Nn)&&(i.stencilFunc(fe,mn,Nn),rt=fe,lt=mn,Dt=Nn)},setOp:function(fe,mn,Nn){(Ct!==fe||Zt!==mn||we!==Nn)&&(i.stencilOp(fe,mn,Nn),Ct=fe,Zt=mn,we=Nn)},setLocked:function(fe){z=fe},setClear:function(fe){He!==fe&&(i.clearStencil(fe),He=fe)},reset:function(){z=!1,Rt=null,rt=null,lt=null,Dt=null,Ct=null,Zt=null,we=null,He=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,M=null,v=null,O=null,R=null,C=new Yt(0,0,0),D=0,w=!1,S=null,L=null,Y=null,B=null,Z=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,dt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=dt>=1):j.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=dt>=2);let yt=null,pt={},Pt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),te=new me().fromArray(Pt),ot=new me().fromArray(Xt);function vt(z,Rt,rt,lt){let Dt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<rt;Zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ct}let Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_(i.DEPTH_TEST),o.setFunc(_s),st(!1),ut(th),_(i.CULL_FACE),I(hi);function _(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function V(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function $(z,Rt){return u[z]!==Rt?(i.bindFramebuffer(z,Rt),u[z]=Rt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function tt(z,Rt){let rt=p,lt=!1;if(z){rt=f.get(Rt),rt===void 0&&(rt=[],f.set(Rt,rt));let Dt=z.textures;if(rt.length!==Dt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Zt=Dt.length;Ct<Zt;Ct++)rt[Ct]=i.COLOR_ATTACHMENT0+Ct;rt.length=Dt.length,lt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(rt)}function ct(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let H={[Pi]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};H[yf]=i.MIN,H[Mf]=i.MAX;let q={[bf]:i.ZERO,[Sf]:i.ONE,[wf]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,Rt,rt,lt,Dt,Ct,Zt,we,He,fe){if(z===hi){x===!0&&(V(i.BLEND),x=!1);return}if(x===!1&&(_(i.BLEND),x=!0),z!==xf){if(z!==m||fe!==w){if((d!==Pi||v!==Pi)&&(i.blendEquation(i.FUNC_ADD),d=Pi,v=Pi),fe)switch(z){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,O=null,R=null,C.set(0,0,0),D=0,m=z,w=fe}return}Dt=Dt||Rt,Ct=Ct||rt,Zt=Zt||lt,(Rt!==d||Dt!==v)&&(i.blendEquationSeparate(H[Rt],H[Dt]),d=Rt,v=Dt),(rt!==y||lt!==M||Ct!==O||Zt!==R)&&(i.blendFuncSeparate(q[rt],q[lt],q[Ct],q[Zt]),y=rt,M=lt,O=Ct,R=Zt),(we.equals(C)===!1||He!==D)&&(i.blendColor(we.r,we.g,we.b,He),C.copy(we),D=He),m=z,w=!1}function ft(z,Rt){z.side===Wn?V(i.CULL_FACE):_(i.CULL_FACE);let rt=z.side===je;Rt&&(rt=!rt),st(rt),z.blending===ui&&z.transparent===!1?I(hi):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?_(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function ut(z){z!==pf?(_(i.CULL_FACE),z!==L&&(z===th?i.cullFace(i.BACK):z===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),L=z}function mt(z){z!==Y&&(J&&i.lineWidth(z),Y=z)}function Ut(z,Rt,rt){z?(_(i.POLYGON_OFFSET_FILL),(B!==Rt||Z!==rt)&&(i.polygonOffset(Rt,rt),B=Rt,Z=rt)):V(i.POLYGON_OFFSET_FILL)}function St(z){z?_(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+nt-1),yt!==z&&(i.activeTexture(z),yt=z)}function b(z,Rt,rt){rt===void 0&&(yt===null?rt=i.TEXTURE0+nt-1:rt=yt);let lt=pt[rt];lt===void 0&&(lt={type:void 0,texture:void 0},pt[rt]=lt),(lt.type!==z||lt.texture!==Rt)&&(yt!==rt&&(i.activeTexture(rt),yt=rt),i.bindTexture(z,Rt||Et[z]),lt.type=z,lt.texture=Rt)}function X(){let z=pt[yt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(z){te.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function Nt(z){ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function ie(z,Rt){let rt=l.get(Rt);rt===void 0&&(rt=new WeakMap,l.set(Rt,rt));let lt=rt.get(z);lt===void 0&&(lt=i.getUniformBlockIndex(Rt,z.name),rt.set(z,lt))}function Qt(z,Rt){let lt=l.get(Rt).get(z);c.get(Rt)!==lt&&(i.uniformBlockBinding(Rt,lt,z.__bindingPointIndex),c.set(Rt,lt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,pt={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,M=null,v=null,O=null,R=null,C=new Yt(0,0,0),D=0,w=!1,S=null,L=null,Y=null,B=null,Z=null,te.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_,disable:V,bindFramebuffer:$,drawBuffers:tt,useProgram:ct,setBlending:I,setMaterial:ft,setFlipSided:st,setCullFace:ut,setLineWidth:mt,setPolygonOffset:Ut,setScissorTest:St,activeTexture:T,bindTexture:b,unbindTexture:X,compressedTexImage2D:E,compressedTexImage3D:P,texImage2D:Tt,texImage3D:Lt,updateUBOMapping:ie,uniformBlockBinding:Qt,texStorage2D:qt,texStorage3D:ht,texSubImage2D:U,texSubImage3D:it,compressedTexSubImage2D:at,compressedTexSubImage3D:gt,scissor:Vt,viewport:Nt,reset:ge}}function Kh(i,t,e,n){let s=Wg(n);switch(e){case mu:return i*t;case xu:return i*t;case _u:return i*t*2;case bl:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yu:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ac:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(i){switch(i){case $n:case fu:return{byteLength:1,components:1};case or:case du:case yr:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Ni:case vl:case In:return{byteLength:4,components:1};case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):uo("canvas")}function x(T,b,X){let E=1,P=St(T);if((P.width>X||P.height>X)&&(E=X/Math.max(P.width,P.height)),E<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let U=Math.floor(E*P.width),it=Math.floor(E*P.height);u===void 0&&(u=g(U,it));let at=b?g(U,it):u;return at.width=U,at.height=it,at.getContext("2d").drawImage(T,0,0,U,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+U+"x"+it+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,b,X,E,P=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let U=b;if(b===i.RED&&(X===i.FLOAT&&(U=i.R32F),X===i.HALF_FLOAT&&(U=i.R16F),X===i.UNSIGNED_BYTE&&(U=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(U=i.R8UI),X===i.UNSIGNED_SHORT&&(U=i.R16UI),X===i.UNSIGNED_INT&&(U=i.R32UI),X===i.BYTE&&(U=i.R8I),X===i.SHORT&&(U=i.R16I),X===i.INT&&(U=i.R32I)),b===i.RG&&(X===i.FLOAT&&(U=i.RG32F),X===i.HALF_FLOAT&&(U=i.RG16F),X===i.UNSIGNED_BYTE&&(U=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(U=i.RG8UI),X===i.UNSIGNED_SHORT&&(U=i.RG16UI),X===i.UNSIGNED_INT&&(U=i.RG32UI),X===i.BYTE&&(U=i.RG8I),X===i.SHORT&&(U=i.RG16I),X===i.INT&&(U=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(U=i.RGB8UI),X===i.UNSIGNED_SHORT&&(U=i.RGB16UI),X===i.UNSIGNED_INT&&(U=i.RGB32UI),X===i.BYTE&&(U=i.RGB8I),X===i.SHORT&&(U=i.RGB16I),X===i.INT&&(U=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),X===i.UNSIGNED_INT&&(U=i.RGBA32UI),X===i.BYTE&&(U=i.RGBA8I),X===i.SHORT&&(U=i.RGBA16I),X===i.INT&&(U=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),b===i.RGBA){let it=P?qo:se.getTransfer(E);X===i.FLOAT&&(U=i.RGBA32F),X===i.HALF_FLOAT&&(U=i.RGBA16F),X===i.UNSIGNED_BYTE&&(U=it===de?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(T,b){let X;return T?b===null||b===Ni||b===Ms?X=i.DEPTH24_STENCIL8:b===In?X=i.DEPTH32F_STENCIL8:b===or&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===Ms?X=i.DEPTH_COMPONENT24:b===In?X=i.DEPTH_COMPONENT32F:b===or&&(X=i.DEPTH_COMPONENT16),X}function O(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==rn&&T.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function R(T){let b=T.target;b.removeEventListener("dispose",R),D(b),b.isVideoTexture&&h.delete(b)}function C(T){let b=T.target;b.removeEventListener("dispose",C),S(b)}function D(T){let b=n.get(T);if(b.__webglInit===void 0)return;let X=T.source,E=f.get(X);if(E){let P=E[b.__cacheKey];P.usedTimes--,P.usedTimes===0&&w(T),Object.keys(E).length===0&&f.delete(X)}n.remove(T)}function w(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let X=T.source,E=f.get(X);delete E[b.__cacheKey],o.memory.textures--}function S(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(b.__webglFramebuffer[E]))for(let P=0;P<b.__webglFramebuffer[E].length;P++)i.deleteFramebuffer(b.__webglFramebuffer[E][P]);else i.deleteFramebuffer(b.__webglFramebuffer[E]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[E])}else{if(Array.isArray(b.__webglFramebuffer))for(let E=0;E<b.__webglFramebuffer.length;E++)i.deleteFramebuffer(b.__webglFramebuffer[E]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let E=0;E<b.__webglColorRenderbuffer.length;E++)b.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[E]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=T.textures;for(let E=0,P=X.length;E<P;E++){let U=n.get(X[E]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(X[E])}n.remove(T)}let L=0;function Y(){L=0}function B(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Z(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function nt(T,b){let X=n.get(T);if(T.isVideoTexture&&mt(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let E=T.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(X,T,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function J(T,b){let X=n.get(T);if(T.version>0&&X.__version!==T.version){ot(X,T,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function dt(T,b){let X=n.get(T);if(T.version>0&&X.__version!==T.version){ot(X,T,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function j(T,b){let X=n.get(T);if(T.version>0&&X.__version!==T.version){vt(X,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let yt={[rr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},pt={[rn]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Pt={[$f]:i.NEVER,[td]:i.ALWAYS,[Zf]:i.LESS,[bu]:i.LEQUAL,[Jf]:i.EQUAL,[jf]:i.GEQUAL,[Kf]:i.GREATER,[Qf]:i.NOTEQUAL};function Xt(T,b){if(b.type===In&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===ca||b.magFilter===Tr||b.magFilter===Ui||b.minFilter===Cn||b.minFilter===ca||b.minFilter===Tr||b.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,yt[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,yt[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,yt[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pt[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Tr&&b.minFilter!==Ui||b.type===In&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function te(T,b){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",R));let E=b.source,P=f.get(E);P===void 0&&(P={},f.set(E,P));let U=Z(b);if(U!==T.__cacheKey){P[U]===void 0&&(P[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),P[U].usedTimes++;let it=P[T.__cacheKey];it!==void 0&&(P[T.__cacheKey].usedTimes--,it.usedTimes===0&&w(b)),T.__cacheKey=U,T.__webglTexture=P[U].texture}return X}function ot(T,b,X){let E=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(E=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(E=i.TEXTURE_3D);let P=te(T,b),U=b.source;e.bindTexture(E,T.__webglTexture,i.TEXTURE0+X);let it=n.get(U);if(U.version!==it.__version||P===!0){e.activeTexture(i.TEXTURE0+X);let at=se.getPrimaries(se.workingColorSpace),gt=b.colorSpace===ci?null:se.getPrimaries(b.colorSpace),qt=b.colorSpace===ci||at===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ht=x(b.image,!1,s.maxTextureSize);ht=Ut(b,ht);let Tt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Vt=M(b.internalFormat,Tt,Lt,b.colorSpace,b.isVideoTexture);Xt(E,b);let Nt,ie=b.mipmaps,Qt=b.isVideoTexture!==!0,ge=it.__version===void 0||P===!0,z=U.dataReady,Rt=O(b,ht);if(b.isDepthTexture)Vt=v(b.format===bs,b.type),ge&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Vt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ht.width,ht.height,0,Tt,Lt,null));else if(b.isDataTexture)if(ie.length>0){Qt&&ge&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ie[0].width,ie[0].height);for(let rt=0,lt=ie.length;rt<lt;rt++)Nt=ie[rt],Qt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Nt.width,Nt.height,Tt,Lt,Nt.data):e.texImage2D(i.TEXTURE_2D,rt,Vt,Nt.width,Nt.height,0,Tt,Lt,Nt.data);b.generateMipmaps=!1}else Qt?(ge&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ht.width,ht.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Tt,Lt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ht.width,ht.height,0,Tt,Lt,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Vt,ie[0].width,ie[0].height,ht.depth);for(let rt=0,lt=ie.length;rt<lt;rt++)if(Nt=ie[rt],b.format!==yn)if(Tt!==null)if(Qt){if(z)if(b.layerUpdates.size>0){let Dt=Kh(Nt.width,Nt.height,b.format,b.type);for(let Ct of b.layerUpdates){let Zt=Nt.data.subarray(Ct*Dt/Nt.data.BYTES_PER_ELEMENT,(Ct+1)*Dt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Ct,Nt.width,Nt.height,1,Tt,Zt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Nt.width,Nt.height,ht.depth,Tt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Vt,Nt.width,Nt.height,ht.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Nt.width,Nt.height,ht.depth,Tt,Lt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Vt,Nt.width,Nt.height,ht.depth,0,Tt,Lt,Nt.data)}else{Qt&&ge&&e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ie[0].width,ie[0].height);for(let rt=0,lt=ie.length;rt<lt;rt++)Nt=ie[rt],b.format!==yn?Tt!==null?Qt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Nt.width,Nt.height,Tt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Vt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Nt.width,Nt.height,Tt,Lt,Nt.data):e.texImage2D(i.TEXTURE_2D,rt,Vt,Nt.width,Nt.height,0,Tt,Lt,Nt.data)}else if(b.isDataArrayTexture)if(Qt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Vt,ht.width,ht.height,ht.depth),z)if(b.layerUpdates.size>0){let rt=Kh(ht.width,ht.height,b.format,b.type);for(let lt of b.layerUpdates){let Dt=ht.data.subarray(lt*rt/ht.data.BYTES_PER_ELEMENT,(lt+1)*rt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ht.width,ht.height,1,Tt,Lt,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Lt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ht.width,ht.height,ht.depth,0,Tt,Lt,ht.data);else if(b.isData3DTexture)Qt?(ge&&e.texStorage3D(i.TEXTURE_3D,Rt,Vt,ht.width,ht.height,ht.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Lt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ht.width,ht.height,ht.depth,0,Tt,Lt,ht.data);else if(b.isFramebufferTexture){if(ge)if(Qt)e.texStorage2D(i.TEXTURE_2D,Rt,Vt,ht.width,ht.height);else{let rt=ht.width,lt=ht.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Vt,rt,lt,0,Tt,Lt,null),rt>>=1,lt>>=1}}else if(ie.length>0){if(Qt&&ge){let rt=St(ie[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Vt,rt.width,rt.height)}for(let rt=0,lt=ie.length;rt<lt;rt++)Nt=ie[rt],Qt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Tt,Lt,Nt):e.texImage2D(i.TEXTURE_2D,rt,Vt,Tt,Lt,Nt);b.generateMipmaps=!1}else if(Qt){if(ge){let rt=St(ht);e.texStorage2D(i.TEXTURE_2D,Rt,Vt,rt.width,rt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Lt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Tt,Lt,ht);m(b)&&d(E),it.__version=U.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function vt(T,b,X){if(b.image.length!==6)return;let E=te(T,b),P=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let U=n.get(P);if(P.version!==U.__version||E===!0){e.activeTexture(i.TEXTURE0+X);let it=se.getPrimaries(se.workingColorSpace),at=b.colorSpace===ci?null:se.getPrimaries(b.colorSpace),gt=b.colorSpace===ci||it===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let qt=b.isCompressedTexture||b.image[0].isCompressedTexture,ht=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let lt=0;lt<6;lt++)!qt&&!ht?Tt[lt]=x(b.image[lt],!0,s.maxCubemapSize):Tt[lt]=ht?b.image[lt].image:b.image[lt],Tt[lt]=Ut(b,Tt[lt]);let Lt=Tt[0],Vt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),ie=M(b.internalFormat,Vt,Nt,b.colorSpace),Qt=b.isVideoTexture!==!0,ge=U.__version===void 0||E===!0,z=P.dataReady,Rt=O(b,Lt);Xt(i.TEXTURE_CUBE_MAP,b);let rt;if(qt){Qt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ie,Lt.width,Lt.height);for(let lt=0;lt<6;lt++){rt=Tt[lt].mipmaps;for(let Dt=0;Dt<rt.length;Dt++){let Ct=rt[Dt];b.format!==yn?Vt!==null?Qt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Ct.width,Ct.height,Vt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ie,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Ct.width,Ct.height,Vt,Nt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,ie,Ct.width,Ct.height,0,Vt,Nt,Ct.data)}}}else{if(rt=b.mipmaps,Qt&&ge){rt.length>0&&Rt++;let lt=St(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ie,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ht){Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt[lt].width,Tt[lt].height,Vt,Nt,Tt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ie,Tt[lt].width,Tt[lt].height,0,Vt,Nt,Tt[lt].data);for(let Dt=0;Dt<rt.length;Dt++){let Zt=rt[Dt].image[lt].image;Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,Zt.width,Zt.height,Vt,Nt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ie,Zt.width,Zt.height,0,Vt,Nt,Zt.data)}}else{Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Vt,Nt,Tt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ie,Vt,Nt,Tt[lt]);for(let Dt=0;Dt<rt.length;Dt++){let Ct=rt[Dt];Qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,Vt,Nt,Ct.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,ie,Vt,Nt,Ct.image[lt])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),U.__version=P.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Et(T,b,X,E,P,U){let it=r.convert(X.format,X.colorSpace),at=r.convert(X.type),gt=M(X.internalFormat,it,at,X.colorSpace),qt=n.get(b),ht=n.get(X);if(ht.__renderTarget=b,!qt.__hasExternalTextures){let Tt=Math.max(1,b.width>>U),Lt=Math.max(1,b.height>>U);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?e.texImage3D(P,U,gt,Tt,Lt,b.depth,0,it,at,null):e.texImage2D(P,U,gt,Tt,Lt,0,it,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,E,P,ht.__webglTexture,0,st(b)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,E,P,ht.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _(T,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let E=b.depthTexture,P=E&&E.isDepthTexture?E.type:null,U=v(b.stencilBuffer,P),it=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=st(b);ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,U,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,U,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,U,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,T)}else{let E=b.textures;for(let P=0;P<E.length;P++){let U=E[P],it=r.convert(U.format,U.colorSpace),at=r.convert(U.type),gt=M(U.internalFormat,it,at,U.colorSpace),qt=st(b);X&&ut(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,gt,b.width,b.height):ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=n.get(b.depthTexture);E.__renderTarget=b,(!E.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),nt(b.depthTexture,0);let P=E.__webglTexture,U=st(b);if(b.depthTexture.format===ms)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else if(b.depthTexture.format===bs)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0);else throw new Error("Unknown depthTexture format")}function $(T){let b=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let E=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),E){let P=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,E.removeEventListener("dispose",P)};E.addEventListener("dispose",P),b.__depthDisposeCallback=P}b.__boundDepthTexture=E}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");V(b.__webglFramebuffer,T)}else if(X){b.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[E]),b.__webglDepthbuffer[E]===void 0)b.__webglDepthbuffer[E]=i.createRenderbuffer(),_(b.__webglDepthbuffer[E],T,!1);else{let P=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer[E];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,U)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_(b.__webglDepthbuffer,T,!1);else{let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,P),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,P)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(T,b,X){let E=n.get(T);b!==void 0&&Et(E.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$(T)}function ct(T){let b=T.texture,X=n.get(T),E=n.get(b);T.addEventListener("dispose",C);let P=T.textures,U=T.isWebGLCubeRenderTarget===!0,it=P.length>1;if(it||(E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture()),E.__version=b.version,o.memory.textures++),U){X.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[at]=[];for(let gt=0;gt<b.mipmaps.length;gt++)X.__webglFramebuffer[at][gt]=i.createFramebuffer()}else X.__webglFramebuffer[at]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)X.__webglFramebuffer[at]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(it)for(let at=0,gt=P.length;at<gt;at++){let qt=n.get(P[at]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ut(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let at=0;at<P.length;at++){let gt=P[at];X.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[at]);let qt=r.convert(gt.format,gt.colorSpace),ht=r.convert(gt.type),Tt=M(gt.internalFormat,qt,ht,gt.colorSpace,T.isXRRenderTarget===!0),Lt=st(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,X.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),_(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Et(X.__webglFramebuffer[at][gt],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,gt);else Et(X.__webglFramebuffer[at],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let at=0,gt=P.length;at<gt;at++){let qt=P[at],ht=n.get(qt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Xt(i.TEXTURE_2D,qt),Et(X.__webglFramebuffer,T,qt,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),m(qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,E.__webglTexture),Xt(at,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Et(X.__webglFramebuffer[gt],T,b,i.COLOR_ATTACHMENT0,at,gt);else Et(X.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,at,0);m(b)&&d(at),e.unbindTexture()}T.depthBuffer&&$(T)}function H(T){let b=T.textures;for(let X=0,E=b.length;X<E;X++){let P=b[X];if(m(P)){let U=y(T),it=n.get(P).__webglTexture;e.bindTexture(U,it),d(U),e.unbindTexture()}}}let q=[],I=[];function ft(T){if(T.samples>0){if(ut(T)===!1){let b=T.textures,X=T.width,E=T.height,P=i.COLOR_BUFFER_BIT,U=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(T),at=b.length>1;if(at)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[gt]);let qt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,X,E,0,0,X,E,P,i.NEAREST),c===!0&&(q.length=0,I.length=0,q.push(i.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(q.push(U),I.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,it.__webglColorRenderbuffer[gt]);let qt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(T){let b=o.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Ut(T,b){let X=T.colorSpace,E=T.format,P=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==Ts&&X!==ci&&(se.getTransfer(X)===de?(E!==yn||P!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=Y,this.setTexture2D=nt,this.setTexture2DArray=J,this.setTexture3D=dt,this.setTextureCube=j,this.rebindTextures=tt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ut}function qg(i,t){function e(n,s=ci){let r,o=se.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===yr)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===yn)return i.RGBA;if(n===xu)return i.LUMINANCE;if(n===_u)return i.LUMINANCE_ALPHA;if(n===ms)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===vu)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===Sc||n===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Ec||n===Ac||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_e=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:$g,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=new Xc,m=e.getContextAttributes(),d=null,y=null,M=[],v=[],O=new xt,R=null,C=new Xe;C.viewport=new me;let D=new Xe;D.viewport=new me;let w=[C,D],S=new Wc,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let vt=M[ot];return vt===void 0&&(vt=new er,M[ot]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(ot){let vt=M[ot];return vt===void 0&&(vt=new er,M[ot]=vt),vt.getGripSpace()},this.getHand=function(ot){let vt=M[ot];return vt===void 0&&(vt=new er,M[ot]=vt),vt.getHandSpace()};function B(ot){let vt=v.indexOf(ot.inputSource);if(vt===-1)return;let Et=M[vt];Et!==void 0&&(Et.update(ot.inputSource,ot.frame,l||o),Et.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",nt);for(let ot=0;ot<M.length;ot++){let vt=v[ot];vt!==null&&(v[ot]=null,M[ot].disconnect(vt))}L=null,Y=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",nt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Zn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,Et=null,_=null;m.depth&&(_=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?bs:ms,Et=m.stencil?Ms:Ni);let V={colorFormat:e.RGBA8,depthFormat:_,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(V),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Zn(f.textureWidth,f.textureHeight,{format:yn,type:$n,depthTexture:new So(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function nt(ot){for(let vt=0;vt<ot.removed.length;vt++){let Et=ot.removed[vt],_=v.indexOf(Et);_>=0&&(v[_]=null,M[_].disconnect(Et))}for(let vt=0;vt<ot.added.length;vt++){let Et=ot.added[vt],_=v.indexOf(Et);if(_===-1){for(let $=0;$<M.length;$++)if($>=v.length){v.push(Et),_=$;break}else if(v[$]===null){v[$]=Et,_=$;break}if(_===-1)break}let V=M[_];V&&V.connect(Et)}}let J=new N,dt=new N;function j(ot,vt,Et){J.setFromMatrixPosition(vt.matrixWorld),dt.setFromMatrixPosition(Et.matrixWorld);let _=J.distanceTo(dt),V=vt.projectionMatrix.elements,$=Et.projectionMatrix.elements,tt=V[14]/(V[10]-1),ct=V[14]/(V[10]+1),H=(V[9]+1)/V[5],q=(V[9]-1)/V[5],I=(V[8]-1)/V[0],ft=($[8]+1)/$[0],st=tt*I,ut=tt*ft,mt=_/(-I+ft),Ut=mt*-I;if(vt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Ut),ot.translateZ(mt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),V[10]===-1)ot.projectionMatrix.copy(vt.projectionMatrix),ot.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{let St=tt+mt,T=ct+mt,b=st-Ut,X=ut+(_-Ut),E=H*ct/T*St,P=q*ct/T*St;ot.projectionMatrix.makePerspective(b,X,E,P,St,T),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function yt(ot,vt){vt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(vt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let vt=ot.near,Et=ot.far;x.texture!==null&&(x.depthNear>0&&(vt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),S.near=D.near=C.near=vt,S.far=D.far=C.far=Et,(L!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,Y=S.far),C.layers.mask=ot.layers.mask|2,D.layers.mask=ot.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;let _=ot.parent,V=S.cameras;yt(S,_);for(let $=0;$<V.length;$++)yt(V[$],_);V.length===2?j(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),pt(ot,S,_)};function pt(ot,vt,Et){Et===null?ot.matrix.copy(vt.matrixWorld):(ot.matrix.copy(Et.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(vt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(vt.projectionMatrix),ot.projectionMatrixInverse.copy(vt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Ic*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ot){c=ot,f!==null&&(f.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Pt=null;function Xt(ot,vt){if(h=vt.getViewerPose(l||o),g=vt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let _=!1;Et.length!==S.cameras.length&&(S.cameras.length=0,_=!0);for(let $=0;$<Et.length;$++){let tt=Et[$],ct=null;if(p!==null)ct=p.getViewport(tt);else{let q=u.getViewSubImage(f,tt);ct=q.viewport,$===0&&(t.setRenderTargetTextures(y,q.colorTexture,f.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(y))}let H=w[$];H===void 0&&(H=new Xe,H.layers.enable($),H.viewport=new me,w[$]=H),H.matrix.fromArray(tt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(tt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ct.x,ct.y,ct.width,ct.height),$===0&&(S.matrix.copy(H.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),_===!0&&S.cameras.push(H)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")){let $=u.getDepthInformation(Et[0]);$&&$.isValid&&$.texture&&x.init(t,$,s.renderState)}}for(let Et=0;Et<M.length;Et++){let _=v[Et],V=M[Et];_!==null&&V!==void 0&&V.update(_,vt,l||o)}Pt&&Pt(ot,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let te=new Au;te.setAnimationLoop(Xt),this.setAnimationLoop=function(ot){Pt=ot},this.dispose=function(){}}},Ci=new hn,Jg=new ee;function Kg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Eu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Ci.copy(v),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Ci)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===je&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function l(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let O=M.program;n.updateUBOMapping(y,O);let R=t.render.frame;r[y.id]!==R&&(f(y),r[y.id]=R)}function h(y){let M=u();y.__bindingPointIndex=M;let v=i.createBuffer(),O=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],v=y.uniforms,O=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,C=v.length;R<C;R++){let D=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,S=D.length;w<S;w++){let L=D[w];if(p(L,R,w,O)===!0){let Y=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],Z=0;for(let nt=0;nt<B.length;nt++){let J=B[nt],dt=x(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,Y+Z,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,Z),Z+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,M,v,O){let R=y.value,C=M+"_"+v;if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:O[C]=R.clone(),!0;{let D=O[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return O[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(y){let M=y.uniforms,v=0,O=16;for(let C=0,D=M.length;C<D;C++){let w=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,L=w.length;S<L;S++){let Y=w[S],B=Array.isArray(Y.value)?Y.value:[Y.value];for(let Z=0,nt=B.length;Z<nt;Z++){let J=B[Z],dt=x(J),j=v%O,yt=j%dt.boundary,pt=j+yt;v+=yt,pt!==0&&O-pt<dt.storage&&(v+=O-pt),Y.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=dt.storage}}}let R=v%O;return R>0&&(v+=O-R),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var wo=class{constructor(t={}){let{canvas:e=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=fi,this.toneMappingExposure=1;let v=this,O=!1,R=0,C=0,D=null,w=-1,S=null,L=new me,Y=new me,B=null,Z=new Yt(0),nt=0,J=e.width,dt=e.height,j=1,yt=null,pt=null,Pt=new me(0,0,J,dt),Xt=new me(0,0,J,dt),te=!1,ot=new ar,vt=!1,Et=!1,_=new ee,V=new ee,$=new N,tt=new me,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function q(){return D===null?j:1}let I=n;function ft(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),I===null){let G="webgl2";if(I=ft(G,A),I===null)throw ft(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let st,ut,mt,Ut,St,T,b,X,E,P,U,it,at,gt,qt,ht,Tt,Lt,Vt,Nt,ie,Qt,ge,z;function Rt(){st=new pm(I),st.init(),Qt=new qg(I,st),ut=new cm(I,st,t,Qt),mt=new Gg(I,st),ut.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Ut=new xm(I),St=new Ig,T=new Xg(I,st,mt,St,ut,Qt,Ut),b=new hm(v),X=new dm(v),E=new wd(I),ge=new om(I,E),P=new mm(I,E,Ut,ge),U=new vm(I,P,E,Ut),Vt=new _m(I,ut,T),ht=new lm(St),it=new Cg(v,b,X,st,ut,ge,ht),at=new Kg(v,St),gt=new Lg,qt=new Bg(st),Lt=new rm(v,b,X,mt,U,p,c),Tt=new Hg(v,U,ut),z=new Qg(I,Ut,ut,mt),Nt=new am(I,st,Ut),ie=new gm(I,st,Ut),Ut.programs=it.programs,v.capabilities=ut,v.extensions=st,v.properties=St,v.renderLists=gt,v.shadowMap=Tt,v.state=mt,v.info=Ut}Rt();let rt=new qc(v,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(J,dt,!1))},this.getSize=function(A){return A.set(J,dt)},this.setSize=function(A,G,K=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,dt=G,e.width=Math.floor(A*j),e.height=Math.floor(G*j),K===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(J*j,dt*j).floor()},this.setDrawingBufferSize=function(A,G,K){J=A,dt=G,j=K,e.width=Math.floor(A*K),e.height=Math.floor(G*K),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,G,K,Q){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,G,K,Q),mt.viewport(L.copy(Pt).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,G,K,Q){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,G,K,Q),mt.scissor(Y.copy(Xt).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){mt.setScissorTest(te=A)},this.setOpaqueSort=function(A){yt=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(A=!0,G=!0,K=!0){let Q=0;if(A){let W=!1;if(D!==null){let Mt=D.texture.format;W=Mt===El||Mt===wl||Mt===Sl}if(W){let Mt=D.texture.type,It=Mt===$n||Mt===Ni||Mt===or||Mt===Ms||Mt===yl||Mt===Ml,Bt=Lt.getClearColor(),zt=Lt.getClearAlpha(),$t=Bt.r,Jt=Bt.g,kt=Bt.b;It?(g[0]=$t,g[1]=Jt,g[2]=kt,g[3]=zt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=$t,x[1]=Jt,x[2]=kt,x[3]=zt,I.clearBufferiv(I.COLOR,0,x))}else Q|=I.COLOR_BUFFER_BIT}G&&(Q|=I.DEPTH_BUFFER_BIT),K&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),gt.dispose(),qt.dispose(),St.dispose(),b.dispose(),X.dispose(),U.dispose(),ge.dispose(),z.dispose(),it.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ql),rt.removeEventListener("sessionend",Yl),Si.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let A=Ut.autoReset,G=Tt.enabled,K=Tt.autoUpdate,Q=Tt.needsUpdate,W=Tt.type;Rt(),Ut.autoReset=A,Tt.enabled=G,Tt.autoUpdate=K,Tt.needsUpdate=Q,Tt.type=W}function Ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){let G=A.target;G.removeEventListener("dispose",Zt),we(G)}function we(A){He(A),St.remove(A)}function He(A){let G=St.get(A).programs;G!==void 0&&(G.forEach(function(K){it.releaseProgram(K)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,K,Q,W,Mt){G===null&&(G=ct);let It=W.isMesh&&W.matrixWorld.determinant()<0,Bt=uf(A,G,K,Q,W);mt.setMaterial(Q,It);let zt=K.index,$t=1;if(Q.wireframe===!0){if(zt=P.getWireframeAttribute(K),zt===void 0)return;$t=2}let Jt=K.drawRange,kt=K.attributes.position,ae=Jt.start*$t,xe=(Jt.start+Jt.count)*$t;Mt!==null&&(ae=Math.max(ae,Mt.start*$t),xe=Math.min(xe,(Mt.start+Mt.count)*$t)),zt!==null?(ae=Math.max(ae,0),xe=Math.min(xe,zt.count)):kt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,kt.count));let ye=xe-ae;if(ye<0||ye===1/0)return;ge.setup(W,Q,Bt,K,zt);let Qe,he=Nt;if(zt!==null&&(Qe=E.get(zt),he=ie,he.setIndex(Qe)),W.isMesh)Q.wireframe===!0?(mt.setLineWidth(Q.wireframeLinewidth*q()),he.setMode(I.LINES)):he.setMode(I.TRIANGLES);else if(W.isLine){let Gt=Q.linewidth;Gt===void 0&&(Gt=1),mt.setLineWidth(Gt*q()),W.isLineSegments?he.setMode(I.LINES):W.isLineLoop?he.setMode(I.LINE_LOOP):he.setMode(I.LINE_STRIP)}else W.isPoints?he.setMode(I.POINTS):W.isSprite&&he.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Gt=W._multiDrawStarts,Fn=W._multiDrawCounts,ue=W._multiDrawCount,gn=zt?E.get(zt).bytesPerElement:1,Yi=St.get(Q).currentProgram.getUniforms();for(let en=0;en<ue;en++)Yi.setValue(I,"_gl_DrawID",en),he.render(Gt[en]/gn,Fn[en])}else if(W.isInstancedMesh)he.renderInstances(ae,ye,W.count);else if(K.isInstancedBufferGeometry){let Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Fn=Math.min(K.instanceCount,Gt);he.renderInstances(ae,ye,Fn)}else he.render(ae,ye)};function fe(A,G,K){A.transparent===!0&&A.side===Wn&&A.forceSinglePass===!1?(A.side=je,A.needsUpdate=!0,Ar(A,G,K),A.side=di,A.needsUpdate=!0,Ar(A,G,K),A.side=Wn):Ar(A,G,K)}this.compile=function(A,G,K=null){K===null&&(K=A),d=qt.get(K),d.init(G),M.push(d),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),A!==K&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let Q=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let Bt=Mt[It];fe(Bt,K,W),Q.add(Bt)}else fe(Mt,K,W),Q.add(Mt)}),M.pop(),d=null,Q},this.compileAsync=function(A,G,K=null){let Q=this.compile(A,G,K);return new Promise(W=>{function Mt(){if(Q.forEach(function(It){St.get(It).currentProgram.isReady()&&Q.delete(It)}),Q.size===0){W(A);return}setTimeout(Mt,10)}st.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let mn=null;function Nn(A){mn&&mn(A)}function ql(){Si.stop()}function Yl(){Si.start()}let Si=new Au;Si.setAnimationLoop(Nn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(A){mn=A,rt.setAnimationLoop(A),A===null?Si.stop():Si.start()},rt.addEventListener("sessionstart",ql),rt.addEventListener("sessionend",Yl),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(G),G=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,D),d=qt.get(A,M.length),d.init(G),M.push(d),V.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ot.setFromProjectionMatrix(V),Et=this.localClippingEnabled,vt=ht.init(this.clippingPlanes,Et),m=gt.get(A,y.length),m.init(),y.push(m),rt.enabled===!0&&rt.isPresenting===!0){let Mt=v.xr.getDepthSensingMesh();Mt!==null&&aa(Mt,G,-1/0,v.sortObjects)}aa(A,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(yt,pt),H=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,H&&Lt.addToRenderList(m,A),this.info.render.frame++,vt===!0&&ht.beginShadows();let K=d.state.shadowsArray;Tt.render(K,A,G),vt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let Mt=G.cameras;if(W.length>0)for(let It=0,Bt=Mt.length;It<Bt;It++){let zt=Mt[It];Zl(Q,W,A,zt)}H&&Lt.render(A);for(let It=0,Bt=Mt.length;It<Bt;It++){let zt=Mt[It];$l(m,A,zt,zt.viewport)}}else W.length>0&&Zl(Q,W,A,G),H&&Lt.render(A),$l(m,A,G);D!==null&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,G),ge.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],vt===!0&&ht.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function aa(A,G,K,Q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ot.intersectsSprite(A)){Q&&tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(V);let It=U.update(A),Bt=A.material;Bt.visible&&m.push(A,It,Bt,K,tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ot.intersectsObject(A))){let It=U.update(A),Bt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tt.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),tt.copy(It.boundingSphere.center)),tt.applyMatrix4(A.matrixWorld).applyMatrix4(V)),Array.isArray(Bt)){let zt=It.groups;for(let $t=0,Jt=zt.length;$t<Jt;$t++){let kt=zt[$t],ae=Bt[kt.materialIndex];ae&&ae.visible&&m.push(A,It,ae,K,tt.z,kt)}}else Bt.visible&&m.push(A,It,Bt,K,tt.z,null)}}let Mt=A.children;for(let It=0,Bt=Mt.length;It<Bt;It++)aa(Mt[It],G,K,Q)}function $l(A,G,K,Q){let W=A.opaque,Mt=A.transmissive,It=A.transparent;d.setupLightsView(K),vt===!0&&ht.setGlobalState(v.clippingPlanes,K),Q&&mt.viewport(L.copy(Q)),W.length>0&&Er(W,G,K),Mt.length>0&&Er(Mt,G,K),It.length>0&&Er(It,G,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Zl(A,G,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new Zn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?yr:$n,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Mt=d.state.transmissionRenderTarget[Q.id],It=Q.viewport||L;Mt.setSize(It.z,It.w);let Bt=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(Z),nt=v.getClearAlpha(),nt<1&&v.setClearColor(16777215,.5),v.clear(),H&&Lt.render(K);let zt=v.toneMapping;v.toneMapping=fi;let $t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),vt===!0&&ht.setGlobalState(v.clippingPlanes,Q),Er(A,K,Q),T.updateMultisampleRenderTarget(Mt),T.updateRenderTargetMipmap(Mt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,ae=G.length;kt<ae;kt++){let xe=G[kt],ye=xe.object,Qe=xe.geometry,he=xe.material,Gt=xe.group;if(he.side===Wn&&ye.layers.test(Q.layers)){let Fn=he.side;he.side=je,he.needsUpdate=!0,Jl(ye,K,Q,Qe,he,Gt),he.side=Fn,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(T.updateMultisampleRenderTarget(Mt),T.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Bt),v.setClearColor(Z,nt),$t!==void 0&&(Q.viewport=$t),v.toneMapping=zt}function Er(A,G,K){let Q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Mt=A.length;W<Mt;W++){let It=A[W],Bt=It.object,zt=It.geometry,$t=Q===null?It.material:Q,Jt=It.group;Bt.layers.test(K.layers)&&Jl(Bt,G,K,zt,$t,Jt)}}function Jl(A,G,K,Q,W,Mt){A.onBeforeRender(v,G,K,Q,W,Mt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(v,G,K,Q,A,Mt),W.transparent===!0&&W.side===Wn&&W.forceSinglePass===!1?(W.side=je,W.needsUpdate=!0,v.renderBufferDirect(K,G,Q,W,A,Mt),W.side=di,W.needsUpdate=!0,v.renderBufferDirect(K,G,Q,W,A,Mt),W.side=Wn):v.renderBufferDirect(K,G,Q,W,A,Mt),A.onAfterRender(v,G,K,Q,W,Mt)}function Ar(A,G,K){G.isScene!==!0&&(G=ct);let Q=St.get(A),W=d.state.lights,Mt=d.state.shadowsArray,It=W.state.version,Bt=it.getParameters(A,W.state,Mt,G,K),zt=it.getProgramCacheKey(Bt),$t=Q.programs;Q.environment=A.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(A.isMeshStandardMaterial?X:b).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Zt),$t=new Map,Q.programs=$t);let Jt=$t.get(zt);if(Jt!==void 0){if(Q.currentProgram===Jt&&Q.lightsStateVersion===It)return Ql(A,Bt),Jt}else Bt.uniforms=it.getUniforms(A),A.onBeforeCompile(Bt,v),Jt=it.acquireProgram(Bt,zt),$t.set(zt,Jt),Q.uniforms=Bt.uniforms;let kt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=ht.uniform),Ql(A,Bt),Q.needsLights=df(A),Q.lightsStateVersion=It,Q.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.directionalShadowMap.value=W.state.directionalShadowMap,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotShadowMap.value=W.state.spotShadowMap,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMap.value=W.state.pointShadowMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Jt,Q.uniformsList=null,Jt}function Kl(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=xs.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Ql(A,G){let K=St.get(A);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function uf(A,G,K,Q,W){G.isScene!==!0&&(G=ct),T.resetTextureUnits();let Mt=G.fog,It=Q.isMeshStandardMaterial?G.environment:null,Bt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ts,zt=(Q.isMeshStandardMaterial?X:b).get(Q.envMap||It),$t=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Jt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,xe=!!K.morphAttributes.color,ye=fi;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=v.toneMapping);let Qe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=Qe!==void 0?Qe.length:0,Gt=St.get(Q),Fn=d.state.lights;if(vt===!0&&(Et===!0||A!==S)){let cn=A===S&&Q.id===w;ht.setState(Q,A,cn)}let ue=!1;Q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Fn.state.version||Gt.outputColorSpace!==Bt||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==zt||Q.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ht.numPlanes||Gt.numIntersection!==ht.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==Jt||Gt.morphTargets!==kt||Gt.morphNormals!==ae||Gt.morphColors!==xe||Gt.toneMapping!==ye||Gt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Gt.__version=Q.version);let gn=Gt.currentProgram;ue===!0&&(gn=Ar(Q,G,W));let Yi=!1,en=!1,Hs=!1,Me=gn.getUniforms(),An=Gt.uniforms;if(mt.useProgram(gn.program)&&(Yi=!0,en=!0,Hs=!0),Q.id!==w&&(w=Q.id,en=!0),Yi||S!==A){mt.buffers.depth.getReversed()?(_.copy(A.projectionMatrix),sd(_),rd(_),Me.setValue(I,"projectionMatrix",_)):Me.setValue(I,"projectionMatrix",A.projectionMatrix),Me.setValue(I,"viewMatrix",A.matrixWorldInverse);let ti=Me.map.cameraPosition;ti!==void 0&&ti.setValue(I,$.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,en=!0,Hs=!0)}if(W.isSkinnedMesh){Me.setOptional(I,W,"bindMatrix"),Me.setOptional(I,W,"bindMatrixInverse");let cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Me.setValue(I,"boneTexture",cn.boneTexture,T))}W.isBatchedMesh&&(Me.setOptional(I,W,"batchingTexture"),Me.setValue(I,"batchingTexture",W._matricesTexture,T),Me.setOptional(I,W,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",W._indirectTexture,T),Me.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",W._colorsTexture,T));let Vs=K.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Vt.update(W,K,gn),(en||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,Me.setValue(I,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(An.envMap.value=zt,An.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(An.envMapIntensity.value=G.environmentIntensity),en&&(Me.setValue(I,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&ff(An,Hs),Mt&&Q.fog===!0&&at.refreshFogUniforms(An,Mt),at.refreshMaterialUniforms(An,Q,j,dt,d.state.transmissionRenderTarget[A.id]),xs.upload(I,Kl(Gt),An,T)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xs.upload(I,Kl(Gt),An,T),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(I,"center",W.center),Me.setValue(I,"modelViewMatrix",W.modelViewMatrix),Me.setValue(I,"normalMatrix",W.normalMatrix),Me.setValue(I,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let cn=Q.uniformsGroups;for(let ti=0,ei=cn.length;ti<ei;ti++){let jl=cn[ti];z.update(jl,gn),z.bind(jl,gn)}}return gn}function ff(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function df(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,G,K){St.get(A.texture).__webglTexture=G,St.get(A.depthTexture).__webglTexture=K;let Q=St.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let K=St.get(A);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,K=0){D=A,R=G,C=K;let Q=!0,W=null,Mt=!1,It=!1;if(A){let zt=St.get(A);if(zt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(I.FRAMEBUFFER,null),Q=!1;else if(zt.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(zt.__hasExternalTextures)T.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let kt=A.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&St.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);let Jt=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[G])?W=Jt[G][K]:W=Jt[G],Mt=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?W=St.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[K]:W=Jt,L.copy(A.viewport),Y.copy(A.scissor),B=A.scissorTest}else L.copy(Pt).multiplyScalar(j).floor(),Y.copy(Xt).multiplyScalar(j).floor(),B=te;if(mt.bindFramebuffer(I.FRAMEBUFFER,W)&&Q&&mt.drawBuffers(A,W),mt.viewport(L),mt.scissor(Y),mt.setScissorTest(B),Mt){let zt=St.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,zt.__webglTexture,K)}else if(It){let zt=St.get(A.texture),$t=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,K||0,$t)}w=-1},this.readRenderTargetPixels=function(A,G,K,Q,W,Mt,It){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){mt.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let zt=A.texture,$t=zt.format,Jt=zt.type;if(!ut.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Q&&K>=0&&K<=A.height-W&&I.readPixels(G,K,Q,W,Qt.convert($t),Qt.convert(Jt),Mt)}finally{let zt=D!==null?St.get(D).__webglFramebuffer:null;mt.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,G,K,Q,W,Mt,It){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){let zt=A.texture,$t=zt.format,Jt=zt.type;if(!ut.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-Q&&K>=0&&K<=A.height-W){mt.bindFramebuffer(I.FRAMEBUFFER,Bt);let kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),I.readPixels(G,K,Q,W,Qt.convert($t),Qt.convert(Jt),0);let ae=D!==null?St.get(D).__webglFramebuffer:null;mt.bindFramebuffer(I.FRAMEBUFFER,ae);let xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await id(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.deleteBuffer(kt),I.deleteSync(xe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,K=0){A.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let Q=Math.pow(2,-K),W=Math.floor(A.image.width*Q),Mt=Math.floor(A.image.height*Q),It=G!==null?G.x:0,Bt=G!==null?G.y:0;T.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,It,Bt,W,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(A,G,K=null,Q=null,W=0){A.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],G=arguments[2],W=arguments[3]||0,K=null);let Mt,It,Bt,zt,$t,Jt,kt,ae,xe,ye=A.isCompressedTexture?A.mipmaps[W]:A.image;K!==null?(Mt=K.max.x-K.min.x,It=K.max.y-K.min.y,Bt=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,$t=K.min.y,Jt=K.isBox3?K.min.z:0):(Mt=ye.width,It=ye.height,Bt=ye.depth||1,zt=0,$t=0,Jt=0),Q!==null?(kt=Q.x,ae=Q.y,xe=Q.z):(kt=0,ae=0,xe=0);let Qe=Qt.convert(G.format),he=Qt.convert(G.type),Gt;G.isData3DTexture?(T.setTexture3D(G,0),Gt=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(T.setTexture2DArray(G,0),Gt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(G,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Fn=I.getParameter(I.UNPACK_ROW_LENGTH),ue=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Yi=I.getParameter(I.UNPACK_SKIP_ROWS),en=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);let Hs=A.isDataArrayTexture||A.isData3DTexture,Me=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let An=St.get(A),Vs=St.get(G),cn=St.get(An.__renderTarget),ti=St.get(Vs.__renderTarget);mt.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Bt;ei++)Hs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(A).__webglTexture,W,Jt+ei),A.isDepthTexture?(Me&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(G).__webglTexture,W,xe+ei),I.blitFramebuffer(zt,$t,Mt,It,kt,ae,Mt,It,I.DEPTH_BUFFER_BIT,I.NEAREST)):Me?I.copyTexSubImage3D(Gt,W,kt,ae,xe+ei,zt,$t,Mt,It):I.copyTexSubImage2D(Gt,W,kt,ae,xe+ei,zt,$t,Mt,It);mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Me?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Gt,W,kt,ae,xe,Mt,It,Bt,Qe,he,ye.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,W,kt,ae,xe,Mt,It,Bt,Qe,ye.data):I.texSubImage3D(Gt,W,kt,ae,xe,Mt,It,Bt,Qe,he,ye):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,kt,ae,Mt,It,Qe,he,ye.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,kt,ae,ye.width,ye.height,Qe,ye.data):I.texSubImage2D(I.TEXTURE_2D,W,kt,ae,Mt,It,Qe,he,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,Fn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,en),W===0&&G.generateMipmaps&&I.generateMipmap(Gt),mt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,K=null,Q=null,W=0){return A.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],G=arguments[3],W=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,K,Q,W)},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,mt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},To=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new N,cr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sn=class extends Kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cs,Ys=new N,ls=new N,hs=new N,us=new xt,$s=new xt,Pu=new ee,$r=new N,Zs=new N,Zr=new N,Qh=new xt,Ba=new xt,jh=new xt,Ln=class extends ze{constructor(t=new Sn){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new To(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new cr(n,3,0,!1)),cs.setAttribute("uv",new cr(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Jr($r.set(-.5,-.5,0),hs,o,ls,s,r),Jr(Zs.set(.5,-.5,0),hs,o,ls,s,r),Jr(Zr.set(.5,.5,0),hs,o,ls,s,r),Qh.set(0,0),Ba.set(1,0),jh.set(1,1);let a=t.ray.intersectTriangle($r,Zs,Zr,!1,Ys);if(a===null&&(Jr(Zs.set(-.5,.5,0),hs,o,ls,s,r),Ba.set(0,1),a=t.ray.intersectTriangle($r,Zr,Zs,!1,Ys),a===null))return;let c=t.ray.origin.distanceTo(Ys);c<t.near||c>t.far||e.push({distance:c,point:Ys.clone(),uv:li.getInterpolation(Ys,$r,Zs,Zr,Qh,Ba,jh,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Jr(i,t,e,n,s,r){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=r*us.x-s*us.y,$s.y=s*us.x+r*us.y):$s.copy(us),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Pu)}var Yc=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new ee,tu=new ee,Kr=[],eu=new Jn,jg=new ee,Js=new le,Ks=new mi,Ro=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),eu.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Ks.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),tu.multiplyMatrices(n,fs),Js.matrixWorld=tu,Js.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){let c=Kr[o];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yc(new Float32Array(s*this.count),s,this.count,bl,In));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hr=class extends Kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nu=new ee,$c=new mo,Qr=new mi,jr=new N,Co=class extends ze{constructor(t=new Te,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;nu.copy(s).invert(),$c.copy(t.ray).applyMatrix4(nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);jr.fromBufferAttribute(u,m),iu(jr,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)jr.fromBufferAttribute(u,g),iu(jr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function iu(i,t,e,n,s,r,o){let a=$c.distanceSqToPoint(i);if(a<e){let c=new N;$c.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ws=class extends tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,c=new ee;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Be(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Be(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var to=new N,za=new Tl,ka=new Tl,Ha=new Tl,Jc=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(to.subVectors(s[0],s[1]).add(s[0]),l=to);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(to.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),za.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ka.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Ha.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ka.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ha.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(za.calc(c),ka.calc(c),Ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function su(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function tx(i,t){let e=1-i;return e*e*t}function ex(i,t){return 2*(1-i)*i*t}function nx(i,t){return i*i*t}function nr(i,t,e,n){return tx(i,t)+ex(i,e)+nx(i,n)}function ix(i,t){let e=1-i;return e*e*e*t}function sx(i,t){let e=1-i;return 3*e*e*i*t}function rx(i,t){return 3*(1-i)*i*i*t}function ox(i,t){return i*i*i*t}function ir(i,t,e,n,s){return ix(i,t)+sx(i,e)+rx(i,n)+ox(i,s)}var Io=class extends un{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kc=class extends un{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends un{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends un{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends un{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jc=class extends un{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(su(a,c.x,l.x,h.x,u.x),su(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:Jc,CubicBezierCurve:Io,CubicBezierCurve3:Kc,EllipseCurve:ur,LineCurve:Po,LineCurve3:Qc,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:jc,SplineCurve:Do}),el=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tl[s.type]().fromJSON(s))}return this}},Uo=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Po(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lo(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Io(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ur(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},No=class i extends Te{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,f=new xt,p=new N,g=new N,x=new N,m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=e;y++){let M=n+y*h*s,v=Math.sin(M),O=Math.cos(M);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*v,u.y=t[R].y,u.z=t[R].x*O,o.push(u.x,u.y,u.z),f.x=y/e,f.y=R/(t.length-1),a.push(f.x,f.y);let C=c[3*R+0]*v,D=c[3*R+1],w=c[3*R+0]*O;l.push(C,D,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,O=v,R=v+t.length,C=v+t.length+1,D=v+1;r.push(O,R,D),r.push(C,D,R)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Oi=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fr=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function y(){let v=new N,O=new N,R=0,C=(e-t)/n;for(let D=0;D<=r;D++){let w=[],S=D/r,L=S*(e-t)+t;for(let Y=0;Y<=s;Y++){let B=Y/s,Z=B*c+a,nt=Math.sin(Z),J=Math.cos(Z);O.x=L*nt,O.y=-S*n+m,O.z=L*J,u.push(O.x,O.y,O.z),v.set(nt,C,J).normalize(),f.push(v.x,v.y,v.z),p.push(B,1-S),w.push(g++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let S=x[w][D],L=x[w+1][D],Y=x[w+1][D+1],B=x[w][D+1];(t>0||w!==0)&&(h.push(S,L,B),R+=3),(e>0||w!==r-1)&&(h.push(L,Y,B),R+=3)}l.addGroup(d,R,0),d+=R}function M(v){let O=g,R=new xt,C=new N,D=0,w=v===!0?t:e,S=v===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let L=g;for(let Y=0;Y<=s;Y++){let Z=Y/s*c+a,nt=Math.cos(Z),J=Math.sin(Z);C.x=w*J,C.y=m*S,C.z=w*nt,u.push(C.x,C.y,C.z),f.push(0,S,0),R.x=nt*.5+.5,R.y=J*.5*S+.5,p.push(R.x,R.y),g++}for(let Y=0;Y<s;Y++){let B=O+Y,Z=L+Y;v===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),D+=3}l.addGroup(d,D,v===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends fr{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new N,v=new N,O=new N;for(let R=0;R<e.length;R+=3)p(e[R+0],M),p(e[R+1],v),p(e[R+2],O),c(M,v,O,y)}function c(y,M,v,O){let R=O+1,C=[];for(let D=0;D<=R;D++){C[D]=[];let w=y.clone().lerp(v,D/R),S=M.clone().lerp(v,D/R),L=R-D;for(let Y=0;Y<=L;Y++)Y===0&&D===R?C[D][Y]=w:C[D][Y]=w.clone().lerp(S,Y/L)}for(let D=0;D<R;D++)for(let w=0;w<2*(R-D)-1;w++){let S=Math.floor(w/2);w%2===0?(f(C[D][S+1]),f(C[D+1][S]),f(C[D][S])):(f(C[D][S+1]),f(C[D+1][S+1]),f(C[D+1][S]))}}function l(y){let M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new N;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,O=d(y)/Math.PI+.5;o.push(v,1-O)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],O=o[y+4],R=Math.max(M,v,O),C=Math.min(M,v,O);R>.9&&C<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),O<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let y=new N,M=new N,v=new N,O=new N,R=new xt,C=new xt,D=new xt;for(let w=0,S=0;w<r.length;w+=9,S+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),R.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),O.copy(y).add(M).add(v).divideScalar(3);let L=m(O);x(R,S+0,y,L),x(C,S+2,M,L),x(D,S+4,v,L)}}function x(y,M,v,O){O<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=O/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Es=class i extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var dr=class extends Uo{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Uo().fromJSON(s))}return this}},ax={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,p;if(n&&(r=fx(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return pr(r,o,e,a,c,p,0),o}};function Lu(i,t,e,n,s){let r,o;if(s===Sx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ru(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ru(r,i[r],i[r+1],o);return o&&$o(o,o.next)&&(gr(o),o=o.next),o}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($o(e,e.next)||Se(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&xx(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?lx(i,n,s,r):cx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),gr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=hx(Bi(i),t,e),pr(i,t,e,n,s,r,2)):o===2&&ux(i,t,e,n,s,r):pr(Bi(i),t,e,n,s,r,1);break}}}function cx(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&ps(s,a,r,c,o,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=il(p,g,t,e,n),y=il(x,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=d&&v&&v.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ps(a,h,c,u,l,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ps(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ps(a,h,c,u,l,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ps(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$o(s,r)&&Du(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function ux(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yx(o,a)){let c=Uu(o,a);o=Bi(o,o.next),c=Bi(c,c.next),pr(o,t,e,n,s,r,0),pr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fx(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Lu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(vx(l));for(s.sort(dx),r=0;r<s.length;r++)e=px(s[r],e);return e}function dx(i,t){return i.x-t.x}function px(i,t){let e=mx(i,t);if(!e)return t;let n=Uu(e,i);return Bi(n,n.next),Bi(e,e.next)}function mx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ps(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),mr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&gx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function gx(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function xx(i,t,e,n){let s=i;do s.z===0&&(s.z=il(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_x(s)}function _x(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ps(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mx(i,t)&&(mr(i,t)&&mr(t,i)&&bx(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||$o(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $o(i,t){return i.x===t.x&&i.y===t.y}function Du(i,t,e,n){let s=no(Se(i,t,e)),r=no(Se(i,t,n)),o=no(Se(e,n,i)),a=no(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||o===0&&eo(e,i,n)||a===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function Mx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Du(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function bx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){let e=new sl(i.i,i.x,i.y),n=new sl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ru(i,t,e,n){let s=new sl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var sr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ou(t),au(n,t);let o=t.length;e.forEach(ou);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,au(n,e[c]);let a=ax.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oo=class i extends Te{constructor(t=new dr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wx,M,v=!1,O,R,C,D;d&&(M=d.getSpacedPoints(h),v=!0,f=!1,O=d.computeFrenetFrames(h,!1),R=new N,C=new N,D=new N),f||(m=0,p=0,g=0,x=0);let w=a.extractPoints(l),S=w.shape,L=w.holes;if(!sr.isClockWise(S)){S=S.reverse();for(let H=0,q=L.length;H<q;H++){let I=L[H];sr.isClockWise(I)&&(L[H]=I.reverse())}}let B=sr.triangulateShape(S,L),Z=S;for(let H=0,q=L.length;H<q;H++){let I=L[H];S=S.concat(I)}function nt(H,q,I){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(q,I)}let J=S.length,dt=B.length;function j(H,q,I){let ft,st,ut,mt=H.x-q.x,Ut=H.y-q.y,St=I.x-H.x,T=I.y-H.y,b=mt*mt+Ut*Ut,X=mt*T-Ut*St;if(Math.abs(X)>Number.EPSILON){let E=Math.sqrt(b),P=Math.sqrt(St*St+T*T),U=q.x-Ut/E,it=q.y+mt/E,at=I.x-T/P,gt=I.y+St/P,qt=((at-U)*T-(gt-it)*St)/(mt*T-Ut*St);ft=U+mt*qt-H.x,st=it+Ut*qt-H.y;let ht=ft*ft+st*st;if(ht<=2)return new xt(ft,st);ut=Math.sqrt(ht/2)}else{let E=!1;mt>Number.EPSILON?St>Number.EPSILON&&(E=!0):mt<-Number.EPSILON?St<-Number.EPSILON&&(E=!0):Math.sign(Ut)===Math.sign(T)&&(E=!0),E?(ft=-Ut,st=mt,ut=Math.sqrt(b)):(ft=mt,st=Ut,ut=Math.sqrt(b/2))}return new xt(ft/ut,st/ut)}let yt=[];for(let H=0,q=Z.length,I=q-1,ft=H+1;H<q;H++,I++,ft++)I===q&&(I=0),ft===q&&(ft=0),yt[H]=j(Z[H],Z[I],Z[ft]);let pt=[],Pt,Xt=yt.concat();for(let H=0,q=L.length;H<q;H++){let I=L[H];Pt=[];for(let ft=0,st=I.length,ut=st-1,mt=ft+1;ft<st;ft++,ut++,mt++)ut===st&&(ut=0),mt===st&&(mt=0),Pt[ft]=j(I[ft],I[ut],I[mt]);pt.push(Pt),Xt=Xt.concat(Pt)}for(let H=0;H<m;H++){let q=H/m,I=p*Math.cos(q*Math.PI/2),ft=g*Math.sin(q*Math.PI/2)+x;for(let st=0,ut=Z.length;st<ut;st++){let mt=nt(Z[st],yt[st],ft);_(mt.x,mt.y,-I)}for(let st=0,ut=L.length;st<ut;st++){let mt=L[st];Pt=pt[st];for(let Ut=0,St=mt.length;Ut<St;Ut++){let T=nt(mt[Ut],Pt[Ut],ft);_(T.x,T.y,-I)}}}let te=g+x;for(let H=0;H<J;H++){let q=f?nt(S[H],Xt[H],te):S[H];v?(C.copy(O.normals[0]).multiplyScalar(q.x),R.copy(O.binormals[0]).multiplyScalar(q.y),D.copy(M[0]).add(C).add(R),_(D.x,D.y,D.z)):_(q.x,q.y,0)}for(let H=1;H<=h;H++)for(let q=0;q<J;q++){let I=f?nt(S[q],Xt[q],te):S[q];v?(C.copy(O.normals[H]).multiplyScalar(I.x),R.copy(O.binormals[H]).multiplyScalar(I.y),D.copy(M[H]).add(C).add(R),_(D.x,D.y,D.z)):_(I.x,I.y,u/h*H)}for(let H=m-1;H>=0;H--){let q=H/m,I=p*Math.cos(q*Math.PI/2),ft=g*Math.sin(q*Math.PI/2)+x;for(let st=0,ut=Z.length;st<ut;st++){let mt=nt(Z[st],yt[st],ft);_(mt.x,mt.y,u+I)}for(let st=0,ut=L.length;st<ut;st++){let mt=L[st];Pt=pt[st];for(let Ut=0,St=mt.length;Ut<St;Ut++){let T=nt(mt[Ut],Pt[Ut],ft);v?_(T.x,T.y+M[h-1].y,M[h-1].x+I):_(T.x,T.y,u+I)}}}ot(),vt();function ot(){let H=s.length/3;if(f){let q=0,I=J*q;for(let ft=0;ft<dt;ft++){let st=B[ft];V(st[2]+I,st[1]+I,st[0]+I)}q=h+m*2,I=J*q;for(let ft=0;ft<dt;ft++){let st=B[ft];V(st[0]+I,st[1]+I,st[2]+I)}}else{for(let q=0;q<dt;q++){let I=B[q];V(I[2],I[1],I[0])}for(let q=0;q<dt;q++){let I=B[q];V(I[0]+J*h,I[1]+J*h,I[2]+J*h)}}n.addGroup(H,s.length/3-H,0)}function vt(){let H=s.length/3,q=0;Et(Z,q),q+=Z.length;for(let I=0,ft=L.length;I<ft;I++){let st=L[I];Et(st,q),q+=st.length}n.addGroup(H,s.length/3-H,1)}function Et(H,q){let I=H.length;for(;--I>=0;){let ft=I,st=I-1;st<0&&(st=H.length-1);for(let ut=0,mt=h+m*2;ut<mt;ut++){let Ut=J*ut,St=J*(ut+1),T=q+ft+Ut,b=q+st+Ut,X=q+st+St,E=q+ft+St;$(T,b,X,E)}}}function _(H,q,I){c.push(H),c.push(q),c.push(I)}function V(H,q,I){tt(H),tt(q),tt(I);let ft=s.length/3,st=y.generateTopUV(n,s,ft-3,ft-2,ft-1);ct(st[0]),ct(st[1]),ct(st[2])}function $(H,q,I,ft){tt(H),tt(q),tt(ft),tt(q),tt(I),tt(ft);let st=s.length/3,ut=y.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);ct(ut[0]),ct(ut[1]),ct(ut[3]),ct(ut[1]),ct(ut[2]),ct(ut[3])}function tt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function ct(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ex(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tl[s.type]().fromJSON(s)),new i(n,t.options)}},wx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-u),new xt(f,1-g),new xt(x,1-d)]:[new xt(a,1-c),new xt(h,1-u),new xt(p,1-g),new xt(m,1-d)]}};function Ex(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xr=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,p=new N,g=new xt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let y=d+m,M=y,v=y+n+1,O=y+n+2,R=y+1;a.push(M,v,R),a.push(v,O,R)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bo=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],M=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let O=0;O<=e;O++){let R=O/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+v,1-M),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let M=h[d][y+1],v=h[d][y],O=h[d+1][y],R=h[d+1][y+1];(d!==0||o>0)&&p.push(M,v,R),(d!==n-1||c<Math.PI)&&p.push(v,O,R)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zo=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Je=class extends Kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function io(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,c=2*n-e;break;case rh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let O=0;O!==a;++O)r[O]=d*o[h+O]+y*o[l+O]+M*o[c+O]+v*o[u+O];return r}},ol=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},al=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ax(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Rc;var zi=class extends wn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=lo;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends wn{};cl.prototype.ValueTypeName="color";var ll=class extends wn{};ll.prototype.ValueTypeName="number";var hl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ko=class extends wn{InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=lo;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends wn{};ul.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Tx=new fl,dl=class{constructor(t){this.manager=t!==void 0?t:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ho=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Va=new ee,cu=new N,lu=new N,Vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hu=new ee,Qs=new N,Ga=new N,pl=class extends Vo{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qs),Ga.copy(n.position),Ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ga),n.updateMatrixWorld(),s.makeTranslation(-Qs.x,-Qs.y,-Qs.z),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu)}},vr=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ml=class extends Vo{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rl="\\[\\]\\.:\\/",Rx=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",Cx="[^"+Rl.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Px=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),Ux=new RegExp("^"+Ix+Px+Lx+Dx+"$"),Nx=["material","materials","bones","map"],gl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(t){let e=Ux.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=gl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);var fn={t:0,dt:0};function Dn(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Is=(i,t,e)=>Math.min(e,Math.max(t,i)),ce=(i,t,e)=>i+(t-i)*e;var Mr=i=>1-Math.pow(1-i,3);var Qn=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);function Nu(i,t,e){let n=(t-i)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Ou(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Te,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Fu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=Fu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Fu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ps(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ls(i){let t=new ws(i);return t.colorSpace=We,t}function Vi(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=null){let[n,s]=Ps(64,64),r=s.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,i),e&&r.addColorStop(.45,e),r.addColorStop(1,t),s.fillStyle=r,s.fillRect(0,0,64,64),Ls(n)}var Zo;function Fx(){if(Zo)return Zo;let[i,t]=Ps(64,96),e=t.createRadialGradient(32,66,2,32,60,34);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(32,2),t.bezierCurveTo(40,26,62,44,60,66),t.bezierCurveTo(58,86,44,94,32,94),t.bezierCurveTo(20,94,6,86,4,66),t.bezierCurveTo(2,44,24,26,32,2),t.fill(),Zo=Ls(i),Zo}function Bu(){let[i,t]=Ps(128,128);t.translate(64,64);let e=t.createRadialGradient(0,0,0,0,0,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath();let n=9;for(let s=0;s<n*2;s++){let r=s/(n*2)*Math.PI*2,o=s%2?16:44+s*7%5*5;t.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return t.closePath(),t.fill(),Ls(i)}function zu(){let[t,e]=Ps(512,512),n=Dn(77);e.fillStyle="#f4f6fb",e.fillRect(0,0,512,512);for(let r=0;r<260;r++){let o=n()*512,a=n()*512,c=18+n()*70,l=n()>.45,h=.05+n()*.09;for(let u of[-512,0,512])for(let f of[-512,0,512]){if(o+u<-c||o+u>512+c||a+f<-c||a+f>512+c)continue;let p=e.createRadialGradient(o+u,a+f,0,o+u,a+f,c);p.addColorStop(0,l?`rgba(255,255,255,${h*2})`:`rgba(196,208,236,${h})`),p.addColorStop(1,l?"rgba(255,255,255,0)":"rgba(196,208,236,0)"),e.fillStyle=p,e.fillRect(o+u-c,a+f-c,c*2,c*2)}}let s=Ls(t);return s.wrapS=s.wrapT=rr,s.anisotropy=4,s}function ku(){let[t,e]=Ps(256,256),n=Dn(5),s=e.createRadialGradient(256/2,256/2,256*.1,256/2,256/2,256*.5);s.addColorStop(0,"#ffffff"),s.addColorStop(.85,"#f4eeee"),s.addColorStop(1,"#e2dce2"),e.fillStyle=s,e.fillRect(0,0,256,256);for(let r=0;r<420;r++){let o=1.5+n()*5;e.fillStyle=n()>.5?`rgba(255,255,255,${.03+n()*.05})`:`rgba(120,95,95,${.025+n()*.04})`,e.beginPath(),e.ellipse(n()*256,n()*256,o*1.6,o,n()*3,0,Math.PI*2),e.fill()}return Ls(t)}function Hu(){let[e,n]=Ps(1024,640),s=Dn(31),r=n.createLinearGradient(0,0,0,640);r.addColorStop(0,"#1d335c"),r.addColorStop(.45,"#2c4a7c"),r.addColorStop(.8,"#3f5f93"),r.addColorStop(1,"#6f8bb6"),n.fillStyle=r,n.fillRect(0,0,1024,640);let o=(c,l,h,u,f,p=2.6)=>{n.save(),n.translate(c,l),n.rotate(-.3),n.scale(p,1);let g=n.createRadialGradient(0,0,0,0,0,h);g.addColorStop(0,`rgba(${u},${f})`),g.addColorStop(.6,`rgba(${u},${f*.45})`),g.addColorStop(1,`rgba(${u},0)`),n.fillStyle=g,n.fillRect(-h,-h,h*2,h*2),n.restore()},a=(c,l,h,u,f,p,g,x,m,d)=>{for(let y=0;y<f;y++)o(c+(s()-.5)*h,l+(s()-.5)*u,m+s()*(d-m),p,g+s()*(x-g))};a(400,250,640,190,20,"112,140,186",.06,.15,40,100),a(300,300,420,120,26,"170,192,226",.06,.17,14,46),a(610,160,320,90,16,"150,176,214",.05,.15,16,46),a(190,170,300,100,14,"140,166,208",.05,.14,16,46),a(830,330,300,240,22,"14,26,56",.1,.22,36,90),a(120,430,260,120,14,"16,30,62",.08,.2,30,80),a(540,420,520,90,16,"20,36,72",.07,.16,26,70),a(512,70,1e3,110,22,"12,22,50",.1,.2,44,110),a(512,575,1e3,80,24,"120,146,190",.05,.12,26,70);for(let c=0;c<70;c++)o(s()*1024,120+s()*380,5+s()*12,"190,210,238",.04+s()*.09,4);return Ls(e)}var Ds={value:0},br={value:.38};function Il(i=!1){let t=new Je({vertexColors:!0,flatShading:!i});return t.onBeforeCompile=e=>{e.uniforms.uFrost=Ds,e.uniforms.uFrostBase=br,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFrostPos;
varying vec3 vFrostN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFrostPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vFrostN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFrost;
uniform float uFrostBase;
varying vec3 vFrostPos;
varying vec3 vFrostN;
float fhash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float fnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(fhash(i), fhash(i + vec3(1, 0, 0)), f.x), mix(fhash(i + vec3(0, 1, 0)), fhash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(fhash(i + vec3(0, 0, 1)), fhash(i + vec3(1, 0, 1)), f.x), mix(fhash(i + vec3(0, 1, 1)), fhash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}`).replace("#include <color_fragment>",`#include <color_fragment>
float fn = fnoise(vFrostPos * 1.3) * 0.62 + fnoise(vFrostPos * 3.4) * 0.38;
float fm = smoothstep(0.43, 0.6, fn + 0.3 * vFrostN.y);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.95, 0.97, 1.0), vec3(0.86, 0.91, 1.0), uFrostBase * 2.6), uFrost * (uFrostBase + (1.0 - uFrostBase) * fm));`)},t}var Ox=[16734748,16747039,16758062,16769658,16774863],Hi=class{constructor(t=1,e=1){this.group=new _e,this.seed=Math.random()*10;let n=Fx();this.tongues=[],[[0,0,1,0],[-.2,.02,.72,0],[.2,0,.76,1],[.02,.03,.74,2],[-.08,.05,.5,3],[.07,.06,.34,4]].forEach(([r,o,a,c],l)=>{let h=new Ln(new Sn({map:n,color:Ox[c],transparent:!0,depthWrite:!1}));h.center.set(.5,.04),h.position.set(r*.55,o,.001*l),h.renderOrder=5+l,this.group.add(h),this.tongues.push({sprite:h,x:r*.55,s:a,phase:l*1.9})}),this.halo=new Ln(new Sn({map:Vi("rgba(255,170,70,0.9)","rgba(255,120,40,0)","rgba(255,140,50,0.35)"),transparent:!0,depthWrite:!1,blending:Mn,opacity:.55*e})),this.halo.position.y=.35,this.halo.scale.setScalar(2.6),this.halo.renderOrder=4,this.haloLevel=.55*e,this.group.add(this.halo),this.group.scale.setScalar(t)}update(t){let e=t+this.seed;for(let{sprite:n,x:s,s:r,phase:o}of this.tongues){let a=Math.sin(e*11+o)*.5+Math.sin(e*17.3+o*2.1)*.3+Math.sin(e*29+o)*.2;n.scale.set(.62*r*(1-.08*a),1.15*r*(1+.22*a),1),n.position.x=s+Math.sin(e*7+o)*.035}this.halo.material.opacity=this.haloLevel*(.9+.1*Math.sin(e*13))}};var Jo=new Yt,Ht={snow:16185855,snowShade:14674168,ground:13884400,floor:11902104,trunk:7031356,pine:[6257804,7113369,8034470],wood:10642493,woodLight:13142613,woodDark:7225899,log:8145970,stone:9607594,stoneDark:6054258,cream:14471096,creamShade:12891289,blue:3104726,blueLight:6131698,blueDark:2377638,red:12728890,iron:3817293,ironLight:8160148,ironDark:2303535,gold:14263603,meat:14174554},Ul=Il(!1),T_=Il(!0),on=new Je({vertexColors:!0,flatShading:!0}),Un=new Je({vertexColors:!0}),Bx=new Ze({color:16761692});function F(i,t,e=[0,0,0],n=[0,0,0],s=[1,1,1]){let r=i.index?i.toNonIndexed():i.clone();r.applyMatrix4(new ee().compose(new N(...e),new bn().setFromEuler(new hn(...n)),new N(...s))),Jo.set(t);let o=r.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a.set([Jo.r,Jo.g,Jo.b],c*3);return r.setAttribute("color",new Ie(a,3)),r.deleteAttribute("uv"),r}var Le=i=>Ou(i,!1);function De(i,t=Ul){let e=new le(Array.isArray(i)?Le(i):i,t);return e.castShadow=!0,e.receiveShadow=!0,e}var _t=(i,t,e)=>new Fi(i,t,e),Wt=(i,t,e,n=10,s=!1)=>new fr(i,t,e,n,1,s),Ee=(i,t,e=7)=>new Fo(i,t,e),ne=(i,t=10,e=8)=>new Bo(i,t,e),Pe=(i,t,e=14,n=6,s=Math.PI*2)=>new zo(i,t,n,e,s),xi=(i,t=12)=>new No(i.map(([e,n])=>new xt(e,n)),t);function zx(i,t,e){let n=new dr;n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,t),n.closePath();let s=new Oo(n,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s}var En=(i,t,e=0)=>{for(let n=0;n<i;n++)t(n/i*Math.PI*2+e,n)},Ko={};function Vu(i=0,t=1){let e=`${i}:${t}`;if(Ko[e])return Ko[e];let n=[F(Wt(.1,.17,1.7,6),Ht.trunk,[0,.85,0])];if(t===0)for(let s=0;s<3;s++){let r=.92-.24*s,o=1.55+s*.6;n.push(F(Ee(r,1.05,6),Ht.pine[(s+i)%3],[0,o,0],[0,s*.5,0])),n.push(F(Ee(r*.97,.84,6),s%2?Ht.snowShade:Ht.snow,[.02,o+.16,.02],[0,s*.5+.3,0]))}else{for(let r=0;r<5;r++){let o=r/4,a=1*(1-o*.72),c=1.35+r*.48,l=7-Math.floor(o*2);n.push(F(Ee(a*.62,.75,6),Ht.pine[(r+i)%3],[0,c+.22,0],[0,r,0])),En(l,(h,u)=>{let f=.42+(u+r+i)%3*.08,p=a*(.92+(u*7+r*3+i)%4*.06),g=p*.5*Math.cos(f)+.05,x=[Math.cos(h)*g,c+.12-Math.sin(f)*p*.5,-Math.sin(h)*g];n.push(F(Ee(a*.3,p,4),Ht.pine[(u+r)%3],[x[0],x[1]-.07,x[2]],[0,h,-(Math.PI/2+f)],[.42,1,1])),n.push(F(Ee(a*.31,p*1,4),u%3===0?Ht.snowShade:Ht.snow,[x[0],x[1]+.035,x[2]],[0,h,-(Math.PI/2+f)],[.4,1,1.05]))},r*.45+i)}n.push(F(Ee(.17,.55,5),Ht.snow,[0,1.35+5*.48-.02,0]))}return Ko[e]=Le(n),Ko[e]}function Us(i=0,t=1){let e=De(Vu(i,1),on);return e.scale.setScalar(t),e}function Nl(i,t=0){let e=new Ro(Vu(0,t),on,i.length),n=new ee,s=new bn;return i.forEach(([r,o,a],c)=>{s.setFromAxisAngle(new N(0,1,0),c*1.7),n.compose(new N(r,0,o),s,new N(a,a*(.9+c*13%7*.04),a)),e.setMatrixAt(c,n)}),e.castShadow=!0,e.receiveShadow=!0,e}function Gu(i,t=1){return De([F(new Es(.6*t,0),Ht.stone,[0,.25*t,0],[i,i*3,i*2],[1.3,.7,1]),F(new Es(.35*t,0),8752287,[.55*t,.15*t,.2*t],[i*2,i,i*3],[1.2,.7,1]),F(ne(.5*t,7,5),Ht.snow,[0,.52*t,0],[0,0,0],[1.3,.4,1.05])],on)}function Wu(i,t,e){let n=[];for(let s=0;s<58;s++){let r=6+e()*9,o=5+e()*10,a=(e()-.5)*i,c=(e()-.5)*t,l=e()*.6;n.push(F(_t(r,o,5+e()*5),[8358310,9608117,7305365][s%3],[a,o/2,c],[0,l,(e()-.5)*.12])),n.push(F(_t(r*1.05,.8,6+e()*4),Ht.snow,[a,o+.3,c],[0,l,0])),n.push(F(_t(r*.5,.5,6.5),Ht.snowShade,[a+r*.2,o*.55,c+.4],[0,l,0]))}return De(n,on)}function Gi(i,t,e,n=0){let s=[];for(let r=0;r<i;r++){let o=.9+e()*.5,a=[(e()-.5)*t,.1+e()*.18,(e()-.5)*t],c=e()*Math.PI;s.push(F(Wt(.1,.1,o,6),r%2?Ht.woodDark:Ht.log,a,[Math.PI/2,0,c])),s.push(F(Wt(.085,.085,o+.01,6),14725754,a,[Math.PI/2,0,c]))}for(let r=0;r<n;r++){let o=[(e()-.5)*t,.22+e()*.2,(e()-.5)*t],a=e()*3;s.push(F(ne(.26,8,6),r%2?Ht.meat:15230586,o,[0,a,0],[1.2,.6,.9])),s.push(F(ne(.1,6,5),16181208,[o[0]+.05,o[1]+.1,o[2]],[0,a,0],[1.2,.6,1]))}return De(s,on)}var Pl;function Xu(){if(!Pl){let i=[];for(let t=0;t<9;t++)i.push(F(_t(.62,.14,.3),t%2?Ht.woodLight:12088901,[0,.08+t*.16,0],[0,t%3*.08-.08,0]));Pl=Le(i)}return De(Pl,on)}var Ll={},Dl,kx={blue:{roof:3824832,light:4878548,dark:2574495,snow:.22,frostTone:10336494},red:{roof:11022908,light:12599882,dark:8136240,snow:.38,frostTone:15791098},gray:{roof:7832223,light:8884912,dark:6055554,snow:.45,frostTone:14542068},city:{roof:6969426,light:8021598,dark:5325631,snow:.7,frostTone:15856891}};function Fl(i="blue",t=1){if(!Ll[i]){let{roof:n,light:s,dark:r,snow:o,frostTone:a}=kx[i],c=Dn(i.length*7+3),l=[F(_t(1.96,.16,1.6),6972528,[0,.08,0]),F(_t(1.62,.9,1.3),5912614,[0,.55,0])];for(let f=0;f<4;f++){let p=.26+f*.2,g=f%2?8868655:7619625;for(let x of[-.66,.66])l.push(F(Wt(.105,.105,1.92,6),g,[0,p,x],[0,0,Math.PI/2]));for(let x of[-.84,.84])l.push(F(Wt(.105,.105,1.56,6),f%2?7619625:8868655,[x,p+.1,0],[Math.PI/2,0,0]))}l.push(F(zx(1.8,.8,1.38),8014382,[0,1,0]));let h=Math.atan2(.86,1.02),u=Math.hypot(.86,1.02)+.22;for(let f of[-1,1]){let p=[f*.5800000000000001,1.385,0],g=[0,0,-f*h];l.push(F(_t(u,.1,2),r,p,g));let x=[Math.cos(h)*-f,Math.sin(h)];for(let m=0;m<3;m++){let d=(m-1)*.42;for(let y=0;y<5;y++){let M=-.78+y*.39+m%2*.1,v=c()<o*(m===2?1.5:m===1?.7:.45);l.push(F(_t(.4,.06,.34),v?c()>.5?Ht.snow:a:(m+y)%2?n:s,[p[0]+x[0]*d,p[1]+x[1]*d+.07,M],g))}}l.push(F(_t(.22,.12,2.04),Ht.snow,[f*1.2,.98,0],g))}l.push(F(_t(.3,.14,2.04),Ht.snow,[0,1.9,0])),l.push(F(_t(.3,.6,.3),7169906,[.48,1.62,-.42]),F(_t(.38,.1,.38),Ht.snow,[.48,1.95,-.42])),l.push(F(_t(.56,.74,.08),4861471,[-.36,.44,.75]),F(_t(.5,.5,.08),4861471,[.44,.6,.75])),l.push(F(_t(.3,.26,.3),9071176,[1.08,.13,.5]),F(_t(.24,.2,.24),10122832,[1.06,.36,.48],[0,.4,0])),Ll[i]=Le(l),Dl||(Dl=Le([F(_t(.4,.58,.05),16777215,[-.36,.42,.79]),F(_t(.34,.32,.05),16777215,[.44,.6,.79]),F(_t(.05,.3,.4),16777215,[.96,.6,-.1]),F(_t(.05,.3,.4),16777215,[-.96,.6,.1])]))}let e=new _e;return e.add(De(Ll[i]),new le(Dl,Bx)),e.scale.setScalar(t),e}function qu(i){let t=new _e,e=[],n=[],s=[],r=.1,o=0,a=1;if(i==="campfire")En(11,(u,f)=>e.push(F(new Es(.2+f%3*.03,0),[9075308,7299672,8154208][f%3],[Math.sin(u)*.78,.1,Math.cos(u)*.78],[f,f*2,0],[1.2,.8,1]))),En(5,u=>e.push(F(Wt(.065,.075,1.05,6),Ht.woodDark,[Math.sin(u)*.2,.36,Math.cos(u)*.2],[Math.cos(u)*.85,0,-Math.sin(u)*.85]))),e.push(F(Wt(.7,.7,.05,14),4864566,[0,.03,0])),s.push(F(Wt(.5,.58,.05,14),16777215,[0,.06,0])),o=.95,r=.12,a=1.3;else if(i==="base")e.push(F(Wt(1.3,1.42,.22,16),5194308,[0,.11,0])),e.push(F(Pe(1.05,.13,18,6),8018504,[0,.62,0],[Math.PI/2,0,0])),e.push(F(Pe(1.08,.1,18,6),6966334,[0,.3,0],[Math.PI/2,0,0])),En(8,u=>e.push(F(_t(.16,.6,.16),9070160,[Math.sin(u)*1.05,.4,Math.cos(u)*1.05],[0,u,0]))),e.push(F(Wt(.85,.85,.06,14),3813427,[0,.24,0])),a=1;else if(i==="furnace1"||i==="furnace2"){let u=i==="furnace2",f=u?.55:0;u?(n.push(F(xi([[1.5,0],[1.42,.3],[1.1,.75],[.95,.95],[0,.95]],12),Ht.iron,[0,0,0])),e.push(F(Pe(1.47,.07,14,5),Ht.ironLight,[0,.1,0],[Math.PI/2,0,0])),En(6,(p,g)=>{s.push(F(_t(.36,.3,.08),16777215,[Math.sin(p)*1.25,.5,Math.cos(p)*1.25],[-.75,p,0,"YXZ"])),g%2&&e.push(F(_t(.34,.3,.34),9071176,[Math.sin(p+.5)*1.75,.15,Math.cos(p+.5)*1.75],[0,p,0]))})):(e.push(F(Wt(1.22,1.32,.26,10),9067068,[0,.13,0])),e.push(F(Wt(1.26,1.26,.06,10),7226928,[0,.27,0])),En(4,p=>e.push(F(Ee(.62,1,3),9208441,[Math.sin(p+.6)*1.4,.2,Math.cos(p+.6)*1.4],[.95,p+.6,0,"YXZ"],[1,1,.3])),0),e.push(F(Wt(.94,1,.3,12),10119749,[0,.44,0]))),n.push(F(xi([[.9,.3],[.86,.5],[.7,1.5],[.64,2],[.7,2.06],[.7,2.2],[.55,2.2],[.55,1.9]],14),u?10328224:13352882,[0,f,0])),e.push(F(Pe(.82,.055,14,5),u?Ht.ironLight:9136714,[0,.8+f,0],[Math.PI/2,0,0])),e.push(F(Pe(.69,.05,14,5),u?Ht.ironLight:9136714,[0,1.65+f,0],[Math.PI/2,0,0])),En(6,p=>s.push(F(_t(.1,.74,.06),16777215,[Math.sin(p)*.765,1.2+f,Math.cos(p)*.765],[.1,p,0,"YXZ"])),.3),s.push(F(Wt(.55,.55,.04,12),16777215,[0,2+f,0])),r=1.95+f,o=u?1.35:1.2,a=3+f}else if(i==="furnace3"){e.push(F(Wt(1.75,1.9,.3,12),4867664,[0,.15,0])),n.push(F(xi([[1.5,.3],[1.45,1.1],[1.25,1.35],[.8,1.9],[.72,3.1],[.82,3.2],[.82,3.4],[.62,3.4],[.62,3]],14),Ht.iron,[0,0,0]));for(let u of[.42,1.08])e.push(F(Pe(1.5,.07,16,5),Ht.ironLight,[0,u,0],[Math.PI/2,0,0]));e.push(F(Pe(.78,.06,14,5),Ht.ironLight,[0,2,0],[Math.PI/2,0,0])),e.push(F(Pe(.74,.06,14,5),Ht.ironLight,[0,2.9,0],[Math.PI/2,0,0])),En(8,(u,f)=>{s.push(F(_t(.44,.42,.08),16777215,[Math.sin(u)*1.49,.75,Math.cos(u)*1.49],[0,u,0])),f%2===0&&(e.push(F(Wt(.13,.13,2.3,6),Ht.ironDark,[Math.sin(u+.4)*1.55,1.35,Math.cos(u+.4)*1.55])),e.push(F(Wt(.2,.15,.28,6),Ht.ironLight,[Math.sin(u+.4)*1.55,2.6,Math.cos(u+.4)*1.55])),e.push(F(_t(.4,.34,.4),9071176,[Math.sin(u-.3)*2.15,.17,Math.cos(u-.3)*2.15],[0,u,0])))}),s.push(F(Wt(.62,.62,.04,12),16777215,[0,3.2,0])),r=3.15,o=1.35,a=4.3}else if(i==="pad")e.push(F(Wt(1.8,1.95,.24,16),4012612,[0,.12,0])),e.push(F(Pe(1.45,.14,18,6),2828850,[0,.26,0],[Math.PI/2,0,0])),e.push(F(Wt(1.38,1.38,.05,16),1184022,[0,.25,0])),s.push(F(Wt(.8,.8,.04,14),16777215,[0,.29,0])),a=1.2;else{e.push(F(Wt(2.6,2.85,.4,16),2763571,[0,.2,0])),n.push(F(xi([[2.1,.4],[1.95,1.5],[1.5,2],[1.4,3.9],[1.55,4.1],[1.5,4.5],[1.05,5.1],[.8,5.2],[.8,5.5],[.55,5.5]],16),1974312,[0,0,0]));for(let[u,f]of[[2.02,1],[1.46,2.2],[1.44,3.7],[1.52,4.45]])e.push(F(Pe(u,.07,18,5),Ht.gold,[0,f,0],[Math.PI/2,0,0]));En(4,u=>{e.push(F(_t(.6,1,1.5),2763571,[Math.sin(u+.78)*2.3,.5,Math.cos(u+.78)*2.3],[0,u+.78,0])),e.push(F(Wt(.2,.2,3.2,6),2303277,[Math.sin(u+.4)*1.85,2.1,Math.cos(u+.4)*1.85])),e.push(F(ne(.28,8,6),1645346,[Math.sin(u+.4)*1.85,3.8,Math.cos(u+.4)*1.85]))}),En(8,u=>s.push(F(_t(.5,.36,.1),16777215,[Math.sin(u)*2.03,.95,Math.cos(u)*2.03],[0,u,0]))),En(6,u=>s.push(F(_t(.16,.9,.08),16777215,[Math.sin(u)*1.44,2.95,Math.cos(u)*1.44],[0,u,0])),.4),s.push(F(Wt(.55,.55,.05,12),16777215,[0,5.48,0])),r=5.4,o=1.5,a=6.3}e.length&&t.add(De(e,on)),n.length&&t.add(De(n,Un));let c=null;s.length&&(c=new le(Le(s),new Ze({color:16761692})),t.add(c));let l=null;o&&(l=new Hi(o),l.group.position.y=r,t.add(l.group));let h={group:t,flame:l,flameY:r,top:a,kind:i,glowMesh:c};return h.setLit=(u,f=!1)=>{l&&(l.group.visible=u>.5),c&&(c.visible=u>.02,f?c.material.color.setRGB(1*u,.16*u,.1*u):i==="campfire"?c.material.color.setRGB(1*u,.5*u,.18*u):c.material.color.setRGB(1*u,.76*u,.36*u))},h.setLit(1),h}function Ol(i,t,e=[],n=Math.random){let r=[],o=i==="wood",a=i==="town",c=l=>{let h=l/12*Math.PI*2;return[Math.sin(h)*t,Math.cos(h)*t]};for(let l=0;l<12;l++){let[h,u]=c(l),[f,p]=c(l+1),g=Math.hypot(f-h,p-u),x=Math.atan2(f-h,p-u),m=(h+f)/2,d=(u+p)/2,y=Math.hypot(m,d),M=m/y,v=d/y,O=e.includes(l);if(i==="stone"||a){if(!O){r.push(F(_t(.9,.5,g),5198950,[m,.25,d],[0,x,0])),r.push(F(_t(.8,.75,g),Ht.stoneDark,[m,.82,d],[0,x,0])),r.push(F(_t(.12,.62,g*.97),a?5857916:4026594,[m+M*.42,.62,d+v*.42],[0,x,0])),r.push(F(_t(.12,.2,g*.97),a?9081770:Ht.blueLight,[m+M*.44,1,d+v*.44],[0,x,0])),r.push(F(_t(.95,.14,g),Ht.stone,[m,1.26,d],[0,x,0]));let C=Math.max(2,Math.round(g/1.1));for(let D=0;D<C;D++){let w=(D+.5)/C;r.push(F(_t(.26,.2,.5),10725816,[h+(f-h)*w+M*.3,1.42,u+(p-u)*w+v*.3],[0,x,0]))}}r.push(F(_t(1.05,.4,1.05),a?4870246:Ht.blueDark,[h,.2,u],[0,x,0])),r.push(F(_t(.92,1.8,.92),a?6712708:Ht.blue,[h,1.1,u],[0,x,0])),r.push(F(_t(1.1,.22,1.1),a?9081770:Ht.blueLight,[h,2.05,u],[0,x,0]));for(let[C,D]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.push(F(_t(.3,.3,.3),a?6712708:Ht.blue,[h+(C*Math.cos(x)+D*Math.sin(x))*.4,2.3,u+(-C*Math.sin(x)+D*Math.cos(x))*.4],[0,x,0]));r.push(F(_t(.5,.08,.5),Ht.snow,[h,2.2,u],[0,x,0]));continue}let R=Math.max(2,Math.round(g/.3));for(let C=0;C<=R;C++){if(O&&C>0&&C<R)continue;let D=C/R,w=C===0||C===R,S=(w?1.95:1.6)*(.93+n()*.14)*(o?1.12:1),L=w?.21:.16,Y=h+(f-h)*D,B=u+(p-u)*D;if(C===R)continue;let Z=(o?[7291955,6437163,8015162]:[10116924,9065268,11037765])[(C+l)%3];r.push(F(Wt(L,L*1.08,S,6,!0),Z,[Y,S/2,B])),r.push(F(Ee(L,L*1.7,6),Z,[Y,S+L*.85,B])),r.push(F(Ee(L*.8,L*1.5,6),Ht.snow,[Y,S+L*1.15,B]))}if(!O)if(i==="redband")for(let C of[-1,1]){r.push(F(_t(.08,.5,g*.9),10497082,[m+M*.2*C,.9,d+v*.2*C],[0,x,0]));for(let D of[.62,1.2])r.push(F(_t(.1,.1,g*.96),14863794,[m+M*.21*C,D,d+v*.21*C],[0,x,0]))}else if(i==="wood"||i==="red")for(let C of[-1,1])for(let D of[.62,1.2])r.push(F(_t(.07,.1,g*.96),o?13482146:14863794,[m+M*.2*C,D,d+v*.2*C],[0,x,0]));else for(let C of[-1,1]){r.push(F(_t(.08,.66,g*.88),3101373,[m+M*.2*C,.8,d+v*.2*C],[0,x,0]));for(let D of[.58,.8,1.02])r.push(F(_t(.095,.035,g*.88),Ht.blueDark,[m+M*.205*C,D,d+v*.205*C],[0,x,0]))}}return De(r)}function Yu(){let i=[F(_t(5,.4,1.9),5922672,[0,.2,0]),F(_t(4.7,1.6,1.6),Ht.cream,[0,1.1,0]),F(_t(4.9,.22,1.8),Ht.stoneDark,[0,2,0]),F(_t(1.2,1.3,1.7),2829880,[0,.75,0]),F(_t(1.5,.2,1.75),Ht.stone,[0,1.5,0])];for(let t=0;t<7;t++)i.push(F(_t(.42,.34,.42),t%2?Ht.stone:Ht.stoneDark,[-2.1+t*.7,2.28,-.62]));for(let t of[-1.2,1.2])i.push(F(_t(.5,1.7,1.7),Ht.creamShade,[t,1.05,0]));for(let t of[-2.25,2.25])i.push(F(Wt(.72,.78,2.3,8),Ht.cream,[t,1.15,0])),i.push(F(Wt(.86,.82,.24,8),Ht.stoneDark,[t,2.4,0])),i.push(F(Wt(.5,.6,.5,8),Ht.ironLight,[t,2.77,0])),i.push(F(Ee(.58,.55,8),Ht.iron,[t,3.28,0])),i.push(F(Wt(.07,.09,1.1,6),Ht.ironDark,[t,2.8,-.75],[Math.PI/2-.12,0,0]));return De(i)}var Bl={line1:"WHITEOUT",line2:"SURVIVAL",cta:"PLAY FREE NOW",search:"Whiteout Survival"},_i=720,vi=900,ke=67.6;var qe={face:'<svg viewBox="0 0 48 52"><path d="M7 22C7 9 14 3 24 3s17 6 17 19v5H7z" fill="#5a3826"/><rect x="11" y="13" width="26" height="26" rx="11" fill="#f0c39b"/><path d="M8 27c0 14 7 23 16 23s16-9 16-23c-2 6-5 8-8 8l-2-3H18l-2 3c-3 0-6-2-8-8z" fill="#5a3826"/><path d="M10 18c2-7 8-9 14-9s12 2 14 9c-4-3-9-4-14-4s-10 1-14 4z" fill="#5a3826"/><circle cx="19" cy="23" r="1.900" fill="#2b2b33"/><circle cx="29" cy="23" r="1.900" fill="#2b2b33"/></svg>',log:'<svg viewBox="0 0 52 44"><g transform="rotate(-18 26 22)"><rect x="7" y="10" width="35" height="24" rx="12" fill="#a8622f" stroke="#6e3b18" stroke-width="2.500"/><ellipse cx="38" cy="22" rx="9" ry="12" fill="#f3cf5a" stroke="#6e3b18" stroke-width="2.500"/><ellipse cx="38" cy="22" rx="4.500" ry="6.500" fill="none" stroke="#d9a533" stroke-width="2"/><path d="M14 17h12M15 26h9" stroke="#6e3b18" stroke-width="2" stroke-linecap="round"/></g></svg>',meat:'<svg viewBox="0 0 52 44"><path d="M9 14c6-8 20-9 30-5 8 3 8 14 2 22-6 8-20 9-28 4-8-5-9-14-4-21z" fill="#e2495a" stroke="#f6e7d8" stroke-width="4"/><path d="M17 18c4-4 12-5 18-3" stroke="#f6a5ae" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="30" cy="25" r="4.500" fill="#f6e7d8"/><circle cx="30" cy="25" r="2" fill="#e2495a"/></svg>',hand:'<svg viewBox="0 0 120 100"><g transform="rotate(-58 60 50)"><path d="M48 14c0-8 12-8 12 0v26l17 3c8 1 12 7 12 14v6c0 9-7 15-16 15H58c-8 0-14-5-16-12l-6-17c-2-6 6-10 9-4l3 5z" fill="#a8744f" stroke="#7a4f33" stroke-width="2.500" stroke-linejoin="round"/><rect x="44" y="72" width="44" height="24" rx="11" fill="#f6f1e8" stroke="#d8d0c0" stroke-width="2"/></g><path d="M5 30l9 26 6-10 12-1z" fill="rgba(25,211,107,0.15)" stroke="#19d36b" stroke-width="4" stroke-linejoin="round"/></svg>',wait:'<svg viewBox="0 0 170 150"><g fill="#e0202c"><path d="M38 40l8 82 6-80z"/><path d="M62 135l78-22-76 8z"/><text x="70" y="96" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-style="italic" font-size="44" transform="rotate(-42 70 96)">Wait!</text></g></svg>',spark:'<svg viewBox="0 0 60 60"><path d="M30 2l6 20 22 8-22 8-6 20-6-20-22-8 22-8z" fill="#ffb347"/><circle cx="30" cy="30" r="9" fill="#fff3c4"/></svg>',wrench:'<svg viewBox="0 0 32 32"><path d="M21 4a7 7 0 00-7 9L4 23l5 5 10-10a7 7 0 009-7l-5 3-3-3z" fill="#fff"/></svg>',up:'<svg viewBox="0 0 32 32"><path d="M16 4l11 12h-7v11h-8V16H5z" fill="#fff"/></svg>',apple:'<svg viewBox="0 0 24 24"><path d="M16.5 12.6c0-2.6 2.1-3.8 2.2-3.9-1.200-1.800-3.100-2-3.700-2-1.600-.2-3.100.9-3.900.9s-2-.9-3.400-.9c-1.700 0-3.300 1-4.200 2.600-1.800 3.100-.5 7.700 1.300 10.200.9 1.200 1.900 2.600 3.200 2.500 1.300-.1 1.800-.8 3.300-.8s2 .8 3.400.8 2.300-1.200 3.100-2.500c1-1.400 1.400-2.800 1.400-2.900-.1 0-2.700-1-2.700-4zM14 4.900c.7-.9 1.200-2.100 1.100-3.300-1 0-2.300.7-3 1.600-.7.8-1.300 2-1.100 3.200 1.100.1 2.300-.6 3-1.500z" fill="#fff"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M4 2l11 10L4 22z" fill="#34a853"/><path d="M4 2l11 10 4-3z" fill="#4285f4"/><path d="M4 22l11-10 4 3z" fill="#ea4335"/><path d="M15 12l4-3 3 3-3 3z" fill="#fbbc04"/></svg>'},Hx={log:()=>qe.log,meat:()=>qe.meat,logGlow:()=>qe.log,meatGlow:()=>qe.meat,plus:()=>`<i>${qe.log}</i><b></b>`,minus:()=>"<b></b>",bar:()=>"<i></i>",emoji:()=>"",wait:()=>qe.wait,say:()=>"<b></b>",bubble:()=>`<i>${qe.log}</i><u>${qe.up}</u><s>!</s>`,hand:()=>qe.hand,spark:()=>qe.spark,btnRepair:()=>`<i>${qe.wrench}</i><b>Repair</b>`,btnUpgrade:()=>`<i>${qe.up}</i><b>Upgrade</b>`,marker:()=>""},zl="'Russo One', 'Arial Black', Arial, sans-serif",Vx=[["W",175,258,58,128],["H",262,301,56,104],["I",305,321,56,104],["T",325,362,56,104],["E",365,399,56,104],["O",401,446,56,104],["U",449,490,56,104],["T",492,548,58,125]],Gx=[["S",260,287],["U",293,323],["R",329,359],["V",365,391],["I",398,411],["V",416,443],["A",446,480],["L",487,511]].map(([i,t,e])=>[i,t,e,112,151]),Wx=[[188,127,13],[214,128,9],[243,127,15],[270,103,10],[294,103,14],[313,103,8],[336,103,12],[372,103,9],[392,103,13],[412,103,8],[437,103,11],[457,103,13],[483,103,9],[505,124,12],[522,124,16],[540,124,10],[272,150,8],[308,150,11],[344,150,7],[380,150,10],[430,150,9],[463,150,12],[499,150,8]],Qo;function Ju(i,t,e,n,s,r){Qo||(Qo=document.createElement("canvas").getContext("2d")),Qo.font=`100px ${zl}`;let o=Qo.measureText(i),a=(s-n-r)*100/(o.actualBoundingBoxAscent||70),c=-o.actualBoundingBoxLeft*a/100,l=o.actualBoundingBoxRight*a/100,h=(e-t-r)/(l-c);return`font-size="${a.toFixed(2)}" transform="translate(${(t+r/2-c*h).toFixed(2)} ${(s-r/2).toFixed(2)}) scale(${h.toFixed(4)} 1)"`}function Zu(i){let t=([c,l,h,u,f],p,g,x,m)=>{let d=Ju(c,l,h,u,f,x),y=(M,v)=>`<text ${d} fill="${M}" stroke="${M}" stroke-width="${x}" stroke-linejoin="round"${v?` style="translate:0 ${v}px"`:""}>${c}</text>`;return(i?"":y(g,m))+y(p,0)},e=()=>{let c="";for(let l=0;l<6;l++)c+=`<path d="M0-2.5L4.6-9.5 0-16.500-4.600-9.500z" transform="rotate(${l*60})"/>`;return`<g transform="translate(423.5 80)" fill="#22345e">${c}</g>`},n=()=>(i?"":'<rect x="401" y="59.500" width="45" height="48" rx="13" fill="#b9d2f4"/>')+'<rect x="401" y="56" width="45" height="48" rx="13" fill="#fff"/>'+e(),s=()=>`${i?"":'<path d="M400 113a4.500 4.500 0 019 0v27a8 8 0 11-9 0z" fill="#d9960f" style="translate:0 3px"/>'}<path d="M400 113a4.500 4.500 0 019 0v27a8 8 0 11-9 0z" fill="#fbd034"/><path d="M405.500 118h3M405.500 124h3M405.500 130h3" stroke="#c98a0a" stroke-width="1.600"/><circle cx="404.500" cy="146" r="4" fill="#fff6c8"/><rect x="403.300" y="120" width="2.400" height="24" rx="1.200" fill="#fff6c8"/>`,r=Vx.map((c,l)=>`<g class="lt" data-i="${l}">${c[0]==="O"?n():t(c,"#ffffff","#b9d2f4",5,3.5)}</g>`).join(""),o=Gx.map((c,l)=>`<g class="lb" data-i="${l}">${l===4?s():t(c,"#fbd034","#d9960f",4,3)}</g>`).join(""),a=i?"":`<g class="ice" fill="#f2f8ff">${Wx.map(([c,l,h])=>`<path d="M${c-3.2} ${l-3}h6.400l-2.300 ${h+3}h-1.800z"/>`).join("")}</g>`;return`<svg viewBox="160 40 400 130" width="400" height="130" font-family="${zl}">${a}${r}${o}</svg>`}function Xx(i){let t=Ju(i,155,564,762,799,5),e=(n,s=0)=>`<text ${t} ${n} stroke-linejoin="round"${s?` style="translate:0 ${s}px"`:""}>${i}</text>`;return`<svg viewBox="130 740 460 80" width="460" height="80" font-family="${zl}" style="word-spacing:6px"><defs><linearGradient id="ctaFill" gradientUnits="userSpaceOnUse" x1="0" y1="-38" x2="0" y2="0"><stop offset="0.15" stop-color="#fff"/><stop offset="1" stop-color="#b9dcff"/></linearGradient></defs>${e('fill="#3d5d98" stroke="#3d5d98" stroke-width="5"',3)}${e('fill="#7ea4dc" stroke="#7ea4dc" stroke-width="4.5"')}${e('fill="url(#ctaFill)"')}</svg>`}var jo=class{constructor(t){this.root=t,this.layer=t.querySelector("#fx"),this.pools={},this.pills={};for(let e of["pop","wood","meat"]){let n=t.querySelector(`#pill-${e}`);n.querySelector(".icon").innerHTML=e==="pop"?qe.face:qe[e==="wood"?"log":"meat"],this.pills[e]={pill:n,num:n.querySelector(".num")}}this.thermo=t.querySelector(".thermo"),this.fill=t.querySelector(".thermo .fill"),this.marker=t.querySelector(".thermo .flake"),this.tempLabel=t.querySelector(".thermo .bulb b"),this.logo=t.querySelector("#logo"),this.fade=t.querySelector("#fade"),this.white=t.querySelector("#white"),this.end={root:t.querySelector("#endcard"),logo:t.querySelector("#endcard .title"),cta:t.querySelector("#endcard .cta"),store:t.querySelector("#endcard .store")};for(let e of t.querySelectorAll("[data-brand]"))e.innerHTML=Bl[e.dataset.brand];this.logo.innerHTML=Zu(!0),this.end.logo.innerHTML=Zu(!1),this.end.cta.innerHTML=Xx(Bl.cta),this.end.top=[...this.end.logo.querySelectorAll(".lt")],this.end.bottom=[...this.end.logo.querySelectorAll(".lb")],this.end.ice=this.end.logo.querySelector(".ice"),t.querySelector(".badge.apple i").innerHTML=qe.apple,t.querySelector(".badge.play i").innerHTML=qe.play,this.cache={}}set(t,e,n){t.style[e]!==n&&(t.style[e]=n)}setState(t){let e=t.layout==="left";this.root.classList.toggle("left",e);let n=["pop","wood","meat"],s={pop:t.hud!==!1,wood:t.hud!==!1&&t.showWood,meat:t.hud!==!1&&t.showMeat};n.forEach(c=>{let l=this.pills[c];this.set(l.pill,"display",s[c]?"flex":"none");let h=String(Math.round(t[c]));l.num.textContent!==h&&(l.num.textContent=h)}),this.set(this.thermo,"display",t.hud!==!1?"block":"none");let r=e?135+(t.temp+45)*3.49:162+(t.temp+60)*2.75;this.set(this.fill,"height",`${r.toFixed(1)}px`),this.set(this.marker,"bottom",`${(r-12).toFixed(1)}px`);let o=String(Math.round(t.temp));this.tempLabel.textContent!==o&&(this.tempLabel.textContent=o),this.logo.dataset.pos!==t.logo&&(this.logo.dataset.pos=t.logo),this.set(this.fade,"opacity",(t.fade||0).toFixed(3)),this.set(this.white,"opacity",(t.white||0).toFixed(3));let a=t.end;if(this.set(this.end.root,"display",a?"block":"none"),a){let c=l=>1+2.2*Math.pow(l-1,3)+1.2*Math.pow(l-1,2);this.end.top.forEach((l,h)=>{let u=Math.max(0,Math.min(1,(a.t-.1-h*.03)/.26));this.set(l,"opacity",Math.min(1,u*4).toFixed(3)),this.set(l,"translate",`0 ${((c(u)-1)*170).toFixed(1)}px`)}),this.end.bottom.forEach((l,h)=>{let u=Math.max(0,Math.min(1,(a.t-.36-(7-h)*.03)/.24)),f=1-(1-u)*(1-u);this.set(l,"opacity",Math.min(1,u*4).toFixed(3)),this.set(l,"translate",`${((f-1)*300).toFixed(1)}px 0`),this.set(l,"filter",u>0&&u<1?`blur(${((1-u)*5).toFixed(1)}px)`:"none")}),this.set(this.end.ice,"scale",`1 ${(1-.8*(t.thaw||0)).toFixed(3)}`),this.set(this.end.ice,"opacity",(Math.max(0,Math.min(1,(a.t-.4)/.2))*(1-.5*(t.thaw||0))).toFixed(3)),this.set(this.end.cta,"opacity",Math.min(1,a.cta*2).toFixed(3)),this.set(this.end.cta,"transform",`scale(${(.6+.4*a.cta).toFixed(3)})`),this.set(this.end.store,"opacity",a.store.toFixed(3))}}begin(){for(let t in this.pools)this.pools[t].used=0}sprite(t,e,n,s={}){let r=this.pools[t];r||(r=this.pools[t]={items:[],used:0});let o=r.items[r.used];o||(o=document.createElement("div"),o.className=`sp ${t}`,o.innerHTML=Hx[t](),this.layer.appendChild(o),r.items.push(o)),r.used++;let a=s.ax!=null?s.ax:50,c=s.ay!=null?s.ay:50;if(o.style.display="block",o.style.opacity=s.opacity!=null?s.opacity.toFixed(3):"1",o.style.transformOrigin=`${a}% ${c}%`,o.style.transform=`translate(${e.toFixed(1)}px, ${n.toFixed(1)}px) translate(${-a}%, ${-c}%) rotate(${(s.rot||0).toFixed(1)}deg) scale(${(s.scale!=null?s.scale:1).toFixed(3)})`,s.text!=null){let l=o.querySelector("b")||o;l.textContent!==s.text&&(l.textContent=s.text)}t==="bar"&&(o.firstChild.style.width=`${Math.max(0,Math.min(1,s.frac))*100}%`,o.firstChild.style.background=s.color||"#7be33a"),t==="marker"&&(o.style.background=s.color||"#28d86c")}finish(){for(let t in this.pools){let e=this.pools[t];for(let n=e.used;n<e.items.length;n++)e.items[n].style.display!=="none"&&(e.items[n].style.display="none")}}};var jn=6775660,Ns=8025468,Wi=5591387,ta=14469280,Sr=13020806,kl=15391414,qx=16054527;function Qu(){let i=[],t=[],e=[],n=(x,m,d,y,M,v=0)=>t.push(F(_t(x,.2,m),qx,[d,y,M],[0,v,0])),s=(x,m,d,y=.5)=>t.push(F(Ee(.075,y,5),15135231,[x,m-y/2,d],[Math.PI,0,0])),r=(x,m,d,y,M,v=[Ns,jn,Wi])=>{let O=m;return M.forEach((R,C)=>{let D=y*(1-C*.07);i.push(F(_t(D,R,D),v[C%v.length],[x+(C%2?.05:-.03),O+R/2,d+(C%2?-.04:.03)],[0,(C%2?-1:1)*.16,0])),O+=R}),n(y*.86,y*.86,x,O+.06,d,.2),O};i.push(F(_t(6.6,.55,6.6),Wi,[0,.28,0]),F(_t(5.5,.6,5.5),Ns,[0,.85,0]),F(_t(4.5,.6,4.5),jn,[0,1.42,0])),n(6.6,.55,0,.6,3),n(.55,6.6,-3,.6,0),n(.55,6.6,3,.6,0),n(5.5,.45,0,1.2,2.5);let o=1.38;for(let x of[-1,1])for(let m of[-1,1]){let d=x*o,y=m*o;i.push(F(_t(1,.85,1),x*m>0?Ns:jn,[d,2.12,y])),i.push(F(_t(.76,5.3,.76),ta,[d,4.9,y])),i.push(F(_t(.88,.32,.88),Sr,[d,3.7,y])),i.push(F(_t(.88,.5,.88),kl,[d,6.9,y])),i.push(F(_t(1,.95,1),x*m>0?jn:Wi,[x*2.5,1.55+(x+m)*.1,m*2.5],[0,.3*x,0])),n(1,1,x*2.5,2.1+(x+m)*.1,m*2.5,.3*x),r(d*1.04,7.55,y*1.04,.92,x*m>0?[.9,.8,.55]:[.75,.7,.4],x>0?[jn,Wi,Ns]:[Ns,jn,Wi]),s(d+x*.32,7.5,y+m*.32,.65)}for(let[x,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=x?Math.PI/2:0;i.push(F(_t(2.1,.75,.6),Sr,[x*o,7.2,m*o],[0,d,0])),i.push(F(_t(2,.5,.5),jn,[x*o,1.95,m*o],[0,d,0]));for(let y of[-.62,0,.62]){let M=x*(o+.02)+(x?0:y),v=m*(o+.02)+(x?y:0);i.push(F(Ee(.36,y?.75:1,4),kl,[M,y?6.5:6.4,v],[Math.PI,Math.PI/4,0])),s(M+.12,6.1,v,.5)}i.push(F(_t(1.5,1,.32),ta,[x*1.2,8.1,m*1.2],[0,d,0])),i.push(F(Ee(.95,.7,4),kl,[x*1.2,8.95,m*1.2],[0,Math.PI/4+d,0],[1,1,.34])),e.push(F(_t(.5,.75,.06),16777215,[x*1.38,8.15,m*1.38],[0,d,0])),s(x*1.6+(x?0:.5),7.55,m*1.6+(x?.5:0),.7),s(x*1.6-(x?0:.45),7.55,m*1.6-(x?.45:0),.5)}i.push(F(_t(2.3,1.7,2.3),Sr,[0,8.4,0])),i.push(F(Wt(1.25,1.45,.45,8),Wi,[0,9.45,0])),n(2.2,.5,0,9.74,.95),i.push(F(Wt(.7,.85,.6,8),jn,[0,9.95,0])),i.push(F(Wt(1,.72,.35,8),Wi,[0,10.4,0])),i.push(F(Wt(.62,.72,.45,8),Ns,[0,10.78,0]));let a=4014158;i.push(F(Wt(1.2,.7,.5,8),a,[0,11.2,0])),i.push(F(Pe(1.16,.1,12,5),5066849,[0,11.48,0],[Math.PI/2,0,0])),i.push(F(Pe(1.1,.09,12,5),5066849,[0,12.6,0],[Math.PI/2,0,0]));for(let x=0;x<8;x++){let m=x/8*Math.PI*2+Math.PI/8,d=Math.sin(m),y=Math.cos(m);i.push(F(_t(.2,1.2,.2),a,[d*1.12,12.05,y*1.12],[0,m,0])),i.push(F(Ee(.16,.6,4),5066849,[d*1.12,12.95,y*1.12],[0,m,0])),x%2===0&&s(d*1.25,11.4,y*1.25,.45)}n(1.6,1.6,0,12.72,0,.4);for(let[x,m,d,y]of[[1,.12,3.9,3.9],[-1,.08,3.4,4.3],[0,-1,3.6,4]]){let M=x*d,v=m*d,O=Math.atan2(x,m);i.push(F(_t(1.15,.7,1.15),jn,[M,.35,v],[0,.1,0])),i.push(F(_t(.8,y-.7,.8),ta,[M,.7+(y-.7)/2,v])),i.push(F(_t(.92,.3,.92),Sr,[M,2.2,v]));let R=r(M,y,v,.98,[.62,.55,.45]),C=[d-.1,y-.3],D=[o+.35,R+.55],w=[d-.5,R+.75],S=5,L=C;for(let Y=1;Y<=S;Y++){let B=Y/S,Z=(1-B)*(1-B)*C[0]+2*(1-B)*B*w[0]+B*B*D[0],nt=(1-B)*(1-B)*C[1]+2*(1-B)*B*w[1]+B*B*D[1],J=Math.hypot(Z-L[0],nt-L[1])+.12,dt=(Z+L[0])/2,j=Math.atan2(nt-L[1],L[0]-Z),yt=new ee().makeRotationY(O).multiply(new ee().makeTranslation(0,(nt+L[1])/2,dt)).multiply(new ee().makeRotationX(j)),pt=F(_t(.5,.42,J),Y%2?ta:Sr);pt.applyMatrix4(yt),i.push(pt),L=[Z,nt]}s(x*(d-.9),R+.3,m*(d-.9),.55),s(x*(d-1.5),R+.6,m*(d-1.5),.4)}let c=new _e;c.add(De(i,Ul));let l=De(t,on);c.add(l);let h=new Ze({color:2762288}),u=new le(Le([F(_t(1.5,5.4,1.5),16777215,[0,4.4,0]),F(Wt(.7,.7,1.1,8),16777215,[0,12.05,0]),...e]),h);c.add(u);let f=[];for(let[x,m]of[[1,0],[-1,0],[0,1],[0,-1]]){for(let d of[-.42,.42])f.push(F(_t(.16,5.4,.16),5917252,[x*.8+(x?0:d),4.4,m*.8+(x?d:0)]));f.push(F(_t(x?.16:1.5,.2,x?1.5:.16),5917252,[x*.8,3.4,m*.8]))}c.add(De(f,on));let p=Vi("rgba(255,190,90,1)","rgba(255,120,40,0)","rgba(255,150,60,0.45)"),g=[[0,4,1.2,6.5],[0,12.3,0,4.2]].map(([x,m,d,y])=>{let M=new Ln(new Sn({map:p,transparent:!0,depthWrite:!1,blending:Mn,opacity:0}));return M.position.set(x,m,d),M.scale.setScalar(y),M.userData.size=y,c.add(M),M});return{group:c,snow:l,coreMat:h,halos:g}}var Fs=12886899,Yx=10848092,$x=16052714,ea=7031346,Ku=3811874;function ju(){let i=(x,m,d,y,M=$x,v=.85)=>{let O=[];for(let R=0;R<x;R++){let C=R/x*Math.PI*2;O.push(F(ne(y*(.9+R%3*.1),7,5),M,[Math.sin(C)*m,d+R*7%3*.02,Math.cos(C)*m],[0,C,0],[1.1,v,1]))}return O},t=new _e,e=new _e;t.add(e);let n=[F(xi([[.001,2.98],[.32,2.98],[.66,2.82],[.82,2.45],[.8,2],[.76,1.72],[.86,1.3],[1,.95],[.9,.88],[.001,.88]],16),Fs),...i(18,.98,.98,.2),...i(12,.47,2.95,.2),F(Pe(.785,.075,16,6),ea,[0,1.72,0],[Math.PI/2,0,0]),F(_t(.26,.24,.08),9080730,[0,1.72,.8]),F(_t(.13,1.42,.07),8018492,[.3,2.3,-.7],[.14,0,.42]),F(_t(.13,1.42,.07),8018492,[-.3,2.3,-.7],[.14,0,-.42]),F(_t(.17,1.2,.07),ea,[.3,2.3,.72],[-.14,0,-.42]),F(_t(.17,1.2,.07),ea,[-.3,2.3,.72],[-.14,0,.42]),F(_t(.62,.5,.1),Yx,[.3,1.25,-.9],[.22,0,0]),F(Wt(.17,.14,1.15,8),ea,[-.42,2.25,-.86],[.1,0,.5]),F(Wt(.02,.02,.5,4),14207144,[-.74,2.9,-.9],[.1,0,.5]),F(Wt(.02,.02,.5,4),14207144,[-.66,2.96,-.86],[.1,0,.42])];e.add(De(n,Un));let s=[];for(let x of[-.36,.36])s.push(F(Wt(.3,.27,.95,8),5916214,[x,.5,0])),s.push(F(_t(.52,.32,.78),Ku,[x,.16,.1])),s.push(...i(8,.3,.36,.1).map(m=>m.translate(x,0,0)));t.add(De(s,Un));let r=new _e;r.position.set(0,3.3,.02),r.add(De([F(ne(.56,14,10),Fs,[0,0,-.04]),F(ne(.4,10,8),15845797,[0,-.02,.2]),...i(14,.5,0,.19).map(x=>x.rotateX(Math.PI/2).translate(0,0,.2))],Un)),e.add(r);let o=x=>{let m=new _e;m.position.set(x*.8,2.72,0),m.add(De([F(ne(.3,10,8),Fs,[0,0,0]),F(Wt(.27,.24,.85,8),Fs,[0,-.43,0])],Un));let d=new _e;return d.position.set(0,-.85,0),d.add(De([F(ne(.25,8,6),Fs,[0,0,0]),F(Wt(.24,.22,.7,8),Fs,[0,-.35,0]),...i(9,.2,-.72,.13),F(ne(.25,9,7),Ku,[0,-.93,0])],Un)),m.add(d),e.add(m),{shoulder:m,elbow:d}},a=o(-1),c=o(1),l=1.35,h=1.9,u=Pe(l,.055,22,5,h).rotateZ(-h/2).translate(-l,0,0).rotateY(-Math.PI/2),f=l*Math.sin(h/2),p=l*Math.cos(h/2)-l,g=De([F(u,2760742),F(Wt(.075,.075,.4,6),9054762,[0,0,0]),F(Wt(.065,.065,.16,6),9054762,[0,f*.82,p*.62]),F(Wt(.065,.065,.16,6),9054762,[0,-f*.82,p*.62]),F(Wt(.012,.012,f*2,4),15261904,[0,0,p])],Un);return g.position.set(0,-.95,0),c.elbow.add(g),{group:t,body:e,head:r,armL:a,armR:c,bow:g}}function tf(){let i=new _e,t=new le(new gi(430,250),new Ze({map:Hu(),color:new Yt(1.3,1.27,1.22),fog:!1,depthWrite:!1}));t.position.set(0,62,-230),t.renderOrder=-10,i.add(t);let e=[];[[-70,-120,30,15],[-34,-135,36,17],[34,-110,26,15],[62,-100,28,17],[92,-120,38,22],[-105,-115,32,18],[8,-150,44,15]].forEach(([r,o,a,c],l)=>{e.push(F(Ee(a,c,6),l%2?13227758:11846882,[r,c/2-1,o],[0,l*1.3,0])),e.push(F(Ee(a*.55,c*.5,6),15922943,[r,c*.75-.6,o],[0,l*1.3,0]))});let s=new le(Le(e),new Je({vertexColors:!0,flatShading:!0,fog:!1}));return i.add(s),i}var Zx=15845797,Hl=3880272,Jx={blue:{coat:3114720,hood:2783440,fur:16054010,mitt:2829107,boot:4862758,strap:8014382,beard:7030320,trousers:2832998},red:{coat:13121084,hood:13121084,fur:10890290,mitt:9052712,boot:5913128,strap:8006186,beard:0,trousers:10890290},tan:{coat:12156991,hood:9067062,fur:15986662,mitt:4862758,boot:4862758,strap:7030320,beard:5913126,trousers:5916214},teal:{coat:3123128,hood:2526364,fur:15986662,mitt:2829107,boot:4862758,strap:7030320,beard:0,trousers:Hl},olive:{coat:9080650,hood:7297594,fur:15986662,mitt:4862758,boot:4862758,strap:7030320,beard:5913126,trousers:Hl},rose:{coat:13656154,hood:12078666,fur:15986662,mitt:4862758,boot:4862758,strap:7030320,beard:0,trousers:Hl}},na={};function Kx(i){if(na[i])return na[i];let t=Jx[i],e=[F(xi([[.001,.87],[.13,.87],[.2,.8],[.215,.62],[.25,.45],[.3,.3],[.26,.27],[.001,.27]],12),t.coat),F(Pe(.285,.052,12,6),t.fur,[0,.31,0],[Math.PI/2,0,0]),F(Pe(.228,.024,12,5),t.strap,[0,.56,0],[Math.PI/2,0,0]),F(_t(.05,.36,.03),t.strap,[.09,.7,-.19],[.12,0,.42]),F(_t(.05,.36,.03),t.strap,[-.09,.7,-.19],[.12,0,-.42]),F(_t(.05,.34,.03),t.strap,[.09,.7,.2],[-.12,0,-.42]),F(Pe(.15,.055,10,6),t.fur,[0,.85,0],[Math.PI/2,0,0]),F(ne(.2,12,9),t.hood,[0,1.03,-.025]),F(ne(.15,10,8),Zx,[0,1.01,.075]),F(Pe(.15,.045,12,6),t.fur,[0,1.02,.1]),F(ne(.024,5,4),2829107,[.06,1.03,.215]),F(ne(.024,5,4),2829107,[-.06,1.03,.215])];t.beard&&e.push(F(ne(.1,8,6),t.beard,[0,.945,.13],[0,0,0],[1.15,.9,.8]));let n=Le([F(Wt(.062,.07,.3,7),t.coat,[0,-.15,0]),F(ne(.075,7,5),t.coat,[0,0,0]),F(Wt(.085,.085,.07,7),t.fur,[0,-.3,0]),F(ne(.075,7,6),t.mitt,[0,-.37,0])]),s=Le([F(Wt(.075,.068,.26,6),t.trousers,[0,-.13,0]),F(_t(.13,.11,.21),t.boot,[0,-.29,.03])]);return na[i]={body:Le(e),arm:n,leg:s},na[i]}var Vl,ef,Mi=class{constructor(t="blue",e=0){let n=Kx(t);this.phase=e*1.7,this.index=e,this.moving=!1,this.pose="idle",this.yaw=0,this.lift=0,this.spin=0,this.group=new _e,this.group.scale.setScalar(1.35),this.inner=new _e,this.group.add(this.inner);let s=(r,o,a)=>{let c=new le(r,Un);return c.castShadow=!0,c.position.set(o,a,0),this.inner.add(c),c};this.body=s(n.body,0,0),this.legL=s(n.leg,-.09,.36),this.legR=s(n.leg,.09,.36),this.armL=s(n.arm,-.25,.77),this.armR=s(n.arm,.25,.77),Vl||(Vl=Le([F(Wt(.02,.02,.5,5),7293486,[0,0,.2],[Math.PI/2,0,0]),F(_t(.04,.2,.15),13620962,[0,-.06,.42])]),ef=Le([F(_t(.045,.06,.62),4862758,[0,0,.16]),F(Wt(.018,.018,.4,5),2829107,[0,.02,.6],[Math.PI/2,0,0])])),this.axe=new le(Vl,on),this.axe.position.set(0,-.37,0),this.axe.visible=!1,this.armR.add(this.axe),this.gun=new le(ef,on),this.gun.position.set(-.08,-.37,0),this.gun.rotation.x=Math.PI/2-.1,this.gun.visible=!1,this.armR.add(this.gun),this.stack=Xu(),this.stack.position.set(0,.52,-.34),this.stack.visible=!1,this.inner.add(this.stack)}get pos(){return this.group.position}set carry(t){this.stack.visible=t}muzzle(t){return this.gun.localToWorld(t.set(0,.02,.82))}update(t){this.group.rotation.y=this.yaw,this.axe.visible=this.pose==="chop",this.gun.visible=this.pose==="aim";let e=fn.t,n=0,s=0,r=0,o=0,a=0,c=.08,l=-.08;if(this.moving){this.phase+=t*13;let h=Math.sin(this.phase);r=h*.95,o=-h*.75,a=h*.75,n=Math.abs(Math.cos(this.phase))*.06,s=.2}else n=Math.sin(e*2.2+this.index)*.006;if(this.pose==="chop"){let h=(e*2+this.index*.37)%1,u=h<.6?-1-h/.6*1.8:-2.8+(h-.6)/.4*2.4;a=u,o=u*.85,c=-.35,l=.35,s=h<.6?-.12:.24}else if(this.pose==="cheer")n=Math.abs(Math.sin(e*7+this.index))*.24,o=a=-2.75,c=-.3+Math.sin(e*14)*.15,l=.3-Math.sin(e*14)*.15;else if(this.pose==="arms")o=a=-2.9,c=-.45+Math.sin(e*16+this.index)*.2,l=.45-Math.sin(e*16+this.index)*.2;else if(this.pose==="flee")o=-2.7+Math.sin(this.phase)*.3,a=-2.7-Math.sin(this.phase)*.3,c=-.5,l=.5,s=.28;else if(this.pose==="aim"){let h=Math.max(0,1-(e*5+this.index*.31)%1*4);a=-1.5+h*.14,o=-1.35+h*.1,c=-.5,l=.12,s=-.05-h*.06}else this.stack.visible&&(o=a=this.moving?-.5:-.35,s+=.12);this.legL.rotation.x=r,this.legR.rotation.x=-r,this.armL.rotation.set(o,0,c),this.armR.rotation.set(a,0,l),this.inner.rotation.x=s+this.spin,this.inner.position.y=this.spin?.5:0,this.group.position.y=n+this.lift,this.moving=!1}},yi=16251132,Os=14673394,Qx=12370900,Xi;function jx(){let i=[F(ne(.75,14,10),yi,[0,1,-.12],[0,0,0],[.98,.92,1.5]),F(ne(.62,12,9),yi,[0,1.14,.5],[0,0,0],[1,.95,1]),F(ne(.66,12,9),yi,[0,1.02,-.72],[0,0,0],[1,.95,1]),F(ne(.6,12,8),Os,[0,.78,-.1],[0,0,0],[.9,.6,1.5]),F(ne(.46,10,8),yi,[0,1.18,.9]),F(ne(.14,7,5),yi,[0,1.05,-1.3])],t=[F(ne(.37,12,9),yi,[0,0,.12],[0,0,0],[1,.9,1.08]),F(ne(.21,10,7),Os,[0,-.04,.46],[0,0,0],[.92,.7,1.25]),F(ne(.075,7,5),2302763,[0,0,.72]),F(ne(.035,5,4),2302763,[.16,.1,.4]),F(ne(.035,5,4),2302763,[-.16,.1,.4]),F(ne(.11,7,5),Os,[.25,.3,.05]),F(ne(.11,7,5),Os,[-.25,.3,.05]),F(ne(.15,8,6),8003370,[0,-.13,.4],[0,0,0],[.85,.5,1.3])],e=[F(ne(.17,8,6),Os,[0,-.02,.24],[0,0,0],[.85,.5,1.4]),F(Ee(.025,.08,4),16777215,[.08,.06,.4]),F(Ee(.025,.08,4),16777215,[-.08,.06,.4])],n=[F(Wt(.25,.2,.78,8),yi,[0,-.36,0]),F(ne(.25,8,6),yi,[0,0,0]),F(ne(.23,8,6),Os,[0,-.72,.07],[0,0,0],[1,.5,1.3])];for(let r of[-.1,0,.1])n.push(F(Ee(.03,.12,4),3355451,[r,-.76,.34],[Math.PI/2,0,0]));let s=[];for(let r=0;r<9;r++){let o=-.95+r*.25;for(let a of[-.2,.2])s.push(F(Ee(.1,.5+r%3*.1,5),r%2?7040896:5659244,[a+(r%2?.05:-.05),1.62-Math.abs(r-4.5)*.05,o],[-.35,0,a*.9]))}for(let r=0;r<6;r++)s.push(F(ne(.3,7,5),Qx,[0,1.4,-.8+r*.3],[0,0,0],[1.6,.5,1]));return{body:Le(i),head:Le(t),jaw:Le(e),leg:Le(n),spikes:Le(s)}}var Bs=class{constructor(t=!1){Xi||(Xi=jx()),this.yaw=0,this.phase=0,this.moving=!1,this.rear=0,this.roar=0,this.flash=0,this.tilt=0,this.group=new _e,this.inner=new _e,this.group.add(this.inner),this.material=new Je({vertexColors:!0});let e=(n,s,r,o,a)=>{let c=new le(n,this.material);return c.castShadow=!0,c.position.set(r,o,a),s.add(c),c};this.body=e(Xi.body,this.inner,0,0,0),t&&e(Xi.spikes,this.inner,0,0,0),this.head=e(Xi.head,this.inner,0,1.2,1.05),this.jaw=e(Xi.jaw,this.head,0,-.14,.18),this.legs=[[-.4,.5],[.4,.5],[-.4,-.72],[.4,-.72]].map(([n,s])=>e(Xi.leg,this.inner,n,.8,s))}get pos(){return this.group.position}update(t){let e=fn.t;this.group.rotation.y=this.yaw,this.moving&&(this.phase+=t*9);let n=this.moving?1:0,s=Math.sin(this.phase)*.75*n,r=Math.sin(this.phase+2.3)*.75*n,o=this.rear,a=o*(-1.2+Math.sin(e*9)*.45);this.legs[0].rotation.x=s+a,this.legs[1].rotation.x=s*.9+o*(-1.2+Math.sin(e*9+1.6)*.45),this.legs[2].rotation.x=r+o*1,this.legs[3].rotation.x=r*.9+o*1;let c=o>.5?Math.sin(e*14)*.04:0;this.inner.rotation.x=-o*1.1+c+Math.sin(this.phase+.8)*.07*n,this.inner.position.y=o*.75+Math.abs(Math.sin(this.phase))*.08*n+Math.sin(e*2)*.01,this.inner.position.z=-o*.5,this.inner.rotation.z=this.tilt*1.5;let l=Math.max(this.roar,o*(.6+.4*Math.abs(Math.sin(e*5))));this.jaw.rotation.x=l*.7,this.head.rotation.x=o*.75-l*.25+Math.sin(e*1.7)*.04,this.head.rotation.y=o>.3?Math.sin(e*6)*.12:Math.sin(e*.9)*.1*(1-n),this.material.emissive.setRGB(this.flash*.9,this.flash*.2,this.flash*.15),this.moving=!1}};function Gl(i,t,e,n){let s=0;for(;s<e.length-2&&t>=e[s+1][0];)s++;let r=e[s],o=e[Math.min(s+1,e.length-1)],a=o[0]-r[0],c=a>0?Math.min(1,Math.max(0,(t-r[0])/a)):1,l=r[1]+(o[1]-r[1])*c,h=r[2]+(o[2]-r[2])*c,u=o[1]-r[1],f=o[2]-r[2],p=t>=e[0][0]&&t<e[e.length-1][0]&&Math.hypot(u,f)>.05&&c<1&&t>=r[0];return i.pos.x=l,i.pos.z=h,p&&(i.moving=!0,i.yaw=Nu(i.yaw,Math.atan2(u,f),Math.min(1,n*12))),p}var Ft=-18,Ot=-8,k=200,ve=400,an=600,Ae=64.47,t_=.22,bt=(i,t,e)=>Is((i-t)/(e-t),0,1),Ue=i=>i*i*(3-2*i);function ia(i,t){if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<t[e][0])return ce(t[e-1][1],t[e][1],(i-t[e-1][0])/(t[e][0]-t[e-1][0]));return t[t.length-1][1]}function nf(i,t){let e=t[0][1];for(let[n,s]of t)i>=n&&(e=s);return e}var Ke=28.55,e_=[[0,1],[9.75,3],[14.9,5],[21.25,3],[24.25,7],[27.75,9],[27.9,11],[28,13],[28.1,15],[28.2,18],[Ke,2],[38.25,1],[45.4,2],[45.6,3],[45.8,4]],n_=[[6.3,0],[6.5,346],[6.75,623],[7,854],[7.25,1131],[7.5,1200],[7.6,1200],[7.75,927],[8.6,0],[11.3,0],[11.5,769],[11.75,2615],[12,4154],[12.25,6e3],[13.05,6e3],[13.25,4714],[13.5,2571],[13.75,0],[19.55,0],[19.75,2154],[20,5231],[20.25,8923],[20.5,12e3],[20.75,15692],[20.85,16900],[20.9,10400],[21,9667],[21.2,9e3],[22.6,9e3],[22.75,8455],[23,5455],[23.25,2455],[23.45,0],[26.3,0],[26.5,4250],[26.75,8500],[27,8500],[27.25,4636],[27.5,386],[27.75,243],[27.9,972],[28,1458],[28.1,1944],[28.2,2551],[28.5,3900],[Ke-.01,3900],[Ke,0],[34.6,0],[34.75,34],[35,154],[35.25,291],[35.5,411],[35.75,549],[36,600],[36.4,600],[36.45,300],[37.5,300],[38,0],[40.6,0],[40.75,59],[41,196],[41.25,352],[41.5,489],[41.75,646],[42,783],[42.25,900],[43,900],[43.25,643],[43.5,418],[43.75,161],[43.9,0],[47.3,0],[47.5,187],[47.75,436],[48,655],[48.25,904],[48.5,1122],[48.75,1371],[49,1590],[49.25,1870],[49.5,2151],[49.75,2400],[53.05,2400],[53.25,3840],[53.5,5136],[53.7,6e3],[56.05,6e3],[56.25,5419],[56.5,4065],[56.75,2516],[57,1161],[57.2,0],[62.05,0],[62.25,1190],[62.5,2551],[62.75,4251],[63,5612],[63.25,7312],[63.5,8673],[63.75,10373],[64,11733],[64.25,13264],[64.47,14600]],i_=[[26.5,0],[26.75,9e3],[27,9e3],[27.25,4909],[27.5,409],[27.75,264],[27.9,1056],[28,1584],[28.1,2112],[28.2,2772],[28.5,4200],[Ke-.01,4200],[Ke,0],[53,0],[53.25,1600],[53.5,3040],[53.7,4e3],[56.05,4e3],[56.25,3724],[56.5,2759],[56.75,1655],[57,690],[57.15,0],[63.85,0],[64,625],[64.25,2498],[64.47,4150]],s_=[[0,-60],[4.9,-60],[5,-62],[5.2,-83],[5.5,-90],[8.9,-90],[9,-86],[9.2,-68],[9.4,-50],[14.5,-50],[14.6,-48],[14.8,-41],[14.95,-40],[23.9,-40],[24,-36],[24.2,-32],[24.4,-30],[27.9,-30],[28,-27],[28.1,-23],[28.2,-18],[28.3,-15],[Ke-.01,-15],[Ke,-60],[33.2,-60],[34,-61],[35,-62],[36,-63],[37,-64],[38,-65],[39,-66],[40,-68],[41,-69],[42,-70],[44.5,-70],[44.8,-68],[45,-65],[45.2,-61],[45.6,-54],[46,-47],[46.3,-45],[57.65,-45],[57.8,-42],[58,-38],[58.2,-32],[58.4,-28],[58.6,-22],[58.8,-18],[59,-12],[59.15,-10]],r_=[[0,"tl"],[13.9,"br"],[Ke,"bl"],[39.3,"br"],[50.6,"tr"],[Ae,"none"]];function sf(i){let t=i>=58.6?Math.round(ia(i,[[58.6,4],[59,557],[59.25,858]])):nf(i,e_);return{layout:i<Ke?"right":"left",hud:i<Ae,pop:t,wood:ia(i,n_),meat:ia(i,i_),showWood:i>=6.2,showMeat:i>=26.4&&i<Ke||i>=52.2,temp:ia(i,s_),logo:nf(i,r_),fade:i<Ke?Math.pow(bt(i,27.85,28.5),1.3):.55*(1-bt(i,Ke,Ke+.2)),white:i>=Ae?.85*(1-bt(i,Ae,Ae+.4)):.5*bt(i,Ae-.12,Ae),thaw:bt(i,Ae+1.4,Ae+1.75),end:i>=Ae?{t:i-Ae,logo:Mr(bt(i,Ae+.25,Ae+.7)),cta:Qn(bt(i,Ae+.65,Ae+.85)),store:bt(i,Ae+.9,Ae+1.1)}:null}}function rf(i){let t=Dn(11),e=i.scene,n=m=>(m.visible=!1,e.add(m),i.dynamic.push(m),m),s=(m,d,y,M=1)=>(m.position.set(d,0,y),M!==1&&m.scale.setScalar(M),e.add(m),m),r=new Je({color:Ht.floor,map:ku()}),o=(m,d,y,M,v,O=[],R=0)=>{let C=new _e;C.position.set(m,0,d),C.rotation.y=R;let D=new le(new Oi(y*.975,12),r);D.rotation.x=-Math.PI/2,D.position.y=.03,D.receiveShadow=!0;let w=Ol(M,y,v,t);C.add(D,w);for(let[S,L,Y,B=1,Z]of O){let nt=Fl(Y,B);nt.position.set(S,0,L),nt.rotation.y=Z??Math.atan2(-S,-L),C.add(nt)}return n(C),{group:C,fence:w,R:y}},a=(m,d,y,M=1)=>{let v=qu(m);return v.group.position.set(d,0,y),v.group.scale.setScalar(M),v.top*=M,v.flameY*=M,v.flame&&i.flames.push(v.flame),n(v.group),v},c=(m,d,y,M=1)=>(m.position.set(d,0,y),m.scale.setScalar(M),n(m)),l=m=>(n(m.group),i.actors.push(m),m),h=(m,d,y,M,v=-1)=>{let O=[];for(let R=0;R<m;R++){if(R===v)continue;let C=(R+.5)/m*Math.PI*2;O.push([Math.sin(C)*d,Math.cos(C)*d,y,M])}return O},u=-Math.PI/12,f={};f.b1=o(0,0,5,"blue",[6],[],u),f.b2=o(0,0,6.2,"blue",[7],[[.5,2.9,"blue",1,0],[4.2,.6,"blue",1,-.5]]),f.b3=o(0,0,7.2,"blue",[8],[[-3.3,-.7,"blue",1,.5],[3.1,-.8,"blue",1,-.4],[-1,3.2,"blue",1,.1],[3.9,2.9,"blue",1,-.3]]),f.b4=o(0,0,8,"stone",[7],[[-2.8,-2,"blue",1.6,.3],[-3.9,2.9,"blue",1.6,.2],[1.5,4.3,"blue",1.6,-.1],[4.3,-.6,"blue",1.6,-.5]]),f.b5=o(0,0,13,"stone",[],[...h(10,9.2,"blue",1.3),...h(5,5,"blue",1.3)]),f.gate=Yu(),f.gate.position.set(-5.5,0,-5.5),f.gate.rotation.y=Math.PI/4,f.b4.group.add(f.gate),f.red=o(Ft,Ot,5.5,"red",[6,1],[[3,-2.2,"city",1.5,-.25]],u),f.redLate=o(Ft,Ot,5.5,"redband",[6,1],[[3,-2.2,"red",1.5,-.25]],u);for(let m of[f.red,f.redLate])for(let[d,y,M]of[[-3.9,.2,1.45],[-1.7,3.1,1.3],[-3.6,-2.6,1.35]]){let v=Us(1,M);v.position.set(d,0,y),m.group.add(v)}f.hA={campfire:a("campfire",-.1,.4),base:a("base",0,0),furnace1:a("furnace1",0,0,1.45),furnace2:a("furnace2",0,0,1.6),furnace3:a("furnace3",0,0,1.3),pad:a("pad",0,0),big:a("city",0,0)},f.hR=a("campfire",Ft+.2,Ot-1.2),f.pineA=c(Us(0,1.15),2.9,-3),f.pileA=c(Gi(10,1.4,t),2.7,-2.8),f.pileBear=c(Gi(16,2.4,t),-5.4,-6.4),f.pileRed=c(Gi(60,9,t),Ft,Ot),f.pileMeat=c(Gi(16,2.6,t,9),-5.7,-8.9);for(let[m,d,y]of[[Ft-5,Ot-21,1],[Ft+4,Ot-22,1.3],[Ft+9,Ot-20,.9],[9,-15,1.1],[-9,12,1.2]])s(Gu(m,y),m,d);for(let[m,d,y]of[[Ft-9,Ot-22,.9],[Ft+1,Ot-25,.95],[15,-13,.8],[16,9,.85],[-12,15,.75],[Ft-11,Ot+9,.85]])s(Us(2,y),m,d);f.c1=o(k,0,5,"wood",[3,8]),f.c2=o(k,0,6,"wood",[8],[[-3.2,1.9,"gray",1,.5],[3.3,1.7,"gray",1,-.5],[.4,-3.6,"gray",1,0]]),f.hB={campfire:a("campfire",k,.3),base:a("base",k,0),furnace1:a("furnace1",k,0,1.45),pad:a("pad",k,0),next:a("city",k,0,.8)},f.trees=[[7.8,-7.6],[-6.3,-.4],[-5,9.5],[-2.6,7.6],[-10.2,8.6]].map(([m,d],y)=>c(Us(y%3,.85),k+m,d)),f.pileB1=c(Gi(9,1.6,t),k+7.1,-7.1),f.pileB2=c(Gi(22,2.8,t,12),k-7.2,4.6);let p=[];for(let m=0;m<70;m++){let d=(t()-.5)*90,y=-14+t()*60;Math.hypot(d,y)<9.5||d<0&&d>-14&&y>0&&y<13||d>4&&d<12&&y<-4&&y>-11||p.push([k+d,y,.7+t()*.3])}for(let m=0;m<420;m++)p.push([k+(t()-.5)*170,-30-t()*45,1.3+t()*.9]);e.add(Nl(p)),f.v1=o(ve,0,14,"town",[],[...h(7,6.5,"city",1.5),...h(14,10.9,"city",1.15)]),f.hV=a("city",ve,0);let g=[];for(let m=0;m<6200;m++){let d=(t()-.5)*230,y=-52+t()*150;Math.hypot(d,y)<17||g.push([ve+d,y,.6+t()*.45])}e.add(Nl(g)),s(Wu(230,16,t),ve,-50),f.backdrop=n(tf()),f.backdrop.position.set(an,0,0),f.tower=Qu(),f.tower.group.position.set(an+.85,0,-18),f.tower.group.rotation.y=-.22,f.tower.group.scale.setScalar(1.06),e.add(f.tower.group),f.towerFlame=new Hi(2.2,1.3),f.towerFlame.group.position.set(an+.85,13.4,-18),f.archFlame=new Hi(2.4,1.2),f.archFlame.group.position.set(an+.55,1.9,-16.5),i.flames.push(f.towerFlame,f.archFlame),n(f.towerFlame.group),n(f.archFlame.group),f.hunter=ju(),f.hunter.group.rotation.y=Math.PI,n(f.hunter.group);for(let[m,d,y,M]of[[-8.6,-3,2.2,2.6],[7.3,-2,-.75,2.3],[-13,-24,.4,2.4],[15.5,-26,-.3,2.4],[-5,-30,.2,2.2],[8,-33,-.2,2.2]]){let v=Fl("city",M);v.position.set(an+m,0,d),v.rotation.y=y,e.add(v)}for(let[m,d,y]of[[-9,-22,2.4],[11.5,-19,2.6],[13.5,-12,2],[-15,-14,2],[5.6,-30,2.2]])s(Us(1,y),an+m,d);let x=Ol("wood",3.2,[3,4,5,6,7,8,9],t);return x.position.set(an-7.6,0,3.2),e.add(x),f.hero=l(new Mi("blue",0)),f.rival=l(new Mi("red",1)),f.blues=[0,1,2,3,4,5].map(m=>l(new Mi("blue",m+2))),f.tans=[0,1,2,3,4].map(m=>l(new Mi("tan",m+8))),f.folk=["tan","teal","rose","olive","teal","tan","rose","olive","tan","teal"].map((m,d)=>l(new Mi(m,d+13))),f.bearA=l(new Bs),f.bearS=l(new Bs(!0)),f.bearB=l(new Bs),f.bearA.group.scale.setScalar(1.25),f.bearS.group.scale.setScalar(2.25),f.bearB.group.scale.setScalar(1.85),f}function of(i){let t=i.world,e=i.hud,{hero:n,rival:s,blues:r,tans:o,folk:a,bearA:c,bearS:l,bearB:h}=t,u=(_,V)=>{let $=0;for(;$<V.length-2&&_>=V[$+1][0];)$++;let tt=V[$],ct=V[Math.min($+1,V.length-1)],H=Ue(bt(_,tt[0],ct[0]===tt[0]?tt[0]+1:ct[0]));i.cam(ce(tt[1],ct[1],H),ce(tt[2],ct[2],H),ce(tt[3],ct[3],H),ce(tt[4],ct[4],H),ce(tt[5]||0,ct[5]||0,H),ce(tt[6]||30,ct[6]||30,H))},f=(_,V,$,tt)=>(_.group.visible=!0,_.pose="idle",_.carry=!1,_.lift=0,Gl(_,V,$,tt)),p=(_,V,$)=>{_.yaw=Math.atan2(V-_.pos.x,$-_.pos.z)},g=(_,V,$,tt)=>(_.group.visible=!0,_.rear=0,_.roar=0,_.flash=0,_.tilt=0,Gl(_,V,$,tt)),x=(_,V=1.5)=>i.proj(_.pos.x,V,_.pos.z),m=(_,V,$=1.9)=>{let tt=x(_,$);e.sprite("emoji",tt.x,tt.y,{text:V})},d=(_,V,$)=>{let tt=i.proj(_,$+.5,V);e.sprite("bubble",tt.x-8,tt.y,{ay:100})},y=(_,V)=>{let $=V[0][0],tt=V[V.length-1][0];if(_<$||_>tt)return;let ct=0;for(;ct<V.length-2&&_>=V[ct+1][0];)ct++;let H=Ue(bt(_,V[ct][0],V[ct+1][0])),q=i.proj(ce(V[ct][1],V[ct+1][1],H),.6,ce(V[ct][2],V[ct+1][2],H));e.sprite("hand",q.x,q.y,{ax:5,ay:30,opacity:Math.min(1,(_-$)/.15,(tt-_)/.15)})},M=(_,V,$,tt,ct=1,H=!1)=>(i.show(V.group),V.setLit(ct,H),i.light($,V.flameY+1,.3,tt*ct),V.flame&&ct>.5&&V.kind!=="campfire"&&i.smoke(_,$,V.flameY+1.2*V.group.scale.y,0,.5+V.flameY*.2),V),v=(_,V,$,tt=1,ct=!1)=>M("A",t.hA[V],0,$,tt,ct),O=(_,V,$=1,tt=!1)=>M("B",t.hB[_],k,V,$,tt),R=(_,V)=>{i.show(_.group),_.fence.scale.y=Math.max(.001,Qn(V))},C=(_,V,$)=>{Ds.value=1-Ue(bt(_,V,$))},D=(_,V,$,tt,ct,H)=>{let q=bt(_,V,V+.45);q<=0||q>=1||(i.star($,tt,ct,H*(.5+1.4*Mr(q)),1-q*q,16756816,_*2),i.star($,tt,ct,H*(.3+.7*Mr(q)),1-q,16773312,-_*3),i.hit(V)&&i.puff($,tt,ct,14,4,.25,16760928,.95,3,.5,2.5))},w=new N,S=(_,V,$,tt=3.2)=>{_.pose="aim";let ct=(V*tt+$)%1;ct<.16&&(_.group.updateMatrixWorld(!0),_.muzzle(w),i.star(w.x,w.y,w.z,1.1-ct*3,1,16765040,$*5))},L=(_,V,$,tt,ct=9)=>{let H=i.proj(V,$,tt),q=Math.floor(_*ct);e.sprite("spark",H.x+q*37%40-20,H.y+q*53%30-15,{scale:.5+q*17%5*.12,rot:q*40})},Y=[],B=(_,V,$=t_)=>Y.push({t1:_,update:V,lag:$});B(2.57,(_,V)=>{if(u(_,[[0,Ft,Ot-6.8,21.5,47,0,40],[1.5,Ft,Ot-6.8,21.5,47,0,40],[2.57,Ft+.4,Ot-7,23.5,48,0,40]]),i.show(t.red.group,t.hR.group),i.light(Ft+.2,1.2,Ot-1.2,14),i.glow(Ft+.2,Ot-1.2,2.6,.3),f(s,_,[[0,Ft,Ot-7.3],[.5,Ft,Ot-7.3],[1,Ft+.1,Ot-4.7],[1.5,Ft-.1,Ot-4.6],[2,Ft-.3,Ot-3.6],[2.6,Ft-.3,Ot-3.6]],V),_<.5){s.pose="arms",s.yaw=0;let $=x(s,1.3);e.sprite("wait",$.x+42,$.y-62,{scale:1+.05*Math.sin(_*30)})}_>1.9&&(s.pose="cheer",p(s,Ft,Ot-9),m(s,"\u{1F606}")),f(n,_,[[0,Ft-1.3,Ot-4.5],[1,Ft-1.3,Ot-4.5],[1.3,Ft-.9,Ot-4.7],[1.5,Ft-.9,Ot-4.7],[2,Ft+.6,Ot-7.8],[2.6,Ft+.8,Ot-8]],V),_<1&&(n.yaw=Math.PI),_>1.5&&(n.lift=Math.sin(Math.PI*bt(_,1.5,2))*1.7,m(n,_<2.1?"\u{1F635}":"\u{1F61F}",1.9+n.lift)),g(c,_,[[0,Ft-2.6,Ot-15.5],[1.9,Ft-.9,Ot-10.6],[2.6,Ft-.6,Ot-10]],V),_>1.8&&(p(c,Ft+.6,Ot-7.8),c.rear=Ue(bt(_,1.8,2.15)),c.roar=c.rear)}),B(4,(_,V)=>{u(_,[[2.57,Ft+7.5,Ot-2.5,40,52],[3.6,-7,-5,40,52],[4,-.5,-3.2,37,53]]),i.show(t.red.group,t.hR.group,t.b1.group,t.pineA,t.hA.campfire.group),t.b1.fence.scale.y=1,i.light(-.1,1.2,.4,12),i.glow(-.1,.4,2.4,.3),f(n,_,[[2.57,Ft+3,Ot-5.5],[3.5,-6,-6.2],[4,-2,-6.2]],V),n.pose="flee",m(n,"\u{1F631}"),f(s,_,[[2.5,Ft-.3,Ot-3.6],[2.6,Ft-.3,Ot-3.6]],V),g(c,_,[[2.57,Ft-.6,Ot-10],[4,-10.5,-9.5]],V),c.rear=1-Ue(bt(_,2.57,2.9))}),B(8,(_,V)=>{u(_,[[4,-.5,-3.2,37,53],[4.6,-.5,-3.8,36,53],[8,-.5,-3.8,36,53]]),i.show(t.b1.group,t.hA.campfire.group),t.b1.fence.scale.y=1,i.light(-.1,1.2,.4,12),i.glow(-.1,.4,2.4,.3),i.mist(0,0,bt(_,4.3,5.5),5),_<7?(i.show(t.pineA),t.pineA.rotation.z=_>6?Math.sin(_*40)*.05:0):_<7.9&&i.show(t.pileA),f(n,_,[[4,-2,-6.2],[4.3,0,-4.9],[4.75,-.7,-2.3],[5.6,-.7,-2.3],[6,1.9,-2.5],[8,1.9,-2.5]],V),_>=6&&_<7.1&&(n.pose="chop",p(n,2.9,-3),i.floats(_,6,7.05,6,3.2,2.2,-3)),g(c,_,[[4,-10.5,-9.5],[5,-3.4,-7.2],[8,-3,-6.6]],V),_>5&&p(c,0,0),c.rear=Math.max(Ue(bt(_,4.9,5.15))*(1-Ue(bt(_,5.8,6.1))),Ue(bt(_,7.4,7.8))),c.roar=c.rear,_>5.45&&_<7.95&&d(-.1,.4,1.3),i.arc(_,7.25,8,x(n,1.2),i.proj(-.1,.8,.4),12,"logGlow",90)}),B(9.5,(_,V)=>{u(_,[[8,-.5,-3.8,36,53],[8.5,-.3,-2.6,39,52],[9.15,-.3,-2.6,39,52],[9.5,0,-1.2,31,50]]);let $=t.hA.furnace1;_<8.62?(i.show(t.b1.group),t.b1.fence.scale.y=1,_<8.3?i.show(t.hA.base.group):(v(_,"furnace1",0,0),$.group.scale.setScalar(1.45*Qn(bt(_,8.3,8.5))))):($.group.scale.setScalar(1.45),v(_,"furnace1",40),D(_,8.62,0,$.flameY+.4,0,5),i.glow(0,0,7.5,.75-.45*bt(_,8.8,9.5)),i.flash(0,0,4+5*bt(_,8.62,8.95),.7*(1-bt(_,8.62,9))),i.wave(0,0,bt(_,8.72,9.4),6.2),i.mist(0,0,bt(_,8.78,9.45),6.2),_>8.8?(R(t.b2,bt(_,8.8,9)),C(_,9.05,9.5)):(i.show(t.b1.group),t.b1.fence.scale.y=.001)),f(n,_,[[8,1.9,-2.5],[8.4,2.3,-1.6],[9,2.3,-1.6],[9.5,-2.2,-2]],V),_>9.2&&(f(r[0],_,[[9.2,-1,2.6],[9.5,-2.4,1.2]],V),f(r[1],_,[[9.2,3.4,.4],[9.5,2.2,-1.4]],V)),g(c,_,[[8,-3,-6.6],[9.5,-4.6,-5.8]],V),_>9.35&&d(0,0,$.top)},0),B(14,(_,V)=>{u(_,[[9.5,0,-1.2,31,50],[9.9,-2.1,-4.4,32,49],[11.5,-2.1,-4.4,32,49],[12.5,0,-1.2,31,50],[13.9,0,-1.2,31,50],[14,0,-.5,51,50]]),i.show(t.b2.group),t.b2.fence.scale.y=1;let $=_<13.45?v(_,"furnace1",40):v(_,"pad",10,.4,!0);i.glow(0,0,7.2,.3);let tt=_<10.9;tt?(g(c,_,[[9.5,-4.6,-5.8],[9.8,-4.6,-5.8]],V),p(c,0,0),c.rear=.6+.4*Math.sin(_*9),c.roar=1,c.flash=_*4%1<.3?.8:0,L(_,-4,1.3,-5),i.bar(-4.6,3.6,-5.8,1-bt(_,9.7,10.85),"#e2333d")):_<11.9&&i.show(t.pileBear),i.floats(_,11.15,11.9,8,-5.2,1.2,-6.2);let ct=[[-3.3,-3.9],[-2.5,-4.5],[-3.9,-3.2]];[n,r[0],r[1]].forEach((H,q)=>{let[I,ft]=ct[q];f(H,_,[[9.5,q===0?-2.2:q===1?-2.4:2.2,q===0?-2:q===1?1.2:-1.4],[9.9,I,ft],[10.95,I,ft],[11.4,-5+q*.7,-5.8-q*.4],[11.7,-5+q*.7,-5.8-q*.4],[12.4,-3+q*.45,-.4+q*1],[14,-3+q*.45,-.4+q*1]],V),_>9.9&&tt&&(p(H,-4.6,-5.8),S(H,_,q*.37)),_>11.6&&_<13.3&&(H.carry=!0),_>12.4&&p(H,0,0)}),_<13.4&&d(0,0,$.top),i.arc(_,12.85,13.65,x(r[0],2.2),i.proj(0,_<13.45?$.top-.6:1,0),26,"logGlow",120,60)}),B(16,(_,V)=>{u(_,[[14,0,-.5,51,50],[14.35,0,-.5,51,50],[14.85,.3,-.6,44,50],[15.1,.3,-.6,44,50],[16,-9.5,-3,44,50]]),_<14.15?(i.show(t.b2.group),t.b2.fence.scale.y=1):(R(t.b3,bt(_,14.15,14.5)),C(_,14.3,14.7)),v(_,"furnace2",60),D(_,14.02,0,t.hA.furnace2.flameY+.4,0,6),i.glow(0,0,8.2,.32+.4*(1-bt(_,14,14.6))),i.wave(0,0,bt(_,14.1,14.9),7.2),i.mist(0,0,bt(_,14.2,14.9),7.2),_>14.95&&_<15.5&&d(0,0,t.hA.furnace2.top),[n,...r.slice(0,4)].forEach(($,tt)=>{f($,_,[[14,-3-tt*.5,.9+tt%2*.7],[15.1,-3-tt*.5,.9+tt%2*.7],[15.5,-6.2+tt*.4,-1.6+tt%2*.5],[16,-10.5-tt*.9,-1.2+tt%2*.6]],V)}),i.show(t.redLate.group,t.hR.group)}),B(21.5,(_,V)=>{u(_,[[16,Ft+6,Ot+2.5,44,46],[16.7,Ft+.4,Ot-.3,41,45],[20.6,Ft+.4,Ot-.3,41,45],[21.5,Ft+9,Ot+3.5,41,48]]),_>=20.4?(i.show(t.pileRed),t.pileRed.visible=_<21.2):(i.show(t.redLate.group,t.hR.group),i.light(Ft+.2,1.2,Ot-1.2,14),i.glow(Ft+.2,Ot-1.2,2.6,.3),f(s,_,[[16,Ft-.6,Ot-3.4],[19,Ft-.6,Ot-3.4],[19.8,Ft-3.5,Ot+1.5],[20.4,Ft-9,Ot+6]],V),_<19&&(s.pose="arms",p(s,Ft-4.6,Ot-9.5))),g(l,_,[[16,Ft-8.5,Ot-12],[17.4,Ft-4.6,Ot-9.3],[21.5,Ft-4.6,Ot-9.3]],V),_>17.4&&p(l,Ft,Ot),l.rear=Math.max(Ue(bt(_,17.35,17.65))*(1-Ue(bt(_,18.7,19))),Ue(bt(_,19.3,19.6))*(1-Ue(bt(_,20.2,20.5)))),_<20.4&&(l.flash=_*3%1<.3?.5:0,l.roar=l.rear,L(_,Ft-3.6,1.2,Ot-6.6,7));let tt=[[4.6,6.4],[3.4,6.9],[5.6,5.6],[2.6,7.6],[6.3,6.6]],ct=[[-2.6,1],[2.2,1.6],[-.4,3],[1,-2.2],[-2.8,-2]];if([n,...r.slice(0,4)].forEach((H,q)=>{let[I,ft]=tt[q],[st,ut]=ct[q],mt=[[16,Ft+10+q*.8,Ot+4.2+q%2],[17,Ft+I,Ot+ft],[18.95,Ft+I,Ot+ft],[19.45,Ft+st,Ot+ut],[20.55,Ft+st,Ot+ut]];q<3?mt.push([21.5,Ft+12.5+q*1.6,Ot+4.2+q*.5]):mt.push([20.6,Ft+st,Ot+ut]),!(q>=3&&_>20.6)&&(f(H,_,mt,V),_>17&&_<18.95&&p(H,Ft,Ot),_>19.45&&_<20.4&&(H.pose="chop",p(H,Ft+st*1.4,Ot+ut*1.4-.5),i.floats(_,19.45,20.4,5,Ft+st,1.6,Ot+ut,"+100","plus",70)),_>20.55&&(H.carry=!0))}),_>17&&_<17.9){let H=x(n,2.1);e.sprite("say",H.x+10,H.y,{text:"\u2022 \u2022 \u2022 \u2022 \u2022 \u2022"}),_>17.4&&e.sprite("say",H.x+34,H.y+22,{text:"\u2022 \u2022 \u2022"})}_>17.95&&_<18.95&&m(n,"\u{1F61B}",2)}),B(23.57,(_,V)=>{u(_,[[21.5,-1.5,-.3,33,50],[22.2,0,-.3,33,50],[23.57,0,-.3,33,50]]),i.show(t.b3.group),t.b3.fence.scale.y=1,v(_,"furnace2",60),i.glow(0,0,8.2,.32),[n,r[0],r[1]].forEach(($,tt)=>{f($,_,[[21.5,-8-tt,-1.4+tt*.4],[22.25,-3.2+tt*.3,.6+tt*.9],[23.6,-3.2+tt*.3,.6+tt*.9]],V),$.carry=_<22.9,_>22.25&&p($,0,0)}),_<22.95&&d(0,0,t.hA.furnace2.top),i.arc(_,22.3,23.5,x(r[0],2.2),i.proj(0,t.hA.furnace2.top-.8,0),34,"logGlow",130,90)}),B(Ke,(_,V)=>{let $=_<24.31,tt=_>=27.35;if($?u(_,[[23.57,1.2,.3,74,50],[24.4,1.2,.3,74,50]]):u(_,[[24.31,-1.2,-2.6,50,49],[25.4,-1.9,-3.3,41,49],[27.3,-1.9,-3.3,41,49],[27.45,0,-1.5,84,50],[Ke,0,-1.5,84,50]]),_<23.8?(i.show(t.b3.group),v(_,"furnace2",60)):tt?(_<27.45?(i.show(t.b4.group),t.b4.fence.scale.y=1):(R(t.b5,bt(_,27.45,27.85)),C(_,27.85,28.3)),v(_,"big",300,_<27.5?0:1),D(_,27.5,0,5.6,0,12),i.wave(0,0,bt(_,27.5,28.2),13),i.mist(0,0,bt(_,27.5,28.2),13)):(R(t.b4,bt(_,23.8,24.2)),C(_,24,24.4),_<27?v(_,"furnace3",70):v(_,"pad",20,.25+.75*bt(_,27,27.3),!0),D(_,23.8,0,t.hA.furnace3.flameY+.4,0,7)),i.glow(0,0,tt?15:9,.32+($?.3*(1-bt(_,23.6,24.3)):0)),i.wave(0,0,bt(_,23.65,24.35),8),i.mist(0,0,bt(_,23.75,24.35),8),!$&&!tt){let ct=_<26;ct?(g(c,_,[[24.4,-5.2,-11.5],[25,-3.9,-8.4],[26,-3.9,-8.4]],V),p(c,0,0),c.flash=_*5%1<.35?.8:0,c.rear=.3*Math.abs(Math.sin(_*6)),i.bar(-3.9,3.4,-8.4,1-bt(_,24.5,25.9),"#e2333d"),L(_,-4.2,1.6,-7.6,10),i.puff(-5.2,3,-5.8,_*8%1<V*8?1:0,.6,.7,14207160,.6,1.2)):_<27.25&&(i.show(t.pileMeat),t.pileMeat.position.set(-4.4,0,-9)),r.slice(0,3).forEach((H,q)=>{f(H,_,[[24,-6.7+q*1.2,-4.3-q*1.2],[25,-6.7+q*1.2,-4.3-q*1.2]],V),H.lift=2,p(H,-3.9,-8.4),ct&&_>24.45&&S(H,_,q*.31,4)}),f(n,_,[[24,-1.8,.6],[25,-1.8,.6]],V),f(r[3],_,[[24,-1.5,1.6],[25,-1.5,1.6]],V),i.arc(_,26.35,27.3,i.proj(-4.4,.6,-9),i.proj(0,3.4,0),36,["logGlow","meatGlow"],120,80)}}),B(32,(_,V)=>{if(_<30.11){let $=Ue(bt(_,28.5,30.11));i.camPose([k+ce(-3.3,11.7,$),ce(11.4,6.5,$),ce(18.8,7.05,$)],[k+ce(1.05,-1.9,$),ce(4.9,1.5,$),ce(-5.8,-7.6,$)],50,24)}else u(_,[[30.11,k+.4,-3,38,56,0],[32,k+.3,-2.2,42,53,0]]);i.show(t.c1.group,...t.trees),O("campfire",13),i.glow(k,.3,3.4,.32),g(h,_,[[28.2,k-2.6,-13],[29.1,k+.3,-6.7],[30.45,k+.3,-6.7],[31.1,k+3.4,-8.6],[32,k+6.5,-9.6]],V),_>29.1&&_<30.45&&(p(h,k,0),h.rear=Ue(bt(_,29.4,29.8))*(1-Ue(bt(_,30.1,30.45))),h.roar=h.rear),f(o[0],_,[[28.2,k+3.2,-3.2],[28.9,k+3.2,-3.2],[30,k+1.3,-3],[30.6,k+.2,-2.3],[32,k+.2,-2.3]],V),p(o[0],k+.3,-8),f(o[1],_,[[28,k-.9,.5],[29,k-.9,.5]],V),p(o[1],k,.3)}),B(40,(_,V)=>{u(_,[[32,k+.3,-2.2,42,53],[34.2,k+.95,-.9,42,53],[34.8,k+7.6,-7.4,42,53],[39.1,k+7.6,-7.4,42,53],[39.85,k-1.2,-.3,42,53]]),i.show(t.c1.group,...t.trees),O("campfire",13),i.glow(k,.3,3.4,.32),_>32.4&&d(k,.3,1.3),_<37.9?(f(o[0],_,[[32,k+.2,-2.3],[32.8,k+.9,-.2],[34.3,k+.9,-.2],[34.55,k+4.7,-1.4],[34.95,k+7,-7.1],[38,k+7,-7.1]],V),_>34.95&&_<36&&(o[0].pose="chop",p(o[0],k+7.8,-7.6),i.floats(_,34.95,36,6,k+7.6,1.8,-7.6),t.trees[0].rotation.z=Math.sin(_*40)*.05),_>=36&&(p(o[0],k+8.9,-8.4),i.bar(k+7,2.3,-7.1,1-bt(_,36,37.9),"#7be33a"),i.floats(_,36.05,37.9,3,k+7.2,1.2,-6.8,"-100","minus",34),L(_,k+7.4,1,-7.3,6))):i.show(t.pileB1),f(o[1],_,[[32,k-.9,.5],[33,k-.9,.5]],V),p(o[1],k,.3),g(h,_,[[32,k+6.5,-9.6],[34.4,k+13.5,-12.5],[35.9,k+8.9,-8.4],[38.1,k+8.9,-8.4],[39.95,k+15,-2.5]],V),_>=35.9&&_<38.1&&(p(h,k+7,-7.1),h.rear=.25*Math.abs(Math.sin(_*7)),i.bar(k+8.9,3.6,-8.4,1-.12*bt(_,36,37.9),"#e2333d")),y(_,[[33.8,k+.6,.2],[34.2,k+.6,.2],[34.75,k+7.4,-7],[35.25,k+7.4,-7]])}),B(44,(_,V)=>{u(_,[[40,k-1.2,-.3,42,53],[40.45,k-1.2,-.3,42,53],[41,k-5.3,-.5,42,53],[42.2,k-5.3,-.5,42,53],[43,k-.3,-.9,42,53],[44,k-.3,-.9,42,53]]),i.show(t.c1.group,t.pileB1,...t.trees),O("campfire",13),i.glow(k,.3,3.4,.32),d(k,.3,1.3),f(o[1],_,[[40,k-.9,.5],[40.45,k-.9,.5],[40.9,k-5.5,-.3],[42,k-5.5,-.3],[42.8,k-1.1,.4],[44,k-1.1,.4]],V),_>40.9&&_<42&&(o[1].pose="chop",p(o[1],k-6.3,-.4),i.floats(_,40.9,42,6,k-6.2,1.8,-.4),t.trees[1].rotation.z=Math.sin(_*40)*.05),_>42.8&&p(o[1],k,.3),_>41.3&&g(h,_,[[41.3,k+7,8],[42.5,k-6.5,5],[43.5,k-8.2,.4],[44,k-8.2,.2]],V),y(_,[[39.95,k+.4,.4],[40.15,k+.4,.4],[40.5,k-5.8,0],[40.9,k-5.8,0]]),y(_,[[41.7,k-5.2,.2],[41.9,k-5.2,.2],[42.35,k-.6,.6],[42.7,k-.6,.6]]),i.arc(_,42.9,43.95,x(o[1],1.2),i.proj(k,.8,.3),14,"logGlow",80)}),B(46.5,(_,V)=>{if(u(_,[[44,k-.3,-.9,42,53],[46.2,k-.3,-2,45,53],[46.5,k-.3,-2,45,53]]),i.show(...t.trees.slice(2),t.pileB1),_<44.22)i.show(t.c1.group,t.hB.base.group);else{let $=O("furnace1",40);D(_,44.22,k,$.flameY+.4,0,5.5),i.glow(k,0,7.2,.75-.3*bt(_,44.6,45.6)),i.flash(k,0,4+5*bt(_,44.22,44.7),.7*(1-bt(_,44.22,44.7))),i.wave(k,0,bt(_,44.5,45.3),6),i.mist(k,0,bt(_,44.55,45.3),6),_<44.72?i.show(t.c1.group):(R(t.c2,bt(_,44.72,45)),C(_,45.3,45.8))}f(o[1],_,[[44,k-1.3,.6],[44.2,k-2.4,1.1],[46.5,k-2.4,1.1]],V),p(o[1],k,0),_>45.3&&(f(o[2],_,[[45.3,k-2.6,2.2],[45.9,k+2.3,1.6],[46.5,k+2.3,1.6]],V),f(o[3],_,[[45.3,k+2.7,2],[45.9,k+.9,-2.6],[46.5,k+.9,-2.6]],V)),_>45.8&&f(o[4],_,[[45.8,k+.3,-2.9],[46.3,k-2.3,-1.7],[46.5,k-2.3,-1.7]],V),g(h,_,[[44,k-8.2,.2],[46.5,k-9.6,-3.8]],V)});let Z=[[-2.4,1.1],[2.3,1.6],[.9,-2.6],[-2.3,-1.7]],nt=[[-4.2,9.2],[-2,7.2],[-9.5,8.2],[-3.4,7.9]],J=[[-8.5,5.4],[-6.1,5.7],[-7.3,6.2],[-5.9,4.3]];B(54,(_,V)=>{u(_,[[46.5,k-.3,-2,45,53],[46.9,k-.3,-2,45,53],[47.5,k-5.1,3.3,45,53],[50.45,k-5.1,3.3,45,53],[51,k-7,5,24,55],[53.6,k-7,5,24,55],[54,k-4.4,-1.3,62,53]]),i.show(t.c2.group,...t.trees.slice(2)),t.c2.fence.scale.y=1,O("furnace1",40),i.glow(k,0,7.2,.3);let $=_<52.4;o.slice(1).forEach((tt,ct)=>{let[H,q]=Z[ct],[I,ft]=nt[ct],[st,ut]=J[ct];if(f(tt,_,[[46.5,k+H,q],[46.9,k+H,q],[47.15,k-5.4,-1.2],[47.45,k+I,ft],[49.4,k+I,ft],[49.85,k+st,ut],[53.5,k+st,ut],[54,k+st+.6,ut-.6]],V),_>47.45&&_<49.4){tt.pose="chop";let mt=t.trees[2+ct%3];p(tt,mt.position.x,mt.position.z),i.floats(_,47.45+ct*.07,49.4,3,k+I,1.8,ft,"+100","plus",30)}_>49.3&&(tt.carry=!0),_>49.85&&$&&(tt.pose="chop",p(tt,k-7.2,4.5),i.bar(k+st,2.9,ut,.95-.5*bt(_,49.9,52.4)*(.5+ct*.25),"#7be33a"))}),$?(g(h,_,[[46.5,k-9.6,-3.8],[48.4,k-11.5,-4.5],[49.6,k-7.2,4.5],[52.4,k-7.2,4.5]],V),_>49.6&&(p(h,k-7.2,9),h.rear=.2*Math.abs(Math.sin(_*7)),h.flash=_*5%1<.3?.7:0,i.bar(k-7.2,3.9,4.5,1-bt(_,49.85,52.35),"#e2333d"),L(_,k-7,1,5.3,8)),_>51.9&&i.arc(_,51.9,52.7,i.proj(k-7.2,1.5,4.5),i.proj(k-8.5,4.5,3.5),6,"meat",40,120)):(i.show(t.pileB2),t.pileB2.visible=_<53.45,i.floats(_,52.6,53.45,9,k-7.2,1.2,4.6,"+100","plus",90)),y(_,[[46.5,k+2.5,.5],[46.9,k+2.5,.5],[47.3,k-3.5,8.2],[47.9,k-3.5,8.2],[48.3,k-.5,.2],[48.8,k-.5,.2],[49.1,k-6,6],[49.4,k-6,6],[49.65,k-1,10],[50,k-1,10],[50.4,k-6,5.5],[50.6,k-6,5.5]])});let dt=[[-2.6,1.2],[2.5,1.3],[-.6,2.8],[1,-2.6]];B(58,(_,V)=>{u(_,[[54,k-4.4,-1.3,62,53],[55.5,k-4.4,-1.3,62,53],[56.2,k,-2.1,45,53],[58,k,-2.1,45,53]]),i.show(t.c2.group,...t.trees.slice(2));let $=_<56.95?O("furnace1",40):_<57.22?O("pad",30,1,!0):O("next",0,0);if(i.glow(k,0,7.2,_<56.95?.3:.45),o.slice(1).forEach((tt,ct)=>{let[H,q]=J[ct],[I,ft]=dt[ct];f(tt,_,[[54,k+H+.6,q-.6],[55.3,k-5.6,-1.3],[55.9,k+I,ft],[58,k+I,ft]],V),tt.carry=_<56.4,_>55.9&&p(tt,k,0)}),y(_,[[54,k-8.5,5.5],[54.3,k-8.5,5.5],[55.4,k-1.5,.8],[55.8,k-1.5,.8]]),i.arc(_,56,56.95,i.proj(k-1.2,1.4,1.4),i.proj(k,3.4,0),44,["logGlow","meatGlow"],110,230),_>56.3&&_<57.15){let tt=i.proj(k,0,2.3),ct=Qn(bt(_,56.3,56.5));e.sprite("btnRepair",tt.x-26,tt.y+14,{scale:ct}),e.sprite("btnUpgrade",tt.x+34,tt.y+28,{scale:ct*(_>56.8&&_<56.95?.88:1)}),y(_,[[56.5,k+2.6,4.2],[56.75,k+.9,3],[57.15,k+.9,3]])}_>57.5&&(i.flash(k,0,3+22*bt(_,57.5,58),.95*bt(_,57.5,57.7)),i.star(k,3.5,0,6+30*bt(_,57.5,58),1,16760944,_))});let j=(_,V=!1)=>{i.show(t.v1.group),M("V",t.hV,ve,V?80:320),i.glow(ve,0,15.5,V?.12:.35)};B(59.53,_=>{i.cam(ve,-1.2,114,52),j(_),t.v1.fence.scale.y=Math.max(.001,Qn(bt(_,58.45,58.95))),C(_,58.9,59.4),i.flash(ve,0,26,.95*(1-bt(_,58,58.7))),i.wave(ve,0,bt(_,58.1,59.1),15),i.mist(ve,0,bt(_,58.05,59.1),14)}),B(60.9,(_,V)=>{i.cam(ve,.6,ce(36,33.5,bt(_,59.53,60.9)),55),j(_,!0),t.v1.fence.scale.y=1,a.forEach(($,tt)=>{let ct=tt/a.length*Math.PI*2+.3,H=3.9+tt%3*.6;f($,_,[[59,ve+Math.sin(ct)*H,Math.cos(ct)*H],[60,ve+Math.sin(ct)*H,Math.cos(ct)*H]],V),$.group.scale.setScalar(1.5),p($,ve,0)})});let yt=[{at:[-8.1,-19.6],go:61.6,cast:r.slice(0,3)},{at:[-12.1,13.2],go:62.2,cast:o.slice(0,3)},{at:[9.7,13.9],go:62.7,cast:[...r.slice(3,5),o[3]]}];B(Ae,(_,V)=>{i.cam(ve,-1.2,114,52),j(_);for(let{at:$,go:tt,cast:ct}of yt)_<tt||ct.forEach((H,q)=>{let I=(q-1)*2.2,ft=q%2*1.6;f(H,_,[[tt,ve+$[0]*.25,$[1]*.25],[tt+.8,ve+$[0]+I,-1.2+$[1]+ft],[65,ve+$[0]+I,-1.2+$[1]+ft]],V),H.group.scale.setScalar(1.6),_>tt+.8&&(H.pose="chop");let st=x(H,3.6);e.sprite("marker",st.x,st.y,{})});y(_,[[61.2,ve-6,-13],[61.6,ve-6,-13],[61.95,ve,.5],[62.3,ve,.5],[62.6,ve+6,1],[63.2,ve+6,1],[63.6,ve+20,-9],[64.3,ve+20,-9]])});let pt=t.hunter,Pt=new ee().makeBasis(new N(0,0,-1),new N(1,0,0),new N(0,-1,0));pt.bow.quaternion.setFromRotationMatrix(Pt);let Xt=new N,te=an+.85,ot=-18,Et=[te,12.5*1.06,ot];return B(1/0,(_,V)=>{let $=_-Ae,tt=Mr(bt($,0,.55)),ct=Ue(bt($,.7,2.4)),H=an-1*ct;i.camPose([H,2.05,15.5],[H-6*(1-tt),2.05+36*Math.tan(.197)+5*(1-tt),-20.5],ce(27,38.5,tt),30),i.night=1,i.sunDir=[-.55,.75,.8],i.show(t.backdrop,pt.group);let q=bt($,1.3,1.6),I=Ue(bt($,1.4,1.75));Ds.value=1-I,br.value=.06,t.tower.snow.scale.y=1-.999*I,t.tower.snow.visible=I<.98;let ft=Ue(bt($,1.3,1.75));if(t.tower.coreMat.color.setRGB(.05+.95*ft,.04+.4*ft,.06+.02*ft),t.tower.halos[0].material.opacity=.32*ft,t.tower.halos[1].material.opacity=.4*q,q>0){i.show(t.towerFlame.group);let b=Qn(q);t.towerFlame.group.scale.set(1.9*b,3.4*b,1.9*b),i.smoke("T",Et[0],Et[1]+3,Et[2],2)}ft>.2&&(i.show(t.archFlame.group),t.archFlame.group.scale.setScalar(2.9*Qn(bt($,1.4,1.8)))),i.light(te,3.6,ot,70*ft),i.light2(te-1.5,6,ot+7,90*ft);let st=.55,ut=Ue(bt($,1.6,2.05)),mt=Qn(bt($,1.95,2.4)),Ut=Math.sin(_*2.1)*.02;pt.group.position.set(an-3.1,.12*Math.abs(Math.sin($*9))*bt($,1.9,2.1)*(1-bt($,2.5,2.9)),0),pt.group.scale.setScalar(1.22),pt.body.rotation.y=ce(-1.2,-.12,ut)+Ut,pt.head.rotation.x=ce(-.5,-.36,ut),pt.head.rotation.y=ce(-.9,-.5,ut),pt.armR.shoulder.rotation.set(0,ce(-1.5,0,ut),ce(ce(1.8,1,ut),2.75,mt)),pt.armR.elbow.rotation.set(0,0,ce(0,-.5,ut)*(1-mt));let St=$<st?1:1-Ue(bt($,st,st+.12));pt.armL.shoulder.rotation.set(ce(-.2,-1.25,St),0,ce(-.15,.6,St)),pt.armL.elbow.rotation.set(ce(-.25,-1.7,St),0,0),pt.group.updateMatrixWorld(!0),pt.bow.getWorldPosition(Xt);let T=bt($,st,1.08);if(T<1){let b=$<st?0:T,X=ce(Xt.x,Et[0],b),E=ce(Xt.y+.3,Et[1],b)+Math.sin(Math.PI*b)*2.2,P=ce(Xt.z,Et[2],b),U=ce(1.3,1.5,b)*(1+.15*Math.sin(_*50));i.star(X,E,P,U*1.5,.9,16742960,_*9),i.star(X,E,P,U*.75,1,16771496,-_*7),b>0&&i.spawn({x:X,y:E,z:P,size:.45+b*.5,color:16736320,opacity:.8,life:.4,grow:-1.5,additive:!0})}else $<1.4&&i.star(Et[0],Et[1],Et[2],2+5*bt($,1.08,1.4),1-bt($,1.08,1.4),16756832,_*3);a.slice(0,5).forEach((b,X)=>{let[E,P]=[[-.7,1.2],[2.3,1],[2.9,1.6],[3.5,.9],[1.2,-8]][X];f(b,_,[[Ae,an+E-.5,P],[Ae+1.2,an+E,P],[Ae+9,an+E,P]],V),b.group.scale.setScalar(.55),$>1.2&&(p(b,Et[0],Et[2]),$>1.8&&(b.pose="cheer"))})},0),Y}var ks=(i,t,e)=>new Yt().setRGB(i,t,e),dn={sky:ks(.7,.79,1),ground:ks(.56,.62,.88),hemi:2.25,sun:ks(1,.88,.68),sunI:2.3,bg:new Yt(14542325)},zs={sky:ks(.5,.62,1),ground:ks(.3,.38,.7),hemi:1.5,sun:ks(.9,.92,1),sunI:2,bg:new Yt(6258091)},o_=[.58,.66,-.48],sa=class{constructor({canvas:t,hudRoot:e}){this.T=0,this.prevLocal=0,this.local=0,this.rng=Dn(20261128),this.dynamic=[],this.actors=[],this.flames=[],this.particles=[],this.smokeTimers={},this.tmp=new N,this.hud=new jo(e),this.renderer=new wo({canvas:t,antialias:!0}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wo,this.scene=new Ao,this.scene.background=dn.bg.clone(),this.scene.fog=new Eo(dn.bg.getHex(),80,260),this.camera=new Xe(30,_i/vi,1,1200),this.camState={tx:0,tz:0,dist:40},this.hemi=new Ho(16777215,16777215,dn.hemi),this.sun=new Go(16777215,dn.sunI),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=3.5,this.fire=new vr(16751181,0,0,2),this.fire2=new vr(16754784,0,0,2),this.scene.add(this.hemi,this.sun,this.sun.target,this.fire,this.fire2);let n=zu();n.repeat.set(2400/46,1200/46);let s=new le(new gi(2400,1200),new Je({color:Ht.ground,map:n}));s.rotation.x=-Math.PI/2,s.position.x=300,s.receiveShadow=!0,this.scene.add(s),this.dot=Vi(),this.starTex=Bu();let r=(o,a,c)=>{let l=new le(o,a);return l.rotation.x=-Math.PI/2,l.position.y=c,l.visible=!1,this.scene.add(l),this.dynamic.push(l),l};this.waveRing=r(new xr(.72,1,72),new Ze({map:af(),color:16763024,transparent:!0,depthWrite:!1,blending:Mn}),.1),this.mistRing=r(new xr(.62,1.12,72),new Ze({map:af(),color:16777215,transparent:!0,depthWrite:!1}),.5),this.glowDisc=r(new Oi(1,48),new Ze({map:Vi("rgba(255,150,70,1)","rgba(255,120,50,0)","rgba(255,135,60,0.55)"),transparent:!0,depthWrite:!1,blending:Mn}),.08),this.flashDisc=r(new Oi(1,48),new Ze({map:Vi("rgba(255,240,200,1)","rgba(255,190,110,0)","rgba(255,214,150,0.7)"),transparent:!0,depthWrite:!1}),.5),this.stars=[];for(let o=0;o<12;o++){let a=new Ln(new Sn({map:this.starTex,color:16760944,transparent:!0,depthWrite:!1,depthTest:!1,blending:Mn}));a.visible=!1,a.renderOrder=20,this.scene.add(a),this.dynamic.push(a),this.stars.push(a)}this.starCount=0,this.snowLayers=[[900,.0075,.9],[40,.03,.45]].map(([o,a,c],l)=>{let h=new Float32Array(o*3);for(let p=0;p<o*3;p++)h[p]=this.rng();let u=new Te;u.setAttribute("position",new Ie(new Float32Array(o*3),3));let f=new Co(u,new hr({map:this.dot,color:16777215,size:.4,transparent:!0,opacity:c,depthWrite:!1,fog:!1}));return f.frustumCulled=!1,f.renderOrder=15+l,this.scene.add(f),{points:f,seeds:h,size:a,opacity:c}}),this.world=rf(this),this.shots=of(this)}show(...t){for(let e of t)e.visible=!0}hit(t){return this.prevLocal<t&&this.local>=t}cam(t,e,n,s=52,r=0,o=30){let a=s*Math.PI/180,c=r*Math.PI/180;this.camera.fov=o,this.camera.position.set(t+Math.sin(c)*Math.cos(a)*n,Math.sin(a)*n,e+Math.cos(c)*Math.cos(a)*n),this.camera.lookAt(t,.6,e),this.camState={tx:t,tz:e,dist:n}}camPose(t,e,n,s=40){this.camera.fov=n,this.camera.position.set(...t),this.camera.lookAt(...e),this.camState={tx:e[0],tz:e[2],dist:s}}proj(t,e,n){return this.tmp.set(t,e,n).project(this.camera),{x:(this.tmp.x*.5+.5)*_i,y:(-this.tmp.y*.5+.5)*vi}}light(t,e,n,s){this.fire.position.set(t,e,n),this.fireLevel=s}light2(t,e,n,s){this.fire2.position.set(t,e,n),this.fire2Level=s}glow(t,e,n,s){this.glowDisc.visible=!0,this.glowDisc.position.set(t,.08,e),this.glowDisc.scale.setScalar(n),this.glowDisc.material.opacity=s}flash(t,e,n,s){this.flashDisc.visible=s>.01,this.flashDisc.position.set(t,.5,e),this.flashDisc.scale.setScalar(n),this.flashDisc.material.opacity=s}star(t,e,n,s,r=1,o=16760944,a=0){let c=this.stars[this.starCount++%this.stars.length];c.visible=r>.01,c.position.set(t,e,n),c.scale.setScalar(s),c.material.opacity=r,c.material.color.set(o),c.material.rotation=a}wave(t,e,n,s){n<=0||n>=1||(this.waveRing.visible=!0,this.waveRing.position.set(t,.1,e),this.waveRing.scale.setScalar(s*(.25+1.2*n)),this.waveRing.material.opacity=.8*(1-n))}mist(t,e,n,s){if(n<=0||n>=1)return;this.mistRing.visible=!0,this.mistRing.position.set(t,.5,e),this.mistRing.scale.setScalar(s*(.98+.22*n)),this.mistRing.material.opacity=.9*Math.sin(Math.PI*Math.min(1,n*1.15));let r=Math.round(Is(s*2.2,8,40)*fn.dt*6*(1-n*.6));for(let o=0;o<r;o++){let a=this.rng()*Math.PI*2,c=s*(.96+this.rng()*.16),l=t+Math.sin(a)*c,h=e+Math.cos(a)*c;this.rng()<.55?this.spawn({x:l,y:.4,z:h,vx:Math.sin(a)*.8,vy:.7+this.rng(),vz:Math.cos(a)*.8,size:s*.09+.5+this.rng()*.6,opacity:.7,life:.7+this.rng()*.5,grow:1.4}):this.spawn({x:l,y:.8+this.rng()*.6,z:h,vy:3.5+this.rng()*3,size:.07+s*.006,stretch:9+this.rng()*8,opacity:.95,life:.3+this.rng()*.3,grow:0,additive:!0})}}smoke(t,e,n,s,r){let o=(this.smokeTimers[t]||0)-fn.dt;if(o>0){this.smokeTimers[t]=o;return}this.smokeTimers[t]=.13,this.spawn({x:e,y:n,z:s,vx:.45+this.rng()*.3,vy:1.6+r+this.rng(),vz:-.25,size:r*(.7+this.rng()*.6),color:12173260,opacity:.3,life:1.6+this.rng()*1.2,drag:.2,grow:.9})}puff(t,e,n,s,r,o,a=16777215,c=.85,l=.6,h=.8,u=2.2,f=0){for(let p=0;p<s;p++){let g=this.rng()*Math.PI*2,x=r*(.5+this.rng()*.7);this.spawn({x:t,y:e+this.rng()*.3,z:n,vx:Math.sin(g)*x+f,vy:l*(.5+this.rng()),vz:Math.cos(g)*x,size:o*(.6+this.rng()*.8),color:a,opacity:c,life:h*(.7+this.rng()*.6),drag:u})}}spawn({x:t,y:e,z:n,vx:s=0,vy:r=0,vz:o=0,size:a=1,stretch:c=1,color:l=16777215,opacity:h=.85,life:u=.8,drag:f=2.2,grow:p=1.2,additive:g=!1,gravity:x=0}){let m=new Ln(new Sn({map:this.dot,color:l,transparent:!0,opacity:h,depthWrite:!1,blending:g?Mn:ui}));m.position.set(t,e,n),m.scale.set(a,a*c,1),m.renderOrder=10,this.scene.add(m),this.particles.push({sprite:m,vx:s,vy:r,vz:o,life:0,max:u,opacity:h,drag:f,grow:p,gravity:x})}clearParticles(){for(let t of this.particles)this.scene.remove(t.sprite),t.sprite.material.dispose();this.particles.length=0}floats(t,e,n,s,r,o,a,c="+100",l="plus",h=40){let u=Math.floor((n-e)*s);for(let f=0;f<u;f++){let p=t-(e+f/s);if(p<0||p>.7)continue;let g=this.proj(r,o,a),x=(f*37%9/8-.5)*h,m=(f*53%7/6-.5)*h*.6;this.hud.sprite(l,g.x+x,g.y+m-p*45,{opacity:p<.5?1:1-(p-.5)/.2,text:c,scale:.8+.2*Math.min(1,p*6)})}}arc(t,e,n,s,r,o,a,c=110,l=0){let h=n-e,u=h*.5;for(let f=0;f<o;f++){let p=e+f/o*(h-u),g=(t-p)/u;if(g<=0||g>=1)continue;let x=l?(f%7/6-.5)*l:0,m=(s.x+r.x)/2+x,d=Math.min(s.y,r.y)-c-Math.abs(x)*.15,y=(1-g)*(1-g)*s.x+2*(1-g)*g*m+g*g*r.x,M=(1-g)*(1-g)*s.y+2*(1-g)*g*d+g*g*r.y;this.hud.sprite(Array.isArray(a)?a[f%a.length]:a,y,M,{scale:.75+.2*Math.sin(Math.PI*g),rot:g*200})}}bar(t,e,n,s,r){let o=this.proj(t,e,n);this.hud.sprite("bar",o.x,o.y,{frac:s,color:r})}seek(t){this.T=Is(t,0,ke),this.jumped=!0,this.clearParticles()}restart(){this.seek(0)}step(t){fn.dt=t,fn.t+=t,this.T=Math.min(ke,this.T+t);let e=this.T,n=Math.max(0,this.shots.findIndex(d=>e<d.t1)),s=this.shots[n],r=n?this.shots[n-1].t1:0,o=e-s.lag*Math.min(1,(e-r)/.8);this.prevLocal=this.jumped?o:this.local,this.local=o,this.jumped=!1;for(let d of this.dynamic)d.visible=!1;this.fireLevel=0,this.fire2Level=0,this.night=0,this.sunDir=o_,this.gust=0,this.starCount=0,Ds.value=0,br.value=.3,this.hud.begin(),s.update(o,t);for(let d of this.actors)d.group.visible&&d.update(t);for(let d of this.flames)d.update(fn.t);this.particles=this.particles.filter(d=>{d.life+=t;let y=d.life/d.max;if(y>=1)return this.scene.remove(d.sprite),d.sprite.material.dispose(),!1;let M=Math.max(0,1-d.drag*t);return d.vx*=M,d.vz*=M,d.vy-=d.gravity*t,d.sprite.position.x+=d.vx*t,d.sprite.position.y+=d.vy*t,d.sprite.position.z+=d.vz*t,d.sprite.scale.multiplyScalar(1+d.grow*t),d.sprite.material.opacity=d.opacity*(1-y)*Math.min(1,y*8),!0});let a=1+.1*Math.sin(fn.t*13)+.06*Math.sin(fn.t*29.7);this.fire.intensity=this.fireLevel*a,this.fire2.intensity=this.fire2Level*a;let c=this.night;this.scene.background.copy(dn.bg).lerp(zs.bg,c),this.scene.fog.color.copy(this.scene.background),this.hemi.color.copy(dn.sky).lerp(zs.sky,c),this.hemi.groundColor.copy(dn.ground).lerp(zs.ground,c),this.hemi.intensity=dn.hemi+(zs.hemi-dn.hemi)*c,this.sun.color.copy(dn.sun).lerp(zs.sun,c),this.sun.intensity=dn.sunI+(zs.sunI-dn.sunI)*c;let{tx:l,tz:h,dist:u}=this.camState;this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();let[f,p,g]=this.sunDir;this.sun.position.set(l+f*u,p*u,h+g*u),this.sun.target.position.set(l,0,h);let x=Is(u*.6,14,90),m=this.sun.shadow.camera;m.left=-x,m.right=x,m.top=x,m.bottom=-x,m.near=1,m.far=u*3,m.updateProjectionMatrix(),this.scene.fog.near=u*1.3,this.scene.fog.far=u*3.4,this.updateSnow(fn.t,u),this.hud.setState(sf(e)),this.hud.finish(),this.renderer.render(this.scene,this.camera)}updateSnow(t,e){let n=this.camera,s=n.matrixWorld.elements,r=this.gust,o=Math.min(e,60),a=Math.tan(n.fov*Math.PI/360);for(let{points:c,seeds:l,size:h,opacity:u}of this.snowLayers){let f=c.geometry.attributes.position;c.material.size=o*h,c.material.opacity=u*(1+r*.1);for(let p=0;p<f.count;p++){let g=l[p*3],x=l[p*3+1],m=l[p*3+2],d=o*(.45+m*.55),y=(x+t*(.1+g*.06)*(1+r*1.5))%1,v=((g+t*(.02+r*.35)+Math.sin(t*.7+m*30)*.015)%1-.5)*2.4*d*a*(_i/vi)*1.25,O=(.5-y)*2.4*d*a;f.setXYZ(p,n.position.x+s[0]*v+s[4]*O-s[8]*d,n.position.y+s[1]*v+s[5]*O-s[9]*d,n.position.z+s[2]*v+s[6]*O-s[10]*d)}f.needsUpdate=!0}}},wr;function af(){if(wr)return wr;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createRadialGradient(128,128,128*.6,128,128,128);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.55,"rgba(255,255,255,1)"),e.addColorStop(.8,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),wr=new ws(i),wr.colorSpace=We,wr}var Re=60/140,qi=Re*4,a_=.05,c_=.22,pn=28.55,bi=58,oe=64.47,l_={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11},At=i=>{let t=/^([A-G]#?)(\d)$/.exec(i);return 440*2**((l_[t[1]]+(Number(t[2])-4)*12-9)/12)};function Wl(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function h_(i,t,e){let n=i.createBuffer(1,Math.floor(i.sampleRate*t),i.sampleRate),s=n.getChannelData(0),r=Wl(e);for(let o=0;o<s.length;o++)s[o]=r()*2-1;return n}function u_(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=Wl(77+r*31);for(let c=0;c<n;c++)o[c]=(a()*2-1)*(1-c/n)**e}return s}var ra=class{constructor(t,e,n){this.ctx=t,this.from=e,this.origin=n,this.queue=[],this.next=0,this.noiseBuf=h_(t,2,12345);let s=t.createDynamicsCompressor();s.threshold.value=-15,s.knee.value=10,s.ratio.value=5,s.attack.value=.004,s.release.value=.16;let r=t.createWaveShaper(),o=new Float32Array(1025);for(let u=0;u<o.length;u++)o[u]=Math.tanh(1.7*(u/512-1))/Math.tanh(1.7)*.93;r.curve=o,r.oversample="2x",s.connect(r),r.connect(t.destination),this.out=r,this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(s),this.music=t.createGain(),this.music.gain.value=.78;let a=t.createBiquadFilter();a.type="lowshelf",a.frequency.value=150,a.gain.value=-6;let c=t.createBiquadFilter();c.type="highshelf",c.frequency.value=1100,c.gain.value=7,this.music.connect(a),a.connect(c),c.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=.9,this.sfx.connect(this.master),this.verb=t.createConvolver(),this.verb.buffer=u_(t,2.1,2.8);let l=t.createGain();l.gain.value=.45,this.verb.connect(l),l.connect(this.master);let h=this.when(ke);h>n&&(this.master.gain.setValueAtTime(.9,Math.max(n,this.when(ke-.3))),this.master.gain.linearRampToValueAtTime(1e-4,h))}when(t){return this.origin+(t-this.from)}bus(t){let e=this.ctx.createGain();return e.gain.value=t,e.connect(this.music),e}add(t,e){this.queue.push({t,run:e})}sort(){this.queue.sort((t,e)=>t.t-e.t)}flush(t){for(;this.next<this.queue.length&&this.queue[this.next].t<t;)this.queue[this.next++].run()}dispose(){this.queue.length=0;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(1e-4,t,.015);let e=this.out;setTimeout(()=>e.disconnect(),250)}clip(t,e){return t>=this.from?[t,e]:e<.8||t+e<=this.from+.1?null:[this.from,t+e-this.from]}env(t,e,n,s){let r=Math.min(s.a??.004,n*.5),o=Math.max(2e-4,s.gain??.2);if(t.setValueAtTime(1e-4,e),t.linearRampToValueAtTime(o,e+r),s.env==="hold"){let a=Math.min(s.r??.06,n-r);t.setValueAtTime(o,e+n-a),t.linearRampToValueAtTime(1e-4,e+n)}else t.exponentialRampToValueAtTime(1e-4,e+n)}route(t,e){let n=this.ctx,s=t;if(e.pan&&n.createStereoPanner){let r=n.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,e.pan)),s.connect(r),s=r}if(s.connect(e.bus||this.sfx),e.send){let r=n.createGain();r.gain.value=e.send,s.connect(r),r.connect(this.verb)}}filter(t,e,n,s,r){let o=this.ctx.createBiquadFilter();o.type=r,o.frequency.setValueAtTime(s.lp??s.f,e);let a=s.lp!=null?s.lp1:s.f1;return a&&o.frequency.exponentialRampToValueAtTime(a,e+n),o.Q.value=s.q??.7,s.lfo&&this.lfo(o.frequency,e,n,s.lfo[0],s.lfo[1]),t.connect(o),o}lfo(t,e,n,s,r){let o=this.ctx.createOscillator();o.frequency.value=s;let a=this.ctx.createGain();a.gain.value=r,o.connect(a),a.connect(t),o.start(e),o.stop(e+n+.05)}tone(t,e){this.add(t,()=>{let n=this.clip(t,e.dur);if(!n)return;let s=this.ctx,r=this.when(n[0]),o=n[1],a=s.createOscillator();a.type=e.type||"sine",a.frequency.setValueAtTime(e.f,r),e.f1&&a.frequency.exponentialRampToValueAtTime(e.f1,r+Math.min(e.glide||o,o)),e.detune&&(a.detune.value=e.detune),e.vib&&this.lfo(a.frequency,r,o,e.vib[0],e.vib[1]);let c=a;e.lp&&(c=this.filter(c,r,o,e,"lowpass"));let l=s.createGain();if(this.env(l.gain,r,o,e),c.connect(l),c=l,e.am){let h=s.createGain();h.gain.value=1-e.am[1]/2,this.lfo(h.gain,r,o,e.am[0],e.am[1]/2),c.connect(h),c=h}this.route(c,e),a.start(r),a.stop(r+o+.05)})}noise(t,e){this.add(t,()=>{let n=this.clip(t,e.dur);if(!n)return;let s=this.ctx,r=this.when(n[0]),o=n[1],a=s.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let c=this.filter(a,r,o,e,e.ft||"bandpass"),l=s.createGain();this.env(l.gain,r,o,e),c.connect(l),this.route(l,e),a.start(r,t*.37%1.7),a.stop(r+o+.05)})}vox(t,e){this.add(t,()=>{let n=this.clip(t,e.dur);if(!n)return;let s=this.ctx,r=this.when(n[0]),o=n[1],a=s.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(e.f,r),e.f1&&a.frequency.exponentialRampToValueAtTime(e.f1,r+o),e.vib&&this.lfo(a.frequency,r,o,e.vib[0],e.vib[1]);let c=s.createGain();this.env(c.gain,r,o,{gain:e.gain,a:.02,env:"hold",r:Math.min(.06,o*.4)});for(let[l,h]of e.F){let u=s.createBiquadFilter();u.type="bandpass",u.Q.value=7,u.frequency.setValueAtTime(l,r),u.frequency.exponentialRampToValueAtTime(h,r+o),a.connect(u),u.connect(c)}this.route(c,{send:.18,pan:e.pan}),a.start(r),a.stop(r+o+.05)})}},et=(i,t)=>{let e=i-t;return e<=0?i:e<.58?t+e/.725:i+c_};function cf(i){let t=Wl(2024),e=i.music,n=E=>a_+E*qi,s=(E,P=1)=>{i.tone(E,{f:150,f1:42,glide:.11,dur:.3,gain:.75*P,bus:e}),i.noise(E,{ft:"lowpass",f:1800,dur:.02,gain:.25*P,bus:e})},r=(E,P=1)=>{i.noise(E,{f:1500,q:1.1,dur:.03,gain:.42*P,bus:e}),i.noise(E+.012,{f:1500,q:1.1,dur:.03,gain:.42*P,bus:e}),i.noise(E+.024,{f:1500,q:1.1,dur:.18,gain:.5*P,bus:e,send:.25}),i.tone(E,{type:"triangle",f:210,f1:150,dur:.09,gain:.25*P,bus:e})},o=(E,P=1,U=!1)=>i.noise(E,{ft:"highpass",f:7500,dur:U?.22:.045,gain:.2*P,bus:e}),a=(E,P=1,U=1.9)=>i.noise(E,{ft:"highpass",f:3200,dur:U,gain:.4*P,bus:e,send:.4}),c=(E,P,U,it=1)=>{i.tone(E,{type:"sawtooth",f:P,dur:U,gain:.17*it,lp:900,lp1:260,q:3,env:"hold",r:.04,bus:e}),i.tone(E,{f:P,dur:U,gain:.26*it,env:"hold",r:.04,bus:e})},l=(E,P,U=1,it=.16)=>P.forEach((at,gt)=>i.tone(E,{type:"sawtooth",f:at,detune:gt%2?7:-7,dur:it,gain:.22*U,lp:4200,lp1:1100,a:.008,env:"hold",r:.05,bus:e,send:.3,pan:(gt-1.5)*.25})),h=(E,P,U=1,it=.5,at=.45)=>i.tone(E,{type:"triangle",f:P,dur:it,gain:.3*U,bus:e,send:at}),u=(E,P,U,it=1)=>{for(let at of[-8,8])i.tone(E,{type:"sawtooth",f:P,detune:at,dur:U,gain:.2*it,lp:3e3,q:1,a:.02,env:"hold",r:.09,vib:[5.5,P*.006],bus:e,send:.35});i.tone(E,{type:"square",f:P/2,dur:U,gain:.05*it,lp:1200,a:.02,env:"hold",r:.09,bus:e})},f=(E,P,U,it=1,at=900)=>P.forEach((gt,qt)=>{for(let ht of[-9,9])i.tone(E,{type:"sawtooth",f:gt,detune:ht,dur:U,gain:.055*it,lp:at,a:Math.min(.6,U*.3),env:"hold",r:Math.min(.8,U*.4),bus:e,send:.5,pan:qt%2?.4:-.4})}),p=(E,P,U=1)=>i.tone(E,{f:P*1.5,f1:P,glide:.05,dur:.55,gain:.5*U,bus:e,send:.4}),g=(E,P,U=1)=>{i.noise(E,{f:400,f1:5200,q:1.2,dur:P,gain:.3*U,a:P*.95,env:"hold",r:P*.05,bus:e,send:.3}),i.tone(E,{type:"sawtooth",f:110,f1:440,dur:P,gain:.07*U,lp:1800,a:P*.9,env:"hold",r:P*.08,bus:e})},x=(E,P,U=1,it=400,at=2400,gt=0)=>i.noise(E,{f:it,f1:at,q:.9,dur:P,gain:.3*U,a:P*.45,env:"hold",r:P*.5,send:.2,pan:gt}),m=(E,P=1)=>{i.tone(E,{f:120,f1:40,glide:.12,dur:.32,gain:.7*P}),i.noise(E,{ft:"lowpass",f:500,dur:.12,gain:.3*P})},d=(E,P=1)=>{i.tone(E,{f:85,f1:28,glide:.5,dur:1.5,gain:.95*P,send:.3}),i.noise(E,{ft:"lowpass",f:900,f1:90,dur:1.1,gain:.5*P,send:.4})},y=(E,P=1)=>i.noise(E,{f:250,f1:2200,q:.6,dur:.7,gain:.4*P,a:.25,env:"hold",r:.4,send:.3}),M=(E,P,U=1,it=10)=>{for(let at=0;at<it;at++)i.tone(E+t()*P,{f:2200+t()*4200,dur:.25+t()*.3,gain:.05*U,send:.6,pan:t()*1.6-.8})},v=(E,P=1)=>{i.noise(E,{ft:"highpass",f:5200,dur:.55,gain:.16*P,a:.03,send:.5}),i.noise(E,{f:2600,q:6,dur:.07,gain:.25*P});for(let U=0;U<5;U++)i.tone(E+U*.05,{f:3800-U*350+t()*200,dur:.18,gain:.05*P,send:.6,pan:t()-.5})},O=(E,P=1)=>{d(E,.8*P),y(E,P),M(E+.05,.6,P,8),a(E,.7*P,1.4)},R=(E,P=1,U=380)=>i.tone(E,{f:U,f1:U*2.1,glide:.07,dur:.11,gain:.3*P}),C=(E,P=1)=>i.tone(E,{type:"triangle",f:1250,f1:900,dur:.05,gain:.2*P}),D=(E,P=1)=>{i.tone(E,{type:"square",f:988,dur:.06,gain:.045*P,lp:5e3}),i.tone(E+.055,{type:"square",f:1319,dur:.12,gain:.045*P,lp:5e3,send:.2})},w=(E,P,U,it=1)=>{for(let at=0;at<U;at++)D(E+(P-E)*at/U,it)},S=(E,P,U,it=1)=>{let at=Math.min(U,Math.round((P-E)/.045));for(let gt=0;gt<at;gt++)i.tone(E+(P-E)*gt/at,{type:"triangle",f:520*2**(gt/at*1.2),dur:.05,gain:.11*it,pan:.2})},L=(E,P=1)=>{i.noise(E,{f:1100,q:1.2,dur:.05,gain:.4*P}),i.tone(E,{type:"triangle",f:330,f1:150,dur:.07,gain:.35*P})},Y=(E,P,U,it=1)=>{for(let at=E;at<P;at+=U*(.9+t()*.2))L(at,it*(.8+t()*.4))},B=(E,P=1,U=!1)=>{i.noise(E,{ft:"highpass",f:U?500:1100,dur:U?.13:.08,gain:.28*P,send:.15}),i.tone(E,{type:"triangle",f:U?150:210,f1:50,dur:.07,gain:.3*P})},Z=(E,P,U,it=1,at=!1)=>{for(let gt=E;gt<P;gt+=U*(.75+t()*.5))B(gt,it*(.75+t()*.5),at)},nt=(E,P,U=1,it=85)=>{i.tone(E,{type:"sawtooth",f:it*1.25,f1:it*.8,dur:P,gain:.34*U,lp:520,q:2,a:.06,env:"hold",r:P*.4,am:[27,.55],send:.2}),i.noise(E,{ft:"lowpass",f:700,dur:P,gain:.14*U,a:.08,env:"hold",r:P*.4})},J=(E,P,U,it=1)=>{for(let at=E;at<P;at+=U)i.noise(at,{f:1500,q:1.5,dur:.035,gain:.07*it})},dt=(E,P=1)=>{i.noise(E,{ft:"lowpass",f:1400,f1:200,dur:.7,gain:.45*P,send:.2});for(let U=0;U<6;U++)L(E+U*.07+t()*.03,.6*P);m(E,P)},j=(E,P,U=1)=>{let it=P-E;i.noise(E,{f:520,q:.5,lfo:[.17,220],dur:it,gain:.2*U,a:Math.min(1.2,it*.3),env:"hold",r:Math.min(1.2,it*.3)}),i.noise(E,{f:1700,q:9,lfo:[.23,520],dur:it,gain:.035*U,a:Math.min(1.5,it*.3),env:"hold",r:Math.min(1.2,it*.3),pan:.3})},yt=(E,P,U=1)=>{i.noise(E,{ft:"lowpass",f:420,dur:P-E,gain:.1*U,a:.3,env:"hold",r:.3});for(let it=E;it<P;it+=.03+t()*.09)i.noise(it,{f:1800+t()*2500,q:2,dur:.012+t()*.02,gain:(.05+t()*.08)*U,pan:t()-.5})},pt={Em:{root:At("E2"),tones:[At("E3"),At("G3"),At("B3"),At("E4")]},C:{root:At("C2"),tones:[At("E3"),At("G3"),At("C4"),At("E4")]},G:{root:At("G2"),tones:[At("D3"),At("G3"),At("B3"),At("D4")]},D:{root:At("D2"),tones:[At("D3"),At("F#3"),At("A3"),At("D4")]},Am:{root:At("A1"),tones:[At("E3"),At("A3"),At("C4"),At("E4")]},B:{root:At("B1"),tones:[At("D#3"),At("F#3"),At("B3"),At("D#4")]}},Pt=(E,P,U)=>Math.min(P,U-E),Xt=(E,P,U,it=1)=>{for(let[at,gt,qt]of P){let ht=E+at*Re,Tt=Pt(ht,qt*Re*.96,U);Tt>.05&&u(ht,At(gt),Tt,it)}},te=(E,P,U,it={})=>{let{drums:at=1,level:gt=1,fill:qt=!1,sparse:ht=!1}=it,Tt=pt[P];for(let Lt=0;Lt<8;Lt++){let Vt=E+Lt*Re*.5;if(Vt>=U-.03)break;at&&((ht?Lt===0||Lt===4:Lt===0||Lt===3||Lt===4||qt&&Lt===7)&&s(Vt,at*(Lt===0?1:.85)),!ht&&(Lt===2||Lt===6)&&r(Vt,at*.9),o(Vt,at*(Lt%2?1:.6),!ht&&qt&&Lt===7)),ht?(Lt%2===0&&c(Vt,Tt.root*2,Pt(Vt,Re*.8,U),.75*gt),h(Vt,Tt.tones[[0,1,2,3,2,1,2,3][Lt]]*2,.55*gt,.4)):(c(Vt,Tt.root*(Lt===2||Lt===6?2:1),Pt(Vt,Re*.42,U),gt),Lt!==2&&Lt!==5&&l(Vt,Tt.tones,.8*gt))}f(E,Tt.tones.slice(0,3),Pt(E,qi,U),(ht?.7:.5)*gt,ht?800:1300)},ot=(E,P,U=1)=>{let it=Math.round((P-E)/(Re/4));for(let at=0;at<it;at++)r(E+at*(P-E)/it,U*(.25+.6*at/it))};["E3","B2","E3","G3","E3","B2","D3","F#3"].forEach((E,P)=>{let U=n(0)+P*Re;h(U,At(E)*2,1.9,.24,.25),h(U+Re/2,At(E)*4,.9,.18,.25),c(U,At(E)/2,Re*.45,1),c(U+Re/2,At(E),Re*.3,.7),s(U,.6),o(U,.6),o(U+Re/2,1),P%2&&r(U,.7)}),l(n(0),pt.Em.tones,1.2,.3),l(n(1),pt.Em.tones,1,.3),f(n(2),[At("E2"),At("B2"),At("E3"),At("G3")],n(5)-n(2),1,700);for(let E=2;E<5;E++)for(let P=0;P<8;P++){let U=n(E)+P*Re*.5,it=E<4?At("E2"):[At("E2"),At("E2"),At("E2"),At("E2"),At("F#2"),At("F#2"),At("G2"),At("A2")][P];c(U,it,Re*.4,.85),o(U,P%2?.9:.5),E>=3&&P%2===0&&s(U,E===3?.7:.9),E===4&&l(U,pt.Em.tones,.35+P*.07)}g(n(4),qi-.03,.9),ot(n(4)+2*Re,n(5),.9);let vt={a:[[0,"E4",1.5],[1.5,"G4",.5],[2,"B4",2]],b:[[0,"C5",1],[1,"B4",1],[2,"G4",2]],c:[[0,"B4",1.5],[1.5,"A4",.5],[2,"G4",1],[3,"D4",1]],d:[[0,"F#4",1],[1,"A4",1],[2,"D5",1.5],[3.5,"B4",.5]],a2:[[0,"E5",1.5],[1.5,"G5",.5],[2,"B5",2]],b2:[[0,"C6",1],[1,"B5",1],[2,"G5",2]],c2:[[0,"B5",1.5],[1.5,"A5",.5],[2,"G5",1],[3,"D5",1]],d2:[[0,"F#5",1],[1,"A5",1],[2,"D6",1.5],[3.5,"B5",.5]],e:[[0,"E5",1],[1,"G5",1],[2,"B5",2]],f:[[0,"C6",1.5],[1.5,"B5",.5],[2,"G5",1],[3,"E5",1]],g:[[0,"D5",1],[1,"F#5",1],[2,"A5",1],[3,"B5",1]]};[["Em","a"],["C","b"],["G","c"],["D","d"],["Em","a2"],["C","b2"],["G","c2"],["D","d2"],["Em","e"],["C","f"],["B","g"]].forEach(([E,P],U)=>{let it=n(5+U);te(it,E,n(6+U),{fill:U%4===3||U===10}),Xt(it,vt[P],n(6+U),U>=4?.8:1),U%4===0&&a(it,.8)}),ot(n(15)+2*Re,n(16),1),g(n(15),qi-.03,.8),a(n(16),1,pn-n(16)),s(n(16)),p(n(16),At("E2"),1.1),f(n(16),[At("E2"),At("E3"),At("B3"),At("E4"),At("G4"),At("B4")],pn-n(16)-.02,1.5,2e3),u(n(16),At("E5"),pn-n(16)-.05,.9),i.tone(pn-.42,{type:"sawtooth",f:330,f1:45,dur:.4,gain:.12,lp:1500,bus:e}),e=i.bus(.7),i.tone(pn+.05,{type:"sawtooth",f:At("E2"),dur:15.6,gain:.075,lp:230,a:1.5,env:"hold",r:1.5,bus:e}),["Em","Em","C","C","Em","Em","Am","Am","B"].forEach((E,P)=>{let U=n(17+P),it=pt[E];if((P%2===0||P===8)&&f(U,it.tones.slice(0,3),(P===8?1:2)*qi,.85,620),s(U,.32),s(U+Re*.75,.22),P===5)return;(P%2?[it.tones[1]*2,it.tones[2]*2,it.tones[3]*2]:[it.tones[2]*2,it.tones[3]*2,it.tones[1]*4]).forEach((gt,qt)=>h(U+(1+qt*.5)*Re,gt,.42,.9,.7))}),e=i.bus(.4);let V=["Em","C","G","D","Em","C","D","B"],$=[null,null,null,null,[[0,"E4",2],[2,"G4",2]],[[0,"G4",1],[1,"E4",1],[2,"C5",2]],[[0,"A4",2],[2,"F#4",1],[3,"A4",1]],[[0,"B4",1],[1,"D#5",1],[2,"F#5",1.2]]];V.forEach((E,P)=>{let U=n(26+P),it=P===7?bi:n(27+P);te(U,E,it,P<4?{sparse:!0,drums:.7,level:.9}:{drums:.85,level:.85,fill:P===6}),$[P]&&Xt(U,$[P],it,.8)}),g(57,.97,1),ot(57,57.97,1),e=i.bus(.38),[["C",[[0,"E5",1.5],[1.5,"G5",.5],[2,"C6",2]]],["D",[[0,"D5",1],[1,"F#5",1],[2,"A5",2]]],["Em",[[0,"B5",1.5],[1.5,"A5",.5],[2,"G5",1],[3,"E5",1]]],["B",[[0,"F#5",1],[1,"A5",1],[2,"B5",1.1]]]].forEach(([E,P],U)=>{let it=bi+U*qi,at=Math.min(oe,it+qi);te(it,E,at,{level:1.05,fill:U===1}),Xt(it,P,at,1),U%2===0&&a(it,.9,Math.min(1.9,oe-it)),p(it,pt[E].root*2,.8)}),ot(oe-3*(Re/2),oe,1),e=i.bus(1);let ct=oe+1.36;for(let E=0,P=oe+.1;P<ct-.05;P+=Re/4,E++)p(P,At("E2"),.2+.5*((P-oe)/1.36));f(oe+.05,[At("E2"),At("B2"),At("E3")],ct-oe,1,600),g(oe+.75,ct-oe-.78,.7),s(ct,1.1),p(ct,At("E2"),1.3),a(ct,1.1,1.8),f(ct,[At("E2"),At("E3"),At("B3"),At("E4"),At("G4"),At("B4"),At("E5")],ke-ct,1.5,2200),u(ct,At("E5"),ke-ct-.1,.8),u(ct,At("B5"),ke-ct-.1,.45),i.vox(.08,{f:300,f1:345,dur:.24,gain:.85,F:[[350,600],[800,2100]],pan:.1}),i.noise(.31,{ft:"highpass",f:4e3,dur:.03,gain:.08}),i.vox(.6,{f:335,f1:390,dur:.26,gain:.85,F:[[350,600],[800,2100]],pan:.1}),i.noise(.85,{ft:"highpass",f:4e3,dur:.03,gain:.08}),J(1,1.6,.14,1.2),x(et(1.5,0),.5,1.1,500,2600),i.tone(et(1.5,0),{f:320,f1:880,dur:.35,gain:.14}),nt(et(1.85,0),.7,.8);for(let E=0;E<5;E++)i.vox(et(1.95,0)+E*.115,{f:420-E*28,f1:(420-E*28)*.85,dur:.075,gain:.3,F:[[800,750],[1300,1200]],pan:.15});m(et(2.02,0),.5),i.vox(3,{f:620,f1:360,dur:.72,gain:.3,F:[[900,800],[1500,1300]],vib:[11,14]}),J(2.7,4.3,.11,1.3),nt(3.35,.5,.6);let H=4;j(et(4.3,H)-.1,8.75,1),x(et(4.3,H),1.3,1,300,1500),v(et(4.4,H),1),M(et(4.5,H),.9,.8,8),nt(et(4.95,H),.75,.9),R(et(5.45,H)),Y(et(6,H),et(7.02,H),.175),w(et(6.05,H),et(7.05,H),6),m(et(7,H),.8),i.noise(et(7,H),{f:900,f1:300,q:1,dur:.3,gain:.3}),S(et(7.25,H),8,12),nt(et(7.45,H),.6,.9),R(8.3,1.1,220),m(8.3,.6),O(8.62,1.1),v(8.8,1.1),x(8.78,.6,.8,800,3e3),R(9.2,.8,500),R(9.29,.8,560),R(9.37,.9);let q=9.5;nt(et(9.62,q),.6,1),Z(et(9.9,q),et(10.9,q),.1,1),nt(et(10.35,q),.5,.8,95),m(et(10.9,q),1),x(et(10.9,q),.4,.7,1500,300),w(et(11.15,q),et(11.9,q),8),J(et(11,q),et(12.4,q),.12),S(et(12.85,q),et(13.65,q),26),m(et(13.45,q),.9);let I=14;O(14.03,1),v(et(14.15,I),1),x(et(14.15,I),.6,.8,800,3e3),R(et(14.95,I)),J(et(15.1,I),17.2,.1,1.2);let ft=16;nt(et(17.35,ft),.95,1.2,68);for(let E=0;E<9;E++)i.vox(et(17,ft)+E*.095,{f:240+t()*140,dur:.06,gain:.17,F:[[450+t()*500,500+t()*400],[1400+t()*600,1500]],pan:.3});i.tone(et(17.95,ft),{type:"sawtooth",f:92,dur:.38,gain:.16,lp:900,am:[38,.95],env:"hold"});for(let E=et(17.9,ft);E<et(19,ft);E+=.36)m(E,.55);nt(et(19.3,ft),.9,1.1,68),J(et(18.95,ft),et(19.45,ft),.07,1.3),Y(et(19.45,ft),et(20.4,ft),.085,.9),w(et(19.5,ft),et(20.4,ft),12,.9),dt(et(20.4,ft),1),x(et(21.15,ft),.35,.7,600,2600),S(et(22.3,21.5),et(23.5,21.5),34);let st=23.57;O(et(23.8,st),1),v(et(23.9,st),1),nt(et(24.5,st),.7,.9),Z(et(24.45,st),et(26,st),.085,.95,!0),m(et(26,st),1),x(et(26,st),.4,.7,1500,300),S(et(26.35,st),et(27.3,st),36),m(et(27,st),1),O(et(27.5,st),1.4),d(et(27.5,st),.9),v(et(27.85,st),.9),x(pn-.05,1.2,1.2,250,900),j(pn,44.5,.75),yt(pn+.1,44.2,.45);for(let E=pn+.25;E<et(29.1,pn);E+=.3)m(E,.4);nt(et(29.4,pn),1,1.3,72);for(let E=et(30.5,pn);E<32.4;E+=.33)m(E,.3);let ut=32;R(et(32.4,ut)),C(et(33.85,ut)),J(et(34.3,ut),et(34.95,ut),.1,1.2),C(et(35.2,ut),.8),Y(et(34.95,ut),et(36,ut),.175),w(et(35,ut),et(36,ut),6),nt(et(35.95,ut),.8,1.2,72);for(let E=0;E<3;E++){let P=et(36.1+E*.6,ut);m(P,.8),i.tone(P+.03,{type:"square",f:233,f1:165,dur:.16,gain:.07,lp:1800})}nt(et(37.2,ut),.6,1,72);let mt=et(37.9,ut);m(mt,.9),[["G4",0],["F#4",.24],["F4",.48],["E4",.72]].forEach(([E,P],U)=>i.tone(mt+.12+P,{type:"sawtooth",f:At(E),f1:At(E)*.97,dur:U===3?.6:.22,gain:.11,lp:700,lp1:1500,q:4,env:"hold",r:U===3?.3:.05,vib:U===3?[6,5]:void 0,send:.3}));for(let E=et(38.2,ut);E<39.9;E+=.33)m(E,.25);let Ut=40;C(et(40.1,Ut)),J(et(40.45,Ut),et(40.9,Ut),.1,1.2),Y(et(40.9,Ut),et(42,Ut),.175),w(et(40.95,Ut),et(42,Ut),6),C(et(41.85,Ut)),J(et(42,Ut),et(42.8,Ut),.1,1.2),S(et(42.9,Ut),44,14);for(let E=et(41.5,Ut);E<43.6;E+=.33)m(E,.22);let St=44;R(44.08,1,220),O(et(44.22,St),1.1),j(44.3,bi,.35),v(et(44.72,St),1),x(et(44.72,St),.6,.8,800,3e3),R(et(45.3,St),.8,500),R(et(45.38,St),.8,560),R(et(45.8,St),.8,620);let T=46.5;for(let E of[46.9,47.9,48.8,49.4,50,50.55])C(et(E,T),.8);J(et(46.9,T),et(47.45,T),.06,1.2),Y(et(47.45,T),et(49.4,T),.13,.9),w(et(47.5,T),et(49.4,T),12,.9),nt(et(49.6,T),.8,1.1,72);for(let E=et(49.9,T);E<et(52.35,T);E+=.2)L(E,.9),t()<.5&&m(E+.02,.5);nt(et(51,T),.6,.9,72),nt(et(52,T),.5,.8,80),m(et(52.4,T),1),x(et(52.4,T),.4,.7,1500,300),w(et(52.6,T),et(53.45,T),9),x(et(53.4,T),.35,.6,600,2600);let b=54;C(et(54.2,b),.8),J(et(54.2,b),et(55.9,b),.09),C(et(55.5,b),.8),S(et(56,b),et(56.95,b),44),R(et(56.3,b),.9,600),R(et(56.36,b),.9,700),C(et(56.8,b),1.4),i.tone(et(56.82,b),{type:"triangle",f:660,f1:1320,dur:.14,gain:.14}),m(et(56.95,b),1),R(et(57.22,b),1.2,180),m(et(57.22,b),.8),M(et(57.5,b),.4,1,8),d(bi,1.2),y(bi,1),M(bi+.05,.7,1,10),v(et(58.45,bi),1.1),x(et(58.45,bi),.7,.9,600,3e3),yt(59.53,60.9,.9);for(let E=0;E<12;E++)i.vox(59.6+E*.105+t()*.03,{f:200+t()*160,dur:.07,gain:.07,F:[[450+t()*400,500],[1300+t()*700,1500]],pan:t()*1.4-.7});let X=60.9;for(let E of[61.6,62.2,62.7]){let P=et(E,X);C(P-.05,.9),x(P,.5,.6,700,2400,E===61.6?-.4:E===62.2?-.2:.4),Y(P+.8,oe-.05,.19,.4),w(P+.9,oe-.1,Math.round((oe-P-1)/.28),.6)}C(et(63.2,X),.8),j(oe,ke,.5),x(oe-.04,.62,1.4,300,3200);for(let E=0;E<8;E++)i.tone(oe+.12+E*.03,{type:"triangle",f:700+E*60,dur:.05,gain:.07,pan:-.3+E*.08});m(oe+.42,.7);for(let E=0;E<8;E++)i.tone(oe+.4+E*.03,{type:"triangle",f:1300-E*50,dur:.05,gain:.05,pan:.3-E*.08});R(oe+.68,1,420),R(oe+.93,.6,520),R(oe+1.03,.6,580);for(let E=0;E<9;E++)C(oe+.93+E*.05,.25);i.tone(oe+.3,{type:"sawtooth",f:140,f1:190,dur:.24,gain:.05,lp:900,am:[31,.8],env:"hold"}),i.tone(oe+.55,{type:"sawtooth",f:196,f1:150,dur:.3,gain:.2,lp:2400,lp1:500,vib:[34,12]}),i.noise(oe+.55,{ft:"highpass",f:2500,dur:.05,gain:.2}),i.noise(oe+.56,{f:3e3,f1:900,q:2.5,dur:.5,gain:.2,a:.08,env:"hold",r:.2,pan:.2,send:.3}),yt(oe+.58,oe+1.08,.5),m(oe+1.08,.7),i.tone(oe+1.08,{f:1250,dur:.3,gain:.07,send:.5}),i.tone(oe+1.08,{f:1870,dur:.22,gain:.05,send:.5}),d(ct,1.3),y(ct-.02,1.3),M(ct+.05,.9,1.2,16),yt(ct+.1,ke-.1,.6),i.vox(oe+1.98,{f:290,f1:430,dur:.3,gain:.26,F:[[600,500],[1700,2100]],pan:-.3})}var oa=class{constructor(){this.ctx=null,this.kit=null,this.timer=0}get supported(){return!!(window.AudioContext||window.webkitAudioContext)}ensure(){if(!this.ctx&&this.supported){let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"})}return this.ctx}get running(){return!!this.ctx&&this.ctx.state==="running"}get active(){return this.running&&!!this.kit}start(t){if(this.stop(),!this.running||t>=ke)return;let e=new ra(this.ctx,t,this.ctx.currentTime+.08);cf(e),e.sort(),this.kit=e,this.pump(),this.timer=setInterval(()=>this.pump(),120)}pump(){this.kit&&this.kit.flush(this.time()+1)}time(){let t=this.kit;return Math.max(t.from,t.from+(this.ctx.currentTime-t.origin))}stop(){clearInterval(this.timer),this.kit&&this.kit.dispose(),this.kit=null}};function f_(i){let t=i.numberOfChannels,e=i.length,n=new Uint8Array(44+e*t*2),s=new DataView(n.buffer),r=(c,l)=>{for(let h=0;h<l.length;h++)s.setUint8(c+h,l.charCodeAt(h))};r(0,"RIFF"),s.setUint32(4,36+e*t*2,!0),r(8,"WAVEfmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,t,!0),s.setUint32(24,i.sampleRate,!0),s.setUint32(28,i.sampleRate*t*2,!0),s.setUint16(32,t*2,!0),s.setUint16(34,16,!0),r(36,"data"),s.setUint32(40,e*t*2,!0);let o=[];for(let c=0;c<t;c++)o.push(i.getChannelData(c));let a=44;for(let c=0;c<e;c++)for(let l=0;l<t;l++){let h=Math.max(-1,Math.min(1,o[l][c]));s.setInt16(a,h<0?h*32768:h*32767,!0),a+=2}return n}async function lf(i=44100){let t=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=new t(2,Math.ceil(ke*i),i),n=new ra(e,0,0);return cf(n),n.sort(),n.flush(1/0),f_(await e.startRendering())}var hf=document.getElementById("stage"),Xl=new URLSearchParams(location.search);function d_(){let i=new sa({canvas:document.getElementById("gl"),hudRoot:document.getElementById("hud")});function t(){let e=Math.min(window.innerWidth/_i,window.innerHeight/vi),n=(window.innerWidth-_i*e)/2,s=(window.innerHeight-vi*e)/2;hf.style.transform=`translate(${n.toFixed(1)}px, ${s.toFixed(1)}px) scale(${e})`,i.renderer.setPixelRatio(Math.min(2,Math.max(1,(window.devicePixelRatio||1)*e))),i.renderer.setSize(_i,vi,!1)}if(window.addEventListener("resize",t),t(),i.seek(Math.max(0,Math.min(ke,Number(Xl.get("t"))||0))),Xl.has("capture"))window.__step=e=>i.step(e),window.__seek=e=>{i.seek(e),i.step(0)},window.__renderAudio=async()=>{let e=await lf(),n="";for(let s=0;s<e.length;s+=32768)n+=String.fromCharCode.apply(null,e.subarray(s,s+32768));return btoa(n)},i.step(0);else{let e=new oa,n=document.getElementById("sound"),s=Xl.has("mute")||!e.supported,r=()=>{n.hidden=s||e.running},o=()=>{s||!e.ensure()||e.ctx.state!=="running"&&e.ctx.resume().then(r,r)};hf.addEventListener("pointerdown",()=>{i.T<ke||(i.restart(),e.stop())}),window.addEventListener("pointerdown",o),window.addEventListener("keydown",o),window.addEventListener("touchend",o,{passive:!0}),document.addEventListener("visibilitychange",()=>{e.ctx&&(document.hidden?e.ctx.suspend():s||e.ctx.resume().then(r,r))}),!s&&e.ensure()&&(e.ctx.onstatechange=r),r();let a=performance.now(),c=0,l=h=>{let u=Math.max(0,Math.min(.05,(h-a)/1e3));if(a=h,c++,i.T>=ke)e.kit&&e.stop(),i.step(u);else if(e.active){let f=e.time()-i.T;f>1||f<-.25?(e.stop(),i.step(u)):i.step(Math.max(0,f))}else i.step(u),e.running&&c>3&&(i.T<.4&&i.seek(0),e.start(i.T));requestAnimationFrame(l)};requestAnimationFrame(l),window.__audio=e}window.__film=i}var p_=document.fonts?Promise.race([document.fonts.load("10px 'Russo One'"),new Promise(i=>setTimeout(i,2500))]):Promise.resolve();p_.catch(()=>{}).then(d_);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
