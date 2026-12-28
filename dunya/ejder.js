/* ================= THE PAPER DRAGON AND THE UNICORN: two mounts that move joint by joint =================
   Their parts are painted once and then only placed, turned and stretched, so both run at whatever rate the screen can show.
   mpBegin picks the size the parts are painted at; mpP paints a part the first time it is asked for. with MP.max set, a frame paints at most that many */
const MP={M:new Map(),k:1,b:0,n:0,max:99},MP_STOP={},MP_K=[1,1.5,2.2,3.2,4.6,6.6,9.5,13];
function mpBegin(c){const m=c.getTransform(),k=Math.hypot(m.a,m.b)||1;let b=0;while(b<MP_K.length-1&&MP_K[b]<k*0.93)b++;MP.b=b;MP.k=MP_K[b];if(MP.M.size>420)MP.M.clear();}
function mpP(c,id,x,y,x2,y2,f){const key=id+'|'+MP.b;let q=MP.M.get(key);if(!q){if(MP.n>=MP.max)throw MP_STOP;MP.n++;const k=MP.k,v=document.createElement('canvas');v.width=Math.ceil((x2-x)*k);v.height=Math.ceil((y2-y)*k);const b=v.getContext('2d');b.scale(k,k);b.translate(-x,-y);b.lineCap=b.lineJoin='round';f(b);q=[v,v.width/k,v.height/k];MP.M.set(key,q);}c.drawImage(q[0],x,y,q[1],q[2]);}
// paints what is still missing for a drawing, n parts a frame, on a canvas nobody sees. true when nothing is missing any more
let MP_D=null;function mpWarm(k,draw,n=2){const c=MP_D||(MP_D=document.createElement('canvas'));c.width=c.height=2;const x=c.getContext('2d');x.setTransform(k*DPR,0,0,k*DPR,0,0);MP.n=0;MP.max=n;try{draw(x);return MP.n===0;}catch(e){if(e!==MP_STOP)oops(e);return e!==MP_STOP;}finally{MP.max=99;}}
const mpAt=(c,x,y,a,f,sx=1,sy=sx)=>{c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!==1||sy!==1)c.scale(sx,sy);f();c.restore();};
const mpEyeK=(t,bl,lx=0,ly=0,wide=0)=>({T:t,blink:bl,ant:0,roar:wide,atk:-1,lx,ly});
// one-off noises of the road
const RFX={
  neigh:(d,t)=>{for(const [q,v] of [[0,0.1],[7,0.06]])AU.tone(d,{t,f:880,f2:430,gl:0.75,type:'sawtooth',det:q,a:0.04,h:0.5,d:0.28,v,bp:1500,q:1.1,vib:13,vibd:95,lin:true});AU.noise(d,{t:t+0.62,bp:900,f2:500,q:1.2,a:0.03,h:0.1,d:0.3,v:0.14,kind:'pink'});},
  toot:(d,t)=>{for(let i=0;i<9;i++)AU.tone(d,{t:t+i*0.055,f:R0(105,150)+i*6,f2:R0(70,95)+i*10,gl:0.05,type:'sawtooth',a:0.004,h:0.02,d:0.04,v:0.2,lp:620+i*60});for(let i=0;i<7;i++)AU.I.glock(d,AU.mtof([72,76,79,84,88,91,96][i]),t+0.12+i*0.05,0.045,0.3);},
  twang:(d,t)=>{AU.tone(d,{t,f:190,f2:520,gl:0.2,type:'triangle',a:0.002,h:0.1,d:0.2,v:0.2});AU.tone(d,{t:t+0.3,f:330,f2:300,gl:0.4,type:'triangle',a:0.002,d:0.55,v:0.24,vib:24,vibd:70});},
  sneeze:(d,t)=>{AU.noise(d,{t,bp:900,f2:1900,q:1.4,a:0.18,d:0.05,v:0.12,lin:true});AU.noise(d,{t:t+0.24,hp:900,f2:3000,a:0.003,h:0.05,d:0.22,v:0.34});},
  chomp:(d,t)=>{for(let i=0;i<3;i++){AU.noise(d,{t:t+i*0.15,bp:1900-i*250,q:1.3,d:0.05,v:0.24});AU.tone(d,{t:t+i*0.15,f:240,f2:120,gl:0.05,type:'square',a:0.002,d:0.05,v:0.07,lp:900});}},
  gulp:(d,t)=>{AU.tone(d,{t,f:420,f2:110,gl:0.16,type:'sine',a:0.006,h:0.05,d:0.12,v:0.32});AU.tone(d,{t:t+0.17,f:120,f2:230,gl:0.07,type:'sine',a:0.004,d:0.1,v:0.2});},
  crackers:(d,t)=>{for(let i=0;i<13;i++){const s=t+i*0.05+Math.random()*0.03;AU.noise(d,{t:s,bp:R0(1200,3600),q:0.8,a:0.001,d:0.045,v:R0(0.1,0.26)});}},
  burn:(d,t)=>{AU.noise(d,{t,lp:1500,f2:420,a:0.04,h:0.45,d:0.35,v:0.34,kind:'brown'});for(let i=0;i<9;i++)AU.noise(d,{t:t+0.08+i*0.07+Math.random()*0.03,bp:R0(1400,3400),q:1.1,a:0.001,d:0.03,v:R0(0.05,0.12)});AU.noise(d,{t,bp:2400,f2:900,q:0.7,a:0.04,h:0.4,d:0.3,v:0.13});},
  clonk:(d,t)=>{for(const r of [1,2.7,4.1])AU.tone(d,{t,f:620*r,type:'sine',a:0.001,d:0.3/r,v:0.16/r});AU.noise(d,{t,lp:1400,d:0.05,v:0.3});}};
const R0=(a,b)=>a+Math.random()*(b-a),roadFx=(n,v=0.8)=>{try{if(AU.A)(RFX[n]||TRIP.F[n])(AU.out('sfx',{v}),AU.now()+0.01);}catch(e){oops(e);}};

/* ---------- the dragon. thirty hoops of patched paper on a string. the head flies, every hoop goes exactly where the head has been ---------- */
const DGR={r:'#e23a34',d:'#9a1c34',g:'#ffc23a',t:'#1fb8a8',w:'#fff0d0'},DG_N=30,DG_S=5.2;
// where the hoops are now: walk back along the flight, through air that streams by at v
function dragonSpine(t,path,v){const L=[],h=1/80;let [x0,y0]=path(t),q=0,acc=0;L.push([x0,y0]);while(L.length<=DG_N&&q<6){q+=h;const p=path(t-q),x=p[0]-v*q,y=p[1],d=Math.hypot(x-x0,y-y0);if(d>1e-6){let a=acc+d;while(a>=DG_S&&L.length<=DG_N){const u=1-(a-DG_S)/d;L.push([x0+(x-x0)*u,y0+(y-y0)*u]);a-=DG_S;}acc=a;}x0=x;y0=y;}
  while(L.length<=DG_N){const e=L[L.length-1];L.push([e[0]-DG_S,e[1]]);}
  const O=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(DG_N,i+1)];return Math.atan2(a[1]-b[1],a[0]-b[0]);});
  const Q=L.map((p,i)=>{const w=Math.sin(t*5.4-i*0.46)*Math.min(1,i/7)*(1.5+i*0.13);return [p[0]-Math.sin(O[i])*w,p[1]+Math.cos(O[i])*w];});
  return Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(DG_N,i+1)];return [p[0],p[1],Math.atan2(a[1]-b[1],a[0]-b[0])];});}
const dgR=i=>i<8?0.74+0.26*Math.sin(i/8*Math.PI/2):1-0.68*Math.pow((i-8)/(DG_N-8),1.35);
function dgHoop(b,v){const {r,d,g,w}=DGR,gold=v===1;kS(b,[[-5.6,-8.4],[0,-9.3],[5.4,-8.1],[6.9,0],[5.4,8.1],[0,9.3],[-5.6,8.4],[-7,0]],gold?'#f0a02c':r,1.3,{sd:0.12,inner:()=>{
    const q=b.createRadialGradient(0,-1,0,0,-1,9);q.addColorStop(0,'rgba(255,190,90,0.26)');q.addColorStop(1,'rgba(255,170,60,0)');b.fillStyle=q;b.fillRect(-9,-11,18,22);
    b.fillStyle=w;b.beginPath();b.moveTo(-9,4.2);b.quadraticCurveTo(0,6,9,4);b.lineTo(9,12);b.lineTo(-9,12);b.closePath();b.fill();kL(b,[[-9,4.2],[0,5.8],[9,4]],0.7,d);for(const x of [-4,0,4])kL(b,[[x,5.6],[x+0.6,10]],0.5,'rgba(150,70,50,0.55)');
    for(let y=-6;y<4;y+=3)for(let x=-6;x<7;x+=3.6){const ox=(Math.round(y/3)&1)*1.8;b.beginPath();b.arc(x+ox,y,1.7,0.1,Math.PI-0.1);b.lineWidth=0.55;b.strokeStyle=gold?'rgba(150,40,30,0.7)':'rgba(255,200,80,0.8)';b.stroke();}
    b.fillStyle='rgba(90,10,40,0.32)';b.fillRect(-8,-11,3.4,22);
    if(v===2){kIn(b,0.6,-2.6,-0.2,()=>{b.fillStyle='#efe6cf';b.fillRect(-4,-3,8,6);b.fillStyle='rgba(60,50,60,0.6)';for(let k=0;k<4;k++)b.fillRect(-3.2,-2.2+k*1.3,k===3?3.4:6.4,0.55);b.fillStyle='rgba(255,244,190,0.7)';b.fillRect(-5.6,-3.6,3,1.5);b.fillRect(2.6,2.2,3,1.5);});}
    if(v===3){kL(b,[[-3,-6],[3.4,-1]],0.7,'#3a0a1e');for(let k=0;k<4;k++)kL(b,[[-2.6+k*1.7,-4.4+k*1.3-1.3+0.5],[-1.6+k*1.7,-6+k*1.3+2.2]],0.55,'#3a0a1e');}}});}
