/* ================= PATRONLAR =================
   The eight rulers. Nothing here is shared the way the ordinary monsters share a body: every ruler has a build, joints, a way in,
   a blow, a power and an end of its own.
     MS_RULER[id] = {foot, land, draw(c,K), pose(c,K)}
   Heavy parts are painted once and kept as pictures (rkP); only the joints, the soft outlines, the eyes and the fire move each frame.
   K: T time · A gait numbers · ant wind-up 0..1 · atk strike 0..1 or -1 · roar 0..1 · hurt 0..1 · rage 0..1 (lost phases)
      born 0..1 the way in · pow -1 or 0..1 its power · die -1 or 0..1 its end · side the arm that throws · rec kick after each shot · mo mouth 0..1 */
const rkHit=a=>a<0.12?a/0.12:Math.exp(-(a-0.12)*4);
// where he has been hurt: a bruise, and either a plaster over it or a few stitches that somebody did without looking
function rkCrack(c,L,col){let x=0,y=0;for(const p of L){x+=p[0]/L.length;y+=p[1]/L.length;}const A=L[0],B=L[L.length-1],a=Math.atan2(B[1]-A[1],B[0]-A[0]),l=Math.hypot(B[0]-A[0],B[1]-A[1]),z=Math.max(0.62,Math.min(1.15,l/8.6));c.save();c.fillStyle='rgba(96,16,96,0.26)';c.beginPath();c.ellipse(x,y,3.9*z,2.5*z,a,0,TAU);c.fill();
  if(Math.round(Math.abs(A[0]*3+A[1]))%2===0){kPlaster(c,x,y,a,z*0.95);if(z>0.9)kPlaster(c,x,y,a+1.45,z*0.8);}
  else{c.translate(x,y);c.rotate(a);const w=3.8*z,Q=()=>{c.beginPath();c.moveTo(-w,0.5*z);c.quadraticCurveTo(0,-1.5*z,w,0.4*z);};c.lineCap='round';Q();c.lineWidth=1.5*z;c.strokeStyle='#5a1236';c.stroke();Q();c.lineWidth=0.6*z;c.strokeStyle='#ff7a9a';c.stroke();for(let i=-1;i<=1;i++){const X=i*2.5*z,Y=(-0.45+0.4*i*i)*z,q=1.05*z;for(const [lw,k] of [[1.3,MS_INK],[0.68,'#ffe9b0']]){c.lineWidth=lw*z;c.strokeStyle=k;c.beginPath();c.moveTo(X-q,Y-q);c.lineTo(X+q,Y+q);c.moveTo(X+q,Y-q);c.lineTo(X-q,Y+q);c.stroke();}}}
  c.restore();}
const RK={k:0,id:'',M:new Map(),one:false,built:0},RK_STOP={stop:1};
const rkC=(x,a=0,b=1)=>x<a?a:x>b?b:x,rkL=(a,b,u)=>a+(b-a)*u,rkU=(x,a,b)=>rkC((x-a)/(b-a)),rkSm=u=>u*u*(3-2*u),rkSin=Math.sin,rkCos=Math.cos;
const rkIn=u=>u*u,rkOut=u=>1-(1-u)*(1-u),rkBack=u=>1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2);
function rkP(c,n,x,y,x2,y2,f){let q=RK.M.get(n);
  if(!q){if(RK.one&&RK.built)throw RK_STOP;RK.built++;const k=RK.k,v=document.createElement('canvas');v.width=Math.ceil((x2-x)*k);v.height=Math.ceil((y2-y)*k);const b=v.getContext('2d');b.scale(k,k);b.translate(-x,-y);b.lineCap=b.lineJoin='round';f(b);q=[v,v.width/k,v.height/k];RK.M.set(n,q);}
  c.drawImage(q[0],x,y,q[1],q[2]);}
// a living outline: one fill, light from the upper left, dark falling to the lower right, a cool rim
function rkVol(c,build,col,b,o={}){const [x0,y0,x1,y1]=b,w=x1-x0,h=y1-y0,s=Math.max(w,h),lw=o.lw||1.1;
  c.save();c.translate(lw*0.35,lw*0.5);build();c.lineWidth=lw;c.strokeStyle=c.fillStyle=MS_INK;c.stroke();c.fill();c.restore();
  build();c.fillStyle=col;c.fill();c.save();build();c.clip();
  let g=c.createRadialGradient(x0+w*0.32,y0+h*0.24,0,x0+w*0.42,y0+h*0.42,s*0.8);g.addColorStop(0,msRgba(msL(col,0.55),0.85));g.addColorStop(0.32,msRgba(msL(col,0.3),0.4));g.addColorStop(0.58,msRgba(col,0));g.addColorStop(1,msRgba(msSh(col),0.95));c.fillStyle=g;c.fillRect(x0-4,y0-4,w+8,h+8);
  if(o.inner)o.inner();
  if(!o.noRim){c.save();c.translate(-s*0.03,-s*0.036);build();c.rect(x0-s,y0-s,s*3,s*3);c.globalAlpha=0.55;c.fillStyle=o.rim||msRim(col);c.fill('evenodd');c.restore();}
  c.restore();build();c.lineWidth=lw*0.85;c.strokeStyle=MS_INK;c.stroke();}
const rkSh=(c,L,col,lw,o)=>rkVol(c,()=>kP(c,L),col,msBoxB(L),Object.assign({lw},o));
const rkQ=(p,q,r,n=8)=>{const L=[];for(let i=0;i<=n;i++)L.push(msQ(p,q,r,i/n));return L;};
// a limb that gets thinner: P is its middle line
function rkTap(c,P,w0,w1,col,o={}){const n=P.length-1,R=[],Q=[],N=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,u=i/n,w=(o.f?o.f(u):1)*rkL(w0,w1,u)/2;N.push([nx,ny,w]);R.push([P[i][0]+nx*w,P[i][1]+ny*w]);Q.push([P[i][0]-nx*w,P[i][1]-ny*w]);}
  const path=()=>{c.beginPath();c.moveTo(R[0][0],R[0][1]);for(let i=1;i<n;i++)c.quadraticCurveTo(R[i][0],R[i][1],(R[i][0]+R[i+1][0])/2,(R[i][1]+R[i+1][1])/2);c.lineTo(R[n][0],R[n][1]);const e=P[n],a=Math.atan2(R[n][1]-e[1],R[n][0]-e[0]);c.arc(e[0],e[1],N[n][2],a,a-Math.PI,true);for(let i=n-1;i>0;i--)c.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i-1][0])/2,(Q[i][1]+Q[i-1][1])/2);c.lineTo(Q[0][0],Q[0][1]);c.closePath();};
  const lw=o.lw||1.1;path();c.lineWidth=lw*2;c.strokeStyle=MS_INK;c.lineJoin='round';c.stroke();c.fillStyle=msSh(col);c.fill();c.save();path();c.clip();
  const run=(k,q,cl)=>{c.beginPath();for(let i=0;i<n;i++){const x=P[i][0]+k*N[i][2]*-0.6,y=P[i][1]+k*N[i][2]*-0.8,x2=P[i+1][0]+k*N[i+1][2]*-0.6,y2=P[i+1][1]+k*N[i+1][2]*-0.8;const d=(q*N[i][2]);if(!i)c.moveTo(x,y);c.lineTo(x2,y2);if(d<0)break;}c.lineWidth=q*w0*0.8;c.strokeStyle=cl;c.stroke();};
  run(0.3,0.9,col);run(0.62,0.26,msL(col,0.32));if(o.inner)o.inner(P,N);c.restore();return N;}
// two bones between a shoulder and a hand: where the elbow is
function rkElb(x0,y0,x1,y1,a,b,s){let dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1;const m=a+b-0.2;if(d>m){dx*=m/d;dy*=m/d;d=m;}const k=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-k*k));return [x0+dx/d*k-dy/d*h*s,y0+dy/d*k+dx/d*h*s,x0+dx,y0+dy];}
const rkAt=(c,x,y,a,f,sx=1,sy)=>{c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!==1||sy!=null)c.scale(sx,sy??sx);f();c.restore();};
// a picture laid along a bone from one joint to the next
const rkBone=(c,x0,y0,x1,y1,f,s=1)=>rkAt(c,x0,y0,Math.atan2(y1-y0,x1-x0)-Math.PI/2,f,s,1);
// a soft round of breath, smoke or spores: no edge to it
const rkPuff=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,msRgba(col,0.8*a));g.addColorStop(0.55,msRgba(col,0.42*a));g.addColorStop(1,msRgba(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);};
// where a limb grows out of a body: the line between them is gone, the skin runs on
const rkWeld=(c,x,y,rx,ry,a,col,k=0.6)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(k,col);g.addColorStop(1,msRgba(col,0));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();};
const rkGlow=(c,x,y,r,col,a)=>msFlareB(c,x,y,r,col,a);
// an eye with weight: socket, wet white, iris, an angry lid that comes down with the wind-up
function rkEye(c,x,y,r,K,o={}){const s=o.side??(x<0?-1:1),ang=o.ang??0.32;
  if(K.dead){c.save();c.beginPath();c.arc(x,y,r*1.05,0,TAU);c.fillStyle=msMix(o.lid||'#5a2a4a','#14031f',0.45);c.fill();c.strokeStyle=o.i||'#ffe07a';c.lineCap='round';for(const [w,cl] of [[r*0.5,MS_INK],[r*0.22,'#fff2d8']]){c.lineWidth=w;c.strokeStyle=cl;const k=r*0.58;c.beginPath();c.moveTo(x-k,y-k);c.lineTo(x+k,y+k);c.moveTo(x+k,y-k);c.lineTo(x-k,y+k);c.stroke();}c.restore();return;}
  const op=K.blink||K.shut?0.04:rkC((o.op??0.8)-0.28*K.ant+0.3*K.roar+(K.atk>=0?0.25*(1-K.atk):0),0.04,1.1),lx=(K.lx||0)*r*0.34,ly=(K.ly||0)*r*0.26;
  c.save();c.translate(x,y);c.fillStyle=MS_INK;c.beginPath();c.ellipse(r*0.06,r*0.1,r*1.2,r*1.18,0,0,TAU);c.fill();c.beginPath();c.arc(0,0,r,0,TAU);c.save();c.clip();
  let g=c.createRadialGradient(-r*0.3,-r*0.2,0,0,0,r*1.05);g.addColorStop(0,msL(o.w||'#fff6dc',0.4));g.addColorStop(0.65,o.w||'#fff6dc');g.addColorStop(1,msMix(o.w||'#fff6dc','#a02848',0.5));c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);
  if(!o.nov){c.strokeStyle='rgba(200,20,50,0.6)';c.lineWidth=r*0.055;c.beginPath();for(let k=0;k<5;k++){const a=k*1.3+x,q=r*0.98;c.moveTo(rkCos(a)*q,rkSin(a)*q);c.quadraticCurveTo(rkCos(a+0.3)*r*0.8,rkSin(a+0.3)*r*0.8,rkCos(a+0.1)*r*0.6,rkSin(a+0.1)*r*0.6);}c.stroke();}
  const ir=r*(o.ir||0.56);g=c.createRadialGradient(lx,ly+ir*0.3,0,lx,ly,ir);g.addColorStop(0,msL(o.i,0.55));g.addColorStop(0.6,o.i);g.addColorStop(1,msD(o.i,0.6));c.fillStyle=g;c.beginPath();c.arc(lx,ly,ir,0,TAU);c.fill();
  if(o.spiral){c.strokeStyle=MS_INK;c.lineWidth=r*0.12;c.beginPath();for(let a=0;a<12;a+=0.4){const q=ir*a/12,b=a+K.T*o.spiral*-2.6;a?c.lineTo(lx+rkCos(b)*q,ly+rkSin(b)*q):c.moveTo(lx,ly);}c.stroke();}
  else{c.fillStyle='#12020e';c.beginPath();const p=1-0.35*K.ant+0.3*K.roar;c.ellipse(lx,ly,ir*(o.slit?0.2:0.46)*p,ir*(o.slit?0.86:0.46)*(o.slit?1:p),o.hz?Math.PI/2:0,0,TAU);c.fill();}
  c.fillStyle='rgba(255,255,255,0.95)';c.beginPath();c.ellipse(lx-ir*0.36,ly-ir*0.42,ir*0.26,ir*0.19,-0.6,0,TAU);c.fill();
  c.fillStyle='rgba(20,2,30,0.4)';c.beginPath();c.ellipse(0,-r*0.72,r*1.2,r*0.5,0,0,TAU);c.fill();
  if(!o.nolid){const lid=o.lid||'#5a2a6a';c.rotate(s*-ang);const yu=-r*1.05+r*1.75*(1-op),yl=r*1.05-r*0.8*(1-op)-(o.low||0)*r;for(const [cl,y0,h] of [[lid,-r*2,yu+r*2],[msSh(lid),yl,r*2]]){c.fillStyle=cl;c.fillRect(-r*1.6,y0,r*3.2,h);}c.fillStyle=msHi(lid);c.fillRect(-r*1.6,yu-r*0.34,r*3.2,r*0.1);c.lineWidth=r*0.17;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(-r*1.6,yu);c.lineTo(r*1.6,yu);c.moveTo(-r*1.6,yl);c.lineTo(r*1.6,yl);c.stroke();}
  c.restore();c.lineWidth=r*0.17;c.strokeStyle=MS_INK;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.restore();}
