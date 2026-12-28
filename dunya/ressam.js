/* ================= THE PAINTER NEXT DOOR: planets are painted by a second copy of this script on another core of the computer (a worker), long before
   anyone travels there. The trip itself then only has to show itself. Where workers are missing, or the picture is late, the room is painted here
   in slices behind the trip, as before ---------- */
const PSRC=typeof document!=='undefined'&&document.currentScript;let PW=null,PWN=0,PWJ=null;const PWQ=new Map();
const PW_PRE=`"use strict";const __S=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:__S,set:()=>true,apply:()=>__S,construct:()=>__S,has:()=>true});
const window=self,localStorage={getItem:()=>null,setItem(){},removeItem(){}},sessionStorage=localStorage,innerWidth=1280,innerHeight=720,devicePixelRatio=1,matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}}),requestAnimationFrame=()=>0,Image=function(){return __S;};
const document=new Proxy({currentScript:null,createElement:t=>{if(t!=='canvas')return __S;const c=new OffscreenCanvas(1,1),g=c.getContext.bind(c);c.getContext=k=>k==='2d'?g('2d',{willReadFrequently:true}):null;return c;}},{get:(t,k)=>k in t?t[k]:__S,set:()=>true});
self.addEventListener=()=>{};
`;
function pwBoot(){if(PW!==null)return PW;PW=0;if(typeof Worker!=='function'||typeof OffscreenCanvas!=='function'||!PSRC)return 0;
  try{const s=PSRC.textContent,i=s.indexOf('/* ================= MONSTER '+'STUDIO');if(i<0)return 0;
    const u=URL.createObjectURL(new Blob([PW_PRE,s.slice(0,i),'\nself.onmessage=pwWork;}'],{type:'text/javascript'})),w=new Worker(u);PW=w;
    w.onerror=e=>{if(e&&e.preventDefault)e.preventDefault();PW=0;for(const J of PWQ.values())J.res=null;PWQ.clear();try{w.terminate();}catch(_){}};
    w.onmessage=e=>{const m=e.data,J=PWQ.get(m.id);PWQ.delete(m.id);if(!J)return;J.res=m.bad?null:m;if(J.cb)J.cb(J.res);};}catch(e){PW=0;}
  return PW;}
function pwSend(J,m,cb){J.id=m.id=++PWN;J.res=undefined;J.cb=cb;m.w=W;m.h=H;m.dpr=DPR;m.q=PERF.q;PWQ.set(J.id,J);try{PW.postMessage(m);}catch(e){PWQ.delete(J.id);J.res=null;}return J;}
// inside the worker: one order, one painting
function pwWork(e){const m=e.data,mv=[];try{W=m.w;H=m.h;DPR=m.dpr;PERF.q=m.q;G=null;let out={id:m.id};
    if(m.vista!=null){DW.vseed=m.vseed;DW.vcache={};for(const k in DVL)delete DVL[k];for(const f of dimVistaSteps(m.vista,'x'))f();out.bmp=DVL.x.c.transferToImageBitmap();mv.push(out.bmp);}
    else{const f0=Math.ceil(m.n/ROOMS_PER_FLOOR),r0=m.n-(f0-1)*ROOMS_PER_FLOOR,D=dimClock(dimMake(...m.D),m.n,m.seed);DW.seed=m.seed;DW.cache={};DW.cache[m.seed+':'+m.n]=D;G={floor:f0,room:r0};LAYOUT=m.lay;
      const c=document.createElement('canvas');c.width=W*DPR;c.height=H*DPR;const b=c.getContext('2d');b.setTransform(DPR,0,0,DPR,0,0);
      const Q=dimPaintSteps(b,D,W,H,{room:1,boss:r0===ROOMS_PER_FLOOR,hz:Math.round(H*0.6)});for(const f of Q)f();
      {const w=Math.max(1,Math.ceil(W/8)),h=Math.max(1,Math.ceil(H/8)),k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.drawImage(c,0,0,w,h);out.scar={w,h,d:x.getImageData(0,0,w,h).data};mv.push(out.scar.d.buffer);}out.bmp=c.transferToImageBitmap();mv.push(out.bmp);out.spi=D._spi;out.zz=D._zz;
      try{for(const f of Q.props)f();const L=WPROP.list.map(p=>{const q={...p,spr:null,seat:null};for(const k in q)if(typeof q[k]==='function'){q[k]=null;q.refn=k;}return structuredClone(q);});out.sprs=WPROP.list.map(p=>p.spr.transferToImageBitmap());out.seats=WPROP.list.map(p=>p.seat.transferToImageBitmap());mv.push(...out.seats);out.props=L;mv.push(...out.sprs);}catch(er){out.props=null;}}
    postMessage(out,mv);}catch(er){postMessage({id:m.id,bad:String(er)});}}