const dgFlame=(b,L,w,col,c2)=>kS(b,[[-w*0.5,0],[-w*0.62,-L*0.3],[-w*0.2,-L*0.62],[-w*0.75,-L,1],[w*0.32,-L*0.66],[w*0.62,-L*0.28],[w*0.5,0]],col,1,{inner:()=>kL(b,[[0,0],[w*0.08,-L*0.4],[-w*0.2,-L*0.8]],w*0.22,c2)});
function dgLeg(c,t,ph,far,s=1){const sw=Math.sin(t*3.4+ph),a=0.5+sw*0.5,k=-0.95+Math.sin(t*3.4+ph-1)*0.45,cl=far?'#a3262e':DGR.r,f=far?'f':'n';c.save();c.scale(s,s);c.rotate(a);mpP(c,'dgT'+f,-6,-4,6,14,b=>{rkTap(b,[[0,-1],[0.6,4],[0,11]],8.6,5,cl,{lw:1.1,inner:()=>{for(let y=0;y<10;y+=2.6)for(const x of [-2,1.4]){b.beginPath();b.arc(x+(y%5?0.8:0),y,1.3,0.1,Math.PI-0.1);b.lineWidth=0.5;b.strokeStyle='rgba(255,200,80,0.7)';b.stroke();}}});});c.translate(0,10);c.rotate(k);
  mpP(c,'dgS'+f,-8,-4,9,20,b=>{for(const q of [-0.5,0,0.5])kIn(b,-2.4,2+q*3,-1.9+q,()=>dgFlame(b,5.4,2.6,far?'#b8842a':DGR.g,'rgba(255,255,255,0.4)'));rkTap(b,[[0,-1],[-0.3,5],[0,10]],5,3.4,cl,{lw:1.1});kR(b,-2.8,7,5.6,2.6,1,far?'#b8842a':DGR.g,0.9);
    for(const [q,l] of [[-0.75,5],[-0.1,6],[0.55,5.4],[2.3,3.4]])kIn(b,0,10.6,-q,()=>{rkTap(b,[[0,0],[0.3,l*0.5],[0,l]],3,2,far?'#b8842a':DGR.g,{lw:0.8});kS(b,[[-1,l-0.6,1],[1.4,l+3.4,1],[1.1,l-0.6,1]],DGR.w,0.7);});});c.restore();}
// under the paper there has to be somebody holding the sticks
function dgDancer(c,t,i,sw){c.save();c.rotate(sw);const ph=t*11+i*1.7,hop=Math.abs(Math.sin(ph))*1.2;mpP(c,'dgPole',-2,-2,2,20,b=>{kT(b,[[0,-1],[0,18]],1.7,'#8a4a2a');for(let y=2;y<17;y+=5)kL(b,[[-0.8,y],[0.8,y-0.8]],0.5,'#ffd07a');});c.translate(0,-hop);
  for(const s of [0,1]){const a=Math.sin(ph+s*Math.PI)*0.95-0.1,k=0.75+0.65*Math.cos(ph+s*Math.PI);mpAt(c,3.1,25.4,-a,()=>{mpP(c,'dgB1',-2,-2,2,7,b=>msBoneB(b,0,0,0,5,0.75,s?'#efe4c8':'#efe4c8'));c.translate(0,5);c.rotate(k);mpP(c,'dgB2',-2,-2,5,8,b=>{msBoneB(b,0,0,0,4.6,0.65,'#efe4c8');kR(b,-0.9,4.6,4,1.7,0.7,'#c8283a',0.7);});});}
  mpP(c,'dgSk'+i%2,-4,5,11,28,b=>{const bn='#efe4c8';kI(b,[[3.2,18],[3.4,21.6],[3.1,25.4]],1,bn);for(let k=0;k<3;k++)kI(b,[[1,18.6+k*1.7],[3.4,19.4+k*1.7],[5.6,18.4+k*1.7]],0.75,bn);kI(b,[[1.4,25.4],[3.1,26],[4.8,25.4]],1.4,bn);kI(b,[[1.2,18],[-1.2,16.6],[0,13.8]],0.85,bn);kI(b,[[5.2,18],[4.2,15.4],[0.2,16.6]],0.85,bn);
    kIn(b,3.8,13.8,0.08,()=>{rkSkull(b,3.3,{lw:0.9,miss:i%2?1:-2});if(i%2){kR(b,-3.8,-3.6,7.6,1.4,0.5,'#c8283a',0.7);kS(b,[[-3.6,-3.2,1],[-7,-4.8],[-6.4,-2,1]],'#c8283a',0.6);}else kS(b,[[-4.4,-2.8,1],[0,-7,1],[4.4,-2.8,1]],DGR.g,0.8);});});c.restore();}
/* o: path(t) in units, v: air speed, mouth 0..1, bulge: how many hoops down the pearl is (or null), pearl [x,y], fire 0..1, look, rider(c) at hoop DG_SEAT */
const DG_SEAT=7;
/* the breath: some forty licks of flame, each born at the teeth, thrown forward, swelling, curling up and tearing off. they are laid over one another
   colour by colour, so together they are one fire with a dark edge and a white heart. a: seconds since it began, d: how long he keeps blowing */
const DG_FI=[[1.16,1,'#c81e1e',0],[0.94,0.98,'#ff5a1a',0.06],[0.7,0.86,'#ffa324',0.22],[0.46,0.66,'#ffdf4e',0.34],[0.25,0.44,'#fffbe0',0.4]];
function dgFire(c,t,a,d){const LF=0.5,LEN=104,N=44,Q=[],on=clamp(a/0.06,0,1)*clamp((d-a)/0.08,0,1);if(a<0||a>d+LF)return;
  for(let i=0;i<N;i++){const p=a/LF+i/N,g=Math.floor(p),v=p-g,b=(g-i/N)*LF;if(b<0||b>d)continue;const h=i*17+g*91,z=srand(h)*2-1,e=1-(1-v)**1.7,x=e*LEN*(0.78+0.34*srand(h+1)),w=Math.sin(v*7-t*13+i*0.4)*3.4*v,y=z*(1.6+19*v)+w-15*v*v,rr=(2.6+12.5*Math.sin(Math.min(1,v*1.25)*Math.PI*0.62))*(1-0.86*smooth(clamp((v-0.5)/0.5,0,1)))*(0.75+0.5*srand(h+2));Q.push([x,y,rr,z*0.42*(0.4+v)-0.55*v*v+Math.sin(t*19+i)*0.12,v,srand(h+3)<0.5?-1:1]);}
  c.save();c.lineJoin=c.lineCap='round';rkGlow(c,6,0,26,'#ffd06a',0.9*on);for(const [x,q,k] of [[24,34,0.5],[56,42,0.42]]){const v=x/LEN*LF;if(a>v&&a<d+v)rkGlow(c,x,-3,q,'#ff7a1e',k);}
  // smoke rolls off the far end first, behind everything
  for(const [x,y,rr,an,v] of Q)if(v>0.62&&rr>1.4)rkPuff(c,x+7,y-7*v,rr*0.95,"#4a3440",1-v);
  const lick=(p,x,y,l,w,an,cu)=>{const ca=Math.cos(an),sa=Math.sin(an),q=(u,v)=>[x+u*ca-v*sa,y+u*sa+v*ca];p.moveTo(...q(-w*0.95,0));p.bezierCurveTo(...q(-w*0.9,-w*0.95),...q(w*0.5,-w*1.15),...q(l*0.5,-w*(0.55-0.3*cu)));p.quadraticCurveTo(...q(l*0.76,-w*(0.3-0.42*cu)),...q(l,w*0.72*cu));p.quadraticCurveTo(...q(l*0.72,w*(0.5+0.3*cu)),...q(l*0.42,w*(0.74+0.2*cu)));p.bezierCurveTo(...q(w*0.3,w*1.15),...q(-w*0.9,w*0.95),...q(-w*0.95,0));p.closePath();};
  DG_FI.forEach(([k,far,col,cool],j)=>{const p=new Path2D();let n=0;for(const [x,y,rr,an,v,cu] of Q){if(v>far)continue;const w=rr*k*(1-cool*v);if(w<0.5)continue;lick(p,x*(1-j*0.035),y*(1-j*0.13),w*(2.1+1.5*v),w,an,cu);n++;}
    if(on>0.05&&j){const w=[0,5.4,4.3,3.1,2][j]*(0.85+0.15*Math.sin(t*40+j)),l=[0,34,30,25,19][j]*on;p.moveTo(-3,-w*0.7);p.bezierCurveTo(l*0.3,-w*1.2,l*0.6,-w*1.5,l,0);p.bezierCurveTo(l*0.6,w*1.5,l*0.3,w*1.2,-3,w*0.7);p.closePath();n++;}
    if(!n)return;if(!j){c.lineWidth=3.2;c.strokeStyle='#3a0818';c.stroke(p);}c.fillStyle=col;c.fill(p);});
  // sparks outrun it
  for(let i=0;i<16;i++){const p=a/0.62+i/16,g=Math.floor(p),v=p-g,b=(g-i/16)*0.62;if(b<0||b>d)continue;const h=i*31+g*57,x=(1-(1-v)**2)*(70+70*srand(h)),y=(srand(h+1)-0.5)*(8+52*v)-12*v+14*v*v,q=(0.7+1.3*srand(h+2))*(1-v*0.8);c.fillStyle=v<0.4?'#fff6c0':v<0.7?'#ffc23a':'#ff6a24';c.beginPath();c.ellipse(x,y,q*1.7,q*0.6,(y>0?0.25:-0.35)*(1-v),0,TAU);c.fill();}
  c.restore();}