// fire that licks: a cheap three-colour flame
function rkFire(c,x,y,w,h,T,ph,cols){msTongueFlame(c,x,y,w,h,T,ph,cols);}
const rkBones=(c,x0,y0,x1,y1,t,col='#efe4c8')=>msBoneB(c,x0,y0,x1,y1,t,col);
// a skull with some thought in it, r about its half width
function rkSkull(c,r,o={}){const b=o.col||'#efe4c8';
  kS(c,kM([[0,-r*1.2],[r*0.75,-r*1.18],[r*1.12,-r*0.5],[r*1.02,r*0.18],[r*0.66,r*0.42],[r*0.6,r*0.95],[0,r*1.02]]),b,o.lw||1.3,{sd:0.13,inner:()=>{
    c.strokeStyle='rgba(120,80,60,0.5)';c.lineWidth=r*0.035;c.beginPath();c.moveTo(-r*0.05,-r*1.2);c.quadraticCurveTo(r*0.2,-r*0.95,-r*0.02,-r*0.7);c.stroke();
    for(let i=0;i<16;i++)kC(c,(msSrand(i*3.1)*2-1)*r,-r+msSrand(i*7)*r*1.5,r*0.03+msSrand(i)*r*0.05,'rgba(140,100,60,0.35)');
    kH(c,()=>{c.fillStyle='rgba(90,50,80,0.45)';c.beginPath();c.ellipse(r*0.62,r*0.46,r*0.24,r*0.4,0.3,0,TAU);c.fill();});}});
  kH(c,()=>{msShape(c,()=>{c.beginPath();c.moveTo(r*0.14,-r*0.08);c.quadraticCurveTo(r*0.2,-r*0.5,r*0.6,-r*0.52);c.quadraticCurveTo(r*0.98,-r*0.4,r*0.84,0);c.quadraticCurveTo(r*0.6,r*0.32,r*0.28,r*0.2);c.quadraticCurveTo(r*0.12,r*0.1,r*0.14,-r*0.08);c.closePath();},'#1a0616',[r*0.1,-r*0.5,r*0.9,r*0.3],{lw:1,flat:1});kL(c,[[r*0.1,-r*0.3],[r*0.45,-r*0.68],[r*1.0,-r*0.5]],r*0.12,msHi(b));kL(c,[[r*0.08,-r*0.2],[r*0.45,-r*0.58],[r*0.98,-r*0.4]],r*0.06,MS_INK);});
  c.fillStyle='#1a0616';kP(c,[[0,r*0.18,1],[r*0.2,r*0.5],[r*0.06,r*0.46],[0,r*0.4,1],[-r*0.06,r*0.46],[-r*0.2,r*0.5]]);c.fill();
  for(let k=-3;k<=3;k++)if(!(o.miss===k))msTooth(c,k*r*0.165,r*0.86,0,r*0.17,r*0.34*(k%2?0.9:1.05),{square:1,dirty:1,lw:0.4});}

/* ---------- drawing one ruler, any state ---------- */
const MS_RULER={};
// when each of them touches the ground, and how much it gives
const KDIE={shroomKing:[[0.34,0.1],[0.62,0.07]],lich:[[0.6,0.08],[0.74,0.05]],kraken:[[0.34,0.22],[0.55,0.08]],yeti:[[0.34,0.08],[0.62,0.05]],tome:[[0.34,0.08],[0.8,0.12]],demon:[[0.45,0.1],[0.62,0.05]],voidEye:[[0.36,0.26],[0.58,0.12]],cakeQueen:[[0.36,0.2],[0.56,0.1]],drMolar:[[0.45,0.1],[0.72,0.08]],puppet:[[0.38,0.1],[0.6,0.08]],widow:[[0.36,0.16],[0.54,0.08]],piggy:[[0.36,0.08]],scrapKing:[[0.34,0.06],[0.75,0.07]]};
function msRuler(c,S,st,A,e,lx,ly,blink,col,base){const R=MS_RULER[S.G.id],T=A.T;
  if(RK.id!==S.G.id){RK.id=S.G.id;RK.M.clear();RK.k=0;}{const m=c.getTransform(),k=Math.hypot(m.a,m.b)||1;if(!RK.k||(!(st.die>=0)&&(k>RK.k*1.15||k<RK.k*0.55))){RK.k=Math.min(16,k*1.05);RK.M.clear();}}
  if(e){e._gy=R.foot;if(e.phases&&e.boss)e._rage=e.phase/Math.max(1,e.phases.length-1);
    if(e.windup>0||e.barrage>0){if(!e._w2){e._w2=1;e._side=-(e._side||1);}}else e._w2=0;
    if(e._shot!=null&&e._shot!==e._s0){e._s0=e._shot;e._sT=T;}}
  const E=e||{},dead=st.die>=0,king=dead&&(!st.dk||st.dk==='king'||st.dk==='purify');
  const rec=E._sT!=null&&T-E._sT<0.6&&T>=E._sT?Math.exp(-(T-E._sT)*7):0;
  const K={c,S,T,A,e:E,lx,ly,blink:blink&&!dead,ant:dead?0:Math.max(st.atk>=0&&st.atk<0.12&&!(E.barrage>0)?1-st.atk/0.12:rkSm(rkC(st.ant)),E.barrage>0?0.55:0),atk:dead?-1:st.atk,roar:dead?0:rkC((st.roar||0)/0.8),rage:E._rage||0,hurt:st.hurt>=0?Math.exp(-st.hurt*5)*st.hs:0,shut:st.hurt>=0&&st.hurt<0.22&&!dead&&st.hs>0.6,
    born:E.spawn>0&&E.boss?rkC(1-E.spawn/2.1):1,pow:E.pow&&!dead?rkC(E.pow.t/E.pow.d):-1,die:king?rkC(st.die):-1,dead,side:E._side||1,rec,si:E._shot||0,bar:E.barrage>0?1:0,hot:E._hot,mo:rkC((A.open-0.74)/1.1)};
  if(K.pow>=0)K.ant=0;if(K.roar>0)K.mo=Math.max(K.mo,Math.sin(K.roar*Math.PI)**0.5);if(dead)K.mo=0.55;
  c.save();c.lineJoin='round';c.lineCap='round';if(K.die>0.86&&st.dk!=='king')c.globalAlpha*=1-(K.die-0.86)/0.14;
  const fy=R.foot;c.translate(A.x*(dead?0:1),dead?0:A.y);if(!R.own){c.translate(0,fy);if(!dead)c.rotate(A.rot*0.7);if(A.kx)c.transform(1,0,-A.kx*0.6,1,0,0);c.scale(1+(A.sx-1)*0.8,1+(A.sy-1)*0.8);c.translate(0,-fy);}
  // hit: a sharp shiver
  if(K.hurt>0.05)c.translate(rkSin(T*85)*1.3*K.hurt,0);
  if(K.die>0){kingFloor(c,S.G.id,K.die,fy);const F=KDIE[S.G.id];if(F){let a=0;for(const [at,q] of F)if(K.die>at){const t=(K.die-at)*2.47;a+=q*Math.exp(-t*7)*Math.cos(t*24);}c.translate(0,fy);c.scale(1+a*0.8,1-a);c.translate(0,-fy);}}
  if(K.die>0){const id=S.G.id,Q=kaPose(id,K.die);kaDust(c,id,K.die,fy);c.save();if(Q){c.translate(0,fy+Q[0]);c.scale(1+Q[1]*0.8,1-Q[1]);c.translate(0,-18);c.rotate(Q[2]);c.translate(0,18-fy);}R.draw(c,K);c.restore();if(K.die>0.36)kingFront(c,id,K.die,fy);kaThrow(c,id,K.die,fy);kaLate(c,id,K.die,fy);}else R.draw(c,K);
  // the flash of a hit lies over the whole of it. only on its own sheet, never over the room
  if(!base&&c.canvas!==cv){c.globalCompositeOperation='source-atop';c.globalAlpha=e&&e.flash>0?0.2:0.42;c.fillStyle=col;c.fillRect(-110,-110,220,220);}
  c.restore();}

/* =============== 1. the king of slop: a heap that eats kings, and wears what is left of them =============== */
const slIt=(b,n)=>{
        if(n==='iS')rkSkull(b,4,{miss:1});
        else if(n==='iB'){kS(b,[[-3,-5,1],[1.4,-5,1],[1.6,0.5],[5.4,1.6],[5.4,4.2,1],[-3,4.2,1]],'#8a4a2a',1);kL(b,[[-3,3],[5.4,3]],1,'#3a1a1a');for(let k=0;k<3;k++)kL(b,[[-0.6,-3.6+k*1.6],[1.6,-3.2+k*1.6]],0.5,'#f4e4c0');}
        else if(n==='iH'){kS(b,[[0,-6],[2.8,1.4],[-2.8,1.4]],'#4a4ac8',1);kS(b,[[-5.4,1.8],[0,0.6],[5.4,1.8],[0,3.6]],'#3a3aa8',1);kC(b,0.2,-1.6,0.7,'#ffd84a');}
        else if(n==='iD'){kS(b,[[-5,0],[-2.6,-1],[-0.4,-1],[0,-4.6],[3.6,-4.4],[4,-1],[4.6,2.6],[0,4],[-4,3]],'#ffd23a',1);kS(b,[[3.4,-3,1],[6,-2.2],[3.6,-1.4,1]],'#ff7a2a',0.7);kC(b,2.2,-3,0.55,MS_INK);}
        else{msBoneB(b,-4.6,0,3,0,1,'#f2e8d0');for(let k=-3;k<3;k++)kL(b,[[k*1.1,-2.2],[k*1.1+0.5,0],[k*1.1,2.2]],0.6,'#f2e8d0');kS(b,[[2.6,-2,1],[6,0],[2.6,2,1]],'#f2e8d0',0.8);}},
  slDen=(b,dn)=>{b.save();if(dn)b.scale(1,-1);kS(b,[[-8.6,-3.4],[0,-3.8],[8.6,-3.4],[8,0.4],[0,1.2],[-8,0.4]],'#ff7a9a',0.9);for(let k=-4;k<=4;k++)if(!(dn&&k===2)&&!(!dn&&k===-3))msTooth(b,k*1.75,0.4,0,1.75,3.4-Math.abs(k)*0.16,{square:1,dirty:k===1,lw:0.45});if(!dn){b.fillStyle='#ffc83a';b.fillRect(-0.7,0.9,1.5,2.5);}b.restore();},
  slCrown=b=>{msRegal(b,13,0,{w:0.72,h:10,gems:['#ff3f8a','#38e0d0','#ff3f8a']});kL(b,[[-8,-0.6],[-6.8,-3.4],[-7.6,-5]],0.5,'#8a5a10');kL(b,[[5,1.6],[4.2,-1.4],[5.4,-3]],0.5,'#8a5a10');for(const [x,l] of [[-7,3],[-2.6,1.6],[3,3.6],[7.4,2]])kDrip(b,x,1,l*0.7,1.3,'#8ae83a');kS(b,[[-9.6,1.6],[-5,0.4],[0,1.8],[5,0.6],[9.6,1.6],[8,3.6],[0,4.4],[-8,3.6]],'#7ade34',0.8);};
// the end of the slop: it falls out of its shape, bounces around the floor like the pudding it always was, and sets. the crown needs longer to get the message
const SL_AT=0.1,SL_HOP=[[0.34,0.18,17],[0.52,0.12,8],[0.64,0.08,3]];
function slBounce(die){// y above the floor, squash
  if(die<0.34){const v=(die-SL_AT)/(0.34-SL_AT);return [-9*Math.sin(v*Math.PI),-0.3*rkSm(v)+0.2*(1-v)*Math.cos(v*9),0];}
  let y=0,a=0;for(const [at,d,h] of SL_HOP){if(die<at)break;const w=d*0.26,v=(die-at-w)/(d-w),A=h/17;if(v<0){a=0.52*(0.45+0.55*A)*Math.sin((die-at)/w*Math.PI);y=0;}else if(v<1){y=-4*h*v*(1-v);a=-0.2*A*Math.abs(1-2*v);}else{const t=(die-at-d)*2.47;y=0;a=0.17*Math.exp(-t*4.2)*Math.sin(t*21+0.4);}}
  return [y,a,1];}
