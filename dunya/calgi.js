/* ================= THE BAND'S INSTRUMENTS: every one is modelled here in plain arithmetic (plucked strings, reeds, pipes, bones, throats,
   skins), one note at a time, and kept as a short recording in memory. Playing a note is then a single buffer: richer than a pile of
   oscillators and much lighter while the game runs. No sound files, no samples from anywhere. ================= */
const CALGI=(()=>{
const SR=32000,TAU=Math.PI*2,{sin,exp,tanh,pow,floor,min,max,abs}=Math;
let seed=77;const rn=()=>{seed=seed*16807%2147483647;return seed/1073741823.5-1;};
const buf=d=>new Float32Array(floor(d*SR));
/* ---------- building blocks ---------- */
// one cycle of a tone; amp(k, frequency) says how loud each overtone is
function tab(f,amp){const N=1024,b=new Float32Array(N+1),top=min(44,floor(SR*0.4/f));for(let k=1;k<=top;k++){const a=amp(k,k*f);if(abs(a)<0.0015)continue;const c=2*Math.cos(TAU*k/N),p=k*1.7;let y1=sin(p-TAU*k/N),y2=sin(p-2*TAU*k/N);for(let i=0;i<N;i++){const y=c*y1-y2;y2=y1;y1=y;b[i]+=a*y;}}
  let m=1e-6;for(let i=0;i<N;i++)m=max(m,abs(b[i]));for(let i=0;i<N;i++)b[i]/=m;b[N]=b[0];return b;}
const rd=(T,p)=>{const x=(p-floor(p))*1024,i=x|0;return T[i]+(T[i+1]-T[i])*(x-i);};
// a tone that lasts: two colours of the same note (dark, bright) blended while it sounds
function* held(f,o){const b=buf(o.d||2.2),A=tab(f,o.dark),B=o.bright?tab(f,o.bright):A,det=o.det||[0],ph=det.map(()=>(rn()+1)/2),vr=det.map((_,i)=>1+i*0.07),[vf,vd,vl]=o.vib||[0,0,0.1],[sc,st]=o.scoop||[0,1],br=o.br||(()=>0),env=o.env,dr=o.drive||0;
  const w=TAU*min(0.24,f*(o.airF||2)/SR),q=0.35;let l=0,h=0,bp=0,dn=0;
  for(let i=0;i<b.length;i++){const t=i/SR,m=br(t),v=vf?vd*min(1,max(0,t-vl)*4):0,s0=sc?sc*exp(-t/st):0;dn+=(rn()-dn)*0.0006;let y=0;
    for(let j=0;j<det.length;j++){ph[j]+=f/SR*pow(2,(det[j]/100+s0+dn*(o.drift||0)+(v?v*sin(TAU*vf*vr[j]*t+j*2):0))/12);y+=m>0?rd(A,ph[j])*(1-m)+rd(B,ph[j])*m:rd(A,ph[j]);}
    y/=Math.sqrt(det.length);if(dr)y=tanh(y*dr)/tanh(dr);if(o.air){l+=w*bp;h=rn()-l-q*bp;bp+=w*h;y+=bp*o.air*(o.airE?o.airE(t):1);}
    b[i]=y*env(t);if((i&511)===511)yield;}return b;}
// a plucked string: a loop of noise that rounds itself off
function* pluck(f,o){const b=buf(o.d||1.6),s=(1-(o.br==null?0.7:o.br))*0.5,g=pow(10,-3/(f*(o.dec||1.5))),L=SR/f-s,N=floor(L-0.1),fr=L-N,c=(1-fr)/(1+fr),ln=new Float32Array(N),e=new Float32Array(N);
  let lp=0,mn=0;const hd=o.hard||0.6;for(let i=0;i<N;i++){lp+=hd*(rn()-lp);e[i]=lp;mn+=lp;}mn/=N;const pk=max(1,floor(N*(o.pick||0.18)));for(let i=0;i<N;i++)ln[i]=(e[i]-mn)-(e[(i-pk+N)%N]-mn)*0.9;
  let p=0,x1=0,a1=0,ay=0,k1=0;const up=o.up||0.001;for(let i=0;i<b.length;i++){const x=ln[p],y=((1-s)*x+s*x1)*g;x1=x;const z=c*y+a1-c*ay;a1=y;ay=z;ln[p]=z;if(++p>=N)p=0;const t=i/SR;let q=x*min(1,t/up);if(o.knock)q+=o.knock*(k1+=0.12*(rn()-k1))*exp(-t/0.012);if(o.drive)q=tanh(q*o.drive);b[i]=q;if((i&511)===511)yield;}return b;}
// something struck: [ratio, level, seconds] for each way it rings, and the knock of the stick
function* struck(f,M,o={}){const b=buf(o.d||1.2),R=M.map(([r,a,d])=>{const w=TAU*f*r/SR;return f*r<SR*0.45?{c:2*Math.cos(w)*exp(-1/(d*SR)),k:exp(-2/(d*SR)),y1:a*sin(-w),y2:a*sin(-2*w)}:null;}).filter(Boolean);let l=0;const kn=o.knock||0,kd=o.kd||0.004,kb=o.kb||0.5;
  for(let i=0;i<b.length;i++){let y=0;for(const r of R){const v=r.c*r.y1-r.k*r.y2;r.y2=r.y1;r.y1=v;y+=v;}const t=i/SR;if(kn&&t<kd*7){l+=kb*(rn()-l);y+=l*kn*exp(-t/kd);}if(o.trem)y*=1+o.trem*sin(TAU*(o.tf||5.5)*t);b[i]=y*min(1,t/0.0006);if((i&511)===511)yield;}return b;}
// the box it is built into: a few resonances added to the dry sound
function* box(b,F,dry=1){const S=F.map(([f,q,g])=>({w:2*sin(Math.PI*f/SR),q:1/q,g,l:0,b:0}));for(let i=0;i<b.length;i++){const x=b[i];let y=x*dry;for(const s of S){s.l+=s.w*s.b;const h=x-s.l-s.q*s.b;s.b+=s.w*h;y+=s.b*s.g*s.q;}b[i]=y;if((i&511)===511)yield;}return b;}
function* lowp(b,f0,f1=f0,tm=0.1){let a=0,c=0;for(let i=0;i<b.length;i++){const k=1-exp(-TAU*(f1+(f0-f1)*exp(-i/SR/tm))/SR);a+=k*(b[i]-a);c+=k*(a-c);b[i]=c;if((i&1023)===1023)yield;}return b;}
function* highp(b,f){const k=1-exp(-TAU*f/SR);let a=0;for(let i=0;i<b.length;i++){a+=k*(b[i]-a);b[i]-=a;if((i&1023)===1023)yield;}return b;}
const fn=(d,f)=>function*(){const b=buf(d);for(let i=0;i<b.length;i++){b[i]=f(i/SR,i);if((i&511)===511)yield;}return b;};
// noise with a colour: a small state-variable filter, returns [low, band, high] pickers
const nz=(f,q=1)=>{let l=0,b=0;const w=2*sin(Math.PI*min(f,SR*0.2)/SR),k=1/q;return (m=1,x=rn())=>{const ww=min(0.92,w*m);l+=ww*b;const h=x-l-k*b;b+=ww*h;return {l,b,h};};};
/* ---------- throats: the same buzz through different mouths ---------- */
const VOW={a:[[750,90,1],[1150,110,0.6],[2600,160,0.28],[3400,220,0.14]],o:[[480,80,1],[820,90,0.5],[2500,160,0.12]],u:[[320,70,1],[760,90,0.28],[2300,160,0.05]],e:[[520,80,1],[1800,120,0.5],[2550,160,0.3],[3500,220,0.12]],i:[[290,60,1],[2250,130,0.42],[3000,170,0.3]],m:[[240,60,1],[950,120,0.08]]};
const mouth=(v,z=1,sl=0.75)=>(k,f)=>{let s=0;for(const [F,w,g] of VOW[v]){const x=(f-F*z)/(w*z);s+=g/(1+x*x);}return s/pow(k,sl);};
const adsr=(a,r,d,s=1)=>t=>min(1,t/a)*(s+(1-s)*exp(-t/0.12))*(t>d-r?max(0,(d-t)/r):1);
const saw=(p=1)=>k=>1/pow(k,p),odd=(p,ev=0.06)=>k=>(k%2?1:ev)/pow(k,p),peak=(F,w,p=0.8)=>(k,f)=>{const x=(f-F)/w;return (0.12+1/(1+x*x))/pow(k,p);};
/* ---------- the players: g level, z semitones between recordings, l release, pan, rev echo ---------- */
const I={
  // strings
  upright:{g:0.95,z:4,l:0.05,pan:0,rev:0.05,*r(f){const b=yield* pluck(f,{d:1.5,dec:1.5,br:0.55,hard:0.24,pick:0.22,knock:0.5,up:0.003});return yield* box(b,[[95,2,1.1],[190,3,0.7],[820,3,0.35]],0.8);}},
  slap:{g:0.85,z:4,l:0.03,pan:0,rev:0.03,*r(f){const b=yield* pluck(f,{d:1.2,dec:1.8,br:0.9,hard:0.7,pick:0.1,knock:1.1,drive:1.6});return yield* box(b,[[110,1.5,0.9],[1900,2,0.5]],0.75);}},
  pizz:{g:0.75,z:5,l:0.05,pan:0.25,rev:0.2,*r(f){const b=yield* pluck(f,{d:0.75,dec:0.42,br:0.45,hard:0.4,pick:0.3,knock:0.25});return yield* box(b,[[290,3,0.8],[560,4,0.5],[1300,3,0.3]],0.7);}},
  banjo:{g:0.62,z:5,l:0.04,pan:-0.35,rev:0.08,*r(f){const b=yield* pluck(f,{d:0.9,dec:0.7,br:0.92,hard:0.85,pick:0.08,knock:0.5});return yield* highp(yield* box(b,[[420,3,1],[880,5,0.7],[2400,3,0.5]],0.6),160);}},
  mando:{g:0.6,z:5,l:0.05,pan:-0.25,rev:0.15,*r(f){const a=yield* pluck(f,{d:1,dec:1,br:0.86,hard:0.8,pick:0.12,knock:0.3}),c=yield* pluck(f*1.004,{d:1,dec:1,br:0.86,hard:0.8,pick:0.1});for(let i=0;i<a.length;i++)a[i]+=c[max(0,i-90)]*0.9;return yield* box(a,[[330,3,0.6],[1200,3,0.4]],0.8);}},
  harpsi:{g:0.55,z:4,l:0.05,pan:-0.2,rev:0.22,*r(f){const a=yield* pluck(f,{d:1.4,dec:1.7,br:0.95,hard:0.95,pick:0.09,knock:0.5}),c=yield* pluck(f*2.003,{d:1.4,dec:1.1,br:0.95,hard:0.95,pick:0.12});for(let i=0;i<a.length;i++)a[i]=a[i]*0.8+c[i]*0.5;return yield* highp(a,120);}},
  surf:{g:0.72,z:4,l:0.08,pan:0.2,rev:0.42,*r(f){let b=yield* pluck(f,{d:1.7,dec:2.4,br:0.88,hard:0.75,pick:0.07,drive:1.5});b=yield* box(b,[[700,1.2,0.4],[2600,2.2,1.3]],0.7);for(let i=0;i<b.length;i++)b[i]*=1-0.32*(0.5+0.5*sin(TAU*6.3*i/SR));return b;}},
  clav:{g:0.6,z:5,l:0.02,pan:-0.3,rev:0.05,*r(f){const b=yield* pluck(f,{d:0.6,dec:0.9,br:0.93,hard:0.9,pick:0.05,knock:0.6,drive:2.2}),W=nz(900,3.2);for(let i=0;i<b.length;i++){const t=i/SR,q=W(0.8+2.4*exp(-t/0.07),b[i]);b[i]=q.b*0.9+b[i]*0.22;if((i&511)===511)yield;}return b;}},
  chug:{g:0.62,z:4,l:0.03,pan:0,rev:0.06,*r(f){const a=yield* pluck(f,{d:1.6,dec:3,br:0.85,hard:0.8,pick:0.1}),c=yield* pluck(f*1.4983,{d:1.6,dec:3,br:0.85,hard:0.8,pick:0.1}),o=yield* pluck(f*2.002,{d:1.6,dec:2.4,br:0.8,hard:0.7,pick:0.1});for(let i=0;i<a.length;i++){a[i]=tanh((a[i]+c[i]*0.8+o[i]*0.5)*9);if((i&511)===511)yield;}
    return yield* lowp(yield* highp(yield* box(a,[[130,1.5,0.5],[2300,1.6,0.7]],0.6),75),3600);}},
  section:{g:0.42,z:5,l:0.35,pan:0,rev:0.4,*r(f){return yield* held(f,{d:3,dark:(k,q)=>exp(-q/1300)/k,bright:(k,q)=>exp(-q/3000)/k,br:t=>min(1,t*0.5),det:[-13,-6,1,7,14],vib:[5.4,0.16,0.2],drift:0.3,env:adsr(0.22,0.3,3)});}},
  tremolo:{g:0.42,z:5,l:0.12,pan:-0.1,rev:0.3,*r(f){const b=yield* held(f,{d:2.4,dark:(k,q)=>exp(-q/2600)/k,det:[-9,0,10],drift:0.4,air:0.05,airF:5,env:adsr(0.05,0.2,2.4)});for(let i=0;i<b.length;i++){const t=i/SR;b[i]*=0.45+0.55*pow(abs(sin(Math.PI*11.5*t)),0.6);}return b;}},
  // pipes and reeds
  calliope:{g:0.55,z:4,l:0.05,pan:-0.12,rev:0.22,*r(f){return yield* held(f,{d:1.8,dark:k=>[0,1,0.34,0.2,0.06,0.04][k]||0,bright:k=>[0,1,0.6,0.42,0.2,0.12,0.05][k]||0,br:t=>0.7*exp(-t/0.05)+0.12,det:[-9,8],vib:[6.8,0.2,0.05],scoop:[-0.7,0.02],drift:0.5,air:0.2,airF:3,airE:t=>0.35+1.6*exp(-t/0.03),env:adsr(0.012,0.1,1.8)});}},
  accord:{g:0.5,z:4,l:0.05,pan:0.18,rev:0.14,*r(f){const b=yield* held(f,{d:2,dark:(k,q)=>exp(-q/2300)*(k%2?1:0.7)/pow(k,0.6),bright:(k,q)=>exp(-q/4200)*(k%2?1:0.75)/pow(k,0.45),br:t=>min(1,0.2+t*1.4),det:[-11,2,13],env:adsr(0.028,0.1,2,0.85)});return yield* box(b,[[620,2,0.5],[1500,2.5,0.35]],0.8);}},
  bassoon:{g:0.78,z:4,l:0.04,pan:0.22,rev:0.1,*r(f){return yield* held(f,{d:1.6,dark:peak(480,190,0.55),bright:peak(620,420,0.35),br:t=>0.75*exp(-t/0.06)+0.15,vib:[5,0.12,0.18],scoop:[-0.5,0.018],drift:0.2,air:0.04,airF:6,env:adsr(0.016,0.08,1.6,0.8)});}},
  clarinet:{g:0.62,z:4,l:0.06,pan:-0.2,rev:0.18,*r(f){return yield* held(f,{d:2,dark:(k,q)=>odd(1.25)(k)*exp(-q/3500),bright:(k,q)=>odd(0.75,0.16)(k)*exp(-q/5000),br:t=>0.12+0.5*exp(-t/0.05)+0.25*min(1,t),vib:[5.6,0.22,0.16],scoop:[-1.1,0.028],drift:0.25,air:0.05,airF:4,env:adsr(0.02,0.1,2)});}},
  kazoo:{g:0.42,z:4,l:0.04,pan:0.1,rev:0.08,*r(f){const b=yield* held(f,{d:1.6,dark:mouth('u',1.25,0.35),bright:mouth('a',1.3,0.2),br:t=>min(0.8,t*9),vib:[6,0.35,0.14],scoop:[-1.4,0.03],drift:0.6,drive:2.4,air:0.08,airF:7,env:adsr(0.018,0.08,1.6)});return yield* box(b,[[1150,3,0.7],[2900,4,0.8]],0.55);}},
  whistle:{g:0.42,z:5,l:0.07,pan:0.12,rev:0.4,*r(f){return yield* held(f,{d:2,dark:k=>[0,1,0.05,0.015][k]||0,vib:[5.2,0.3,0.12],scoop:[-1.6,0.035],drift:0.5,air:0.32,airF:1,airE:t=>0.5+1.2*exp(-t/0.05),env:adsr(0.03,0.12,2)});}},
  flute:{g:0.5,z:5,l:0.07,pan:-0.28,rev:0.3,*r(f){return yield* held(f,{d:2,dark:k=>[0,1,0.28,0.12,0.05][k]||0,bright:k=>[0,1,0.7,0.3,0.14,0.07][k]||0,br:t=>exp(-t/0.06),vib:[5.4,0.18,0.2],scoop:[-0.4,0.02],air:0.3,airF:2,airE:t=>0.3+1.5*exp(-t/0.04),env:adsr(0.03,0.1,2)});}},
  organ:{g:0.46,z:4,l:0.03,pan:0.15,rev:0.16,*r(f){const b=yield* held(f/2,{d:2,dark:k=>({1:0.7,2:1,3:0.65,4:0.5,6:0.32,8:0.28,10:0.12,12:0.14}[k]||0),det:[-3,3],env:t=>min(1,t/0.004)*(1+1.1*exp(-t/0.07))*(t>1.9?(2-t)*10:1)});for(let i=0;i<b.length;i++){const t=i/SR;b[i]=tanh(b[i]*1.5)*(0.84+0.16*sin(TAU*6.6*t));}return b;}},
  pipe:{g:0.42,z:5,l:0.16,pan:0,rev:0.5,*r(f){return yield* held(f,{d:2.6,dark:k=>({1:1,2:0.7,3:0.35,4:0.55,6:0.25,8:0.3,12:0.1,16:0.08}[k]||0),det:[-4,3],air:0.05,airE:t=>0.4+2*exp(-t/0.03),env:adsr(0.03,0.15,2.6)});}},
  // brass
  tuba:{g:0.82,z:4,l:0.05,pan:-0.08,rev:0.08,*r(f){return yield* held(f,{d:1.4,dark:(k,q)=>exp(-q/260)/pow(k,0.4),bright:(k,q)=>exp(-q/760)/pow(k,0.2),br:t=>min(1,t*28)*(0.35+0.65*exp(-t/0.13)),scoop:[-0.35,0.03],drift:0.15,air:0.03,airF:8,env:adsr(0.022,0.1,1.4,0.72)});}},
  mute:{g:0.5,z:4,l:0.05,pan:0.3,rev:0.16,*r(f){return yield* held(f,{d:1.7,dark:peak(900,420,0.2),bright:peak(2000,900,0.12),br:t=>t<0.09?t/0.09:0.45+0.55*exp(-(t-0.09)/0.2)+0.12*sin(TAU*5.5*t),vib:[5.6,0.2,0.2],scoop:[-0.9,0.025],drive:1.4,env:adsr(0.018,0.09,1.7,0.8)});}},
  bone:{g:0.7,z:4,l:0.06,pan:0.24,rev:0.16,*r(f){return yield* held(f,{d:1.8,dark:(k,q)=>exp(-q/700)/pow(k,0.3),bright:(k,q)=>exp(-q/2200)/pow(k,0.15),br:t=>min(1,t*18)*(0.45+0.55*exp(-t/0.16)),vib:[5,0.2,0.25],scoop:[-2.2,0.045],drift:0.2,drive:1.2,env:adsr(0.025,0.1,1.8,0.82)});}},
  brass:{g:0.55,z:4,l:0.05,pan:-0.1,rev:0.16,*r(f){return yield* held(f,{d:1.6,dark:(k,q)=>exp(-q/900)/pow(k,0.3),bright:(k,q)=>exp(-q/3000)/pow(k,0.15),br:t=>min(1,t*22)*(0.4+0.6*exp(-t/0.12)),det:[-8,0,9],scoop:[-0.7,0.02],vib:[5.2,0.12,0.2],env:adsr(0.016,0.08,1.6,0.75)});}},
  // struck things
  bones:{g:0.72,z:5,l:0.2,pan:0.2,rev:0.14,*r(f){return yield* struck(f,[[1,1,0.11],[3.02,0.55,0.05],[6.1,0.35,0.025],[9.4,0.2,0.012]],{d:0.5,knock:0.8,kd:0.0025,kb:0.75});}},
  marimba:{g:0.75,z:5,l:0.2,pan:-0.2,rev:0.16,*r(f){return yield* struck(f,[[1,1,0.34],[3.98,0.3,0.07],[10.2,0.1,0.02]],{d:1.1,knock:0.3,kd:0.004,kb:0.25});}},
  vibes:{g:0.55,z:5,l:0.25,pan:0.24,rev:0.24,*r(f){return yield* struck(f,[[1,1,0.95],[4,0.24,0.35],[10.1,0.06,0.06]],{d:2.4,knock:0.15,kd:0.003,kb:0.3,trem:0.3,tf:5.4});}},
  toy:{g:0.52,z:5,l:0.2,pan:0.28,rev:0.12,*r(f){return yield* struck(f*1.004,[[1,0.8,0.42],[2.01,0.35,0.2],[2.98,0.5,0.16],[5.43,0.3,0.09],[8.6,0.16,0.04]],{d:1.2,knock:0.75,kd:0.006,kb:0.4});}},
  mbox:{g:0.5,z:5,l:0.4,pan:0.32,rev:0.34,*r(f){return yield* struck(f,[[1,1,0.75],[2.003,0.22,0.5],[5.95,0.2,0.12],[6.4,0.12,0.09]],{d:2,knock:0.4,kd:0.0012,kb:0.9});}},
  glock:{g:0.42,z:5,l:0.4,pan:0.35,rev:0.34,*r(f){return yield* struck(f,[[1,1,0.85],[2.76,0.3,0.3],[5.4,0.2,0.12],[8.9,0.08,0.05]],{d:2,knock:0.3,kd:0.001,kb:0.95});}},
  tubular:{g:0.6,z:6,l:0.8,pan:-0.15,rev:0.55,*r(f){return yield* struck(f,[[0.5,0.3,2.2],[1,0.9,1.9],[1.19,0.45,1.2],[1.5,0.4,1.1],[2,0.55,0.9],[2.74,0.3,0.5],[3.76,0.2,0.3],[5.4,0.1,0.12]],{d:3.4,knock:0.3,kd:0.004});}},
  piano:{g:0.68,z:4,l:0.09,pan:-0.06,rev:0.1,*r(f){const M=[];for(let n=1;n<=11;n++){const r=n*Math.sqrt(1+0.0006*n*n),a=pow(n,-0.95)*(1-0.75*abs(Math.cos(n*Math.PI/8)));M.push([r*0.9985,a*0.6,1.5/pow(n,0.7)*pow(220/f,0.35)],[r*1.0022,a*0.6,1.2/pow(n,0.7)*pow(220/f,0.35)]);}const b=yield* struck(f,M,{d:1.9,knock:0.35,kd:0.006,kb:0.3});return yield* box(b,[[240,2,0.25],[1500,2,0.25]],0.9);}},
  ep:{g:0.62,z:5,l:0.09,pan:-0.2,rev:0.14,*r(f){return yield* fn(2.2,t=>{const m=1.5*exp(-t/0.35)+0.35;return (sin(TAU*f*t+m*sin(TAU*f*t))*0.8+sin(TAU*f*14*t)*0.09*exp(-t/0.04))*exp(-t/0.9)*(1+0.18*sin(TAU*4.6*t))*min(1,t/0.002);})();}},
  // throats
  ooh:{g:0.42,z:4,l:0.2,pan:0,rev:0.42,*r(f){return yield* held(f,{d:2.8,dark:mouth('u'),bright:mouth('o'),br:t=>min(1,t*1.2),det:[-12,-4,5,13],vib:[5.1,0.2,0.2],scoop:[-0.5,0.06],drift:0.4,air:0.06,airF:4,env:adsr(0.12,0.3,2.8)});}},
  bah:{g:0.62,z:4,l:0.05,pan:0,rev:0.2,*r(f){return yield* held(f,{d:0.9,dark:mouth('m'),bright:mouth('a'),br:t=>min(1,max(0,t-0.02)*22),det:[-13,0,12],scoop:[-1.2,0.02],drift:0.4,air:0.07,airF:5,env:t=>min(1,t/0.012)*(0.45+0.55*exp(-t/0.09))*min(1,(0.9-t)*8)});}},
  dum:{g:0.85,z:4,l:0.04,pan:0,rev:0.08,*r(f){return yield* held(f,{d:0.8,dark:mouth('m',0.9),bright:mouth('u',0.9,0.6),br:t=>t<0.03?0:exp(-(t-0.03)/0.12),det:[-6,6],scoop:[1.2,0.025],drift:0.3,env:t=>min(1,t/0.008)*exp(-t/0.26)});}},
  monk:{g:0.62,z:4,l:0.2,pan:0,rev:0.45,*r(f){return yield* held(f,{d:2.6,dark:mouth('o',0.92,0.45),bright:mouth('a',0.9,0.45),br:t=>0.5-0.5*Math.cos(min(1,t/0.7)*Math.PI),det:[-14,-5,4,12],vib:[4.6,0.14,0.3],drift:0.4,air:0.05,env:adsr(0.09,0.3,2.6)});}},
  saw:{g:0.36,z:5,l:0.14,pan:-0.05,rev:0.45,*r(f){return yield* held(f,{d:2.4,dark:k=>[0,1,0.12,0.09,0.03][k]||0,vib:[5.9,0.42,0.1],scoop:[-2.5,0.06],drift:0.3,air:0.025,airF:3,env:adsr(0.07,0.2,2.4)});}},
  // wires
  chip:{g:0.32,z:5,l:0.02,pan:0.2,rev:0.1,*r(f){return yield* held(f,{d:1.4,dark:odd(1,0),bright:(k)=>abs(sin(k*Math.PI*0.25))/k*1.4,br:t=>(t*14|0)%2?0.25:0.75,vib:[6.5,0.18,0.15],env:t=>min(1,t/0.002)*(0.55+0.45*exp(-t/0.08))*min(1,(1.4-t)*20)});}},
  synth:{g:0.4,z:4,l:0.08,pan:-0.1,rev:0.2,*r(f){return yield* held(f,{d:1.9,dark:(k,q)=>exp(-q/900)/k,bright:(k,q)=>exp(-q/5200)/pow(k,0.9),br:t=>0.12+0.88*exp(-t/0.22),det:[-12,-4,5,12],env:adsr(0.004,0.1,1.9,0.7)});}},
  acid:{g:0.64,z:4,l:0.02,pan:0,rev:0.04,*r(f){const b=yield* held(f,{d:0.9,dark:saw(1),env:t=>min(1,t/0.002)*exp(-t/0.45)}),W=nz(380,5.5);for(let i=0;i<b.length;i++){const t=i/SR;b[i]=tanh((W(0.7+5.5*exp(-t/0.075),b[i]*0.6).l)*1.8);if((i&511)===511)yield;}return b;}},
  pad:{g:0.36,z:5,l:0.4,pan:0,rev:0.4,*r(f){return yield* held(f,{d:3,dark:(k,q)=>exp(-q/700)/k,bright:(k,q)=>exp(-q/2000)/k,br:t=>0.5-0.5*Math.cos(TAU*0.35*t),det:[-15,-6,0,7,16],env:adsr(0.25,0.4,3)});}},
  jaw:{g:0.55,z:5,l:0.03,pan:-0.1,rev:0.06,*r(f){const b=yield* held(f,{d:0.8,dark:k=>1/pow(k,0.25),env:t=>min(1,t/0.002)*(0.35*exp(-t/0.3)+0.65*exp(-t/0.1))}),W=nz(700,6);for(let i=0;i<b.length;i++){const t=i/SR,q=W(0.7+1.9*pow(sin(Math.PI*min(1,t/0.34)),2),b[i]);b[i]=q.b*0.75+b[i]*0.18;if((i&511)===511)yield;}return b;}}
};
/* ---------- skins, bones, cutlery ---------- */
const D=(g,pan,rev,r,x={})=>Object.assign({g,pan,rev,r,p:1},x);
const swp=(f0,f1,tau)=>{let p=0;return t=>{p+=(f1+(f0-f1)*exp(-t/tau))/SR;return sin(TAU*p);};};
const P={
  kick:D(1,0,0.02,function*(){const s=swp(190,48,0.028),n=nz(3000,1);return yield* fn(0.42,t=>tanh((s(t)*exp(-t/0.13)*1.5+n().b*0.5*exp(-t/0.004))*1.3))();}),
  thud:D(0.95,0,0.06,function*(){const s=swp(120,54,0.03),n=nz(500,0.8);return yield* fn(0.4,t=>s(t)*exp(-t/0.1)+n().l*0.6*exp(-t/0.03))();}),
  snare:D(0.62,0.05,0.08,function*(){const s=swp(260,185,0.02),n=nz(2400,0.7),h=nz(5200,0.7);return yield* fn(0.3,t=>s(t)*0.55*exp(-t/0.06)+n().h*0.5*exp(-t/0.075)+h().b*0.35*exp(-t/0.11))();}),
  rim:D(0.5,-0.25,0.12,function*(){return yield* struck(820,[[1,1,0.018],[2.15,0.7,0.012],[4.4,0.4,0.006]],{d:0.12,knock:0.8,kd:0.002});}),
  brush:D(0.4,0.1,0.06,function*(){const n=nz(3600,0.6);return yield* fn(0.26,t=>n().b*(pow(sin(Math.PI*min(1,t/0.24)),1.4)*0.7+0.8*exp(-t/0.012)))();}),
  hat:D(0.26,0.28,0.03,function*(){const n=nz(6200,0.8);return yield* fn(0.09,t=>n().h*exp(-t/0.016))();}),
  ohat:D(0.26,0.28,0.05,function*(){const n=nz(6000,0.8);return yield* fn(0.4,t=>n().h*exp(-t/0.11))();}),
  ride:D(0.24,0.35,0.1,function*(){const b=yield* struck(1,[[3120,0.3,0.3],[4430,0.26,0.26],[5870,0.24,0.22],[7340,0.2,0.16],[9100,0.16,0.12]],{d:0.8,knock:0.5,kd:0.002,kb:0.9}),n=nz(6500,0.7);for(let i=0;i<b.length;i++)b[i]=b[i]*0.7+n().h*0.2*exp(-i/SR/0.2);return b;}),
  crash:D(0.34,-0.2,0.2,function*(){const n=nz(4200,0.6),m=nz(7000,0.7);return yield* fn(1.5,t=>(n().h*0.6+m().b*0.5)*(exp(-t/0.3)+0.25*exp(-t/0.05))*min(1,t/0.003))();}),
  tom:D(0.85,-0.2,0.12,function*(){const s=swp(200,96,0.05),n=nz(900,0.8);return yield* fn(0.5,t=>s(t)*exp(-t/0.14)+n().l*0.4*exp(-t/0.02))();}),
  bongo:D(0.6,0.35,0.08,function*(){const s=swp(430,330,0.02),n=nz(1800,1);return yield* fn(0.2,t=>s(t)*exp(-t/0.045)+n().b*0.4*exp(-t/0.005))();}),
  taiko:D(1.1,0,0.3,function*(){const s=swp(130,58,0.04),r=swp(210,92,0.05),n=nz(420,0.7);return yield* fn(0.9,t=>tanh((s(t)*exp(-t/0.26)+r(t)*0.5*exp(-t/0.14)+n().l*1.1*exp(-t/0.03))*1.4))();}),
  snap:D(0.5,-0.3,0.3,function*(){const n=nz(2100,2.6),m=nz(1350,4);return yield* fn(0.16,t=>{const e=exp(-t/0.012)+0.35*exp(-abs(t-0.018)/0.004);return n().b*e+m().b*0.7*exp(-t/0.02);})();}),
  clap:D(0.5,0.12,0.2,function*(){const n=nz(1500,1.3);return yield* fn(0.28,t=>{let e=0.7*exp(-max(0,t-0.026)/0.05)*(t>0.026?1:0);for(const q of [0,0.009,0.018])if(t>=q)e+=exp(-(t-q)/0.003);return n().b*e;})();}),
  shaker:D(0.24,-0.38,0.04,function*(){const n=nz(6300,1);return yield* fn(0.11,t=>n().b*pow(sin(Math.PI*min(1,t/0.1)),2))();}),
  tamb:D(0.3,0.38,0.08,function*(){const b=yield* struck(1,[[4700,0.5,0.05],[6150,0.5,0.05],[7600,0.4,0.05],[9300,0.4,0.04],[10900,0.3,0.03]],{d:0.24}),n=nz(7000,0.8);for(let i=0;i<b.length;i++){const t=i/SR;b[i]=b[i]*(0.6+0.4*sin(TAU*47*t))+n().h*0.35*exp(-t/0.03);}return b;}),
  sleigh:D(0.28,0.3,0.15,function*(){const b=buf(0.35),h=[0,0.017,0.03,0.049,0.071];for(const q of h){const c=yield* struck(1,[[4100+rn()*300,0.5,0.06],[6350+rn()*400,0.45,0.05],[8900,0.3,0.03]],{d:0.24}),o=floor(q*SR);for(let i=0;i<c.length&&i+o<b.length;i++)b[i+o]+=c[i]*(1-q*7);}return b;}),
  wood:D(0.55,-0.3,0.14,function*(){return yield* struck(760,[[1,1,0.035],[2.42,0.4,0.018],[5.1,0.2,0.007]],{d:0.2,knock:0.5,kd:0.002});}),
  wood2:D(0.52,0.3,0.14,function*(){return yield* struck(1040,[[1,1,0.03],[2.42,0.4,0.015],[5.1,0.2,0.006]],{d:0.2,knock:0.5,kd:0.002});}),
  cowbell:D(0.42,0.3,0.1,function*(){return yield* struck(562,[[1,0.8,0.09],[1.503,1,0.08],[2.9,0.3,0.03],[4.4,0.2,0.02]],{d:0.4,knock:0.5,kd:0.003});}),
  anvil:D(0.4,0.25,0.3,function*(){return yield* struck(1180,[[1,0.7,0.35],[2.32,0.8,0.25],[3.87,0.6,0.14],[5.6,0.4,0.07],[7.9,0.25,0.04]],{d:1,knock:0.9,kd:0.002,kb:0.9});}),
  tri:D(0.26,-0.35,0.25,function*(){return yield* struck(4050,[[1,1,0.5],[1.51,0.5,0.35],[2.3,0.35,0.2]],{d:1.1});}),
  tick:D(0.36,0.4,0.1,function*(){return yield* struck(2300,[[1,1,0.006],[1.7,0.6,0.004]],{d:0.06,knock:0.6,kd:0.001,kb:0.9});}),
  tock:D(0.4,-0.4,0.1,function*(){return yield* struck(1420,[[1,1,0.01],[1.9,0.5,0.005]],{d:0.08,knock:0.5,kd:0.0015,kb:0.7});}),
  slapper:D(0.36,-0.35,0.2,function*(){const n=nz(2700,7);return yield* fn(0.9,t=>{const r=(t*30)%1/30;return n(1,rn()*exp(-r/0.0028)).b*exp(-t/0.26)*2.2;})();}), // vibraslap: the jaw of a donkey
  guiro:D(0.3,0.36,0.08,function*(){const n=nz(2900,3);return yield* fn(0.2,t=>{const r=(t*(70+t*220))%1/90;return n(1,rn()*exp(-r/0.0016)).b*(0.4+3*t);})();}),
  spoons:D(0.36,-0.32,0.08,function*(){const b=buf(0.2);for(const [q,g] of [[0,1],[0.034,0.6]]){const c=yield* struck(1,[[2350,0.6,0.012],[3890,0.7,0.014],[6100,0.4,0.01]],{d:0.12,knock:0.5,kd:0.001,kb:0.9}),o=floor(q*SR);for(let i=0;i<c.length&&i+o<b.length;i++)b[i+o]+=c[i]*g;}return b;}),
  teeth:D(0.5,0.1,0.06,function*(){const b=buf(0.16);for(const [q,g,f] of [[0,1,1900],[0.021,0.5,2500]]){const c=yield* struck(f,[[1,1,0.012],[1.63,0.6,0.008],[2.9,0.4,0.005]],{d:0.1,knock:0.9,kd:0.0015,kb:0.7}),o=floor(q*SR);for(let i=0;i<c.length&&i+o<b.length;i++)b[i+o]+=c[i]*g;}return b;}),
  chain:D(0.36,-0.2,0.18,function*(){const b=buf(0.5);for(let j=0;j<9;j++){const c=yield* struck(1,[[1900+rn()*500,0.5,0.03],[3300+rn()*700,0.6,0.04],[5700+rn()*600,0.4,0.025]],{d:0.18,knock:0.4,kd:0.001,kb:0.9}),o=floor((j*0.034+abs(rn())*0.012)*SR);for(let i=0;i<c.length&&i+o<b.length;i++)b[i+o]+=c[i]*(1-j*0.09);}return b;}),
  key:D(0.44,0.1,0.05,function*(){const b=yield* struck(1650,[[1,0.7,0.008],[1.9,0.6,0.006],[3.4,0.5,0.004]],{d:0.12,knock:1,kd:0.0022,kb:0.8}),o=floor(0.045*SR);for(let i=b.length-1;i>=o;i--)b[i]+=b[i-o]*0.35;return b;}), // a typewriter
  bell:D(0.34,0.35,0.2,function*(){return yield* struck(2093,[[1,1,0.45],[2.71,0.4,0.2],[5.2,0.15,0.06]],{d:1.1,knock:0.3,kd:0.001});}),
  cuica:D(0.42,0.3,0.12,function*(){let p=0;const n=nz(900,2);return yield* fn(0.24,t=>{const f=330+330*sin(Math.PI*min(1,t/0.22));p+=f/SR;return tanh(n(1,sin(TAU*p)+0.35*sin(TAU*2*p)+rn()*0.15).b*2)*sin(Math.PI*min(1,t/0.24));})();}),
  squeak:D(0.3,0.25,0.1,function*(){let p=0;return yield* fn(0.2,t=>{const f=900+520*sin(Math.PI*min(1,t/0.17))+35*sin(TAU*55*t);p+=f/SR;return (sin(TAU*p)+0.4*sin(TAU*2*p)+0.2*sin(TAU*3*p))*pow(sin(Math.PI*min(1,t/0.2)),0.7);})();}),
  pop:D(0.55,-0.2,0.1,function*(){let p=0;const n=nz(2400,1);return yield* fn(0.12,t=>{p+=(360+4200*t)/SR;return sin(TAU*p)*exp(-t/0.022)*min(1,t/0.0008)+n().b*0.5*exp(-t/0.002);})();}),
  drop:D(0.42,0.3,0.3,function*(){let p=0;return yield* fn(0.2,t=>{p+=(620+900*(1-exp(-t/0.03)))/SR;return sin(TAU*p)*exp(-t/0.04)*min(1,t/0.002);})();}),
  boing:D(0.5,0.2,0.15,function*(){let p=0;return yield* fn(0.7,t=>{p+=(150+70*sin(TAU*(11+t*14)*t)*exp(-t/0.3)+90*t)/SR;return (sin(TAU*p)+0.6*sin(TAU*2*p)+0.45*sin(TAU*3*p)+0.3*sin(TAU*5*p))*exp(-t/0.2)*min(1,t/0.002);})();}),
  burp:D(0.6,-0.1,0.1,function*(){const b=yield* held(92,{d:0.42,dark:mouth('o',0.9,0.3),bright:mouth('a',0.9,0.3),br:t=>sin(Math.PI*min(1,t/0.4)),scoop:[3,0.12],drift:4,air:0.12,airF:6,env:t=>min(1,t/0.02)*min(1,(0.42-t)*9)});for(let i=0;i<b.length;i++){const t=i/SR;b[i]*=0.55+0.45*(sin(TAU*(34-t*30)*t)>0?1:-0.4);}return b;}),
  hey:D(0.6,0,0.25,function*(){const m=[];for(const [f,z] of [[196,1],[147,0.9],[233,1.08]])m.push(yield* held(f,{d:0.36,dark:mouth('e',z,0.4),bright:mouth('i',z,0.4),br:t=>max(0,t*3-0.3),det:[-10,9],scoop:[2.4,0.05],drift:1,air:0.2,airF:8,env:t=>min(1,t/0.015)*exp(-max(0,t-0.1)/0.07)}));for(let i=0;i<m[0].length;i++)m[0][i]=(m[0][i]+m[1][i]+m[2][i])/3;return m[0];}),
  hoh:D(0.75,0,0.25,function*(){const m=[];for(const f of [82,98,110])m.push(yield* held(f,{d:0.45,dark:mouth('o',0.85,0.35),bright:mouth('a',0.85,0.35),br:t=>0.4*exp(-t/0.08),det:[-10,9],scoop:[2,0.05],drift:0.8,air:0.16,airF:7,env:t=>min(1,t/0.02)*exp(-max(0,t-0.1)/0.1)}));for(let i=0;i<m[0].length;i++)m[0][i]=(m[0][i]+m[1][i]+m[2][i])/3;return m[0];}),
  heart:D(0.95,0,0.05,function*(){const s=swp(92,46,0.03),s2=swp(80,42,0.03);return yield* fn(0.55,t=>s(t)*exp(-t/0.07)+(t>0.2?s2(t-0.2)*0.75*exp(-(t-0.2)/0.08):0))();}),
  snore:D(0.3,-0.1,0.12,function*(){const n=nz(520,3),m=nz(1500,3);return yield* fn(1.1,t=>{const e=pow(sin(Math.PI*min(1,t/1.05)),1.5),r=0.35+0.65*pow(abs(sin(TAU*(12+3*t)*t)),2);return (n(0.8+0.5*t).b+m().b*0.4)*e*r;})();}),
  zap:D(0.3,0.25,0.1,function*(){let p=0;return yield* fn(0.18,t=>{p+=(160+3000*exp(-t/0.03))/SR;return (p%1<0.5?1:-1)*exp(-t/0.05);})();}),
  scratch:D(0.34,0.2,0.05,function*(){const n=nz(1300,2.2);return yield* fn(0.2,t=>n(0.5+1.9*abs(sin(TAU*5.2*t)),rn()).b*abs(Math.cos(TAU*5.2*t))*min(1,(0.2-t)*30))();}),
  glug:D(0.55,0.1,0.15,function*(){let p=0;return yield* fn(0.2,t=>{p+=(150+260*pow(min(1,t/0.13),2))/SR;return (sin(TAU*p)+0.25*sin(TAU*2*p))*sin(Math.PI*min(1,t/0.17));})();})
};
Object.assign(I,P);
// everything is brought to the same loudness (the loudest 50 ms), so a level in a score means what it says
function norm(b){const w=floor(SR*0.05);let s=0,m=0,pk=0;for(let i=0;i<b.length;i++){s+=b[i]*b[i];if(i>=w)s-=b[i-w]*b[i-w];m=max(m,s);pk=max(pk,abs(b[i]));}const g=min(0.24/Math.sqrt(m/w+1e-9),0.95/(pk+1e-9));for(let i=0;i<b.length;i++)b[i]*=g;const e=min(b.length,300);for(let i=0;i<e;i++)b[b.length-1-i]*=i/e;return b;}
const zone=(n,m)=>{const q=I[n];return q.p?60:Math.round(m/(q.z||5))*(q.z||5);},hz=m=>440*pow(2,(m-69)/12);
function* render(n,z){const q=I[n];return norm(q.p?yield* q.r():yield* q.r(hz(z)));}
return {SR,I,zone,render,hz};
})();