function dragonDraw(c,t,P,o={}){const path=o.path||(q=>[Math.sin(q*0.9)*3,Math.sin(q*2.1)*5+Math.sin(q*1.27+1)*4]),L=dragonSpine(t,path,o.v||62),bul=i=>o.bulge==null?0:Math.exp(-Math.pow((i-o.bulge)/1.7,2)),wd=o.thin||1;
  c.lineJoin=c.lineCap='round';
  for(let n=0;n<5;n++){const i=5+n*5,p=L[i];if(o.lost===n)continue;mpAt(c,p[0]-Math.sin(p[2])*5*dgR(i),p[1]+Math.cos(p[2])*5*dgR(i),p[2],()=>dgDancer(c,t,n,Math.sin(t*3-n)*0.12-clamp((L[i-1][2]-L[Math.min(DG_N,i+1)][2])*0.8,-0.5,0.5)),0.96);}
  for(const [i,ph] of [[21,2.2],[10,0]])mpAt(c,L[i][0],L[i][1],L[i][2]-0.25,()=>{c.translate(1,3*dgR(i));dgLeg(c,t,ph,true,0.86);});
  // the end of the string: three rags in the wind
  {const e=L[DG_N];for(const q of [-1,1,0])mpAt(c,e[0],e[1],e[2]-Math.PI/2+q*0.55+Math.sin(t*7-9+q)*0.24,()=>mpP(c,'dgTl'+q,-7,-26,7,3,b=>dgFlame(b,q?17:23,q?7:8,q?DGR.t:DGR.g,'rgba(255,255,255,0.45)')));}
  for(let i=DG_N;i>=1;i--){const p=L[i],k=dgR(i),g=bul(i),v=i%5===3?1:i===12||i===23?2:i===17?3:0;c.save();c.translate(p[0],p[1]);c.rotate(p[2]);
    if(i%2===0&&i<DG_N-1&&!(i>DG_SEAT-2&&i<DG_SEAT+3))mpAt(c,-1,-7*k,-0.32+Math.sin(t*6-i*0.5)*0.2,()=>mpP(c,'dgF',-8,-15,6,2,b=>dgFlame(b,12,6.6,DGR.t,DGR.g)),0.5+0.5*k);
    c.scale(0.55+0.45*k+g*0.15,k*(1+g*0.55));mpP(c,'dgH'+v,-9,-12,9,12,b=>dgHoop(b,v));if(g>0.1)rkGlow(c,0,0,13,'#fff0a0',g*0.9);c.restore();}
  for(const [i,ph] of [[20,3.6],[9,1.5]])mpAt(c,L[i][0],L[i][1],L[i][2]-0.25,()=>{const k=dgR(i);c.translate(0,2.4*k);dgLeg(c,t,ph,false,0.92);mpP(c,'dgHn',-9,-9,9,9,b=>{const q=b.createRadialGradient(-1.6,-2.4,0,0,0,7);q.addColorStop(0,'#ff7a5a');q.addColorStop(0.5,DGR.r);q.addColorStop(1,DGR.d);b.beginPath();b.arc(0,0,6.4,0,TAU);b.fillStyle=q;b.fill();b.lineWidth=1.2;b.strokeStyle=MS_INK;b.stroke();for(const [r,l] of [[4.4,0.8],[2.4,0.8]]){b.beginPath();b.arc(0,0.2,r,-0.5,4.2);b.lineWidth=l;b.strokeStyle=DGR.g;b.stroke();}for(let s=0;s<8;s++){const a2=s/8*TAU;kL(b,[[Math.cos(a2)*5.4,Math.sin(a2)*5.4],[Math.cos(a2)*7.4,Math.sin(a2)*7.4]],0.6,DGR.w);}},k);});
  if(o.rider){const p=L[DG_SEAT];mpAt(c,p[0],p[1],p[2],()=>o.rider(c));}
  // the head
  const h=L[0],m=o.mouth??(0.18+0.14*Math.max(0,Math.sin(t*2.3))),a=h[2]*0.75+(o.nod||0)+Math.sin(t*5.4+0.5)*0.05;c.save();c.translate(h[0],h[1]);c.rotate(a);c.scale(1.12,1.12);
  for(let q=0;q<7;q++)mpAt(c,-3+Math.sin(q)*1.4,-2,-2.75+q*0.42+Math.sin(t*6.2-q*0.8)*0.17,()=>mpP(c,'dgM'+q%2,-8,-24,8,3,b=>dgFlame(b,q%2?17:21,q%2?7:8,q%2?DGR.g:DGR.t,'rgba(255,255,255,0.45)')));
  mpAt(c,2,2,m*0.75,()=>{mpAt(c,17,5,0.2+Math.sin(t*5.5)*0.2+Math.PI,()=>mpP(c,'dgBr',-6,-13,6,3,b=>dgFlame(b,10,6,DGR.w,DGR.g)));mpP(c,'dgJ',-6,-6,28,10,b=>{kS(b,[[-3.4,-1.2],[4,1.4],[14,0.8],[23,-1.4,1],[24.4,2],[17,6.2],[6,7.2],[-3.4,5.2]],DGR.r,1.25,{inner:()=>{b.fillStyle=DGR.w;b.beginPath();b.moveTo(-4,4);b.quadraticCurveTo(10,7,25,2);b.lineTo(25,10);b.lineTo(-4,10);b.fill();}});for(const [x,l] of [[8,3],[11.4,3.4],[15,3],[18.4,3.4],[21.8,4.6]])kS(b,[[x-1.4,1.2,1],[x+0.2,1-l,1],[x+1.3,1,1]],'#fffbe8',0.6);});});
  if(m>0.24){const s=Math.min(1,m*1.5);c.fillStyle='#3a0414';c.beginPath();c.moveTo(3,1);c.lineTo(22,-1);c.lineTo(20*Math.cos(m*0.75)+2,2+20*Math.sin(m*0.75)-1);c.closePath();c.fill();const w=Math.sin(t*9)*1.4;for(const [q,cl] of [[4,MS_INK],[2.6,'#ff5a8a']])kL(c,[[4,3],[13,3+7*s*0.7],[21+5*s,4+7*s+w]],q,cl);}
  mpP(c,'dgHd',-18,-34,34,8,b=>{for(const [x,y,a2,s] of [[4,-10,-0.1,0.86],[0,-9.6,-0.42,1]])kIn(b,x,y,a2,()=>{const cl=s<1?'#c88a2a':DGR.g;rkTap(b,[[-1.4,-5],[0.6,-9],[0.4,-13.6]],2.6,1,cl,{lw:0.9});rkTap(b,[[-5.4,-10],[-9.6,-10.4],[-12.4,-13]],2.2,0.8,cl,{lw:0.9});rkTap(b,[[0,2],[-1,-3.6],[-4.6,-9.4],[-6.4,-16]],3.4,1.1,cl,{lw:1});},s);kS(b,[[-6,-6],[-12,-9.4],[-13.4,-4.6],[-6.6,-2]],DGR.t,1);
    kS(b,[[-8.4,-1.6],[-7.4,-9],[0,-13],[8,-12.4],[12.6,-9],[19,-8.8],[25.6,-10.4],[30,-7.2],[29.6,-3],[26,-0.4,1],[14,0.6],[4,2.6],[-3.6,5.6]],DGR.r,1.45,{sd:0.12,inner:()=>{for(let k=0;k<4;k++)kL(b,[[14+k*2.8,-9],[13.4+k*2.8,-6.6],[14.6+k*2.8,-4.6]],0.8,DGR.d);for(let k=0;k<6;k++){b.beginPath();b.arc(-5+k*2.2,-1+(k%2)*2.4,1.6,0.1,3);b.lineWidth=0.6;b.strokeStyle=DGR.g;b.stroke();}kL(b,[[3,2],[14,-0.8],[26,-1.8]],1.6,DGR.w);}});
    for(const [x,l] of [[11,2.8],[14.4,3.4],[17.8,2.8],[21.2,3.4],[25,6.2]])kS(b,[[x-1.5,-0.6,1],[x+0.1,l,1],[x+1.5,-0.9,1]],'#fffbe8',0.65);
    kS(b,[[22.6,-9],[26,-12.6],[30.4,-10.6],[30.6,-6.4],[27,-5]],DGR.g,1.1);kC(b,28,-8,1.5,'#4a1020',1.1,-0.3);
    kS(b,[[2.6,-1],[5,2.4],[9.6,1.6],[7,5],[1.4,6],[-2.6,2]],DGR.t,0.9);});
  rkEye(c,9,-9.6,4.7,mpEyeK(t,t%3.7<0.13,o.look?o.look[0]:0.7,o.look?o.look[1]:0.1,m>0.6?1:0),{w:'#fff4d0',i:'#f0a020',lid:DGR.t,slit:1,op:0.84,side:1,ang:0.22});
  mpP(c,'dgBw',0,-24,20,-8,b=>dgFlameBrow(b));
  // whiskers: long, and never quite where the head is
  for(const s of [0,1]){const w=q=>Math.sin(t*4.2-q*1.5+s*1.3)*(1+q*2.2),Q=[[27,-5],[33,-6+s*5+w(0.4)],[27+s*3,3+s*7+w(1)],[15+s*4,7+s*9+w(1.7)],[4+s*3,5+s*12+w(2.4)]];kL(c,Q,2.1,MS_INK);kL(c,Q,1.1,s?DGR.g:'#ffe08a');}
  if(o.fire){c.save();c.translate(19,1+m*7);c.rotate(0.1+m*0.1);dgFire(c,t,o.fire[0],o.fire[1]);c.restore();}
  c.restore();
  if(o.pearl){const [x,y]=o.pearl;rkGlow(c,x,y,17,'#ffe9a0',0.9);for(let q=0;q<3;q++)mpAt(c,x,y,-1.57+q*0.5-0.5+Math.sin(t*8+q)*0.15,()=>mpP(c,'dgPf',-5,-16,5,0,b=>dgFlame(b,12,6,'#ff8a2a','#ffe27a')));mpAt(c,x,y,0,()=>mpP(c,'dgPl',-7,-7,7,7,b=>{msBall(b,0,0,5,5,'#dff4ff',0,1.1);kL(b,[[-1.6,-3],[0.4,-1],[-0.8,1],[1,3]],0.5,'rgba(60,80,120,0.7)');}));}
  return L;}