function slimeMould(c,K){const {T,die}=K,G='#6fd62e',D='#2c7d2a',[y0,a]=slBounce(die),set=rkSm(rkU(die,0.3,0.72)),w=rkL(27,33,set)*(1+a*0.62),h=rkL(27,21,set)*(1-a),air=die<0.34?1:Math.min(1,-y0/6),F=18.6+y0,q=(x,y)=>[x*w,F-y*h],wb=i=>0.012*rkSin(T*3+i*1.9)*(1-set*0.7);
  // what it throws off each time it lands
  for(const [at,d,hh] of SL_HOP)for(let i=0;i<9;i++){const t=(die-at)*2.47;if(t<0||t>0.62)continue;const s=i%2?1:-1,vx=s*(26+34*msSrand(i+at*50)),vy=-(24+hh*3.2*msSrand(i*3+at*9)),x=s*24+vx*t,y=17+vy*t+190*t*t*0.5,r=(0.8+1.5*msSrand(i*7))*(0.5+hh/30);if(y<19.5){c.fillStyle=MS_INK;c.beginPath();c.ellipse(x,y,r+0.7,r*1.25+0.7,-s*0.4,0,TAU);c.fill();c.fillStyle='#8ae83a';c.beginPath();c.ellipse(x,y,r,r*1.25,-s*0.4,0,TAU);c.fill();kC(c,x-r*0.3,y-r*0.4,r*0.3,'#fff');}}
  // strings between it and the floor when it leaves
  if(air>0&&die>0.34)for(const x of [-0.62,-0.2,0.3,0.7]){const k=Math.max(0,1-air*0.75);if(k<=0.3)continue;const x0=x*w,yb=F-1;c.beginPath();c.moveTo(x0-3.4,yb-2);c.quadraticCurveTo(x0-1.3*k,(yb+19)/2,x*30-3.6,19.4);c.lineTo(x*30+3.6,19.4);c.quadraticCurveTo(x0+1.3*k,(yb+19)/2,x0+3.4,yb-2);c.closePath();c.lineWidth=2;c.strokeStyle=MS_INK;c.stroke();c.fillStyle='#62c82a';c.fill();}
  // in the air a pudding. on the floor it gives up its edges: the sides run out into the puddle and there is no underside any more
  const foot=1+0.1*set-0.34*air,m=rkSm(rkU(die,0.34,0.6))*(1-air),SP=[[0,-3.6],[10,-3.2],[18.4,0.4],[23.8,6.2],[28,11.6],[35.4,15.4],[43,19],[36.6,22.8],[23,24],[13,26.6],[1,24.8],[-11,26.8],[-22.6,24],[-35.4,23.6],[-43.4,19.2],[-36,15],[-28.2,11.4],[-24,5.8],[-17.6,0],[-9,-3]],
    L=[q(0,1+wb(1)),q(0.3,0.965),q(0.57,0.83+wb(2)),q(0.75,0.6),q(0.86+wb(3),0.34),q(0.97*foot,0.14),q(1.06*foot,0.03),q(0.93*foot,-0.05),q(0.6*foot,-0.01-0.08*air),q(0.3,-0.07-0.05*air),q(0,-0.02-0.1*air),q(-0.34,-0.08-0.05*air),q(-0.64*foot,-0.01-0.08*air),q(-0.95*foot,-0.05),q(-1.07*foot,0.04),q(-0.96*foot,0.16),q(-0.85+wb(4),0.36),q(-0.75,0.62),q(-0.55,0.84+wb(5)),q(-0.28,0.97)].map((p,i)=>{const [X,Y]=SP[i],t=q(X/33,(18.6-Y)/22);return [rkL(p[0],Y>18?X*(1+a*0.2):t[0],m),rkL(p[1],Y>18?Y:t[1],m)];});
  // the crown was thrown off by the first knock, and comes down when the rest has nearly settled. then it sinks in to the brim
  const [cx,cy]=q(0.36,0.98),u=rkU(die,SL_AT,0.56),fl=Math.sin(u*Math.PI)*34,k=die>0.56?0.2*Math.exp(-(die-0.56)*22)*Math.cos((die-0.56)*70):0,X=rkL(1.4,cx,u),Y=u<1?rkL(F-h-4,cy,u*u)-fl:cy+1.8*rkSm(rkU(die,0.56,0.7)),crown=()=>rkAt(c,X,Y,u<1?-0.13+u*(TAU+0.45):0.32+k,()=>rkP(c,'crown',-13,-16,13,5,slCrown),0.94);if(u>=1)crown();
  rkVol(c,()=>kP(c,L),G,[-w*1.1-6*m,F-h,w*1.1+6*m,F+2+6*m],{lw:1.5,rim:'#eaffb0',inner:()=>{let g=c.createLinearGradient(0,F-h,0,F);g.addColorStop(0,'rgba(30,110,40,0)');g.addColorStop(1,'rgba(16,70,50,'+0.8*(1-0.75*m)+')');c.fillStyle=g;c.fillRect(-w*1.4,F-h-2,w*2.8,h+12);
    if(m>0){// where the heap stands in its own puddle
      c.save();c.globalAlpha*=m;c.translate(0,17.4);c.scale(1,0.2);const g2=c.createRadialGradient(0,0,14,0,0,33);g2.addColorStop(0,'rgba(14,74,40,0.85)');g2.addColorStop(0.72,'rgba(14,74,40,0.5)');g2.addColorStop(1,'rgba(14,74,40,0)');c.fillStyle=g2;c.fillRect(-36,-36,72,72);c.restore();
      c.save();c.globalAlpha*=m;c.lineCap='round';c.lineWidth=0.9;c.strokeStyle='rgba(236,255,176,0.8)';c.beginPath();c.moveTo(-38.6,19.4);c.quadraticCurveTo(-35,21.8,-29,21.8);c.moveTo(-26,22);c.lineTo(-22,22);c.moveTo(14,24.4);c.quadraticCurveTo(20,22.8,27,22.2);c.moveTo(38.8,19);c.quadraticCurveTo(37,20.8,33,21.4);c.moveTo(-9,24.8);c.quadraticCurveTo(-4,24.4,0,23);c.stroke();c.restore();}
    c.globalAlpha*=0.8;for(const [n,x,y,an,k] of [['iH',0.64,0.3,0.7,0.85],['iS',-0.66,0.28,-0.5,0.8],['iF',0.02,0.1,0.1,0.75]]){const [X,Y]=q(x,y);rkAt(c,X,Y,an+a*0.4,()=>rkP(c,n,-7,-7,7,7,b=>slIt(b,n)),k);}c.globalAlpha/=0.8;
    g=c.createLinearGradient(0,F-h,0,F);g.addColorStop(0,'rgba(160,250,80,0.1)');g.addColorStop(1,'rgba(90,200,50,0.42)');c.fillStyle=g;c.fillRect(-w*1.4,F-h-2,w*2.8,h+12);
    for(let i=0;i<11;i++){const [X,Y]=q((msSrand(i*3+2)*2-1)*0.8,0.12+0.7*msSrand(i*7)),r=0.5+1.1*msSrand(i);c.lineWidth=0.35;c.strokeStyle='rgba(235,255,190,0.8)';c.beginPath();c.arc(X,Y,r,0,TAU);c.stroke();kC(c,X-r*0.35,Y-r*0.35,r*0.28,'rgba(235,255,190,0.8)');}
    // wrinkles where it has sunk into itself
    c.lineCap='round';c.lineWidth=1;c.strokeStyle='rgba(20,90,40,0.5)';c.beginPath();for(const s of [-1,1])for(const [x1,y1,x2,y2,x3,y3] of [[0.62,0.62,0.7,0.4,0.62,0.2],[0.8,0.36,0.82,0.2,0.94,0.1]]){c.moveTo(...q(s*x1,y1));c.quadraticCurveTo(...q(s*x2,y2),...q(s*x3,y3));}c.stroke();}});
  // light on wet jelly
  c.fillStyle='rgba(255,255,255,0.86)';for(const [x,y,rx,ry,an] of [[-0.44,0.8,4.6,1.2,-0.42],[-0.7,0.52,0.8,1.8,0.35],[0.78,0.2,1.7,0.55,0.75]]){const [X,Y]=q(x,y);c.beginPath();c.ellipse(X,Y,rx,ry,an,0,TAU);c.fill();}
  // drool out of both corners, then the mouth: slack, the dentures no longer agree
  const [mx,my]=q(-0.06,0.3),mw=w*0.36,mh=h*0.2+1.6;c.save();c.beginPath();c.moveTo(mx-mw,my+0.6);c.bezierCurveTo(mx-mw*0.7,my-mh*1.1,mx+mw*0.6,my-mh*0.9,mx+mw,my-1.2);c.bezierCurveTo(mx+mw*1.02,my+mh*0.8,mx+mw*0.4,my+mh*1.25,mx,my+mh*1.05);c.bezierCurveTo(mx-mw*0.5,my+mh*1.2,mx-mw*1.02,my+mh*0.9,mx-mw,my+0.6);c.closePath();c.fillStyle='#0c2a16';c.fill();c.lineWidth=2;c.strokeStyle=MS_INK;c.stroke();c.clip();rkAt(c,mx+0.4,my-mh*0.42,0.05+a*0.2,()=>rkP(c,'dU',-9,-4,9,5,b=>slDen(b,0)),0.98);c.restore();
  // the lower plate has slid out over the lip
  c.save();c.globalAlpha*=0.35;c.fillStyle='#0c3a16';c.beginPath();c.ellipse(mx-3,my+mh+3.6,9.4,1.5,-0.1,0,TAU);c.fill();c.restore();rkAt(c,mx-3.2,my+mh*0.9+1.2-Math.max(0,-a)*3,-0.2-a*0.5,()=>rkP(c,'dL',-9,-5,9,4,b=>slDen(b,1)),0.9);
  c.lineWidth=0.7;c.strokeStyle='rgba(235,255,180,0.8)';c.beginPath();c.moveTo(mx-mw*0.9,my-mh*0.35);c.quadraticCurveTo(mx,my-mh*1.25,mx+mw*0.8,my-mh*0.72);c.stroke();
  // two kinds of eyes, both closed for business
  const [e1,f1]=q(-0.33,0.64),[e2,f2]=q(0.16,0.63);rkEye(c,e1,f1,5.4,K,{w:'#fbf6b8',i:'#e0381a',lid:'#4aa82a',slit:1,op:0.84});rkEye(c,e2,f2,3.9,K,{w:'#fbf6b8',i:'#e0381a',lid:'#4aa82a',slit:1,op:0.72});
  if(u<1)crown();
  // two runs of slop still on their way down
  if(m>0.5){c.save();c.globalAlpha*=(m-0.5)*2;for(const [x,y,l] of [[-21.4,4.4,5.4],[22.4,6.6,4.2],[10.4,-1,3.6]])kDrip(c,x,y,l,1.25,'#a8f05a');
    // what it had swallowed comes out with it, and lies half sunk
    for(const [n,x,y,an,k2] of [['iB',-30.4,20.4,-0.3,0.84],['iF',22,22.4,0.12,0.86],['iS',34,18.4,0.3,0.86],['iD',-18.4,22.6,-0.15,0.7]]){const v=rkBack(rkU(die,0.5,0.66));if(v<=0)continue;c.save();c.beginPath();c.moveTo(x-9,y-12);c.lineTo(x+9,y-12);c.lineTo(x+9,y+1.6);c.quadraticCurveTo(x,y+4.6,x-9,y+1.6);c.closePath();c.clip();rkAt(c,x,y,an,()=>rkP(c,n+'2',-7,-7,7,7,b=>slIt(b,n)),k2*v);c.restore();c.lineWidth=0.8;c.strokeStyle='rgba(226,255,160,0.85)';c.beginPath();c.moveTo(x-5*k2,y+2.6);c.quadraticCurveTo(x,y+4.4,x+5*k2,y+2.6);c.stroke();}c.restore();}}
