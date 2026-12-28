/* ================= CANAVAR HAREKETLERİ =================
   Every monster kind has its own way of getting about and its own way of attacking.
     MS_GAITS    how a body moves: one function per gait, body units, u is the phase inside one cycle (0..1), s the same as an angle
     MS_STRIKES  how it throws: u is the wind-up (0..1), a the strike (0..1), dx/dy point at the hero
     MS_MOTION   one row per kind: 'gait tempo amplitude strike'
     MS_PULSE    ground speed inside a cycle (average 1), so a frog only travels while it is in the air */
const msStep=(A,s,H,pw)=>{A.lift=sd=>Math.pow(Math.max(0,Math.sin(s+(sd>0?0:Math.PI))),pw)*H;A.legPh=s;};
const msHopF=(A,u,c,l,H,q)=>{// crouch until c, fly until l, then land and settle
  if(u<c){const v=u/c,b=Math.pow(v,2.2);A.sy*=1-q*b;A.sx*=1+q*0.8*b;A.arm+=0.3*b;}
  else if(u<l){const v=(u-c)/(l-c),up=Math.sin(v*Math.PI);A.y-=H*up;const st=Math.cos(v*Math.PI);A.sy*=1+q*0.55*Math.max(0,st);A.sx*=1-q*0.4*Math.max(0,st);A.hair+=-st*0.25;A.arm-=0.7*up;A.lift=()=>1.6*up;}
  else{const v=(u-l)/(1-l),k=Math.exp(-v*5)*Math.cos(v*9);A.sy*=1-q*0.9*k;A.sx*=1+q*0.75*k;A.dust=v<0.35?1-v:0;}};