function dgFlameBrow(b){kS(b,[[2.6,-9.4,1],[5,-13.4],[9.4,-14.6],[12,-19.4,1],[13.4,-14.2],[17.6,-16.4,1],[16.6,-11.4],[13,-9.2],[8,-11.6]],DGR.g,1,{inner:()=>kL(b,[[5,-11.6],[9,-13],[14,-11.4]],0.8,'#fff2b8')});}
// passing by: behind the menu and in the sky of a planet
WX.serpent={art:(c,t,P,e)=>{mpBegin(c);c.save();c.translate(30,0);c.scale(0.62,0.62);dragonDraw(c,t,P,{});c.restore();},mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.14,H*0.32),max:(W+560*AS())/82,sd:Math.random()*99};},
  draw(e,t,c,P){const s=AS()*1.05;if(!e.w){e.w=mpWarm(s,x=>{mpBegin(x);dragonDraw(x,1,P,{pearl:[0,0],mouth:0.9});},3);return;}const x=e.d>0?-60+e.t*82:W+60-e.t*82;c.save();c.translate(x,e.y);c.scale(e.d*s,s);mpBegin(c);const p=(e.t*0.42)%1,T=t+e.sd,ph=e.t/e.max,at=q=>[Math.sin(q*0.9)*5,Math.sin(q*1.9)*7+Math.sin(q*1.13)*6],pr=e.sw?null:(z=>[z[0]+42+Math.sin(T*2)*3,z[1]+Math.sin(T*3)*5])(at(T+0.2)),near=clamp((ph-0.42)/0.06,0,1);
    if(ph>0.48&&!e.sw){e.sw=e.t;roadFx('gulp',0.4);}const b=e.sw?(e.t-e.sw)*15:null;if(b>DG_N&&!e.bb){e.bb=1;}
    dragonDraw(c,T,P,{path:at,v:58,mouth:e.sw?(e.t-e.sw<0.1?0.1:undefined):0.2+0.75*near,pearl:pr&&[pr[0]-24*near,pr[1]*(1-near)+at(T)[1]*near],bulge:b!=null&&b<=DG_N+2?b:null});c.restore();void p;}};

/* the trip: after the pearl, once round a loop. he gets it, or gets a cold */
const dgK=()=>rideK()*2.6,dgLen=()=>bgTrans&&bgTrans.style==='dragon'?bgTrans.max*CL_B:LASTG.dgD||4;
function dgPath(D){const k=dgK(),r=H*0.155/k,X=W/k,Y=H/k;return T=>{const u=T/D,e=eOut(clamp(u/0.3,0,1)),v=clamp((u-0.36)/0.3,0,1),l=smooth(v)*TAU,f=1-smooth(clamp((u-0.82)/0.18,0,1)),off=Math.max(0,T-D-0.1),x=X*(-0.72+1.3*e-0.05*smooth(clamp((u-0.7)/0.3,0,1)))+Math.sin(T*1.7)*3*f+Math.sin(l)*r*1.35,y=Y*(0.68-0.34*smooth(clamp((u-0.35)/0.65,0,1)))+(Math.sin(T*2.6)*7+Math.sin(T*1.5+1)*6)*f-r*1.15*(1-Math.cos(l));return [x+off*off*X*0.75,y-off*off*Y*0.3];};}
function dgPlay(T,D,B){const u=T/D,path=dgPath(D),o={path,v:W*0.3/dgK()};if(B.mode===0){const ts=0.72,[x,y]=path(T+0.1),near=clamp((u-ts+0.07)/0.07,0,1),[hx,hy]=path(T);if(u<ts){const lead=34-10*near;const p2=path(T+0.24),a=Math.atan2(p2[1]-hy,p2[0]-hx+14);o.pearl=[hx+Math.cos(a)*(lead+Math.sin(T*3)*3),hy+Math.sin(a)*lead+Math.sin(T*4)*2*(1-near)];o.mouth=0.2+0.8*near;}else{o.bulge=(u-ts)*D*24;if(o.bulge>DG_N+2)o.bulge=null;o.mouth=u<ts+0.03?0:undefined;}}
  else{const v=clamp((u-0.68)/0.05,0,1),fa=(u-0.735)*D,fd=0.13*D,w=clamp(fa/fd,0,1);if(u>0.68&&u<0.735){o.nod=-0.4*v;o.mouth=0.8*v;}else if(w>0&&w<1){o.nod=0.12-0.16*w+Math.sin(T*46)*0.025;o.mouth=0.92+0.08*Math.sin(T*38);}else if(u>=0.865){o.look=[-0.8,0.8];o.mouth=0.5*Math.exp(-(fa-fd)*3)+0.1;}if(fa>0&&fa<fd+0.5)o.fire=[fa,fd];}
  return o;}
const dgWiz=(c,t)=>(hvWiz(c,0,-14,0.31),sliced)(c,'dgWz',(q,w)=>drawWizSide(q,w,0,-7.6,0,0.31,'sit'),t,34);
function hopDragon(c,D,t,tt,u){const B=bgTrans,P=D.P,k=dgK(),L=LASTG.dgD=dgLen(),T=tt,at=(q,v,f)=>{if(u>=v&&!B[q]){B[q]=1;f();}};if(B.mode==null){B.mode=B.vr==null?memNext('typist_ejder',2):B.vr===1?1:0;hopScn();}
  hopScene(c,D,tt,u,W*0.3+140,0);if(u<0.12){c.globalAlpha=1-smooth(u/0.12);c.drawImage(prevBg,0,0,W,H);c.globalAlpha=1;}if(u>0.8){const v=smooth((u-0.8)/0.18),z=1.14-0.14*v;c.save();c.globalAlpha=v;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);c.restore();}
  if(!B.warm&&u<0.09){B.warm=mpWarm(k,x=>{mpBegin(x);dragonDraw(x,1,P,{pearl:[0,0],mouth:1,fire:0});},5);return;}
  if(B.mode===0){at('s1',0.72,()=>roadFx('gulp',0.9));at('s2',0.93,()=>roadFx('crackers',0.8));}else{at('s1',0.67,()=>roadFx('sneeze',0.7));at('s2',0.735,()=>roadFx('burn',0.8));}
  c.save();c.scale(k,k);mpBegin(c);const o=dgPlay(T,L,B);o.rider=x=>dgWiz(x,t);const S=dragonDraw(c,t,P,Object.assign(o,{path:(p=>q=>p(q-t+T))(o.path)}));
  if(B.mode===0&&u>0.93){const e=S[DG_N],v=(u-0.93)/0.07;for(let q=0;q<14;q++){const a=q*2.4,d=6+30*eOut(v)*(0.5+0.5*srand(q));pSparkle(c,e[0]+Math.cos(a)*d,e[1]+Math.sin(a)*d,3*(1-v*0.5),q%3?'#ffd24a':'#ff6a5a');}}
  if(B.mode===1&&u>0.865){const h=S[0];for(let q=0;q<4;q++){const v=(T*1.2+q/4)%1;rkPuff(c,h[0]+22-v*12,h[1]-4-v*18,3+v*6,'#5a5058',1-v);}}c.restore();}
LAND.dragon={hit:0.46,max:1.5,cut:1,hitFx:(g,px,fy,P)=>LAND.ray.hitFx(g,px,fy,P),draw(c,u,q,v,A,t,g,px,fy,P){const k=dgK(),D=LASTG.dgD||4,T=D+u,path=dgPath(D);c.save();c.scale(k,k);mpBegin(c);const S=dragonDraw(c,t,P,{path:z=>path(z-t+T),v:W*0.3/k});c.restore();if(!A.dgS){const p=dragonSpine(D,path,W*0.3/k)[DG_SEAT];A.dgS=[p[0]*k+Math.sin(p[2])*9*k,p[1]*k-9*k];}
    const x0=A.dgS[0]-px,y0=A.dgS[1]+24-fy,s0=0.31*k,s=s0+(1-s0)*q,[sx,sy]=landSq(v);landWiz(c,t,g,px,fy,v<0?x0*(1-q):0,v<0?y0*(1-q*q)-Math.sin(q*Math.PI)*H*0.07:0,v<0?smooth(q)*TAU:0,s*sx,s*sy);void S;}};