// the mantle: velvet that has been digested along the hem, ermine that has been somebody's cat. it hangs behind him
function slMantle(c,K,wo){const T=K.T,sw=rkSin(T*1.5)*1.4;for(const s of [-1,1]){rkVol(c,()=>kP(c,[[s*6,-19],[s*17,-15],[s*31+sw*0.5,-3],[s*39+sw,9+wo(30+s,1)],[s*42+sw,18],[s*35+sw,16.4],[s*28+sw*0.6,19.6],[s*19,17],[s*12,19]]),'#b81e4a',[-36,-20,36,20],{lw:1.4,inner:()=>{c.strokeStyle='rgba(70,0,40,0.5)';c.lineWidth=1.3;c.beginPath();for(const x of [17,22,27]){c.moveTo(s*(x-6),-14);c.quadraticCurveTo(s*(x+1),0,s*(x+3)+sw,19);}c.stroke();c.strokeStyle='#ffc83a';c.lineWidth=1.5;c.beginPath();c.moveTo(s*26,-7);c.quadraticCurveTo(s*36,3,s*39+sw,16.500);c.stroke();}});}}
MS_RULER.slimeKing={foot:18,land:0.62,draw(c,K){const {T,A}=K,G='#6fd62e',D='#2c7d2a',j=1+K.hurt*3+(K.bar?0.8:0),wo=(i,q=0.8)=>rkSin(T*2.2+i*1.9)*q*j,die=K.die;
  // the way in: it pours out of the ceiling, and only then remembers its shape
  let sx=1,sy=1,oy=0;if(K.born<1){const u=K.born;if(u<0.62){const v=u/0.62;sx=0.42;sy=1.9;oy=-(1-v*v)*120-10;}else{const v=(u-0.62)/0.38,k=Math.exp(-v*4)*rkCos(v*15);sx=1+0.6*k;sy=1-0.55*k;}}
  if(K.pow>=0){const u=K.pow;if(u<0.24){const v=rkSm(u/0.24);sy=1-0.42*v;sx=1+0.32*v;}else if(u<0.42){sy=1.55;sx=0.72;}else if(u<0.78){sy=1.12;sx=0.95;}else{const v=(u-0.78)/0.22,k=Math.exp(-v*4)*rkCos(v*14);sx=1+0.55*k;sy=1-0.5*k;}}
  if(die>=0){if(die>SL_AT){slimeMould(c,K);return;}const u=rkSm(die/SL_AT);sx=1+0.12*u+0.05*rkSin(die*260);sy=1-0.3*u;}
  c.save();c.translate(0,18+oy);c.scale(sx,sy);c.translate(0,-18);
  rkSh(c,[[-28+wo(1),16.5],[-21,13],[-8,14],[8,13.4],[21,12.8],[29+wo(2),16.8],[22,20.4],[10,19+wo(3,0.5)],[-3,21],[-15,19.2],[-24,20.6]],D,1.4);
  // arms of the same stuff
  const arm=s=>{const on=K.side===s||K.bar&&K.si%3===(s<0?0:1)||K.pow>=0||K.roar>0,up=on?K.ant:0.2*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0,pw=K.pow>=0&&K.pow<0.42?1:0;let hx=27+wo(4+s,1),hy=9+rkSin(T*1.8+s)*1.6;hx=rkL(hx,24,up);hy=rkL(hy,-22,up);hx=rkL(hx,27,hit);hy=rkL(hy,19,hit);if(K.roar>0){hx=rkL(hx,30,K.roar);hy=rkL(hy,-16,K.roar);}if(pw)hy=-16;hy-=K.rec*(K.si%3===(s<0?0:1)?9:0);
    c.save();c.scale(s,1);rkTap(c,rkQ([13,-3],[25,-10+0.4*hy],[hx,hy],9),11,6.4,G,{lw:1.2,f:u=>1+0.14*rkSin(u*9-T*3)});
    rkAt(c,hx,hy,Math.atan2(hy+4,hx-20)*0.5-0.5,()=>rkP(c,'hand',-7,-7,9,12,b=>{for(const [x,y,l,a] of [[-2.6,3,6,0.35],[1,3.6,7,0],[4.4,2.4,6,-0.5]])kIn(b,x,y,a,()=>kS(b,[[-1.7,-2],[-1.9,l*0.5],[-1.5,l],[1.5,l],[1.8,l*0.5],[1.7,-2]],G,1));msBall(b,0.6,0,5.4,4.8,G,0,1.1);kShine(b,-1.4,-2,1.4,0.7,-0.5);kDrip(b,2,3.4,3.4,0.8,'#a6f05a');}));c.restore();};
  slMantle(c,K,wo);arm(-1);arm(1);
  const top=-23-K.ant*2,L=[[0,top],[10+wo(5),-22.8],[17.4+wo(6),-15.6],[16.2+wo(7),-6],[22.4+wo(8),1.6],[20+wo(9),10],[27+wo(15),17],[17,20.4],[6,18.8],[-5,20.8],[-16,19.2],[-27+wo(10),16.6],[-19.6+wo(11),9],[-22+wo(12),-0.4],[-16+wo(13),-7.6],[-17.6+wo(16),-16.4],[-9.6+wo(14),-22.8]];
  rkVol(c,()=>kP(c,L),G,[-25,-24,25,20],{lw:1.5,rim:'#eaffb0',inner:()=>{let g=c.createLinearGradient(0,-10,0,20);g.addColorStop(0,'rgba(30,110,40,0)');g.addColorStop(1,'rgba(16,70,50,0.85)');c.fillStyle=g;c.fillRect(-30,-26,60,50);
      // what it swallowed, still in there
      const it=[['iS',-13.5,10,-0.4],['iB',13,12.4,0.5],['iH',14.6,1.4,0.5],['iD',-12.6,-1.6,0.2],['iF',1,16,1.4]];c.globalAlpha*=0.82;
      it.forEach(([n,x,y,a],i)=>rkAt(c,x+rkSin(T*0.8+i*2)*1.1,y+rkCos(T*0.65+i*1.7)*1.1,a+rkSin(T*0.5+i)*0.25,()=>rkP(c,n,-7,-7,7,7,b=>slIt(b,n))));c.globalAlpha/=0.82;
      g=c.createLinearGradient(0,-24,0,20);g.addColorStop(0,'rgba(150,245,70,0)');g.addColorStop(1,'rgba(90,200,50,0.38)');c.fillStyle=g;c.fillRect(-30,-26,60,50);
      for(let i=0;i<9;i++){const u=(T*(0.12+0.05*msSrand(i))+i*0.137)%1,x=rkSin(i*2.6+u*4)*15,y=18-u*36,r=0.5+1.3*msSrand(i*3)*(0.5+u);c.lineWidth=0.35;c.strokeStyle='rgba(235,255,190,0.85)';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.fillStyle='rgba(235,255,190,0.7)';c.beginPath();c.arc(x-r*0.35,y-r*0.35,r*0.28,0,TAU);c.fill();}
      // folds sagging down the heap
      c.strokeStyle='rgba(20,90,40,0.45)';c.lineWidth=1.1;c.beginPath();for(const s of [-1,1]){c.moveTo(s*16,-6);c.quadraticCurveTo(s*13,3+wo(3),s*17,9);c.moveTo(s*19,9);c.quadraticCurveTo(s*14,13,s*17,18);}c.stroke();}});
  for(const s of [-1,1]){rkWeld(c,s*18.6,-3,3.3,4.2,s*-0.5,msMix(G,D,s>0?0.3:0.06),0.84);kL(c,[[s*15.4,-6.2],[s*17.6,-7.6],[s*20,-7.4]],0.6,msRgba(D,0.5));kL(c,[[s*15.8,0.6],[s*17.4,1.8]],0.6,msRgba(D,0.5));}
  c.fillStyle='rgba(255,255,255,0.85)';for(const [x,y,a,b,r] of [[-10.6,-17.6,3.6,1.3,-0.8],[-15.6,-10.2,0.9,1.9,0.25],[17.4,11,0.6,1.7,-0.2]]){c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill();}
  // dribbles running down it, each at its own pace
  for(let i=0;i<4;i++){const u=(T*0.16+i*0.27)%1,x=[-11,-3.4,8.6,14][i],y=[-13,-19.6,-19,-9][i]+u*17,a=rkSin(u*Math.PI);c.globalAlpha*=a;kDrip(c,x,y-4,4,1.15,'#a8f05a');kC(c,x-0.3,y+0.1,0.32,'#ffffff');c.globalAlpha/=a||1;}
  // the mouth, with somebody's dentures in it
  const mo=Math.max(K.mo,K.rec*0.8*(K.si%3===2?1:0.3),K.pow>=0&&K.pow<0.24?0.1:0),mw=14-mo*1.6,mh=4.4+mo*11,my=1.6;
  const M=[[-mw,my-0.6],[-mw*0.6,my-1.8],[0,my-0.4],[mw*0.6,my-1.8],[mw,my-0.6],[mw*0.86,my+mh*0.8],[0,my+mh*1.15],[-mw*0.86,my+mh*0.8]];
  c.save();kP(c,M);c.fillStyle='#0c2a16';c.fill();c.lineWidth=2.1;c.strokeStyle=MS_INK;c.stroke();c.clip();const tg=c.createRadialGradient(0,my+mh,0,0,my+mh,9);tg.addColorStop(0,'#3a9a3a');tg.addColorStop(1,'rgba(20,60,30,0)');c.fillStyle=tg;c.fillRect(-12,my-3,24,mh+8);
    const ch=die>0.3?Math.abs(rkSin(T*24))*1.6:0,den=(n,dn)=>rkP(c,n,-9,-4,9,5,b=>{b.save();if(dn)b.scale(1,-1);kS(b,[[-8.6,-3.4],[0,-3.8],[8.6,-3.4],[8,0.4],[0,1.2],[-8,0.4]],'#ff7a9a',0.9);for(let k=-4;k<=4;k++)if(!(dn&&k===2)&&!(!dn&&k===-3))msTooth(b,k*1.75,0.4,0,1.75,3.4-Math.abs(k)*0.16,{square:1,dirty:k===1,lw:0.45});if(!dn){b.fillStyle='#ffc83a';b.fillRect(-0.7,0.9,1.5,2.5);}b.restore();});
    rkAt(c,0,my+0.9+ch,0,()=>den('dU',0),1.34);rkAt(c,0,my+mh*0.98-0.2-ch,0,()=>den('dL',1),1.28);
    c.strokeStyle='rgba(168,240,90,0.9)';for(let i=0;i<4;i++){const x=-6.6+i*4.3;c.lineWidth=0.5+0.35*(i%2);c.beginPath();c.moveTo(x,my-1);c.quadraticCurveTo(x+wo(i,1.2),my+mh*0.5,x+1,my+mh);c.stroke();}c.restore();
  kL(c,[[-mw+1,my+mh+1.4],[0,my+mh*1.15+2],[mw-1,my+mh+1.4]],0.7,'rgba(230,255,170,0.7)');
  for(const s of [-1,1])kL(c,[[s*(mw-0.4),my-2.4],[s*(mw+1.8),my-1.2],[s*(mw+1.6),my+1.2]],1,MS_INK);
  rkEye(c,-7+wo(20,0.5),-9.4+wo(21,0.5),5.6,K,{w:'#fbf6b8',i:'#e0381a',lid:'#4aa82a',slit:1,op:0.84});rkEye(c,7.4+wo(22,0.5),-10.6+wo(23,0.5),4,K,{w:'#fbf6b8',i:'#e0381a',lid:'#4aa82a',slit:1,op:0.72});
  // it has lost phases: it boils
  if(K.rage>0)for(let i=0;i<Math.ceil(K.rage*5);i++){const u=(T*0.9+i*0.31)%1,x=[-15,12,-5,17,4][i],y=[-12,-18,-22,-4,-21][i],r=(1+1.5*(i%2))*Math.min(1,u*1.5);if(u<0.8){msBall(c,x,y-u*1.4,r,r,'#c8f25a',0,0.7);}else{c.strokeStyle='#e6ffb0';c.lineWidth=0.6;c.beginPath();for(let k=0;k<5;k++){const a=k/5*TAU,q=r*(1+(u-0.8)*6);c.moveTo(x+rkCos(a)*q*0.7,y+rkSin(a)*q*0.7);c.lineTo(x+rkCos(a)*q,y+rkSin(a)*q);}c.stroke();}}
  c.restore();
  // the crown, a size too small for it
  const cu=0,cy=rkL(18+oy-(39.4+K.ant*2)*sy,13.4+rkSin(T*3)*0.5,cu),lag=(1-sy)*-5;
  rkAt(c,1.4+A.sway*3,cy+lag*(1-cu),-0.13+A.crownTilt*0.6+rkSin(T*1.4)*0.05-cu*0.25,()=>rkP(c,'crown',-13,-16,13,5,slCrown));}};

/* =============== 2. the toadstool that was a house. nobody moved out =============== */
// when it is over the house comes down on the king: the stem folds up like a bellows, the roof sinks to his eyes and stays on
function shHeap(c,K,s,j){const {die}=K,st='#ecdcb4',rt='#a87c56',h=rkL(32,24.4,s)*(1-j),w=rkL(1,1.3,s)*(1+j*0.7),y=v=>19.6-v*h;
  // arms: they have let go, palms up
  for(const q of [-1,1]){c.save();c.scale(q,1);const hx=rkL(22,37+q*1.5,s),hy=rkL(10,18.4,s),ey=rkL(1,9.5,s);rkTap(c,rkQ([11,rkL(0,11,s)],[rkL(21,25,s),ey],[hx,hy],9),7,3.8,rt,{lw:1.1,f:u=>1+0.16*rkSin(u*14),inner:P=>{c.strokeStyle=msSh(rt);c.lineWidth=0.5;c.beginPath();for(let i=1;i<9;i+=2){c.moveTo(P[i][0]-1.4,P[i][1]-1.2);c.lineTo(P[i][0]+1,P[i][1]+1.4);}c.stroke();}});
    rkAt(c,hx,hy,rkL(-0.3,-1.25,s),()=>rkP(c,'handD',-6,-5,7,12,b=>{for(const [x,l,a] of [[-2.6,6.4,0.7],[0,7.6,0.2],[2.6,6.8,-0.3],[4.2,4.6,-1]])kIn(b,x*0.6,1.6,a,()=>rkTap(b,rkQ([0,-1],[1.6,l*0.6],[-0.6,l],6),2.4,0.6,rt,{lw:0.75}));msBall(b,0.2,0.4,3.7,3.4,rt,0,1);kC(b,0.3,0.8,1.8,'rgba(255,210,170,0.35)',1.4);}));c.restore();}
  // roots, splayed
  for(const q of [-1,1])for(const [x,l,w0] of [[8,7,2.4],[13,8,2.6],[18,7,2]])rkTap(c,rkQ([q*x*w*0.72,17.4],[q*(x*w*0.8+l*0.6),17],[q*(x*w*0.8+l),20.6],6),4,w0*0.35,rt,{lw:0.9});
  const L=[[0,y(1)],[8*w,y(1)],[(9.6-0.6*s)*w,y(0.8)],[(10.4+2.2*s)*w,y(0.64)],[(11.4+0.2*s)*w,y(0.48)],[(14+1*s)*w,y(0.3)],[(15.2+0.6*s)*w,y(0.12)],[13.4*w,y(-0.01)],[6*w,y(-0.05)],[0,y(-0.03)]];
  rkVol(c,()=>kP(c,kM(L)),st,[-16*w,y(1),16*w,y(0)],{lw:1.6,rim:'#fffbe6',inner:()=>{// fibres, and the folds they were pressed into
    c.lineWidth=0.5;c.strokeStyle='rgba(150,110,80,0.42)';c.beginPath();for(let i=-8;i<=8;i++){c.moveTo(i*w,y(1));c.quadraticCurveTo(i*w*(1.2+0.5*s),y(0.55),i*1.7*w,y(0));}c.stroke();
    if(s>0)for(const [v,al] of [[0.72,0.7],[0.42,0.55],[0.16,0.45]]){for(const q of [-1,1]){kL(c,[[q*17*w,y(v+0.05)],[q*11*w,y(v-0.06)],[q*7.4*w,y(v-0.03)]],1.5,'rgba(110,66,60,'+al*s+')');kL(c,[[q*17*w,y(v+0.05)+1.1],[q*11.4*w,y(v-0.06)+1.1],[q*8*w,y(v-0.03)+1]],0.6,'rgba(255,250,226,'+0.8*s+')');}}
    const g=c.createLinearGradient(0,y(1),0,y(0));g.addColorStop(0,'rgba(70,20,50,'+0.55*s+')');g.addColorStop(0.45,'rgba(70,20,50,0)');g.addColorStop(1,'rgba(80,40,50,0.35)');c.fillStyle=g;c.fillRect(-17*w,y(1),34*w,h+3);}});
  // the grin has come undone, and the tongue has found the floor
  const my=rkL(9.4,14.2,s),mw=rkL(8.6,9.6,s),mh=rkL(5.4,3.5,s)*(1-j*2);c.save();c.beginPath();c.moveTo(-mw,my-1.8);c.bezierCurveTo(-mw*0.5,my-mh*0.9,mw*0.5,my-mh*0.7,mw,my-2.6);c.bezierCurveTo(mw*1.05,my+mh*0.9,mw*0.4,my+mh*1.1,0,my+mh);c.bezierCurveTo(-mw*0.6,my+mh*1.15,-mw*1.05,my+mh*0.7,-mw,my-1.8);c.closePath();c.fillStyle='#38081c';c.fill();c.lineWidth=2;c.strokeStyle=MS_INK;c.stroke();c.clip();
    rkAt(c,0,my-mh*0.72,0.02,()=>rkP(c,'dtU',-10,-2,10,6,b=>{for(const [x,yy,l,w1] of [[-7.6,-0.6,2.8,1.9],[-5.2,-0.2,3.8,2.1],[-2.6,0,3.2,2],[3.4,0,3,2],[6.4,-0.5,3.8,1.9]])msTooth(b,x,yy,x*0.02,w1,l,{dirty:1,square:w1>1.9,lw:0.5});}));rkAt(c,0,my+mh*0.95,0,()=>rkP(c,'dtL',-10,-5,10,2,b=>{for(const [x,l] of [[-6,2.4],[-3.6,3],[6,2.8]])msTooth(b,x,0,Math.PI,1.8,l,{dirty:1,lw:0.5});}));c.restore();
  {const tl=rkBack(rkU(die,0.36,0.56));if(tl>0.02){const yb=my+mh*0.5,ye=yb+1+6.6*tl;c.beginPath();c.moveTo(-0.6,yb-1);c.bezierCurveTo(-1.6,yb+2,-2.6,ye-1.6,-1.2,ye);c.bezierCurveTo(0.6,ye+1.6,5.6,ye+1.4,6,ye-0.8);c.bezierCurveTo(6.2,ye-2.4,5,yb+2,5,yb-1);c.closePath();const g=c.createLinearGradient(-2,0,7,0);g.addColorStop(0,'#f08ad0');g.addColorStop(1,'#a03a8a');c.fillStyle=g;c.fill();c.lineWidth=1.3;c.strokeStyle=MS_INK;c.stroke();kL(c,[[2.2,yb],[1.8,ye-2.4]],0.7,'#7a2a6a');c.fillStyle='rgba(255,255,255,0.75)';c.beginPath();c.ellipse(-0.1,ye-1.4,0.5,1.1,0.5,0,TAU);c.fill();}}
  kDrip(c,-mw*0.8,my+0.4,3.4,0.8,'#9ae83a');
  rkEye(c,-6.4,rkL(-1.2,7.8,s),4.9,K,{w:'#f4f2c0',i:'#ff8a1a',lid:'#c8a878',op:0.78,ang:0.24});rkEye(c,6.8,rkL(-1.4,8.2,s),4.2,K,{w:'#f4f2c0',i:'#ff8a1a',lid:'#c8a878',op:0.9,ang:0.24});}