// the planet with this number of the running (or coming) journey, ordered once
function pwRoom(n){const key=DW.seed+':'+n+':'+W+'x'+H;if(PWJ&&PWJ.key===key)return PWJ;if(!pwBoot())return null;
  const d0=DC,f=Math.ceil(n/ROOMS_PER_FLOOR),r=n-(f-1)*ROOMS_PER_FLOOR,D=dimOf(n);DC=d0;PWJ=pwSend({key,ds:D.seed},{n,seed:DW.seed,D:[D.seed,D.key,D.f,D.st],lay:JSON.parse(JSON.stringify(roomLayout(f,r,THEMES[planetBiome(n)].key||'cave')))});return PWJ;}
// in a quiet moment of the fight the next planet is ordered
function pwNext(){if(!G||G.state!=='play'||bgTrans||ROOMQ.length||PW===0)return;const n=planetNo(G)+1,J=pwRoom(n);if(J&&J.res)pwRings(dimOf(n));}
function pwRings(D){const P=D.P,L=[P.s0,P.s1,P.a1,P.s2,P.a2,P.gl,P.mid,P.far],k=D.seed+':'+DPR;for(let i=0;i<8;i++)if(TUN.key!==k||!TUN.s[i]){tunRing(D,i,L[i]);return true;}return false;}
// a moving part is a function and cannot be posted: it is made again here, on a canvas of one dot, from the same seed
function pwMoving(p){const D=Object.create(dimNow()),d0=DC,on=ST_ON;D._rs=p.re[1];D._rn=p.re[2];DC=D;ST_ON=null;try{const c=document.createElement('canvas');c.width=c.height=1;p[p.refn]=PDRAW[p.kind](c.getContext('2d'),D,dRng(p.re[0]),p.s)[p.refn];}catch(e){p[p.refn]=null;}finally{DC=d0;ST_ON=on;}}
// what is left to do here when the painting has come: hang it up, build the portals (they move) and put the plants and things in place
function pwHang(J,Q,b0){const m=J.res,L=[()=>{if(m.spi)dimNow()._spi=m.spi;if(m.zz)dimNow()._zz=m.zz;b0.drawImage(m.bmp,0,0,W,H);m.bmp.close();/* the ground colours for the scars came along */SCAR_SMP={key:J.ds+':'+W+':'+b0.canvas.width+':'+b0.canvas.height,...m.scar};},()=>{const r=REC;REC=[];try{for(const f of Q.por)f();}finally{REC=r;}}];
  if(m.props)for(let i=0;i<m.props.length;i+=3)L.push(()=>{for(let j=i;j<Math.min(i+3,m.props.length);j++){const p=m.props[j],cp=s=>{const c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);s.close();return c;};p.spr=cp(m.sprs[j]);p.seat=cp(m.seats[j]);if(p.refn)pwMoving(p);WPROP.list.push(p);}});
  else L.push(...Q.props);if(PWJ===J)PWJ=null;return L;}
// true: the room is still next door and there is time to wait for it
function pwWait(all){const w=ROOMQ.wait;if(!w)return false;if(w.J.res){ROOMQ=w.hang();return false;}if(w.J.res===undefined&&!all&&bgTrans&&bgTrans.t<roomBy()-0.3)return true;ROOMQ.wait=null;return false;}
// the painting is done and the player still reads the menu: the rings of the first tunnel and the rubbish floating in it are made too, one a frame
function pwWarm(){if(pwRings(dimOf(1)))return;const i=AHEAD.w;if(i<JKINDS.length){junkSprite(JKINDS[i],0,4);AHEAD.w++;}}