// the next variant of something, in turn, also across visits
const memNext=(k,n)=>{const last=memGet(k).slice(-Math.max(1,Math.floor(n*0.6))),L=[...Array(n).keys()].filter(i=>!last.includes(i)),v=L[Math.floor(Math.random()*L.length)];memPut(k,v,8);return v;};

/* ---------- the unicorn. nineteen years in show business. the horn is on an elastic. ground under its hooves is at y 27 ---------- */
const UNI={w:'#f7eefc',s:'#c9b2e4',h:'#ffc23a',m:['#ff4a7a','#ff9a3a','#ffe04a','#5ae08a','#4ab8ff','#a86aff']};
// a hoof on its way: down for a third of the stride, then up and forward. p 0..1 -> how far ahead, how high
const uniFoot=p=>{p=((p%1)+1)%1;if(p<0.3){const u=p/0.3;return [14-27*u,0];}const u=(p-0.3)/0.7,e=u*u*(3-2*u);return [-13+27*e,Math.sin(Math.pow(u,0.8)*Math.PI)*(9+3*Math.sin(u*Math.PI))];};
function uniLeg(c,hx,hy,p,front,far,o){const [fx,fy]=o.kick&&!front?[-26-6*o.kick,14+6*o.kick]:uniFoot(p),A=far?'f':'n',a=11,b=11,gx=hx+fx*(o.st??1)+(front?1:-1),gy=23-fy*(o.st??1),E=rkElb(hx,hy,gx,gy,a,b,front?-1:1),an=Math.atan2(E[1]-hy,E[0]-hx)-Math.PI/2,bn=Math.atan2(E[3]-E[1],E[2]-E[0])-Math.PI/2,col=far?'#b9a2d8':UNI.w;
  mpAt(c,E[0],E[1],bn,()=>{mpP(c,'uS'+A,-6,-4,6,13,q=>{rkTap(q,[[0,-1],[-0.3,4],[0,10.6]],5.4,3.8,col,{lw:1.1});kC(q,0.7,0.2,1.7,msRgba(UNI.s,0.6));});});
  mpAt(c,E[2],E[3],bn*0.45+(fy>1?0.5*Math.min(1,fy/6):0),()=>mpP(c,'uH'+A,-6,-4,7,8,q=>{for(const [x,l] of [[-3,4],[-1,5],[2,3.6]])kS(q,[[x-1.4,-2],[x-1.8,l-1.4],[x-0.6,l-0.4,1],[x+1.4,-1]],col,0.7);kS(q,[[-2.3,0.2,1],[2.2,0,1],[4.4,4.9,1],[-3,5,1]],far?'#b8862a':UNI.h,1.1,{gloss:1,inner:()=>kL(q,[[1.4,2],[2.4,3.4],[2,5]],0.5,'rgba(90,40,20,0.8)')});}));
  mpAt(c,hx,hy,an,()=>{mpP(c,(front?'uTf':'uTh')+A,-10,-9,10,15,q=>rkTap(q,front?[[0,-4],[0.1,-2],[0.3,0.4],[0.4,4],[0.2,8],[0,11]]:[[0,-5],[-0.3,-3],[-0.7,0],[-0.8,3],[-0.4,7],[0,11]],front?9:13.4,5.2,col,{lw:1.15,f:u=>u<0.3?0.45+0.55*Math.sqrt(u/0.3):1,inner:()=>{if(!far)kL(q,[[1.8,2],[1,6],[1.4,9]],0.8,msRgba(UNI.s,0.8));}}));});}
// strands of hair in the wind of its own speed
function uniHair(c,t,x,y,a,L,w,i,wild){const Q=[];for(let j=0;j<=6;j++){const u=j/6,b=a+Math.sin(t*7.2-j*0.95+i*0.7)*(0.1+0.4*u)*wild+u*0.24;Q.push(j?[Q[j-1][0]+Math.cos(b)*L/6,Q[j-1][1]+Math.sin(b)*L/6]:[x,y]);}
  const N=[],M=[];for(let j=0;j<=6;j++){const p=Q[Math.max(0,j-1)],q=Q[Math.min(6,j+1)],d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,k=w*(0.16+1.04*Math.sin(Math.min(1,j/6*1.05)*2.5))*(1-Math.pow(j/6,3))/2+0.12;N.push([Q[j][0]-(q[1]-p[1])/d*k,Q[j][1]+(q[0]-p[0])/d*k]);M.push([Q[j][0]+(q[1]-p[1])/d*k,Q[j][1]-(q[0]-p[0])/d*k]);}
  const pt=()=>{c.beginPath();c.moveTo(N[0][0],N[0][1]);for(let j=1;j<6;j++)c.quadraticCurveTo(N[j][0],N[j][1],(N[j][0]+N[j+1][0])/2,(N[j][1]+N[j+1][1])/2);c.lineTo(Q[6][0],Q[6][1]);for(let j=5;j>0;j--)c.quadraticCurveTo(M[j][0],M[j][1],(M[j][0]+M[j-1][0])/2,(M[j][1]+M[j-1][1])/2);c.lineTo(M[0][0],M[0][1]);c.closePath();};
  pt();c.lineWidth=1.5;c.strokeStyle=MS_INK;c.stroke();c.fillStyle=UNI.m[i%6];c.fill();c.beginPath();c.moveTo((N[1][0]+Q[1][0])/2,(N[1][1]+Q[1][1])/2);for(let j=2;j<6;j++)c.lineTo((N[j][0]+Q[j][0])/2,(N[j][1]+Q[j][1])/2);c.lineWidth=w*0.16;c.strokeStyle='rgba(255,255,255,0.55)';c.stroke();}