MS_RULER.shroomKing={foot:19,land:0.7,draw(c,K){const {T,A}=K,st='#ecdcb4',cap='#d8262e',rt='#a87c56',die=K.die;let grow=1,pump=0;
  if(K.born<1){const u=K.born;grow=u<0.7?rkOut(u/0.7)*1.12:1+0.12*Math.exp(-(u-0.7)*14)*rkCos((u-0.7)*30);
    c.save();for(let i=0;i<9;i++){const a=-Math.PI*(i+0.5)/9,q=rkSin(rkC(u*1.4)*Math.PI)*16;msBall(c,rkCos(a)*(16+q),19+rkSin(a)*q*1.2,1.6,1.3,'#6a4630',i,0.7);}c.restore();}
  pump=K.ant*0.24+K.rec*0.2-(K.atk>=0?rkHit(K.atk)*0.35:0);if(K.pow>=0)pump=K.pow<0.45?0.34*rkSm(K.pow/0.45)+rkSin(T*50)*0.02:-0.42*Math.exp(-(K.pow-0.45)*9);if(K.roar>0)pump=-0.18*K.roar;
  c.save();c.translate(0,19);c.scale(1,grow);c.translate(0,-19);const sg=die>0.34?rkSm(rkU(die,0.34,0.62)):0,sj=die>0.34?0.09*Math.exp(-(die-0.34)*9)*rkSin((die-0.34)*62):0;if(die>0.34)shHeap(c,K,sg,sj);else{
  // roots for feet, pulled out of the ground at every step
  for(const s of [-1,1]){const lf=K.dead?0:A.lift(s);rkAt(c,s*7.6,16.6-lf,-s*lf*0.05,()=>rkP(c,'foot',-9,-7,10,6,b=>{for(const [x,y,w0] of [[8.6,3.2,2.6],[4.6,4.2,2.8],[-0.6,4.4,2.6],[-6.2,3,2.4]])rkTap(b,rkQ([0.4,-2],[x*0.6,0],[x,y],6),5,w0*0.35,rt,{lw:0.9});msBall(b,0,-1.6,4.4,4,rt,0,1);kL(b,[[[-2.4,-2.6],[-1,-0.6],[-2,1.6]],[[1,-3.6],[2,-1],[1.4,1.4]]],0.5,msSh(rt));}),s,1);}
  // arms: old wood
  const arm=s=>{const on=K.side===s||K.roar>0,up=on?K.ant:0,hit=on&&K.atk>=0?rkHit(K.atk):0;let hx=22+rkSin(T*1.5+s)*0.8,hy=10+rkCos(T*1.3+s)*1.2+(K.dead?0:A.armD*s*4);if(K.pow>=0){hx=17;hy=-1;}hx=rkL(hx,25,up);hy=rkL(hy,-9,up);hx=rkL(hx,13,hit);hy=rkL(hy,20,hit);if(K.roar>0){hx=rkL(hx,30,K.roar);hy=rkL(hy,-6,K.roar);}
    c.save();c.scale(s,1);rkTap(c,rkQ([10,0],[21,-3+hy*0.2],[hx,hy],8),7,3.6,rt,{lw:1.1,f:u=>1+0.16*rkSin(u*14),inner:P=>{c.strokeStyle=msSh(rt);c.lineWidth=0.5;c.beginPath();for(let i=1;i<8;i+=2){c.moveTo(P[i][0]-1.6,P[i][1]-1);c.lineTo(P[i][0]+1.2,P[i][1]+1.6);}c.stroke();}});
    rkAt(c,hx,hy,-0.3-0.9*up+0.6*hit,()=>rkP(c,'hand',-6,-5,7,12,b=>{for(const [x,l,a] of [[-2.6,7,0.4],[0,8.6,0.08],[2.6,7.6,-0.22],[4.2,4.6,-0.9]])kIn(b,x*0.6,1.6,a,()=>rkTap(b,[[0,-1],[0.4,l*0.4],[-0.5,l*0.7],[0.2,l]],2.4,0.5,rt,{lw:0.75}));msBall(b,0.2,0.4,3.7,3.4,rt,0,1);kS(b,kM([[0,-3.6],[2.4,-3.4],[2.2,-1.8],[0,-1.4]]),'#e8404a',0.7);kC(b,-0.6,-2.8,0.5,'#fff4e0');}));c.restore();};arm(-1);arm(1);
  // the stem, which is mostly face
  rkP(c,'stem',-18,-14,18,22,b=>{kS(b,kM([[0,-13],[8,-13],[9.4,-7],[11,1],[15.4,9],[14.6,17],[8,19.6],[0,19.8]]),st,1.6,{noise:0.12,sd:0.14,inner:()=>{for(let i=-9;i<=9;i++)kL(b,[[i*0.95,-13],[i*1.1+0.4,0],[i*1.62,12],[i*1.5,20]],0.35+0.3*msSrand(i+20),msRgba(i%3?'#b08a5a':'#7a5a4a',0.42));
      for(const [x,y,r] of [[-9.6,12,2.4],[10.8,8,1.9],[-8,-3,1.2],[8.6,16,1.5],[0,17,1.3]]){kC(b,x,y,r,'rgba(120,70,120,0.4)',r*0.8);kC(b,x,y,r*0.5,'rgba(70,30,80,0.6)');}
      kH(b,()=>{kL(b,[[14.6,8.6],[10,12.6],[6.6,12.8]],0.8,'rgba(120,80,60,0.6)');kL(b,[[14.4,13],[10.6,16],[7,16]],0.7,'rgba(120,80,60,0.5)');});}});});
  rkP(c,'vein',-16,-8,16,14,b=>kH(b,()=>{for(const [L,w] of [[[[11,0],[8.6,1.4],[7.4,4.4],[8.4,8]],2.2],[[[11,-0.6],[8.8,-1.6],[6.8,-5]],1.7],[[[11.4,1.4],[11.2,5],[12.6,9.4]],1.7]]){kL(b,L,w+0.8,msRgba('#5a3420',0.55));kL(b,L,w,rt);kL(b,L.map(p=>[p[0]-0.3,p[1]-0.4]),w*0.3,msHi(rt));}rkWeld(b,11,0.4,4.4,3.8,0,rt,0.55);kL(b,[[8.4,-1.6],[10.6,-0.4],[12.4,-1.6]],0.5,msSh(rt));kL(b,[[8.6,1.8],[10.6,1.2],[12.6,2.2]],0.5,msSh(rt));}));
  // the mouth: a crooked, happy row of pegs
  const mo=Math.max(K.mo,K.pow>0.45?0.9*Math.exp(-(K.pow-0.45)*4):0),mh=2.8+mo*8,M=[[-8.4,3.6],[-4,5],[0,5.2],[4,5],[8.6,3],[7.4,5.4+mh*0.8],[0,6+mh],[-7.2,5.6+mh*0.8]];
  c.save();c.translate(0,1.4);kP(c,M);c.fillStyle='#38081c';c.fill();c.lineWidth=1.9;c.strokeStyle=MS_INK;c.stroke();c.clip();kC(c,0,7.4+mh,5,'#b03a8a',2.6+mo*2);rkP(c,'tU',-9,0,9,11,b=>{for(const [x,y,l,w] of [[-7,3.8,3,1.8],[-5,4.4,4,2],[-2.6,4.8,3.4,1.9],[1.4,5,4.4,2.1],[3.8,4.6,3,1.9],[6.6,3.8,4,1.8]])msTooth(b,x,y,x*0.02,w,l,{dirty:1,square:w>1.9,lw:0.5});});rkAt(c,0,mh-0.6,0,()=>rkP(c,'tL',-9,0,9,11,b=>{for(const [x,y,l,w] of [[-5.8,6.4,2.6,1.8],[-1.2,7.2,3.4,1.9],[1,7.2,2.6,1.8],[5.4,6.4,3.2,1.8]])msTooth(b,x,y,Math.PI,w,l,{dirty:1,lw:0.5});}));c.restore();
  kDrip(c,5.6,5+mh*0.7,2.4+1.6*rkSin(T*1.3),0.8,'#9ae83a');
  rkEye(c,-5.2,-1.2,4.6,K,{w:'#f4f2c0',i:'#ff8a1a',lid:'#c8a878',spiral:1+K.ant*2,op:0.78,ang:0.24});rkEye(c,5.4,-1.4,4,K,{w:'#f4f2c0',i:'#ff8a1a',lid:'#c8a878',spiral:-1-K.ant*2,op:0.9,ang:0.24});
  // the torn veil round its neck
  rkP(c,'veil',-16,-15,16,3,b=>{const L=[[-13.6,-10.6]];for(let k=0;k<=9;k++){const x=-13.6+k*3.02;L.push([x,-7+3.4*rkSin(k/9*Math.PI)*0.4+(k%2?2.6:-0.6),k%2?1:0]);}L.push([13.6,-10.6],[0,-13]);kS(b,L,'#f8ecd0',1.1,{inner:()=>{for(let k=-8;k<=8;k++)kL(b,[[k*1.4,-13],[k*1.62,-3]],0.4,'rgba(150,110,80,0.5)');}});});
  }
  // the cap: gills, the roof, the lit window, the chimney. it breathes when the king does
  c.save();if(die>0.34){c.translate(1.4*sg,-12.4+13.2*sg+sj*16);c.rotate(0.1*sg+sj*0.9);c.scale(1+0.07*sg-sj*0.6,1-0.06*sg+sj);}else{c.translate(rkSin(T*1.3)*0.5,-12.4);c.rotate(rkSin(T*1.3-0.7)*0.035+(K.dead?0:A.sway*0.12-A.rot*0.3));c.scale(1+pump*0.55,1-pump);}
  rkP(c,'gill',-28,-7,28,8,b=>{msShape(b,()=>{b.beginPath();b.ellipse(0,0.4,26,5.6,0,0,TAU);},'#f0c89a',[-26,-5,26,6],{lw:1.5,inner:()=>{for(let k=-22;k<=22;k++){const x=k*1.2;kL(b,[[x*0.32,-2.4],[x*0.8,1],[x*1.02,7]],0.5,'rgba(110,30,50,0.75)');}const g=b.createRadialGradient(0,-2,2,0,-2,18);g.addColorStop(0,'rgba(40,4,30,0.9)');g.addColorStop(1,'rgba(40,4,30,0)');b.fillStyle=g;b.fillRect(-27,-7,54,15);}});});
  if(pump>0.05||K.pow>=0)rkGlow(c,0,2,22,'#ffb84a',rkC(pump*2.4,0,0.8));
  rkP(c,'cap',-31,-36,31,6,b=>{kIn(b,13,-19,0.14,()=>{kR(b,-2.2,-7,4.4,9,0.5,'#8a6a6a',1.1,{inner:()=>{for(let k=0;k<4;k++)kL(b,[[-2.4,-5+k*2],[2.4,-5+k*2]],0.35,MS_INK);}});kR(b,-2.9,-8.2,5.8,2,0.5,'#a88080',1);});
    // seen from the front a slice is missing: something took a bite and died of it
    kS(b,[[-27.6,1.4],[-28,-7],[-21,-20],[-9,-25.4],[4,-25.6],[17,-22],[22,-16.4],[20.4,-13,1],[23.6,-12.6,1],[22.8,-9.4,1],[26.4,-8.4,1],[27.6,-2],[27,1.6],[14,-2.6],[0,-3.4],[-14,-2.6]],cap,1.8,{sd:0.13,hd:0.05,noise:0.08,inner:()=>{
      const g=b.createRadialGradient(-8,-20,2,-2,-8,34);g.addColorStop(0,'rgba(255,150,70,0.6)');g.addColorStop(0.5,'rgba(255,80,60,0.1)');g.addColorStop(1,'rgba(70,0,50,0.65)');b.fillStyle=g;b.fillRect(-30,-28,60,34);for(let k=0;k<26;k++){const x=(msSrand(k*3)*2-1)*25,y=-24+msSrand(k*5)*22;kL(b,[[x,y],[x*1.05,y+1.6+msSrand(k)*2]],0.35,'rgba(110,0,30,0.45)');}
      kL(b,[[22,-16.4],[20.4,-13],[23.6,-12.6],[22.8,-9.4],[26.4,-8.4]],2.2,'#ffe4c4');}});
    for(const [x,y,r,a] of [[-19,-10,3.6,-0.5],[-10.6,-17.6,4.4,-0.3],[1,-21,3.4,0],[-2.4,-10.6,3,0],[16.4,-5.6,2.7,0.5],[-23.6,-3.4,2,-0.7],[-12,-5.6,2.1,-0.2],[11,-20.4,2.2,0.3]]){kC(b,x+0.5,y+0.9,r*1.08,'rgba(80,0,30,0.55)',r*0.8,a);msBall(b,x,y,r,r*0.74,'#fff0d4',a,0.9);for(let k=0;k<5;k++)kC(b,x+(msSrand(k+x)*1.4-0.7)*r,y+(msSrand(k*3+x)*1.0-0.5)*r,r*0.09,'rgba(170,110,70,0.7)');}
    // somebody is still home
    kIn(b,8,-12.4,0.12,()=>{kR(b,-3.4,-4.4,6.8,8.6,3.2,'#6a4428',1.1);b.fillStyle='#ffd860';msRRect(b,-2.5,-3.5,5,6.8,2.4);b.fill();kL(b,[[[0,-3.6],[0,3.4]],[[-2.5,0],[2.5,0]]],0.7,'#6a4428');b.fillStyle='rgba(50,10,30,0.85)';b.beginPath();b.arc(1.1,-0.4,0.9,0,TAU);b.fill();b.fillRect(0,0.4,2.2,2.8);kL(b,[[-4.4,-2.6],[4.2,2.8]],1.5,'#8a5a34');kL(b,[[-4.4,2.4],[4.4,-1.4]],1.5,'#9a6a40');for(const [x,y] of [[-3.8,-2.3],[3.6,2.5],[-3.8,2.1],[3.8,-1.2]])kC(b,x,y,0.3,MS_INK);});
    // its crown grew by itself
    for(const [x,h,r,a] of [[-7,5,2.3,-0.4],[-3.4,7,2.8,-0.18],[1,8.4,3.3,0.03],[5.2,6,2.4,0.26]])kIn(b,x,-24.6+Math.abs(x)*0.12,a,()=>{kT(b,[[0,1],[0.3,-h*0.45]],1.2,'#fbeecb');kS(b,[[-r,-h*0.44],[-r*0.86,-h*0.8],[0,-h*0.98],[r*0.86,-h*0.8],[r,-h*0.44],[0,-h*0.32]],MS_GOLD,0.9);kC(b,-r*0.3,-h*0.7,0.34,'#fff');kC(b,r*0.4,-h*0.62,0.26,'#fff');});});
  if(!K.dead){const f=0.45+0.25*rkSin(T*7)*rkSin(T*3.1);rkGlow(c,8,-12.4,8,'#ffc84a',f);kSteam(c,14,-28,T,0,0.8);}
  if(K.rage>0)rkP(c,'crk'+Math.ceil(K.rage*3),-28,-26,28,4,b=>{const n=Math.ceil(K.rage*3);[[[-20,-15],[-15,-11],[-17,-7],[-12,-3]],[[4,-25],[2,-18],[6,-14],[3,-8]],[[20,-4],[15,-9],[17,-14]]].slice(0,n).forEach(L=>{rkCrack(b,L,'#c8ff5a');});});
  c.restore();c.restore();
  // what is in the air around it you should not breathe in
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const u=(T*0.13+i*0.1)%1,q=K.pow>0.45?1+2*(1-K.pow):1,x=rkSin(i*2.4+u*4)*(20+u*12)*q,y=4-u*44+rkSin(i)*10;c.globalAlpha=rkSin(u*Math.PI)*0.85*(die>=0?1-die:1);c.fillStyle=i%3?'#ffc45a':'#c8ff6a';c.beginPath();c.arc(x,y,0.5+0.5*msSrand(i),0,TAU);c.fill();}c.restore();
  if(die>0.3){const u=rkU(die,0.3,1);for(let i=0;i<9;i++){const a=i*2.4,q=u*(0.5+0.5*msSrand(i));rkPuff(c,rkCos(a)*q*34,-4-u*8+rkSin(a)*q*18,5+u*11,i%2?'#ffb84a':'#c8e06a',(1-u)*0.8);}}
  // the tenants of its tenants: new ones are up before it is cold
  if(die>0.56)for(const [x,y,k,a,q] of [[-20,-3.4,0.9,-0.6,0],[-8.6,-16.6,0.7,-0.2,1],[21,5.6,0.8,0.5,1],[-31,18.4,1,-0.12,0],[30.6,19.4,0.8,0.2,1]]){const v=rkBack(rkU(die,0.56+k*0.1,0.8+k*0.1));if(v>0)rkAt(c,x,y,a,()=>rkP(c,'spr'+q,-5,-10,5,3,b=>{kS(b,[[-1.3,1.6],[-0.9,-4],[0.9,-4],[1.4,1.6]],'#f6e8cc',0.9);kS(b,[[-4,-3.4,1],[-3,-6.8],[0,-8.4],[3,-6.8],[4,-3.4,1],[0,-2.6]],q?'#ffb04a':'#8a6af0',1,{gloss:1});kC(b,-1.4,-5.6,0.7,'#fff4e0');kC(b,1.3,-4.8,0.5,'#fff4e0');}),k*v);}}};