const MS_GAITS={
  // ---- on the ground
  strut:{hz:1.15,f(A,u,s,a){msStep(A,s,3.4*a,0.9);A.y-=Math.abs(Math.sin(s))*1.5*a;A.sy*=1.035;A.sx*=0.985;A.rot+=Math.sin(s)*0.04*a;A.armD+=Math.sin(s)*0.55*a;A.hair+=Math.sin(2*s)*0.08;}},
  march:{hz:1.05,f(A,u,s,a){msStep(A,s,4*a,0.35);const q=Math.sin(s)>0?1:-1,e=Math.min(1,Math.abs(Math.sin(s))*3);A.y-=e*1.1*a;A.armD+=q*e*0.6*a;const k=Math.pow(1-Math.abs(Math.sin(s)),6);A.sy*=1-0.05*k;A.dust=k;}},
  stomp:{hz:0.78,f(A,u,s,a){const sd=u<0.5?1:-1,v=(u*2)%1,r=v<0.58?msEio(v/0.58):Math.max(0,1-(v-0.58)/0.1),im=v>0.68?Math.exp(-(v-0.68)*13):0;A.lift=q=>q===sd?5.2*a*r:0;A.legPh=s;A.rot-=sd*0.1*a*r;A.x-=sd*1.5*a*r;A.y+=-0.8*r+1.3*a*im;A.sy*=1-0.11*a*im;A.sx*=1+0.09*a*im;A.dust=im;A.armD-=sd*0.55*r;A.hair+=im*0.2;}},
  tiptoe:{hz:0.95,f(A,u,s,a,T,h){const c=(T*h)%5,go=c<4;A.sy*=0.95;A.arm-=0.55;A.squint=Math.max(A.squint,0.15);if(go){msStep(A,s,5*a,0.7);A.y-=Math.abs(Math.sin(s))*1.4*a;A.rot+=Math.sin(s)*0.07*a;A.x+=Math.sin(s)*0.8;}else{A.sy*=0.94;A.look=[Math.sin((c-4)*TAU)*0.95,0];}}},
  prowl:{hz:0.9,f(A,u,s,a){msStep(A,s,3.2*a,1);A.y+=0.7-Math.abs(Math.sin(s))*0.5;A.sy*=0.93;A.sx*=1.04;A.kx+=Math.sin(s)*0.1*a;A.x+=Math.sin(s)*1.3*a;A.armD+=Math.sin(s)*0.6*a;A.look=[Math.sin(s*0.25)*0.5,0.3];}},
  lurch:{hz:0.68,f(A,u,s,a){const g=Math.max(0,Math.sin(s));A.lift=q=>q>0?Math.pow(g,0.8)*3.6*a:0.3;A.legPh=s;A.y-=g*1.8*a;A.rot+=(0.07+Math.sin(s-0.5)*0.12)*a;A.x+=Math.sin(s-0.6)*1.7*a;A.kx+=Math.sin(s-1.2)*0.09*a;A.armD+=Math.sin(s-1.3)*0.35;A.hair+=Math.sin(s-1)*0.2;}},
  shuffle:{hz:2.6,f(A,u,s,a,T){msStep(A,s,1.3*a,1);A.x+=Math.sin(s)*0.5*a;A.rot+=Math.sin(s*0.21)*0.07*a+Math.sin(s)*0.02;A.y-=Math.abs(Math.sin(s))*0.4;A.arm+=Math.sin(T*2.3)*0.16;}},
  waddle:{hz:1.05,f(A,u,s,a){msStep(A,s,2.8*a,0.8);A.rot+=Math.sin(s)*0.17*a;A.x+=Math.sin(s)*1.5*a;A.y-=Math.abs(Math.cos(s))*1*a;A.arm-=0.3+Math.sin(2*s)*0.12;A.fin=Math.sin(s)*0.7;}},
  swagger:{hz:0.92,f(A,u,s,a){msStep(A,s,3.4*a,0.8);A.rot+=Math.sin(s)*0.08*a;A.x+=Math.sin(s)*2.2*a;A.kx-=Math.sin(s)*0.11*a;A.sy*=1.03;A.y-=Math.abs(Math.sin(s))*1.2;A.armD+=Math.sin(s)*0.7*a;A.crownTilt+=Math.sin(s)*0.06;}},
  skip:{hz:0.95,f(A,u,s,a){const v=(u*2)%1,sd=u<0.5?1:-1,up=Math.sin(v*Math.PI),k=Math.pow(1-up,5);A.y-=4.6*a*up;A.rot+=sd*0.16*a*up;A.lift=q=>q===sd?2.6*up:0.8*up;A.sy*=1-0.13*k;A.sx*=1+0.1*k;A.armD+=sd*0.8*up;A.arm-=0.3*up;A.hair-=0.2*up;}},
  gallop:{hz:1.75,f(A,u,s,a){const g=Math.sin(s);A.y-=4*a*Math.max(0,g);A.sy*=1+0.1*a*g;A.sx*=1-0.07*a*g;A.rot+=Math.cos(s)*0.07*a;A.lift=q=>Math.max(0,Math.sin(s+(q>0?0.5:-0.4)))*3.6*a;A.legPh=s;A.hair-=0.22*g;A.dust=g<-0.8?0.9:0;}},
  scuttle:{hz:0.62,f(A,u,s,a,T,h){const n=Math.floor(T*h),v=Math.min(1,u/0.64),go=u<0.64;A.legPh=(n+v)*TAU*2.2;A.legAmp=1.5*a;if(go){A.y-=Math.abs(Math.sin(A.legPh*1.6))*0.8*a;A.x+=Math.sin(A.legPh*0.8)*1.2*a;A.rot+=Math.sin(A.legPh*0.8)*0.05*a;A.lift=q=>Math.max(0,Math.sin(A.legPh*1.6+(q>0?0:Math.PI)))*2.2;}else{const w=(u-0.64)/0.36;A.y+=Math.sin(w*Math.PI)*1.5;A.sy*=1-0.07*Math.sin(w*Math.PI);A.look=[(n%2?1:-1)*0.9*Math.sin(w*Math.PI),0];}}},
  sidle:{hz:0.5,f(A,u,s,a){A.legPh=s*4.4;A.legAmp=1.6;A.x+=Math.sin(s)*4*a;A.rot+=Math.cos(s)*0.09*a;A.y-=Math.abs(Math.sin(s*4.4))*0.6;A.armD+=Math.sin(s*2)*0.5;A.arm-=0.25;}},
  creep:{hz:0.75,f(A,u,s,a){A.legPh=s*1.2;A.legAmp=2*a;A.y+=Math.sin(s)*1*a;A.sy*=1+0.05*Math.sin(s)*a;A.sx*=1-0.04*Math.sin(s)*a;A.kx+=Math.sin(s*0.5)*0.08*a;msStep(A,s*1.2,2*a,1);}},
  boing:{hz:1.3,f(A,u,s,a){msHopF(A,u,0.28,0.78,7.5*a,0.2*a);}},
  leap:{hz:0.62,f(A,u,s,a,T){msHopF(A,u,0.46,0.8,11*a,0.24);if(u<0.4)A.sx*=1+0.025*Math.sin(T*16);}},
  spring:{hz:0.85,f(A,u,s,a,T){msHopF(A,u,0.55,0.84,13*a,0.16);if(u<0.5)A.rot+=Math.sin(T*34)*0.015;A.legPh=u<0.55?0:u*6;}},
  plop:{hz:0.85,f(A,u,s,a){msHopF(A,u,0.42,0.7,4.6*a,0.3*a);A.kx+=Math.sin(s)*0.05;}},
  inch:{hz:0.85,f(A,u,s,a){const g=u<0.5?msEio(u*2):1-msEio(u*2-1);A.sy*=0.88+0.3*a*g;A.sx*=1.08-0.17*a*g;A.kx+=0.12*a*Math.sin(s);A.legPh=s*1.3;A.legAmp=0.8;A.hair-=0.2*g;}},
  slide:{hz:0.6,f(A,u,s,a){const g=u<0.65?msEio(u/0.65):1-msEio((u-0.65)/0.35);A.sx*=1+0.15*a*g;A.sy*=1-0.09*a*g;A.kx-=0.07*a*(g-0.5);A.y+=0.4*g;A.hair+=0.25*(g-0.5);A.legPh=s;A.legAmp=0.7;}},
  snake:{hz:0.85,f(A,u,s,a){A.x+=Math.sin(s)*3.2*a;A.kx+=Math.sin(s-1)*0.2*a;A.rot+=Math.cos(s)*0.08*a;A.sy*=1+0.04*Math.sin(2*s);A.legPh=s*2;}},
  tumble:{hz:0.72,f(A,u,s,a){A.piv=1;const v=Math.min(1,u/0.74),b=Math.sin(v*Math.PI);A.rot+=TAU*msEio(v);A.y-=5*a*b;if(u>0.74){const k=Math.exp(-(u-0.74)*18)*Math.cos((u-0.74)*30);A.sy*=1-0.16*k;A.sx*=1+0.14*k;A.dust=k>0.4?1:0;}}},
  hobble:{hz:0.7,f(A,u,s,a){const sd=u<0.5?1:-1,v=(u*2)%1,b=Math.sin(Math.min(1,v/0.8)*Math.PI),k=v>0.8?1-(v-0.8)/0.2:0;A.rot+=sd*0.17*a*b;A.x+=sd*1.4*b;A.y-=1.6*a*b;A.sy*=1-0.05*k;A.dust=k;A.lift=q=>q===sd?0:1.5*b;A.armD+=sd*0.4*b;}},
  flop:{hz:0.9,f(A,u,s,a){if(u<0.42){const v=msEio(u/0.42);A.sy*=1+0.17*a*v;A.sx*=1-0.1*a*v;A.y-=2.6*a*v;A.fin=v*1.3;A.rot-=0.05*v;}else{const v=(u-0.42)/0.58,k=Math.exp(-v*6)*Math.cos(v*8);A.sy*=1-0.17*a*k;A.sx*=1+0.15*a*k;A.dust=v<0.2?1:0;A.fin=1.3-1.6*Math.min(1,v*3);A.lift=()=>0;}}},
  sway:{hz:0.7,f(A,u,s,a){A.kx+=Math.sin(s)*0.24*a;A.rot+=Math.sin(s-0.6)*0.05*a;A.sy*=1+0.05*Math.sin(2*s)*a;A.y-=Math.max(0,Math.sin(2*s))*1.1*a;A.arm+=Math.sin(s-0.8)*0.4;A.hair+=Math.sin(s-1.2)*0.35;msStep(A,s,1.8,1);}},
  clap:{hz:0.75,f(A,u,s,a){if(u<0.55){A.open=0.5+1.2*msEio(u/0.55);A.sy*=1+0.05*u;}else{const v=(u-0.55)/0.45,b=Math.sin(Math.min(1,v/0.7)*Math.PI);A.open=0.12;A.y-=6*a*b;A.sy*=v>0.7?0.9+0.1*(v-0.7)/0.3:1+0.08*b;A.dust=v>0.7?1-v:0;}}},
  // ---- in the air
  flutter:{hz:0.55,f(A,u,s,a,T,h){const w=T*h*TAU;A.x+=(Math.sin(w*1.3)*3+Math.sin(w*2.7)*1.5)*a;A.y+=(Math.sin(w*2.1+1)*2.4+Math.sin(w*3.7)*1.3)*a;A.rot+=Math.sin(w*1.3+0.6)*0.15*a;}},
  dart:{hz:1.1,f(A,u,s,a,T,h){const n=Math.floor(T*h),P=k=>[(msSrand(k*3.7)-0.5)*10*a,(msSrand(k*5.1+2)-0.5)*6*a],p=P(n-1),q=P(n),e=msEio(Math.min(1,u/0.26)),b=u<0.26?Math.sin(u/0.26*Math.PI):0;A.x+=p[0]+(q[0]-p[0])*e;A.y+=p[1]+(q[1]-p[1])*e;A.rot+=(q[0]-p[0])*0.035*b;A.sy*=1-0.08*b;A.legPh=T*3;}},
  swoop:{hz:0.42,f(A,u,s,a){A.x+=Math.sin(s)*5.4*a;A.y+=Math.sin(2*s)*2.8*a;A.rot+=Math.cos(s)*0.2*a;}},
  glide:{hz:0.32,f(A,u,s,a,T){A.x+=Math.sin(s)*4*a;A.rot+=Math.cos(s)*0.15*a;A.y+=Math.sin(s*2+0.6)*1.6*a;const c=(T*0.5)%1;if(c>0.42){const k=Math.min(1,(c-0.42)/0.1)*Math.min(1,(1-c)/0.1);A.wingA=A.wingA*(1-k)-0.16*k;A.fold=A.fold*(1-k)+1.06*k;}}},
  // down into the hole, and up out of it with a push
  bore:{hz:0.62,f(A,u,s,a){const d=u<0.42?msEio(u/0.42):1-msEob((u-0.42)/0.58);A.y+=5.6*d*a-0.6;A.sy*=1+0.05*Math.sin(s*2)*a;A.kx+=Math.sin(s)*0.05*a;A.lift=()=>0;A.dust=0;}},
  heave:{hz:0.95,f(A,u,s,a){const g=u<0.35?msEio(u/0.35):1-msEio((u-0.35)/0.65);A.y+=(1.6-4.6*g)*a;A.sy*=1+0.06*g;A.rot+=Math.sin(s*0.5)*0.04;A.lift=()=>0;A.arm+=0.25*(1-g);}},
  float:{hz:0.42,f(A,u,s,a,T,h){const w=T*h*TAU;A.y+=Math.sin(w)*2.4*a;A.x+=Math.sin(w*0.5)*2.2*a;A.kx+=Math.sin(w*0.5-0.9)*0.13*a;A.fin=Math.sin(w*2);A.arm+=Math.sin(w-0.8)*0.2;}},
  haunt:{hz:0.7,f(A,u,s,a){const k=u<0.22?msEio(u/0.22):1-msEio((u-0.22)/0.78);A.y+=3.6*a*k-1.6;A.kx+=(k-0.4)*0.16*a;A.sy*=1+0.13*k*a;A.sx*=1-0.07*k*a;A.arm-=0.7*k;A.rot+=Math.sin(s)*0.05;}},
  orbit:{hz:0.5,f(A,u,s,a){A.x+=Math.cos(s)*3.4*a;A.y+=Math.sin(s)*2.2*a;A.rot+=Math.sin(s)*0.13*a;}},
  pulse:{hz:0.7,f(A,u,s,a){const c=u<0.26?msEio(u/0.26):Math.exp(-(u-0.26)*4.5);A.sx*=1.07-0.23*a*c;A.sy*=0.95+0.2*a*c;const r=u<0.45?msEio(u/0.45):1-msEio((u-0.45)/0.55);A.y+=(1.6-5*r)*a;A.sway+=Math.sin(s-1)*0.12;}},
  flicker:{hz:1,f(A,u,s,a,T){A.kx+=(Math.sin(T*9.1)*0.09+Math.sin(T*5.3+1)*0.08)*a;A.sy*=1+0.07*a*Math.sin(T*11.7);A.sx*=1-0.04*a*Math.sin(T*11.7);A.y+=Math.sin(T*2.4)*1.6*a;A.x+=Math.sin(T*1.7)*1.4*a;}},
  twirl:{hz:0.38,f(A,u,s,a){A.rot+=Math.sin(s)*0.5*a;A.x+=Math.sin(s+0.8)*3.4*a;A.y+=Math.cos(2*s)*1.6*a;}},
  cartwheel:{hz:0.55,f(A,u,s,a){A.piv=1;A.rot+=TAU*msEio(u);A.x+=Math.sin(s)*1.6*a;A.y-=Math.abs(Math.sin(s*2.5))*1.4*a;}},
  jitter:{hz:2.2,f(A,u,s,a,T,h){const n=Math.floor(T*h),on=msSrand(n*1.7)>0.45;if(on){A.x+=(msSrand(n*2.3)-0.5)*9*a;A.y+=(msSrand(n*3.1)-0.5)*5*a;A.kx+=(msSrand(n*4.7)-0.5)*0.5*a;if(msSrand(n*5.9)>0.6)A.sx*=1.25;}A.y+=Math.sin(T*2)*1;}},
  zigzag:{hz:0.8,f(A,u,s,a){const z=u<0.5?u*4-1:3-u*4;A.x+=z*4*a;A.y+=(Math.abs(z)*2-1)*1.8*a;A.rot+=(u<0.5?1:-1)*0.11*a*Math.min(1,(1-Math.abs(z))*5);}},
  hang:{hz:0.45,f(A,u,s,a){A.rot+=Math.sin(s)*0.13*a;A.x+=Math.sin(s)*2*a;A.y+=Math.cos(2*s)*0.9*a;}},
  loom:{hz:0.3,f(A,u,s,a){const g=0.5+0.5*Math.sin(s);A.sx*=1+0.07*a*g;A.sy*=1+0.07*a*g;A.y-=2*g;A.rot+=Math.sin(s*0.5)*0.03;}},
  // ---- in the water
  undulate:{hz:0.85,f(A,u,s,a){A.x+=Math.sin(s)*3*a;A.kx+=Math.sin(s-1)*0.26*a;A.rot+=Math.cos(s)*0.11*a;A.fin=Math.sin(s*2);}},
  thrust:{hz:1.15,f(A,u,s,a){A.rot+=Math.sin(s)*0.13*a;A.x+=Math.sin(s-0.7)*1.9*a;A.sy*=1+0.05*a*Math.sin(2*s);A.sx*=1-0.04*a*Math.sin(2*s);A.fin=Math.sin(s);A.y+=Math.sin(s*0.5);}},
  puff:{hz:0.42,f(A,u,s,a,T){const g=u<0.3?msEio(u/0.3):u<0.6?1:1-msEio((u-0.6)/0.4);A.sx*=0.93+0.2*a*g;A.sy*=0.95+0.15*a*g;A.fin=Math.sin(T*13)*(1-0.6*g);A.y+=Math.sin(s)*1.8;A.rot+=Math.sin(s*2)*0.05;}},
  jet:{hz:0.75,f(A,u,s,a){const c=u<0.18?msEio(u/0.18):Math.exp(-(u-0.18)*5);A.sx*=1.1-0.28*a*c;A.sy*=0.93+0.26*a*c;const r=u<0.4?msEio(u/0.4):1-msEio((u-0.4)/0.6);A.y+=(2-6.5*r)*a;A.fin=c*1.2;}},
  paddle:{hz:0.7,f(A,u,s,a){A.fin=Math.sin(s)*1.7*a;A.y-=Math.sin(s-0.8)*1.8*a;A.rot+=Math.sin(s*0.5)*0.07*a;A.sy*=1+0.03*Math.sin(s-0.8);}},
  porpoise:{hz:0.55,f(A,u,s,a){A.y-=Math.sin(s)*4.4*a;A.rot+=Math.cos(s)*0.17*a;A.sy*=1+0.05*Math.cos(s);A.fin=Math.sin(s*2);}},
};
// ---- attacks. h: 0→1→0 over the strike (fast out, slow back)
const msHit=a=>a<0.2?msEob(a/0.2):1-msEio((a-0.2)/0.8);
const MS_STRIKES={
  spit:(A,u,a,x,y)=>{if(a<0){A.x-=x*2.6*u;A.y-=y*2*u+1*u;A.sx*=1+0.17*u;A.sy*=1-0.06*u;A.open=0.15;A.squint=0.5*u;}else{const p=msHit(a);A.x+=x*4*p;A.y+=y*5*p;A.sy*=1+0.13*p;A.sx*=1-0.1*p;A.open=0.6+1.2*p;}},
  hurl:(A,u,a,x)=>{const sd=x<0?1:-1;if(a<0){A.rot+=sd*0.3*u;A.armD-=sd*1.5*u;A.arm-=0.5*u;A.y-=1.5*u;A.kx+=sd*0.08*u;}else{const p=msHit(a);A.rot-=sd*0.36*p;A.armD+=sd*1.5*p;A.x+=x*3*p;A.y+=2.5*p;A.open=1.2*p+0.5;}},
  slam:(A,u,a)=>{if(a<0){const v=msEio(u);A.y-=7*v;A.sy*=1+0.15*v;A.sx*=1-0.07*v;A.arm-=1.5*v;A.open=0.4;}else{const k=Math.exp(-a*7);A.sy*=1-0.3*k;A.sx*=1+0.24*k;A.arm+=1.2*k;A.dust=k;A.open=0.6+k;}},
  bite:(A,u,a,x,y)=>{if(a<0){A.x-=x*3*u;A.y-=y*3*u;A.sy*=1-0.14*u;A.sx*=1+0.1*u;A.open=0.6+0.9*u;A.squint=0.6*u;}else{const p=msHit(a);A.x+=x*8*p;A.y+=y*9*p;A.open=a<0.17?1.9:a<0.5?0.1:0.6;A.sy*=1+0.12*p;A.sx*=1-0.06*p;}},
  roar:(A,u,a,x,y,T)=>{if(a<0){A.sx*=1+0.13*u;A.sy*=1+0.06*u;A.y-=2*u;A.open=0.12;A.arm-=0.8*u;}else{const p=a<0.65?1:1-(a-0.65)/0.35;A.open=0.6+1.4*p;A.x+=Math.sin(T*90)*0.9*p;A.sx*=1+0.09*p;A.sy*=1+0.05*p;A.y+=y*3*p;A.arm-=0.9*p;A.hair+=0.5*p;}},
  cast:(A,u,a,x,y,T)=>{if(a<0){const v=msEio(u);A.y-=5*v;A.arm-=1.4*v;A.kx+=Math.sin(T*9)*0.06*v;A.hair-=0.5*v;A.stare=true;}else{const p=msHit(a);A.y+=y*5*p;A.arm+=1.5*p;A.x+=x*2.5*p;A.sy*=1+0.09*p;A.open=0.6+0.7*p;}},
  spin:(A,u,a)=>{A.piv=1;if(a<0){A.rot-=0.75*msEio(u);A.sx*=1-0.08*u;A.squint=0.5*u;}else{A.rot+=-0.75+(TAU+0.75)*msEio(Math.min(1,a*1.25));A.sx*=1+0.1*Math.sin(a*Math.PI);A.armD+=Math.sin(a*Math.PI);}},
  butt:(A,u,a,x,y,T)=>{if(a<0){A.x-=x*4.5*u;A.y-=y*3.5*u;A.kx-=x*0.14*u;A.sy*=1-0.1*u;A.squint=0.7*u;if(u>0.5)A.x+=Math.sin(T*50)*0.4;}else{const p=msHit(a);A.x+=x*9*p;A.y+=y*10*p;A.rot+=x*0.2*p;A.shut=a<0.3?1:0;}},
  whip:(A,u,a,x)=>{const sd=x<0?-1:1;if(a<0){A.kx-=sd*0.24*u;A.rot-=sd*0.22*u;}else{A.flip=Math.cos(TAU*msEio(Math.min(1,a*1.3)));A.y-=3.5*Math.sin(a*Math.PI);A.kx+=sd*0.2*msHit(a);}},
  gust:(A,u,a,x,y)=>{if(a<0){const v=msEio(u);A.wingA=A.wingA*(1-v)-0.95*v;A.fold=A.fold*(1-v)+1.1*v;A.y-=2.5*v;A.sy*=1+0.07*v;}else{const p=msHit(a);A.wingA=1.05*p+A.wingA*(1-p);A.y-=4.5*p;A.sy*=1-0.09*p;A.sx*=1+0.08*p;A.open=0.6+0.8*p;}},
  gaze:(A,u,a,x,y,T)=>{if(a<0){A.squint=0.95*u;A.x+=Math.sin(T*70)*0.7*u;A.sx*=1-0.07*u;A.sy*=1-0.05*u;}else{const p=msHit(a);A.squint=0;A.stare=true;A.x-=x*4.5*p;A.y-=y*4.5*p;A.sx*=1+0.13*p;A.sy*=1+0.13*p;}},
  squirt:(A,u,a,x,y)=>{if(a<0){A.sx*=1+0.2*u;A.sy*=1-0.13*u;A.y+=1.5*u;}else{const p=msHit(a);A.sx*=1-0.22*p;A.sy*=1+0.2*p;A.x-=x*3*p;A.y-=7*p;A.open=0.6+0.6*p;}},
  stab:(A,u,a,x,y)=>{if(a<0){A.x-=x*4*u;A.y-=y*4*u;A.rot-=x*0.16*u;}else{const p=Math.abs(Math.sin(a*TAU))*(1-a*0.55);A.x+=x*8*p;A.y+=y*8*p;A.sy*=1+0.1*p;A.rot+=x*0.1*p;}},
  shake:(A,u,a,x,y,T)=>{if(a<0){A.x+=Math.sin(T*55)*1.2*u;A.sy*=1-0.1*u;A.shut=u>0.4?1:0;}else{A.rot+=Math.sin(a*42)*0.26*(1-a);A.sx*=1+0.12*(1-a);A.y-=2*(1-a);A.open=1.2*(1-a)+0.4;}},
  flare:(A,u,a,x,y,T)=>{if(a<0){A.sx*=1-0.2*u;A.sy*=1-0.24*u;A.kx+=Math.sin(T*24)*0.05*u;}else{const p=msHit(a);A.sx*=1+0.24*p;A.sy*=1+0.38*p;A.y-=2*p;A.open=0.6+1*p;A.kx+=x*0.16*p;}},
  snap:(A,u,a)=>{if(a<0){A.open=0.6+1.3*msEio(u);A.sy*=1+0.08*u;A.y-=1*u;}else{A.open=a<0.55?0.06:0.6;const k=Math.exp(-a*8);A.sy*=1-0.2*k;A.sx*=1+0.16*k;A.y-=3.2*Math.sin(Math.min(1,a*1.6)*Math.PI);}},
  blink:(A,u,a,x,y,T)=>{if(a<0){const n=Math.floor(T*26);if(n%2)A.x+=(msSrand(n)-0.5)*7*u;A.kx+=(msSrand(n+3)-0.5)*0.3*u;}else{const q=a<0.3?1:a<0.5?0.4:0;A.x+=x*9*q;A.y+=y*9*q;A.sx*=1+0.2*q;}},
  sneeze:(A,u,a,x,y)=>{if(a<0){A.y-=3.5*u;A.rot-=0.14*u;A.sy*=1+0.1*u;A.shut=1;A.open=0.6+0.7*u;}else{const p=msHit(a);A.y+=6*p;A.rot+=0.22*p;A.sy*=1-0.15*p;A.sx*=1+0.13*p;A.shut=a<0.5?1:0;A.open=0.6+1.2*p;}},
  peck:(A,u,a,x,y)=>{if(a<0){A.rot-=0.24*u;A.y-=2.5*u;A.hair-=0.4*u;}else{const p=Math.max(0,Math.sin(a*TAU*1.5))*(1-a*0.5);A.y+=7*p;A.x+=x*3.5*p;A.rot+=0.24*p;A.open=p>0.5?1.3:0.4;}},
  sing:(A,u,a,x,y,T)=>{if(a<0){A.sy*=1+0.1*u;A.sx*=1-0.05*u;A.y-=2*u;A.shut=1;}else{const p=Math.sin(a*Math.PI);A.open=0.8+0.8*p;A.rot+=Math.sin(a*20)*0.1*p;A.y-=2.5*p;A.shut=1;A.arm-=0.7*p;}},
};
const MS_MOTION={};(R=>R.trim().split('\n').forEach(l=>{const [id,g,hz,am,k]=l.trim().split(/\s+/);MS_MOTION[id]={g,hz:+hz,am:+am,k};}))(`
slime boing 1 1 spit
bat swoop 1.25 1 gust
skull haunt 0.9 1 bite
spiky skip 1.1 0.8 spin
shroom plop 1 0.9 sneeze
ghost float 1 1.1 roar
eye orbit 1 1 gaze
imp swoop 1.5 0.7 hurl
golem stomp 1 1 slam
spider scuttle 1.15 1 butt
mimic tiptoe 1 1.1 snap
candle hobble 1.2 0.7 flare
jelly pulse 1 1 squirt
snake snake 1 1.1 stab
knight march 1 1 hurl
frog leap 1 1 spit
rat tiptoe 1.5 0.8 bite
crab sidle 1 1 snap
owl glide 1 1 gust
flame flicker 1 1.1 flare
cube plop 1.15 1.1 squirt
mummy shuffle 0.8 1.1 hurl
worm bore 1.1 1 spit
beetle creep 1.1 1 butt
plant sway 1 1.1 bite
zombie lurch 1 1.1 hurl
piranha dart 0.9 0.7 bite
snowman boing 0.7 0.7 hurl
book heave 1.2 0.8 snap
hound gallop 1 1 bite
wraith haunt 0.7 1.2 cast
angler paddle 0.8 0.9 bite
narwhal porpoise 1 0.9 stab
flake twirl 1 1 spin
drake heave 0.85 1.1 roar
mole creep 0.8 0.9 hurl
cricket spring 1 1 sing
glowworm inch 1.2 0.8 flare
pangolin waddle 0.8 0.7 spin
stalactite hang 1 1.1 butt
snail slide 0.75 1 spit
dustmoth flutter 0.8 1.1 shake
toad leap 0.75 0.7 spit
oreling stomp 1.3 0.8 hurl
centipede creep 1.7 0.8 bite
tick scuttle 0.9 0.8 stab
rockling skip 0.9 1 butt
earthspirit float 0.8 1.1 slam
lanternbug flutter 0.65 0.8 flare
leech inch 0.75 1.25 bite
mossgolem stomp 0.75 1.2 slam
dragonfly dart 1.1 1.1 stab
sporeball tumble 0.75 0.6 sneeze
vinegrabber sway 1.3 1.3 whip
newt prowl 1.3 0.9 whip
fernsprite twirl 1.3 0.7 cast
mosquito dart 1.5 0.8 stab
bogwisp flicker 1 0.7 blink
turtle creep 0.55 0.8 snap
caterpillar inch 1.4 1 spit
toadelder plop 0.65 1.1 cast
firefly dart 0.7 0.7 flare
strider scuttle 0.75 1.4 stab
cryptworm bore 1.2 1.1 bite
banshee haunt 1.1 1.1 sing
gargoyle heave 0.75 1.25 slam
shade undulate 0.6 0.9 blink
bonepile jitter 0.55 0.4 shake
coffin hobble 0.9 1.1 snap
lanternghost float 0.75 0.9 cast
ghoul prowl 1 1.2 bite
crow swoop 0.9 0.8 peck
soulflame flicker 1 0.8 cast
cursedidol hobble 0.65 0.9 gaze
whale porpoise 0.65 0.8 squirt
eel undulate 1.2 1.1 shake
puffer puff 1 1.1 spit
seahorse hang 1.5 0.8 stab
octopus jet 1 1 squirt
shark thrust 1 1.1 bite
clam clap 1 1 snap
starfish cartwheel 1 1 spin
seaturtle paddle 1 1.1 butt
lanternfish thrust 1.5 0.6 flare
squid jet 1.3 1.1 squirt
manta glide 1.2 1.2 whip
bubblesprite float 1.5 0.9 spit
orca porpoise 0.9 1.1 bite
walrus flop 0.85 1 slam
penguin waddle 1.35 1 peck
seal flop 1.15 0.9 sneeze
icewisp zigzag 1.1 0.8 flare
hailbird swoop 1.35 0.8 peck
icemoth flutter 1 0.8 shake
yeticub skip 0.75 1.1 slam
icicle zigzag 0.7 0.7 butt
snowball tumble 1 1 hurl
aurorajelly pulse 0.75 1.15 cast
shardling zigzag 1.5 0.9 spin
frostspirit twirl 0.8 0.6 cast
inkblot plop 1.35 1 spit
quillbird dart 0.85 0.9 stab
scrollworm inch 0.9 0.9 whip
lexgolem march 0.75 1.2 slam
lettersprite twirl 1.6 0.6 hurl
paperbat flutter 1.4 1 gust
wickling skip 1.2 0.6 flare
runeorb orbit 0.6 0.8 gaze
librarian float 0.6 0.6 cast
bookmark snake 1.5 0.7 whip
gremlin skip 1.35 1.1 hurl
hourglass hobble 0.8 0.8 spin
lavaslug slide 0.95 1.2 spit
cinderbird swoop 1.1 1.1 gust
magmablob boing 0.8 1.1 slam
salamander prowl 1.5 0.8 roar
brimgolem stomp 1.1 1.1 slam
fiend heave 1.15 1 hurl
embers flicker 1.3 1.3 shake
hellknight swagger 0.9 1 slam
ashghost float 0.55 1.3 sneeze
lavaeye loom 1.6 1.1 gaze
brimspider scuttle 1.35 1.1 spin
phoenix glide 1.4 1.1 flare
voidling plop 1 1.3 bite
starborn cartwheel 0.7 0.8 flare
horror orbit 0.75 1.3 roar
riftmoth flutter 0.55 1.3 gust
monolith loom 1 1 slam
gazer swoop 0.7 0.7 gaze
comet thrust 1.4 0.9 butt
serpent snake 0.75 1.3 bite
echo jitter 0.8 0.7 sing
devourer swagger 0.75 1.2 bite
glitch jitter 1.5 1.1 blink
abysswhale porpoise 0.5 1 roar
slimeKing boing 0.6 0.9 slam
shroomKing stomp 0.8 0.8 sneeze
lich float 0.7 0.9 cast
kraken jet 0.55 0.8 slam
yeti swagger 0.8 0.9 roar
tome hobble 0.7 0.8 snap
demon stomp 0.85 0.9 roar
voidEye loom 1 1 gaze`);
// how fast the ground passes at each moment of a cycle; every row averages 1 so a kind is neither faster nor slower than before
const msWin=(a,b,rest)=>{const w=b-a,v=(1-rest*(1-w))/w;return u=>u>=a&&u<b?v:rest;};
const MS_PULSE={boing:msWin(0.28,0.78,0.15),leap:msWin(0.46,0.8,0.1),spring:msWin(0.55,0.84,0.12),plop:msWin(0.42,0.7,0.2),scuttle:msWin(0,0.64,0.1),tumble:msWin(0,0.74,0.15),clap:msWin(0.55,0.87,0.1),
  stomp:u=>{const v=(u*2)%1;return v<0.68?1.35:0.256;},hobble:u=>{const v=(u*2)%1;return v<0.8?1.2:0.2;},inch:u=>1+0.8*Math.cos(u*TAU),slide:u=>u<0.65?0.75:1.464,lurch:u=>1+0.75*Math.sin(u*TAU),flop:msWin(0.1,0.55,0.35),haunt:u=>1+0.7*Math.cos((u-0.15)*TAU),pulse:u=>1+0.6*Math.cos((u-0.25)*TAU),jet:u=>1+0.7*Math.cos((u-0.2)*TAU)};
const msHz=(S,M)=>MS_GAITS[M.g].hz*M.hz*Math.sqrt(S.K.spd);
for(const k of 'flutter dart swoop glide heave float haunt orbit pulse flicker twirl jitter zigzag hang loom undulate thrust puff jet paddle porpoise'.split(' '))MS_GAITS[k].air=1;
const msPhase=id=>msSrand(msHash(id)%977)*10;
function msSpeed(e,id,t){const M=MS_MOTION[id],f=M&&MS_PULSE[M.g];if(!f)return 1;const S=MS_SPEC[id];if(!S)return 1;return f((((t-(e._dl||0)/60+msPhase(id))*msHz(S,M))%1+1)%1);}
function msGo(A,S,T){const M=MS_MOTION[S.G.id];if(!M)return false;const G=MS_GAITS[M.g],h=msHz(S,M),u=(T*h)%1;A.dust=0;A.air=G.air||0;G.f(A,u,u*TAU,M.am,T,h);return true;}
function msStrike(A,S,st,T){const M=MS_MOTION[S.G.id],f=M&&MS_STRIKES[M.k];if(!f)return false;f(A,msEio(st.ant),st.atk,st.dx||0,st.dy??1,T);return true;}