/* o: ph stride, gas 0..1 how swollen, blast, horn 0..1 how far it is off its head, snz, open mouth, grin, kick, look, rider, st how long the steps are */
function uniDraw(c,t,P,o={}){const ph=o.ph??(o.back?-t*1.3:t*2.15),w=ph*TAU,air=o.st??1,by=Math.sin(w+0.6)*2*air-(o.kick||0)*3,pit=Math.cos(w+0.4)*0.075*air+(o.kick||0)*0.2,gas=o.gas||0,wild=1+(o.blast||0)*0.8;c.lineJoin=c.lineCap='round';c.save();c.translate(0,by);c.rotate(pit);
  for(let i=0;i<6;i++)uniHair(c,t,-19,-8+i*0.9,Math.PI-0.34+i*0.13-(o.blast||0)*0.5,34-Math.abs(i-2)*2.4,6,i,wild);
  uniLeg(c,-12,3,ph+0.12,false,true,o);uniLeg(c,12,5,ph+0.6,true,true,o);
  const wg=o.wig||0,hair=f=>{if(!wg)return f();c.save();c.translate(-46*wg,-26*wg-10*Math.sin(wg*3));c.translate(4,-12);c.rotate(-0.5*Math.sin(o.wr||0));c.translate(-4,12);f();c.restore();};
  // neck behind the chest, hair on the far side of it
  const nk=-pit*0.7+Math.sin(w-0.5)*0.075*air+(o.nod||0),hd=Math.sin(w-1.1)*0.07*air+(o.nod2||0);
  const neck=f=>mpAt(c,12,-6,nk,f);
  neck(()=>hair(()=>{for(let i=0;i<4;i++)uniHair(c,t+0.3,11.4-i*3.2,-21+i*5,Math.PI+0.1-i*0.05,18+i*2,5,i+2,wild);}));
  neck(()=>mpP(c,'uNk',-13,-28,24,14,b=>kS(b,[[-9,5],[-5,-6],[4,-17],[8,-23],[15,-23],[17,-15],[13.4,-7],[9,1],[4,9],[-6,11]],UNI.w,1.35,{sd:0.1,inner:()=>{kL(b,[[12,-13],[8,-4],[3,4]],1.3,msRgba(UNI.s,0.8));}})));
  c.save();if(gas){c.translate(-2,2);c.scale(1+gas*0.1,1+gas*0.3);c.translate(2,-2);}
  mpP(c,'uTo',-26,-17,22,15,b=>{kS(b,[[17.6,-1],[14.6,-9],[7,-11.4],[-3,-9.2],[-11,-11.6],[-18,-9.6],[-21.4,-3],[-18.6,5],[-10,7.6],[2,10.2],[11,9.6],[16.6,5.6]],UNI.w,1.45,{sd:0.12,inner:()=>{rkWeld(b,13,-7,7,7,0,UNI.w,0.5);for(let k=0;k<3;k++)kL(b,[[3-k*3.4,-2],[4-k*3.4,2.4],[2.6-k*3.4,6.4]],0.7,msRgba(UNI.s,0.75));
      // a patch, and what somebody drew on it once
      kIn(b,-0.6,-3.4,-0.12,()=>{b.fillStyle='#ffb4d8';b.fillRect(-3.6,-3,7.2,6);b.strokeStyle='#8a2a5a';b.lineWidth=0.5;b.setLineDash([1.2,0.9]);b.strokeRect(-3.6,-3,7.2,6);b.setLineDash([]);});}});});
  c.restore();
  if(gas>0.25){for(let q=0;q<4;q++)kC(c,-8+q*5,3+Math.sin(t*14+q)*1.4,1.3*gas,UNI.m[(q+Math.floor(t*8))%6]);}
  uniLeg(c,-13,3,ph,false,false,o);uniLeg(c,11,5,ph+0.48,true,false,o);
  // where the near legs grow out of it
  mpP(c,'uWl',-26,-14,22,13,b=>{rkWeld(b,-13,-0.6,8,8.2,0,'#f3e8fa',0.7);rkWeld(b,11,2.8,5.8,6,0,'#efe2f8',0.7);kL(b,[[-19.6,1.6],[-18,5.6]],0.8,msRgba(UNI.s,0.9));kL(b,[[-6.8,1],[-8,4.8]],0.8,msRgba(UNI.s,0.9));kL(b,[[6.4,3],[7,6.6]],0.8,msRgba(UNI.s,0.9));kIn(b,-13.4,-4,0.1,()=>{rkSkull(b,2.7,{lw:0.7,col:'#ff8ac0'});for(const s of [-1,1])kS(b,[[0,-3.4,1],[s*3.4,-5.8],[s*3.2,-1.8]],'#e83a7a',0.6);});});
  if(wg)neck(()=>mpP(c,'uBd',-13,-29,20,14,b=>{for(let q=0;q<5;q++)kL(b,[[5.6-q*3.2,-20+q*5],[3-q*3.2,-21.4+q*5]],0.7,'#8a6aa8');kIn(b,4,-11,-0.9,()=>kR(b,-3.4,-1.3,6.8,2.6,1,'#ffc8a0',0.7));}));
  neck(()=>hair(()=>{for(let i=0;i<5;i++)uniHair(c,t,9.6-i*3.9,-21.6+i*5.2,Math.PI-0.28+i*0.06,17+i*2.4,6,i,wild);}));
  if(o.rider)o.rider(c);
  // the head
  neck(()=>mpAt(c,11.4,-20.4,hd,()=>{const op=o.open||0,g=o.grin||0,snz=o.snz||0;
    mpAt(c,-2.4,-5,-0.5+Math.sin(w-1.6)*0.16-snz*0.5,()=>mpP(c,'uEr',-4,-11,5,3,b=>kS(b,[[-2.4,1],[-2.8,-5],[0.6,-9.6,1],[2.8,-4],[2.2,1]],UNI.w,1.1,{inner:()=>kS(b,[[-0.8,0],[-1,-4],[0.6,-7,1],[1.4,-3],[1,0]],'#ffa8c8',0.1,{flat:1})})));
    mpAt(c,3.4,5.4,op*0.55,()=>mpP(c,'uJw',-4,-4,20,9,b=>{kS(b,[[-2,-1],[6,1],[14,2],[16.8,4.2],[14,6.6],[6,6.4],[-1.4,3.8]],UNI.w,1.15,{inner:()=>kS(b,[[12,1],[17,2],[17,7],[12.4,6.4]],'#ff9cc0',0.1,{flat:1})});for(let k=0;k<5;k++)kR(b,6.4+k*1.9,-0.6+k*0.24,1.8,2.4,0.5,k===2?UNI.h:'#fff6d8',0.5);}));
    if(op>0.1){c.fillStyle='#4a0a2a';c.beginPath();c.moveTo(5,6);c.lineTo(18.6,9);c.lineTo(17,9+op*7);c.closePath();c.fill();}
    mpP(c,'uHd',-10,-10,26,16,b=>{kS(b,[[-6.4,1],[-5.4,-5],[0,-7.4],[7.4,-5.4],[14,-0.4],[20,3],[22.4,7],[20,10],[13,8.8],[6,8.8],[-1,9.4],[-5.6,6]],UNI.w,1.4,{sd:0.11,inner:()=>{b.fillStyle='rgba(255,150,195,0.85)';b.beginPath();b.ellipse(20.4,7.6,5,4.6,0.5,0,TAU);b.fill();kC(b,3,5.4,2.6,'rgba(255,120,170,0.35)');kL(b,[[-1,8],[2.6,4.6],[2,1]],0.9,msRgba(UNI.s,0.9));}});kC(b,20,5,1,'#8a2a5a',0.7,-0.4);
      // teeth that have seen sugar
      for(let k=0;k<6;k++)kR(b,8+k*2,7.6+Math.sin(k)*0.2,1.9,2.6,0.5,k===3?UNI.h:k===1?'#d8c48a':'#fff6d8',0.5);kL(b,[[7,7.6],[13,7.4],[20.6,8.6]],1.5,'#e8386a');
      kIn(b,11,1.2,0.5,()=>{kR(b,-2.6,-1,5.2,2,0.9,'#ffc8a0',0.5);kR(b,-1,-0.9,2,1.8,0.2,'#f0a880',0.2);});});
    if(g>0.05){c.globalAlpha*=Math.min(1,g*2);mpP(c,'uGr',4,1,24,14,b=>{kS(b,[[5.6,6],[13,7.4],[20,6.4],[22,4.4,1],[21.6,9],[15,12.6],[8,11]],'#4a0a2a',1);for(let k=0;k<6;k++){kR(b,7+k*2.3,6.7+(k<3?k*0.15:0.5-k*0.12),2.2,2.7,0.4,k===3?UNI.h:'#fff6d8',0.5);kR(b,7.6+k*2.1,9.4,2,2,0.4,'#f0e2bc',0.45);}});c.globalAlpha/=Math.min(1,g*2);}
    // mascara: applied yesterday
    const bl=snz>0.3||t%3.3<0.12;rkEye(c,6.4,-0.6,3.5,mpEyeK(t,bl,o.look?o.look[0]:0.55,o.look?o.look[1]:0.1,g),{w:'#fff4f0',i:'#c84ae0',lid:'#7a5ae0',op:0.66+0.24*g,low:0.18,side:1,ang:0.1});
    mpP(c,'uLs',0,-9,13,12,b=>{for(const [x,y,a2] of [[3.6,-3.6,-0.7],[5.6,-4.6,-0.25],[7.8,-4.4,0.25],[9.6,-3,0.8]])kIn(b,x,y,a2,()=>kS(b,[[-0.6,0.6,1],[0.4,-2.8,1],[0.7,0.6,1]],MS_INK,0.2,{flat:1}));for(const [x,l] of [[4.4,5],[6.6,8],[8.6,4.4]]){kL(b,[[x,2.9],[x-0.2,2.9+l*0.5],[x+0.3,2.9+l]],0.8,'rgba(40,10,60,0.75)');kC(b,x+0.3,2.9+l,0.6,'rgba(40,10,60,0.75)');}});
    // the horn and its elastic. under it there is only a plaster
    const hn=o.horn||0;mpP(c,'uPl',1,-13,13,-1,b=>kIn(b,6.8,-6.4,0.55,()=>{for(const a2 of [0.7,-0.7])kIn(b,0,0,a2,()=>kR(b,-3,-1,6,2,0.9,'#ffc8a0',0.6));}));
    const ha=0.62+Math.sin(w-1.4)*0.05*air+(o.hw||0),hx=6.4+Math.sin(ha)*hn*34,hy=-5.8-Math.cos(ha)*hn*34;for(const s of [0,1]){const Q=[[hx+s*2.6-1,hy+0.4],[1.4+s*3.4,4],[2.6+s*2,8.8]];kL(c,Q,1.1,MS_INK);kL(c,Q,0.55,'#ff6aa8');}
    mpAt(c,hx,hy,ha,()=>mpP(c,'uHorn',-5,-23,5,4,b=>{kS(b,[[-3.2,1],[-1.8,-9],[0.3,-20.4,1],[2.2,-9],[3.3,1],[0,2]],UNI.h,1.15,{gloss:1,inner:()=>{for(let k=0;k<6;k++)kL(b,[[-4,-0.6-k*3.3],[0,-0.6-k*3.3],[4,-3-k*3.3]],0.85,k%2?'#e0701a':'#fff2b0');}});}));
    if(g>0.6&&o.glint>0&&o.glint<1)pSparkle(c,14.6,8,7*Math.sin(o.glint*Math.PI),'#fff0a0');
    // the forelock hangs in its eyes
    hair(()=>{for(let i=0;i<3;i++)uniHair(c,t+i,-3+i*2,-6.6+i*0.3,Math.PI-0.35-i*0.16,10+i,4,i,0.8*wild);});if(o.shade>0)mpAt(c,0,-26*(1-o.shade),0,()=>mpP(c,'uSg',-9,-7,14,6,b=>{kL(b,[[-7,-3.4],[3,-2.6]],1.2,MS_INK);kS(b,[[1.4,-3.6,1],[11.4,-2.6,1],[10.2,1.6],[7,2.8],[3,1.6]],'#1a1030',0.8,{inner:()=>{kL(b,[[3.4,-2.2],[5.4,0.6]],0.9,'rgba(255,120,220,0.9)');kL(b,[[6,-2],[7.4,0]],0.6,'rgba(120,220,255,0.9)');}});}));}));
  c.restore();}
// what comes out when it has to come out
function uniGas(c,t,v,k=1){if(v<=0)return;c.save();c.globalAlpha*=Math.min(1,v*3)*(1-Math.max(0,v-0.7)/0.3);for(let i=0;i<6;i++){const Q=[];for(let j=0;j<=10;j++){const u=j/10,l=u*Math.min(1,v*3)*110*k;Q.push([-20-l,-4+(i-2.5)*(1.1+u*5.4)+Math.sin(t*13-j*0.9+i*0.2)*u*5]);}kL(c,Q,3.4+3*v,UNI.m[i]);}
  for(let q=0;q<9;q++){const u=(t*1.7+q/9)%1;pSparkle(c,-24-u*100*k,-4+(srand(q)-0.5)*50*u,3.4*(1-u)+1,q%2?'#ffffff':UNI.m[q%6]);}for(let q=0;q<5;q++){const u=(t*1.3+q/5)%1;rkPuff(c,-26-u*62*k,-6+(srand(q*3)-0.5)*34*u,5+u*13,UNI.m[q%6],0.6*(1-u));}c.restore();}