/* =============== 3. the lich: he outlived the funeral, the mourners and the candles =============== */
MS_RULER.lich={foot:24,land:0.8,draw(c,K){const {T,A}=K,rb='#4a2a78',bn='#ece0c4',so=K.rage>0.5?'#ff5ad0':'#4affb8',die=K.die,fl=rkSin(T*1.7)*1.1;
  const fade=K.born<1?rkSm(K.born):1,fall=die>=0?rkU(die,0.25,0.75):0;
  c.save();c.translate(0,K.dead?0:fl);
  if(K.born<1){c.save();c.globalAlpha*=rkC((1-K.born)*4);for(let k=0;k<7;k++){const u=k/6*2-1;rkFire(c,u*17,27-u*u*3,9,(46-14*Math.abs(u))*rkSin(rkC(K.born*1.25)*Math.PI),T,k,['#127a62','#4affb8','#eafff6']);}c.restore();c.globalAlpha*=fade;c.translate(0,(1-fade)*22);}
  if(!(die>0.7))rkGlow(c,0,-6,38,so,(0.34+0.2*K.ant)*(die>0?1-rkU(die,0.3,0.7):1));
  // three who asked for eternal life as well
  const orb=(front)=>{for(let i=0;i<3;i++){const a=T*(0.9+K.ant*2)+i*TAU/3,z=rkSin(a);const x=rkCos(a)*(27+3*K.ant),y=-4+z*7+rkSin(T*2+i)*1.6;(K.e._orb||(K.e._orb=[]))[i]=[x,y];if((z>0)!==front||die>0.2)continue;const zz=0,k=(0.82+0.2*z)*(K.bar&&K.si%3===i?1+K.rec*0.6:1);rkAt(c,x,y,rkSin(a)*0.2,()=>{rkFire(c,0,1.4,7,11,T,i*2,['#127a62',so,'#eafff6']);rkP(c,'orb',-5,-6,5,6,b=>rkSkull(b,3.7,{miss:i-1,lw:1}));for(const s of [-1,1])rkGlow(c,s*1.9,-0.6,2.4,so,1);},k);}};
  if(K.born===1)orb(false);
  // the robe: rags that forgot where the floor is
  const sp=1+0.12*K.ant+0.16*K.roar,hem=[];const nn=9;for(let k=0;k<=nn;k++){const u=k/nn*2-1,x=u*(20*sp)+rkSin(T*1.8+k*1.1)*1.3-A.sway*6;hem.push([x,(k%2?17:26+2*rkSin(k*2.3))+rkSin(T*2.3+k)*1.4-Math.abs(u)*3,k%2?0:1]);}
  // he does not go flat: there are bones in there. he sits down hard, leans on his staff, and his head goes its own way
  c.save();c.translate(-7*fall,24);c.rotate(-0.07*fall);c.translate(0,-24);
  c.save();c.translate(0,24);c.scale(1+0.13*fall,1-0.27*fall);c.translate(0,-24);
  const rob=[[-9,-13],[-14.5,-8],[-16.5,4],...hem,[16.5,4],[14.5,-8],[9,-13]];
  rkVol(c,()=>kP(c,rob),rb,[-21,-14,21,28],{lw:1.6,rim:so,inner:()=>{c.strokeStyle='rgba(16,4,40,0.6)';c.lineWidth=1.5;c.beginPath();for(let k=-4;k<=4;k++)if(k){c.moveTo(k*2.4,-6);c.quadraticCurveTo(k*3.2+rkSin(T*1.8+k)*0.7,8,k*4.4+rkSin(T*1.8+k)*1.4,28);}c.stroke();const g=c.createLinearGradient(0,10,0,28);g.addColorStop(0,msRgba(so,0));g.addColorStop(1,msRgba(so,0.5));c.fillStyle=g;c.fillRect(-26,8,52,24);}});
  // what is left of the man
  rkP(c,'chest',-13,-15,13,18,b=>{kS(b,kM([[0,-14],[6.4,-12.6],[9,-4],[7.4,8],[3.6,16],[0,17]]),'#160a26',1.3,{flat:1});for(let k=0;k<7;k++)msBall(b,0,-9+k*3.4,1.5,1.4,bn,0,0.7);
    kH(b,()=>{for(let k=0;k<5;k++){const y=-9.6+k*3.3,w=7.2-k*0.55;msTube(b,()=>{b.beginPath();b.moveTo(0.9,y);b.bezierCurveTo(w*0.7,y-2.4,w*1.15,y+0.8,w*0.96,y+2.6);b.quadraticCurveTo(w*0.6,y+4.2,1.6,y+3);},1.35,bn);}});
    kL(b,[[3.2,-3.6],[4.4,-2],[3.4,-1]],0.5,MS_INK);kS(b,kM([[0,-12],[1.6,-11],[1.2,-2],[0,0.4]]),bn,0.9);});
  {const p=0.75+0.25*rkSin(T*5);rkGlow(c,-2.6,-1.4,8*(p+0.5*K.ant),so,0.95);rkAt(c,-2.6,-1.4,0,()=>{c.globalAlpha*=0.9;kC(c,0,0,1.5*p,'#f4fff8');});}
  c.restore();
  // the legs nobody ever saw under the robe, and what he wears at home
  if(fall>0)for(const s of [-1,1]){const u=rkBack(rkU(fall,0.45,1));if(u<=0)continue;c.save();c.scale(s,1);const kx=6+7.6*u,ky=17-6.4*u+(s>0?1.2:0),fx=8+11*u,sg=(x0,y0,x1,y1,n)=>rkBone(c,x0,y0,x1,y1,()=>rkP(c,n,-3,-3,3,15,b=>{msBoneB(b,0,0.6,0,11.6,2.2,bn);kL(b,[[0.6,3],[0.2,6.4],[0.7,9]],0.35,'rgba(120,80,60,0.6)');}));
    sg(kx,ky,fx,22,'lb');rkSh(c,[[1.4,15],[5,11],[kx-1,ky-3.4],[kx+3.2,ky-0.6],[kx+2.8,ky+4.4,1],[kx+0.8,ky+3],[kx-1.2,ky+7.4,1],[kx-4,ky+5.6],[4,25],[1,24]],msL(rb,0.06),1.3);kL(c,[[4,14.6],[kx-2,ky+0.6]],0.6,'rgba(16,4,40,0.6)');kL(c,[[4.4,18.4],[kx-2.6,ky+4]],0.6,'rgba(16,4,40,0.5)');kL(c,[[kx-0.6,ky-2.6],[kx+2.2,ky-0.4],[kx+2.2,ky+2.6]],0.8,msRgba(so,0.55));
    rkAt(c,fx+1,22,0.12,()=>rkP(c,'slip',-6,-7,9,5,b=>{kS(b,[[-3.4,-3.6],[0.4,-4.6],[4.6,-2.4],[7.2,0],[6.8,2.4],[-3.4,2.6]],'#e85a9a',1.2);kR(b,-4,1.6,11.4,1.7,0.8,'#8a2a5a',0.8);for(let k=0;k<6;k++)msBall(b,-3.6+k*1.05,-3.9-Math.sin(k*0.63)*0.8,1.05,1,'#fff0f8',0,0.6);msBall(b,3.6,-2.5,1.9,1.8,'#fff0f8',0,0.8);}));c.restore();}
  // the collar stands up behind the skull by itself
  c.save();c.translate(0,10*fall);rkP(c,'coll',-25,-33,25,-2,b=>{kH(b,s=>{kS(b,[[2,-8],[4,-16],[12,-31,1],[16,-22],[24,-20,1],[21,-9],[13,-4]],msD(rb,0.15),1.5,{inner:()=>{kS(b,[[3,-9],[6,-16],[12,-28,1],[14,-19],[20.6,-17.6,1],[16,-9]],'#a8235a',0.6);for(let k=0;k<4;k++)kL(b,[[6+k*2,-8],[9+k*2.6,-16],[11.4+k*3,-24+k*1.6]],0.4,'rgba(60,0,40,0.6)');}});});});
  if(die>0.38)rkP(c,'neck',-6,-22,6,-6,b=>{for(let k=0;k<4;k++)kIn(b,0.5*k*k*0.3,-9.6-k*3,0.06*k,()=>{kS(b,[[-3.4,-0.6],[-1.6,-1.7],[1.6,-1.7],[3.4,-0.6],[1.8,1.3],[-1.8,1.3]],bn,0.9);kC(b,0,-0.2,0.5,'rgba(120,80,60,0.7)');});});
  // shoulders: two former students
  const arm=s=>{const on=K.side===s||K.roar>0||K.pow>=0,up=on?Math.max(K.ant,K.pow>=0?rkSm(rkC(K.pow*3)):0):0,hit=on&&K.atk>=0?rkHit(K.atk):0;let hx=s>0?23:21,hy=s>0?3+rkSin(T*1.7)*1:-1+rkSin(T*1.9)*1.4;hx=rkL(hx,s>0?23:19,up);hy=rkL(hy,-19-(K.pow>=0?rkSin(T*14)*0.7:0),up);hx=rkL(hx,18,hit);hy=rkL(hy,13,hit);if(K.roar>0){hx=rkL(hx,28,K.roar);hy=rkL(hy,-14,K.roar);}
    if(fall){hy=rkL(hy,s>0?-2:13.4,fall*fall);hx=rkL(hx,s>0?25:24,fall);}
    const E=rkElb(12,-9,hx,hy,11,12,-1);c.save();c.scale(s,1);
    const seg=(x0,y0,x1,y1,n)=>rkBone(c,x0,y0,x1,y1,()=>rkP(c,n,-3,-3,3,15,b=>{msBoneB(b,0,0.6,0,11.6,1.9,bn);kL(b,[[0.5,3],[0.2,6],[0.6,8]],0.35,'rgba(120,80,60,0.6)');}));seg(12,-9,E[0],E[1],'bn');
    {const sw=rkSin(T*2+s)*1.4;rkSh(c,[[10,-13],[15,-12],[E[0]+2.6,E[1]-2],[E[0]+3+sw*0.4,E[1]+7+sw,1],[E[0]+0.4,E[1]+3.6],[E[0]-2.6,E[1]+8+sw,1],[E[0]-4,E[1]+1],[9,-4]],rb,1.2);}
    seg(E[0],E[1],hx,hy,'bn');
    if(s>0){rkAt(c,hx,hy,0.1+0.2*up-0.5*hit+rkSin(T*1.5)*0.03*(1-fall)+fall*0.12,()=>{c.translate(0,-9*fall);rkP(c,'staff',-9,-28,9,30,b=>{kT(b,[[0.4,29],[-0.8,14],[0.8,0],[-0.4,-12]],2,'#5a3a4a');kL(b,[[0,24],[-1,14],[0.4,4]],0.4,'#8a6070');for(const y of [-9,-11])kR(b,-1.7,y,3.4,1.2,0.4,'#c8a040',0.7);// a birdcage for a voice
          kL(b,[[0,-12.6],[0,-11]],1.6,'#c8a040');kI(b,[[-5,-14],[-5.4,-20],[-3,-25],[0,-26.4],[3,-25],[5.4,-20],[5,-14]],0.9,'#e8c060');kI(b,[[-1.7,-14],[-2,-20],[0,-26]],0.6,'#e8c060');kI(b,[[1.7,-14],[2,-20],[0,-26]],0.6,'#e8c060');kR(b,-5.6,-14.4,11.2,2,0.6,'#c8a040',0.9);b.lineWidth=0.7;b.strokeStyle='#e8c060';b.beginPath();b.arc(0,-27,1,0,TAU);b.stroke();});
        rkGlow(c,0,-19,11*(1+0.5*up),so,0.9-0.45*fall);rkAt(c,rkSin(T*6)*0.7,-18.4+rkSin(T*4.4)*0.6,0,()=>{kC(c,0,0,2.7,msL(so,0.5),3.2);kC(c,-1,-0.8,0.5,'#0a2a22');kC(c,1,-0.8,0.5,'#0a2a22');kC(c,0,1.1,0.7,'#0a2a22',0.9+0.5*rkSin(T*9));});});
      rkAt(c,hx,hy,0.9,()=>rkP(c,'fist',-5,-5,5,5,b=>{for(let k=0;k<4;k++)msBall(b,-0.6+k*0.2,-3+k*1.9,2.6,1.05,bn,0.1,0.7);msBall(b,-2.4,0.4,1.4,2.6,bn,0.2,0.7);}));}
    else rkAt(c,hx,hy,-0.6-1.1*up+1.2*hit,()=>{rkP(c,'palm',-6,-4,8,12,b=>{msBall(b,0.4,0.4,2.7,2.5,bn,0,0.8);for(const [x,a,l] of [[-2,0.5,3.4],[-0.7,0.16,4.2],[0.9,-0.12,4.3],[2.3,-0.42,3.7],[2.9,-1.2,2.8]])kIn(b,x,1.6,a,()=>{msBoneB(b,0,0,0.2,l,0.75,bn);msBoneB(b,0.2,l+0.5,-0.4,l*1.8,0.6,bn);kS(b,[[-0.9,l*1.8,1],[-0.4,l*1.8+2.6,1],[0.2,l*1.8,1]],'#3a2a4a',0.5);});});if(!fall){rkFire(c,1.6,3+up*2,4+up*4,-(5+up*8),T,1,['#127a62',so,'#eafff6']);}});
    if(!fall||s>0)rkP(c,'pauld',5,-20,22,-2,b=>{kIn(b,13.4,-10.6,0.34,()=>{rkSkull(b,4.8,{miss:-1});for(const s2 of [-1,1])kC(b,s2*2.6,-0.4,0.6,'#ff5a8a');msHorn(b,-2.6,-4.6,5,1.8,-0.4,-0.3,bn,true);msHorn(b,2.8,-4.4,6.4,2,0.5,0.4,bn,true);});});
    c.restore();};
  arm(-1);arm(1);c.restore();c.restore();
  // the head: jaw on its hinge, wax for a crown
  const hy0=-19.5-K.ant*1.2,hd=die>=0?rkU(die,0.4,0.72):0,bounce=die>0.72?Math.abs(rkSin((die-0.72)*22))*4*(1-die)*3:0;
  c.save();c.translate(rkSin(T*0.9)*0.6*(1-hd)+hd*12.4,rkL(hy0,14,hd*hd)-bounce);c.rotate(rkSin(T*0.9-0.6)*0.04*(1-hd)+hd*(TAU+0.42)+(die>0.72?0.2*(die-0.72):0));const mo=Math.max(K.mo,0.12+0.06*rkSin(T*2),K.pow>=0?0.7:0);
  rkAt(c,0,5.4+mo*5.2,rkSin(T*3)*0.02,()=>rkP(c,'jaw',-9,-4,9,8,b=>{kS(b,kM([[0,1.6],[4,1.2],[5.6,-2.6],[7.4,-2.4],[6.8,3.4],[3.6,6.4],[0,6.8]]),bn,1.2,{inner:()=>{kL(b,[[0,3],[0,7]],0.4,'rgba(120,80,60,0.6)');}});for(let k=-3;k<=3;k++)if(k!==2)msTooth(b,k*1.42,1.7,Math.PI,1.4,2.7,{square:1,dirty:1,lw:0.4});}));
  rkP(c,'skull',-13,-14,13,11,b=>{rkSkull(b,9,{miss:-2});kL(b,[[5,-9.6],[3.4,-7],[5.4,-5.4],[4,-3.6]],0.6,MS_INK);});
  if(K.rage>0.3)rkP(c,'scr',-13,-14,13,11,b=>{for(const L of [[[-7,-9],[-4,-6.4],[-6,-4.4]],[[0,-10.6],[1.6,-7],[-0.4,-5],[1,-2]],[[8,-2],[6.4,1],[7.4,3]]]){rkCrack(b,L,so);}});
  if(!K.dead)for(const s of [-1,1]){const x=s*5+K.lx*0.9,y=-1.4+K.ly*0.7,f=K.blink?0.25:1;rkGlow(c,x,y,(6.4+3*K.ant+3*K.roar)*f,so,1);kC(c,x,y,1.5*f,'#ffffff',1.7*f);if(K.ant>0.3||K.roar>0||K.pow>=0)rkFire(c,x+s*0.6,y-1,3.6,8+4*K.rage,T,s,[msD(so,0.5),so,'#ffffff']);}
  rkP(c,'wax',-14,-26,14,-3,b=>{for(const [x,h,w,a] of [[-7.4,6,2.8,-0.24],[-3.8,10,3.1,-0.1],[0.4,12.4,3.5,0.02],[4.6,8.4,3,0.12],[8,5.4,2.6,0.28]])kIn(b,x,-9.6+Math.abs(x)*0.26,a,()=>{kR(b,-w/2,-h,w,h+2,0.8,'#f6e8c4',1);kS(b,[[-w/2,-h,1],[w/2,-h,1],[w*0.6,-h*0.6],[w*0.3,-h*0.4],[w*0.1,-h*0.7],[-w*0.2,-h*0.2],[-w*0.6,-h*0.5]],'#fffaf0',0.5);kL(b,[[0,-h],[0.1,-h-1.2]],0.5,MS_INK);});
    kS(b,[[-10,-7],[-6,-10.4],[0,-11.6],[6,-10.4],[10,-7],[9,-4.6],[7.6,-7],[5.4,-3.8],[3.6,-7.4],[0.6,-5.4],[-2.4,-8],[-4.6,-3.4],[-6.6,-7],[-8.8,-4.4]],'#f6e8c4',1);});
  if(!K.dead||die<0.2)[[-9.6,-15.4],[-5,-20],[0.5,-23.4],[5.8,-17.6],[10.2,-13.6]].forEach(([x,y],i)=>{if(K.rage>0.6&&i===3)return;const q=1+0.5*K.ant;rkGlow(c,x,y-1,5*q,K.rage>0.5?so:'#ffb83a',0.5);rkFire(c,x,y,1.9*q,4.8*q,T,i*1.7,K.rage>0.5?[msD(so,0.4),so,'#fff']:['#ff7a1a','#ffc83a','#fff6d0']);});
  c.restore();if(K.born===1)orb(true);c.restore();
  if(die>0.05&&die<0.6){const u=rkU(die,0.05,0.6);c.save();c.globalAlpha*=1-u;rkGlow(c,0,-4-u*40,16,so,1);rkAt(c,rkSin(u*12)*3,-4-u*44,0,()=>{kC(c,0,0,3,msL(so,0.5),4);kC(c,-1,-1,0.6,'#0a2a22');kC(c,1,-1,0.6,'#0a2a22');kC(c,0,1.4,0.8,'#0a2a22',1.2);});c.restore();}}};