// the acts. v runs 0..1 through each, o is what uniDraw gets
const UACT=[
  (v,o)=>{o.gas=smooth(clamp(v/0.4,0,1))*(1-smooth(clamp((v-0.44)/0.08,0,1)));o.blast=v>0.44?clamp((v-0.44)/0.56,0,1):0;if(o.blast>0&&o.blast<1)o.bst=Math.sin(o.blast*Math.PI);o.look=v<0.44?[-0.9,0.2]:[0.8,-0.2];},
  (v,o)=>{const s=smooth(clamp(v/0.3,0,1))*(1-clamp((v-0.34)/0.04,0,1));o.nod=-0.3*s;o.snz=v>0.12&&v<0.5?1:0;const f=clamp((v-0.34)/0.5,0,1);o.horn=f>0&&f<1?Math.sin(Math.min(1,f*1.15)*Math.PI)*(1-f*0.2):0;if(o.horn<0)o.horn=0;o.hw=v>0.78?Math.sin((v-0.78)*70)*0.5*(1-(v-0.78)/0.22):0;o.open=v>0.32&&v<0.46?0.9:0;o.look=v>0.45&&v<0.84?[0.9,-0.8]:null;},
  (v,o)=>{const n=clamp(v/0.36,0,1);o.star=v<0.36?1-n:-1;o.open=v<0.36?smooth(n)*1:v<0.72?Math.max(0,Math.sin((v-0.36)*52))*0.5:0;o.look=[0.9,-0.3];o.burp=clamp((v-0.78)/0.22,0,1);if(o.burp>0)o.open=0.6*Math.sin(o.burp*Math.PI);},
  (v,o)=>{o.grin=smooth(clamp((v-0.15)/0.15,0,1))*(1-smooth(clamp((v-0.86)/0.12,0,1)));o.glint=clamp((v-0.42)/0.3,0,1);o.look=[0.02,0.12];o.zoom=smooth(clamp(v/0.24,0,1))*(1-smooth(clamp((v-0.8)/0.2,0,1)));},
  (v,o)=>{o.ball=v;o.kick=smooth(clamp((v-0.36)/0.07,0,1))*(1-smooth(clamp((v-0.5)/0.12,0,1)));o.look=[-1,0];},
  // the hair was never its own
  (v,o)=>{const f=clamp((v-0.2)/0.6,0,1);o.wig=f>0&&f<1?Math.sin(f*Math.PI)**0.7:0;o.wr=f*TAU;o.look=f>0&&f<1?[-0.9,-0.6]:null;o.open=v>0.22&&v<0.4?0.6:0;},
  // moonwalk
  (v,o)=>{const m=smooth(clamp((v-0.14)/0.06,0,1))*(1-smooth(clamp((v-0.86)/0.06,0,1)));o.disco=smooth(clamp(v/0.14,0,1))*(1-smooth(clamp((v-0.88)/0.12,0,1)));o.back=v>0.17&&v<0.89;o.st=v<0.17?1-smooth(clamp((v-0.1)/0.07,0,1)):v<0.24?smooth((v-0.17)/0.07)*0.8:v<0.82?0.8:v<0.89?0.8*(1-smooth((v-0.82)/0.07)):smooth((v-0.89)/0.08);o.shade=m;o.grin=0.6*m;o.nod=-0.12*m;}],USND=[[[0.02,'gurgle'],[0.44,'toot']],[[0.14,'sneeze'],[0.36,'twang']],[[0.36,'chomp'],[0.8,'chuckle']],[[0.42,'glint']],[[0.38,'clonk'],[0.5,'neigh']],[[0.2,'rip'],[0.78,'boing']],[[0.1,'glint'],[0.2,'swish'],[0.45,'swish'],[0.7,'swish']]],UN_ACT=UACT.length;
// things around it that belong to an act
function uniProps(c,t,o,P){if(o.star>=0&&o.star<=1){const x=40+o.star*70,y=-20-Math.sin(o.star*3)*6;rkGlow(c,x,y,16,'#ffe27a',0.8);mpAt(c,x,y,t*2,()=>mpP(c,'uSt',-9,-9,9,9,b=>{starPath(b,0,0,7.4,3.6,5,-Math.PI/2);b.lineWidth=2.6;b.strokeStyle=MS_INK;b.stroke();b.fillStyle='#ffe04a';b.fill();kL(b,[[-2,-1.6],[0,-4.4]],1.1,'#fffbd0');}));}
  if(o.star===-1&&!o.burp)for(let q=0;q<6;q++){const u=(t*2+q/6)%1;pSparkle(c,40+u*10,-14+u*u*26+(q%3)*3,2.4*(1-u),'#ffe04a');}
  if(o.burp>0&&o.burp<1)for(let q=0;q<3;q++){const u=clamp(o.burp*1.5-q*0.2,0,1);if(u<=0||u>=1)continue;c.globalAlpha=1-u;c.beginPath();c.ellipse(42+u*46,-18-u*10,3+u*8,5+u*13,0.2,0,TAU);c.lineWidth=1.6;c.strokeStyle=q%2?'#ffe04a':'#c8ff8a';c.stroke();c.globalAlpha=1;}
  if(o.disco>0){const d=o.disco,y=-62-70*(1-d);c.save();c.globalCompositeOperation='lighter';for(let q=0;q<7;q++){const a=q/7*TAU+t*0.8;const g=c.createRadialGradient(0,y,8,0,y,128);g.addColorStop(0,dA(UNI.m[q%6],0.3*d));g.addColorStop(1,dA(UNI.m[q%6],0));c.fillStyle=g;c.beginPath();c.moveTo(0,y);c.lineTo(Math.cos(a)*130,y+Math.sin(a)*130);c.lineTo(Math.cos(a+0.2)*130,y+Math.sin(a+0.2)*130);c.fill();}c.restore();kL(c,[[0,y-60],[0,y-9]],0.9,'#d8e0f0');mpAt(c,0,y,0,()=>mpP(c,'uMb',-11,-11,11,11,b=>{msBall(b,0,0,9,9,'#b8c4e8',0,1.2);b.save();b.beginPath();b.arc(0,0,8.4,0,TAU);b.clip();for(let q=-4;q<5;q++)for(let r=-4;r<5;r++){b.fillStyle=(q*7+r*3+40)%5===0?'#ff9ae0':(q*5+r*11+60)%4===0?'#ffffff':'rgba(60,70,130,0.35)';b.fillRect(q*2.1-0.9,r*2.1-0.9,1.7,1.7);}b.restore();}));for(let q=0;q<3;q++)pSparkle(c,Math.sin(t*3+q*2)*6,y+Math.cos(t*2.3+q*2)*6,2.6*Math.abs(Math.sin(t*4+q)),'#fff');}
  if(o.ball!=null&&o.ball<1){const b=o.ball,h=0.43,x=b<h?-150+118*smooth(b/h):-32-210*eOut((b-h)/(1-h)),y=b<h?-20+30*smooth(b/h):10-120*((b-h)/(1-h)),s=b<h?1:1-0.75*(b-h)/(1-h);mpAt(c,x,y,b<h?t:-t*9,()=>mpP(c,'uPt',-16,-16,16,16,q=>{msBall(q,0,0,10,10,'#5ab8a0',0,1.3);for(const [w,cl] of [[3.4,MS_INK],[1.8,'#ffd07a']]){q.beginPath();q.ellipse(0,0,14.6,4.4,-0.3,-0.25,Math.PI+0.25);q.lineWidth=w;q.strokeStyle=cl;q.stroke();}for(const [a,d,r] of [[-3,-5,2],[4,3.4,1.5],[-5,3,1.2]])kC(q,a,d,r,'rgba(20,60,70,0.4)');}),s);
    if(b>=h&&b<h+0.14){const v=(b-h)/0.14;for(let q=0;q<7;q++){const a=q*0.9;kL(c,[[-34+Math.cos(a)*8*v,10+Math.sin(a)*8*v],[-34+Math.cos(a)*22*v,10+Math.sin(a)*22*v]],2*(1-v),'#fff6c0');}}}}