/* =============== 4. the kraken: the ship is not on it, the ship is still sinking =============== */
const rkTen=(x,y,a,len,n,cv2)=>{const P=[[x,y]],d=len/n;for(let i=1;i<=n;i++){a+=cv2(i/n);x+=rkCos(a)*d;y+=rkSin(a)*d;P.push([x,y]);}return P;};
MS_RULER.kraken={foot:26,land:0.75,draw(c,K){const {T,A}=K,B='#e0457e',B2='#7a2a8a',sk='#ffd0c0',die=K.die,limp=die>=0?rkSm(rkC(die*1.6)):0;let up=0;
  c.save();c.translate(0,5.4*limp);if(K.born<1){const u=K.born;// a pool opens under it: arms first, then the bad mood
    const q=rkSin(rkC(u*1.15)*Math.PI)**0.5;c.save();msShape(c,()=>{c.beginPath();c.ellipse(0,24,34*q,8*q,0,0,TAU);},'#123a6a',[-34,16,34,32],{lw:1.6});c.strokeStyle='#8ae0ff';c.lineWidth=0.8;for(const k of [0.8,0.5]){c.beginPath();c.ellipse(0,24,34*q*k,8*q*k,0,T*3,T*3+4);c.stroke();}c.restore();up=(1-rkBack(rkU(u,0.3,0.8)))*62;c.beginPath();c.rect(-60,-80,120,104);if(u<0.8)c.clip();}
  const sag=9*limp;
  // dead arms keep their thickness: each one drops off the shoulder, humps over itself and ends in a curl. fl: into the leaning frame of the head
  const DR=0.15,DX=1.05,DY=0.76,drop=(P,i,s,fl)=>{if(!limp)return P;const X=[31,25,25,13][i],H=[6.5,4,8,3][i],R=[4.6,4,4.2,3][i],G=[22.6,25.4,20.8,19.6][i],x0=s*[13,11,9,5][i]-3,y0=[13,16,14,16][i],q=rkSm(rkC(limp*1.15-i*0.05));for(let k=0;k<P.length;k++){const u=k/13,w=0.5+3.6*(1-u);let x,y;if(u<0.62){const v=u/0.62;x=x0+s*X*v;y=G-w-(G-w-y0)*(1-rkSm(rkC(v*2.6)))-H*Math.max(0,rkSin((v-0.32)/0.62*Math.PI))*(v>0.32&&v<0.94?1:0);}else{const v=(u-0.62)/0.38,a=Math.PI/2-v*4.6,r=R*(1-0.5*v);x=x0+s*(X+rkCos(a)*r);y=G-w-R+rkSin(a)*r;}
      if(fl){const ax=(x+5*limp)/DX,ay=(y-8-sag)/DY;x=ax*rkCos(-DR)-ay*rkSin(-DR);y=ax*rkSin(-DR)+ay*rkCos(-DR)+8;}P[k][0]=rkL(P[k][0],x,q);P[k][1]=rkL(P[k][1],y,q);}return P;};
  const ink=K.pow>=0?(K.pow<0.4?rkSm(K.pow/0.4):Math.exp(-(K.pow-0.4)*8)):0,suck=(P,N)=>{c.fillStyle=sk;c.beginPath();for(let i=1;i<P.length-1;i++){const w=N[i][2],x=P[i][0]+N[i][0]*w*0.55,y=P[i][1]+N[i][1]*w*0.55;c.moveTo(x+w*0.36,y);c.arc(x,y,w*0.36,0,TAU);}c.fill();c.lineWidth=0.4;c.strokeStyle=B2;c.stroke();};
  // eight arms, and no two of them agree
  const ten=(i,s,front)=>{const on=K.bar&&K.si%4===i||K.side===s&&!K.bar&&i===1,wd=on?K.ant:0,hit=on&&K.atk>=0?rkHit(K.atk):on?K.rec:0,ph=i*1.4+(s>0?0:2),a0=[0.15,0.62,1.05,1.36][i],L=[38,35,31,28][i],lift=K.born<1?-0.5*(1-K.born):0;
    const P=rkTen(s*[11,10,7,3][i],[4,7,9,10][i]+up*(K.born<0.35?0.2:1),s>0?a0*(1-limp*[0,0.55,0.75,0.35][i])+lift*2:Math.PI-a0*(1-limp*[0,0.55,0.75,0.35][i])-lift*2,L*(1+0.14*hit),13,u=>{let v=(rkSin(T*2.1-u*5+ph)*0.13+(u>0.45?-0.3*(1+0.4*rkSin(T*1.3+ph)):0.06))*(1-limp)+limp*(u<0.55?0.05:-0.1+0.05*i);v+=wd*(u<0.4?-0.3:0.18);v+=hit*(u<0.4?0.12:0.36);return v*s*(i>1&&!hit?0.8:1);});drop(P,i,s,front);
    rkTap(c,P,[9,8.4,8,7][i],1.1,i%2?B:msMix(B,B2,0.25),{lw:1.2,inner:suck});(K.e._tip||(K.e._tip=[]))[i+(s>0?4:0)]=P[13];return P;};
  for(const i of [3,2])for(const s of [-1,1])ten(i,s);
  ten(0,-1);const an=ten(0,1);
  // it kept the anchor
  if(!limp){const e=an[13],q=an[11];rkAt(c,e[0],e[1],Math.atan2(e[1]-q[1],e[0]-q[0])*0.25+rkSin(T*2.1)*0.2,()=>rkP(c,'anch',-9,-4,9,18,b=>{b.lineWidth=2.6;b.strokeStyle=MS_INK;b.beginPath();b.arc(0,-0.6,2,0,TAU);b.stroke();b.lineWidth=1.3;b.strokeStyle='#8a94a8';b.stroke();kI(b,[[0,1.4],[0,14]],1.9,'#8a94a8');kI(b,[[-3.8,3.6],[3.8,3.6]],1.6,'#8a94a8');kI(b,[[-7.4,9],[-5,13.6],[0,14.8],[5,13.6],[7.4,9]],1.9,'#8a94a8');kH(b,()=>kS(b,[[5.4,10.4,1],[8.4,6.4,1],[8.6,11.4,1]],'#8a94a8',0.9));kL(b,[[0,4],[0.5,9]],0.5,'#d8e0f0');for(const [x,y] of [[-3,13.4],[1,6],[4,12.6]])kC(b,x,y,0.7,'#b8602a');}));}
  const br=1+0.025*rkSin(T*2)+0.32*ink*(K.pow<0.4?1:-0.6),HY=up;
  c.save();const jl=die>0.34?0.16*Math.exp(-(die-0.34)*8)*rkSin((die-0.34)*46):0;c.translate(-5*limp,HY+8+sag);c.scale(br*(1+0.07*limp+jl*0.8)*0.98,(2-br)*(1-0.12*limp-jl)*0.86);c.rotate(rkSin(T*1.1)*0.035*(1-limp)+limp*DR+jl*0.8);c.translate(0,-8);
  rkP(c,'mant',-22,-39,22,14,b=>{kS(b,[[0,-37],[9,-37.4],[17,-30],[18.6,-18],[14.6,-8],[17,1],[13,9],[5,12],[-5,12],[-13,9],[-17,1],[-14.6,-8],[-18.6,-19],[-16,-31],[-8,-37.6]],B,1.8,{sd:0.13,hd:0.05,inner:()=>{
      let g=b.createLinearGradient(0,-38,0,12);g.addColorStop(0,msRgba(B2,0.75));g.addColorStop(0.45,msRgba(B2,0));g.addColorStop(1,'rgba(255,170,140,0.35)');b.fillStyle=g;b.fillRect(-22,-40,44,56);
      for(let i=0;i<44;i++){const x=(msSrand(i*3.3)*2-1)*18,y=-37+msSrand(i*7.7)*30,r=0.5+msSrand(i)*1.7;kC(b,x,y,r,msRgba(i%3?B2:'#ffb0c0',0.5),r*0.8,i);}
      kH(b,()=>{kL(b,[[3,-34],[8,-26],[7,-17],[10,-10]],0.7,msRgba(B2,0.55));kL(b,[[13,-31],[15,-23],[13,-15]],0.6,msRgba(B2,0.5));});kL(b,[[-12,-22],[-8,-26],[-5,-24]],0.8,'#ffc0d0');for(let k=0;k<3;k++)kL(b,[[-11+k*2.2,-24.6+k*-0.4],[-10+k*2.2,-22.4]],0.5,'#ffc0d0');}});
    // barnacles
    for(const [x,y,r] of [[14.6,-24,2.2],[16,-20,1.6],[12.6,-20.6,1.4],[-15.6,-12,1.8],[-13.6,-9.6,1.3]]){kS(b,[[x-r,y+r*0.6],[x-r*0.5,y-r*0.8],[x+r*0.5,y-r*0.8],[x+r,y+r*0.6]],'#c8bca0',0.8);kC(b,x,y-r*0.5,r*0.42,'#3a2030',r*0.25);}});
  // the two front arms grow out of the cheeks: folds of skin run from the face down into them
  c.save();c.translate(0,-up);for(const s of [-1,1]){const P=ten(1,s,1),q=P[2],p=P[0],a=Math.atan2(q[1]-p[1],q[0]-p[0]);rkWeld(c,p[0]+(q[0]-p[0])*0.12-s*1.4,p[1]-0.4,7.6,5.2,a,msMix(B,'#ffaa8c',0.16),0.55);
    for(let k=0;k<3;k++){const w=(k-1)*2.5;c.beginPath();c.moveTo(p[0]-s*2.4-rkSin(a)*w*1.25,p[1]+rkCos(a)*w*s*0+w*0.95-1.6);c.quadraticCurveTo((p[0]+q[0])/2-rkSin(a)*w,(p[1]+q[1])/2+rkCos(a)*w-0.6,q[0]-rkSin(a)*w*0.8,q[1]+rkCos(a)*w*0.8);c.lineWidth=0.55;c.strokeStyle=k===1?msRgba('#ffd0c8',0.65):msRgba(B2,0.5);c.stroke();}}c.restore();
  rkP(c,'lips',-13,-1,13,19,b=>{for(let k=0;k<14;k++){const a=k/14*TAU;kL(b,[[rkCos(a)*7,9+rkSin(a)*5],[rkCos(a+0.08)*9.4,9+rkSin(a+0.08)*7],[rkCos(a)*11.4,9+rkSin(a)*8.8]],0.6,msRgba(B2,0.55));}const g=b.createRadialGradient(0,9,3,0,9,10);g.addColorStop(0,'rgba(90,20,80,0.75)');g.addColorStop(1,'rgba(90,20,80,0)');b.fillStyle=g;b.fillRect(-13,-1,26,20);});
  // eyes under a brow like a pier
  rkEye(c,-8.6,-2.4,5.4,K,{w:'#ffe27a',i:'#ff8a1a',lid:'#b03070',slit:1,hz:1,op:0.74,ir:0.7,nov:1});rkEye(c,8.6,-2.4,5.4,K,{w:'#ffe27a',i:'#ff8a1a',lid:'#b03070',slit:1,hz:1,op:0.74,ir:0.7,nov:1});
  rkAt(c,0,K.ant*1.3-K.roar*1.4,0,()=>rkP(c,'brow',-18,-13,18,1,b=>kH(b,()=>{kS(b,[[0.6,-3.6],[5,-6.4],[11,-11.4],[16.4,-10],[15.8,-6.6],[10,-6.4],[4,-1.8]],msMix(B,B2,0.4),1.3);kL(b,[[4,-4.6],[9,-8],[14,-9.2]],0.6,'#ff9ac0');})));
  // the beak, in a ring of hooks
  const mo=Math.max(K.mo,ink);rkAt(c,0,8.4,0,()=>{const r=3.6+mo*3;c.fillStyle=MS_INK;c.beginPath();c.ellipse(0,0.6,r*1.5+0.9,r+0.9,0,0,TAU);c.fill();c.fillStyle='#3a0a2a';c.beginPath();c.ellipse(0,0.6,r*1.5,r,0,0,TAU);c.fill();for(let k=0;k<12;k++){const a=k/12*TAU;msTooth(c,rkCos(a)*r*1.42,0.6+rkSin(a)*r*0.94,a+Math.PI/2,1.5,2.2,{lw:0.35});}
    if(ink>0.1&&K.pow>0.38){rkGlow(c,0,4,10,'#8a5aff',0.4);kC(c,0,1,r*1.2,'#0a0418',r*0.8);}
    rkAt(c,0,-1-mo*1.4,0,()=>rkP(c,'bk1',-5,-4,5,6,b=>kS(b,kM([[0,-3.4],[3,-2.6],[3.6,0.4],[1.4,2],[0,5,1]]),'#4a3a5a',1,{gloss:1})));rkAt(c,0,1.6+mo*2.2,0,()=>rkP(c,'bk2',-5,-3,5,5,b=>kS(b,kM([[0,-1.4,1],[1.6,0.4],[2.8,0],[2.4,3],[0,4]]),'#3a2a4a',1)));});
  // the wreck. the captain has not left it, in his way
  c.save();c.translate(-1,-32.4);c.scale(0.86,0.92);if(die>KA_UP){// thrown off with all hands. it comes down keel up, and that is that
    const F=kaFly(die,0.7,'roll'),u=F.u;c.translate(2*u,-Math.sin(u*Math.PI)*62-F.b*7-7*u);c.rotate(-0.17+u*(Math.PI*3+0.3)+F.s);c.translate(0,5*u);}else c.rotate(-0.17+rkSin(T*1.1-0.8)*0.045);
  const fw=rkSin(T*4);kI(c,[[3,-8],[2.6,-20]],1.5,'#7a4a2a');rkSh(c,[[3,-19.6,1],[9,-20+fw],[15,-17.4-fw,1],[12.6,-15],[14.4,-12.4-fw,1],[8,-12.6+fw],[2.8,-11.4,1]],'#2a2036',0.9);rkAt(c,7.4,-15.8+fw*0.4,0,()=>rkP(c,'jol',-3,-3,3,4,b=>rkSkull(b,1.7,{lw:0.6})));
  rkP(c,'ship',-21,-19,21,8,b=>{kS(b,[[-17,-7,1],[-19.6,-12],[-15,-11,1],[-13.6,-7,1],[8,-8,1],[10,-12.4,1],[12,-8,1],[14,-13,1],[15.4,-7,1],[17,-4,1],[14.6,-3,1],[15.6,1,1],[11,2,1],[8,6],[-4,7],[-13,3]],'#8a5230',1.6,{inner:()=>{for(let k=0;k<5;k++)kL(b,[[-19,-6+k*2.7],[0,-5.4+k*2.9],[18,-7+k*2.7]],0.55,MS_INK);for(let k=0;k<14;k++)kL(b,[[-15+k*2.4,-6+(k*37%5)*2.4],[-13.8+k*2.4,-6+(k*37%5)*2.4]],0.4,'#5a3018');kL(b,[[-18,-6.6],[14,-7.6]],1.5,'#c8904a');}});
    for(const x of [-9,-2.6,4]){kC(b,x,0.4,1.8,MS_INK);kC(b,x,0.4,1.3,'#ffc84a');}for(const [x,y] of [[-12,4],[2,6.4],[9,3.4]]){kDrip(b,x,y-0.6,3+x%2,0.7,'#5ac88a');}
    kIn(b,-6.6,-9.6,-0.1,()=>{msBoneB(b,0,3,0,-2.4,1,'#f2e8d0');for(let k=0;k<3;k++)kL(b,[[-1.6,-1.6+k*1.3],[0,-2+k*1.3],[1.6,-1.6+k*1.3]],0.55,'#f2e8d0');msBoneB(b,1.4,-2,3.4,-4.4,0.6,'#f2e8d0');msBoneB(b,3.4,-4.4,1.5,-6.4,0.6,'#f2e8d0');kIn(b,0,-5,0.08,()=>rkSkull(b,2,{lw:0.7}));kS(b,[[-3.4,-6.6],[-2,-9.4],[0,-8.8],[2,-9.4],[3.4,-6.6],[0,-7.4]],'#2a3a6a',0.8);kC(b,0,-7.8,0.45,MS_GOLD);});});
  c.restore();
  if(K.rage>0)rkP(c,'sc'+Math.ceil(K.rage*3),-20,-38,20,12,b=>{[[[-14,-28],[-10,-24],[-12,-20],[-8,-16]],[[12,-14],[8,-18],[10,-23]],[[-2,-20],[1,-16],[-1,-12],[2,-9]]].slice(0,Math.ceil(K.rage*3)).forEach(L=>{rkCrack(b,L,'#5ae0ff');});});
  c.restore();
  if(limp&&die<0.9){c.globalAlpha*=1-rkU(die,0.6,0.9);c.strokeStyle='rgba(200,240,255,0.9)';c.lineWidth=0.6;for(let i=0;i<8;i++){const u=(die*2+i*0.13)%1;c.globalAlpha*=1;c.beginPath();c.arc(rkSin(i*2.2)*14,2-u*40,0.8+u*1.8,0,TAU);c.stroke();}}
  c.restore();}};