// the road it makes for itself: six stripes from the edge of the picture to its front hooves
const UNI_G=27;function uniRoad(c,k,yAt,x1,P,a=1){c.save();c.globalAlpha*=a;c.lineCap=c.lineJoin='round';const h=3.1*k,n=Math.max(2,Math.ceil((x1+40)/26)),E=[1,-5,-1,-9,-4,-12],row=(q,w)=>{const e=x1+E[q]*k;c.beginPath();for(let i=0;i<=n;i++){const x=-40+(e+40)*i/n;c.lineTo(x,yAt(x)+h*(q+0.5)+k*0.4);}c.lineWidth=w;c.stroke();};c.strokeStyle=P.ink;for(const q of [0,1,2,3,4,5])row(q,h+k*2.2);for(let q=5;q>=0;q--){c.strokeStyle=UNI.m[q];row(q,h+0.6);}c.beginPath();for(let i=0;i<=n;i++){const x=-40+(x1+40)*i/n;c.lineTo(x,yAt(x)+k*1.1);}c.lineWidth=k*0.8;c.strokeStyle='rgba(255,255,255,0.75)';c.stroke();c.restore();}
const uniEdge=(c,t,k,x,y)=>{for(let q=0;q<12;q++){const v=(t*2.3+q/12)%1,a=srand(q*3.3)*TAU;pSparkle(c,x+Math.cos(a)*26*k*v*0.7,y+9*k+Math.sin(a)*16*k*v,k*(3.4*(1-v)+0.6),q%3?UNI.m[q%6]:'#ffffff');}};
WX.unicorn={art:(c,t,P,e)=>{mpBegin(c);c.save();c.scale(0.8,0.8);uniDraw(c,t,P,{});c.restore();},mk(){return {d:Math.random()<0.5?1:-1,y:rand(H*0.18,H*0.3),max:(W+520)/190,a:[memNext('typist_at',UN_ACT),memNext('typist_at',UN_ACT)],sd:Math.random()*9};},
  draw(e,t,c,P){const k=AS()*1.25;if(!e.w){e.w=mpWarm(k,x=>{mpBegin(x);uniProps(x,1,{star:0.5,ball:0.5,disco:1},P);uniDraw(x,1,P,{grin:1,glint:0.5,open:0.5,shade:1,wig:0.5});},3);return;}const x=-150+e.t*190,ph=e.t/e.max,yA=q=>e.y+UNI_G*k+Math.sin(q*0.006+e.sd)*H*0.035,o={},z=ph<0.5?0:1,act=e.a[z],v=clamp((ph-(z?0.54:0.2))/0.29,0,1);if(e.z!==z){e.z=z;e.s=0;}if(v>0&&v<1&&act!==3){UACT[act](v,o);for(const [i,[at,n]] of USND[act].entries())if(v>=at&&!(e.s>i)){e.s=i+1;n==='glint'?0:roadFx(n,0.32);}}else if(act===3&&v>0&&v<1){o.grin=Math.sin(v*Math.PI)**0.4;o.glint=clamp((v-0.4)/0.3,0,1);o.look=[0,0.1];}
    c.save();if(e.d<0){c.translate(W,0);c.scale(-1,1);}uniRoad(c,k,yA,x+20*k,P,0.92);uniEdge(c,t,k,x+20*k,yA(x+20*k));c.translate(x,yA(x)-UNI_G*k);c.rotate(Math.cos(x*0.006+e.sd)*H*0.035*0.006);c.scale(k,k);mpBegin(c);if(o.blast)uniGas(c,t,o.blast,0.8);uniProps(c,t,o,P);uniDraw(c,t+e.sd,P,o);c.restore();}};

/* the trip: two acts out of five each time, never the same two in a row */
const uniK=()=>rideK()*2.5,uniLen=()=>LASTG.unD||4,uniWiz=(c,t)=>{c.save();c.translate(-5,-9.4);sliced(c,'unWz',(q,w)=>drawWizSide(q,w,0,0,0,0.33,'sit'),t,34);c.restore();};
// where it is, T seconds into the trip (and beyond, when it runs off)
function uniAt(T,D){const u=T/D,e=eOut(clamp(u/0.3,0,1)),f=1-smooth(clamp((u-0.84)/0.16,0,1)),off=Math.max(0,T-D-0.1),x=W*(-0.4+0.9*e)+off*off*W*1.5+Math.sin(T*1.3)*W*0.04*f*Math.min(1,u*4),y=H*(0.6-0.24*smooth(clamp(u,0,1)));return [x,y,f];}
function uniScene(c,t,T,D,P,o,rider,a=1){const k=uniK(),[x,y,f]=uniAt(T,D),sc=T*W*0.55+(o.trv||0),A=H*0.05*(0.25+0.75*f),yA=q=>y+UNI_G*k+Math.sin((q+sc)*0.0052)*A,sl=Math.cos((x+sc)*0.0052)*A*0.0052;if(a>0)uniRoad(c,k,yA,x+22*k,P,a);if(a>0.5)uniEdge(c,t,k,x+22*k,yA(x+22*k));
  c.save();c.translate(x,yA(x)-UNI_G*k);c.rotate(sl);c.scale(k,k);mpBegin(c);if(o.blast>0)uniGas(c,t,o.blast,1.3);uniProps(c,t,o,P);uniDraw(c,t,P,Object.assign(o,{rider}));c.restore();return [x,yA(x)-UNI_G*k,sl];}
function hopUni(c,D,t,tt,u){const B=bgTrans,P=D.P,L=LASTG.unD=B.max*CL_B;if(!B.acts){const a=memNext('typist_at',UN_ACT);let b=memNext('typist_at',UN_ACT);if(b===a)b=(a+1)%UN_ACT;B.acts=[a,b];B.trv=0;}
  const k=uniK();if(!B.warm&&u<0.1)B.warm=mpWarm(k,x=>{mpBegin(x);const o={star:0.5,horn:0,grin:0,ball:0.5,open:0.5,disco:1};uniProps(x,1,o,P);uniDraw(x,1,P,{grin:1,glint:0.5,shade:1,wig:0.5});},5);
  const o={};[[0.2,0.5],[0.53,0.86]].forEach(([a,b],i)=>{const v=(u-a)/(b-a),id=B.acts[i];if(v<=0||v>=1)return;UACT[id](v,o);USND[id].forEach(([at,n],j)=>{const q='k'+i+j;if(v>=at&&!B[q]){B[q]=1;n==='glint'?SFX.glint():roadFx(n,0.8);}});});
  B.trv+=(o.bst||0)*W*0.03;o.trv=B.trv;const Z=1+1.5*(o.zoom||0),z=o.zoom||0;
  c.save();{const s=1+0.2*z;c.translate(W/2,H*0.4);c.scale(s,s);c.translate(-W/2,-H*0.4);hopScene(c,D,tt+B.trv/600,u,W*0.24+120,0);c.restore();}
  if(o.bst>0.02){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(let q=0;q<36;q++){const v=(tt*2.6+srand(q*2.3))%1,yy=srand(q*5.1)*H,l=W*0.3*(0.4+srand(q));c.strokeStyle=dA(q%2?'#ffffff':UNI.m[q%6],0.55*o.bst*Math.sin(v*Math.PI));c.lineWidth=1+srand(q*7)*3;c.beginPath();c.moveTo(W*1.3-v*W*1.7,yy);c.lineTo(W*1.3-v*W*1.7+l,yy);c.stroke();}c.restore();}
  if(u<0.12){c.globalAlpha=1-smooth(u/0.12);c.drawImage(prevBg,0,0,W,H);c.globalAlpha=1;}if(u>0.8){const v=smooth((u-0.8)/0.18),s=1.14-0.14*v;c.save();c.globalAlpha=v;c.drawImage(bgCanvas,W*(1-s)/2,H*(1-s)/2,W*s,H*s);c.restore();}
  if(!B.warm)return;c.save();if(z>0){const [x,y]=uniAt(tt,L),hx=x+30*k,hy=y-24*k;c.translate(lerp2(hx,W*0.5,z),lerp2(hy,H*0.42,z));c.scale(Z,Z);c.translate(-hx,-hy);}uniScene(c,t,tt,L,P,o,x=>uniWiz(x,t));c.restore();LASTG.unT=B.trv;}
LAND.unicorn={hit:0.46,max:1.35,cut:1,hitFx:(g,px,fy,P)=>LAND.ray.hitFx(g,px,fy,P),draw(c,u,q,v,A,t,g,px,fy,P){const D=uniLen(),k=uniK(),[x,y,sl]=uniScene(c,t,D+u,D,P,{trv:LASTG.unT||0},null,1-smooth(clamp((u-0.35)/0.7,0,1)));if(!A.unS)A.unS=[x-5*k,y-9.4*k];const x0=A.unS[0]-px,y0=A.unS[1]+24-fy,s0=0.33*k,s=s0+(1-s0)*q,[sx,sy]=landSq(v);landWiz(c,t,g,px,fy,v<0?x0*(1-q):0,v<0?y0*(1-q*q)-Math.sin(q*Math.PI)*H*0.07:0,v<0?smooth(q)*TAU:0,s*sx,s*sy);void sl;}};
HOP_STYLES.push('unicorn');GCK.unshift('unicorn');DAMB_P.unicorn=0.05;DAMB_T.unicorn=[20,60];
/* their music: the lion dance is our own five notes; the horse gets Camptown Races (Stephen Foster, 1850) */
Object.assign(TRIP.X,{
  dragon:{n:['suona'],v:0.3,lv:1,m:'81:.5 84:.5 86 84:.5 81:.5 79 76:.5 79:.5 81 79:.5 76:.5 74 72:.5 74:.5 76:.5 79:.5 81 84:.5 81:.5 79:.5 76:.5 74:.5 76:.5 81:2',perc(put,T,fz,q){const n=Math.round(T/0.13);for(let i=0;i<n;i++){const k=i%16;if([0,3,4,6,8,10,11,12,14].includes(k))put(i*T/n,d=>q.I.tom(d,d._t,(k%8?0.2:0.36)*fz,k%8?88:58));if(k===0||k===10)put(i*T/n,d=>q.F.cym(d,d._t,0.1*fz));if(i%2)put(i*T/n,d=>q.noise(d,{t:d._t,bp:3100,q:5,d:0.02,v:0.09*fz}));}for(const w of [0,0.5])put(T*w,d=>q.tone(d,{t:d._t,f:190,f2:240,gl:0.5,type:'triangle',a:0.004,d:1.2,v:0.2*fz,vib:7,vibd:9}));},end:(d,t)=>{TRIP.F.cym(d,t,0.22);TRIP.F.thud(d,t,0.4);}},
  unicorn:{n:['kazoo','calliope','fiddle'],v:0.3,lv:1,m:'67 67 64 67 69 67 64:2 64 62:3 64 62:3 67 67 64 67 69 67 64:2 62:1.5 64:.5 62 60:2',gal:1,bass:'48 43 48 43 48 43 48',end:(d,t)=>{TRIP.F.thud(d,t,0.3);TRIP.F.boing(d,t+0.1,0.12);}}});
PASS_TUNE.unicorn='unicorn';
