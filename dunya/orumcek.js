/* ================= THE TENANTS OF THE WEBS: they hang head down in the trees at the back, and once in a while one of them does something =================
   the painter only notes where they are (D._spi); here they are alive: feet stay on the threads while the body breathes, plucks, turns, cleans its fangs,
   lets itself down a little and climbs back. units: 1 = half the width of the hind part */
const SPA=[[1.35,2.35],[2.45,1.25],[2.5,-0.75],[1.55,-2.35]],SPK=[[0.62,1.55],[1.35,0.35],[1.4,-0.85],[0.95,-1.35]];
function spiPose(t,s){// what this one is doing: {x,y,r: body, drop, tuck, lift[8], palp, ab}
  const T=6.5+srand(s*3.1)*5,v=t/T+srand(s),n=Math.floor(v),q=(v-n)*T,k=Math.floor(srand(n*7.3+s*11)*5),A={x:Math.sin(t*0.7+s)*0.035,y:Math.sin(t*1.5+s*2)*0.03,r:Math.sin(t*0.6+s)*0.02,drop:0,tuck:0,lift:[0,0,0,0,0,0,0,0],palp:0.12*Math.sin(t*2.2+s),ab:1+0.018*Math.sin(t*1.9+s)},e=(a,b)=>smooth(clamp((q-a)/(b-a),0,1));
  if(q<3.2){const on=e(0,0.3)*(1-e(2.6,3.1)),i=Math.floor(srand(n+s*5)*2);
    if(k===0){// plucks a string and listens
      A.lift[i]=on*(0.5+0.5*Math.abs(Math.sin(q*7)))*(q<1.6?1:0.25);A.x+=on*Math.sin(q*46)*0.03;A.r+=on*0.07*(i?-1:1);}
    else if(k===1){const d=srand(n*3+s)<0.5?-1:1,w=e(0,0.9)*(1-e(2,2.9));A.x+=d*0.42*w;A.y+=0.2*w;A.r+=-d*0.2*w;if(w>0.02&&w<0.98)for(let j=0;j<8;j++)A.lift[j]=0.42*Math.max(0,Math.sin(q*13+j*2.4));}
    else if(k===2){A.palp=on*Math.sin(q*17)*0.9;A.y+=on*0.08;A.lift[0]=A.lift[1]=on*0.85;}
    else if(k===3){const w=e(0,1.1)*(1-e(1.9,3));A.drop=1.5*w;A.tuck=0.8*w;A.r+=Math.sin(q*3.4)*0.12*w;}
    else{A.ab+=on*Math.abs(Math.sin(q*6))*0.07;A.r+=on*Math.sin(q*6)*0.05;}}
  return A;}
function spiArt(c,P,z,A,s,far){const ink=P.ink,b0=dMix(dMix(P.near,'#2a1840',0.55),P.a2,0.2),b1=dMix(b0,P.s2,far?0.3:0),lt=dMix(b1,P.gl,0.42),dk=dMix(b1,'#0a0214',0.5),mk=dMix(P.a2,'#fff0d8',0.45),L=1.7/z*(far?0.85:1);
  c.save();c.scale(z,z);c.lineCap=c.lineJoin='round';const cr=Math.cos(A.r),sr=Math.sin(A.r),B=(x,y)=>[x*cr-y*sr+A.x,x*sr+y*cr+A.y],legs=[];
  for(let i=0;i<4;i++)for(const sd of [-1,1]){const j=i*2+(sd>0?1:0),lf=A.lift[j],[ax,ay]=SPA[i],h=B(sd*0.36,0.62-i*0.16),jt=(srand(s*7+j)-0.5)*0.3,F0=[sd*(ax+jt)*(1-lf*0.22),ay+jt*0.6-lf*(i<2?0.75:-0.4)],Ft=B(sd*(0.35+i*0.1),[1.55,1.3,-0.1,-0.7][i]),F=[lerp2(F0[0],Ft[0],A.tuck),lerp2(F0[1],Ft[1],A.tuck)],K0=B(sd*SPK[i][0],SPK[i][1]-lf*0.25),d=Math.hypot(F[0]-h[0],F[1]-h[1]),K=[lerp2(K0[0],h[0]+sd*(0.95-i*0.08),A.tuck),lerp2(K0[1],h[1]+(i<2?-0.35:-0.6),A.tuck)],M=[lerp2(K[0],F[0],0.55)+sd*0.12,lerp2(K[1],F[1],0.55)-(i<2?0.02:0.05)];legs.push([h,K,M,F]);}
  const seg=(a,b,w,cl)=>{c.lineWidth=w;c.strokeStyle=cl;c.beginPath();for(const l of legs){c.moveTo(l[a][0],l[a][1]);c.lineTo(l[b][0],l[b][1]);}c.stroke();};
  seg(0,1,0.21+L*2,ink);seg(1,2,0.15+L*2,ink);seg(2,3,0.07+L*1.6,ink);seg(0,1,0.21,b1);seg(1,2,0.15,b1);seg(2,3,0.07,lt);
  c.lineWidth=0.055;c.strokeStyle=lt;c.beginPath();for(const [h,K,M] of legs){c.moveTo(lerp2(h[0],K[0],0.25)-0.03,lerp2(h[1],K[1],0.25)-0.05);c.lineTo(K[0]-0.03,K[1]-0.05);c.lineTo(lerp2(K[0],M[0],0.7)-0.02,lerp2(K[1],M[1],0.7)-0.04);}c.stroke();
  // bands, knees and the hairs on the shins
  c.lineWidth=0.1;c.lineCap='butt';c.strokeStyle=mk;c.beginPath();for(const [h,K,M] of legs)for(const [p,q,u] of [[h,K,0.72],[K,M,0.45]]){const x=lerp2(p[0],q[0],u),y=lerp2(p[1],q[1],u),d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/d*0.09,ny=(q[0]-p[0])/d*0.09;c.moveTo(x-nx,y-ny);c.lineTo(x+nx,y+ny);}c.stroke();c.lineCap='round';
  if(!far){c.lineWidth=0.028;c.strokeStyle=ink;c.beginPath();for(const [h,K,M,F] of legs)for(let g=1;g<5;g++){const u=g/5,x=lerp2(K[0],F[0],u),y=lerp2(K[1],F[1],u),d=Math.hypot(F[0]-K[0],F[1]-K[1])||1,nx=-(F[1]-K[1])/d,ny=(F[0]-K[0])/d,e=g%2?1:-1;c.moveTo(x,y);c.lineTo(x+nx*0.19*e+(F[0]-K[0])/d*0.07,y+ny*0.19*e+(F[1]-K[1])/d*0.07);}c.stroke();}
  c.translate(A.x,A.y);c.rotate(A.r);
  // the hind part: a fur edge, a sheen, and the mark it was named after
  c.save();c.translate(0,-0.3);c.scale(2-A.ab,A.ab);const fur=()=>{c.beginPath();const N=46;for(let i=0;i<=N;i++){const a=i/N*TAU,o=1+(i%2?0.045:-0.01)+0.02*srand(i+s),x=Math.sin(a)*0.93*o*(1-0.12*Math.cos(a)),y=-0.92-Math.cos(a)*1.14*o;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();};
  for(const q of [-1,0,1]){c.fillStyle=ink;c.beginPath();c.ellipse(q*0.15,-2.08,0.1,0.2,q*0.35,0,TAU);c.fill();}
  fur();c.lineWidth=L*2;c.strokeStyle=ink;c.stroke();{const g=c.createRadialGradient(-0.32,-1.45,0.08,0,-0.9,1.35);g.addColorStop(0,lt);g.addColorStop(0.4,b1);g.addColorStop(1,dk);c.fillStyle=g;}c.fill();c.save();c.clip();
  c.lineWidth=0.07;c.strokeStyle=dA(dk,0.75);c.beginPath();for(let i=0;i<4;i++){const y=-1.72+i*0.36;c.moveTo(-1,y-0.12);c.quadraticCurveTo(0,y+0.26,1,y-0.12);}c.stroke();
  c.fillStyle=mk;c.beginPath();c.moveTo(-0.2,-0.52);c.lineTo(-0.22,-0.74);c.bezierCurveTo(-0.62,-0.84,-0.58,-1.52,0,-1.52);c.bezierCurveTo(0.58,-1.52,0.62,-0.84,0.22,-0.74);c.lineTo(0.2,-0.52);c.closePath();c.fill();c.fillStyle=dk;for(const q of [-1,1]){c.beginPath();c.ellipse(q*0.2,-1.06,0.125,0.15,q*0.25,0,TAU);c.fill();}c.beginPath();c.moveTo(0,-0.92);c.lineTo(-0.06,-0.79);c.lineTo(0.06,-0.79);c.closePath();c.fill();c.lineWidth=0.035;c.strokeStyle=dk;c.beginPath();for(const q of [-0.07,0.07]){c.moveTo(q,-0.68);c.lineTo(q,-0.5);}c.stroke();
  c.fillStyle='rgba(255,255,255,0.42)';c.beginPath();c.ellipse(-0.47,-1.5,0.11,0.27,0.6,0,TAU);c.fill();c.lineWidth=0.07;c.strokeStyle=dA(P.gl,0.5);c.beginPath();c.ellipse(0,-0.92,0.84,1.04,0,0.25,1.15);c.stroke();c.restore();c.restore();
  // fangs and feelers under the front part, then the front part itself
  for(const q of [-1,1]){c.save();c.translate(q*0.24,0.98);c.rotate(-q*(0.25+A.palp*0.35*q));c.lineWidth=0.1+L*2;c.strokeStyle=ink;c.beginPath();c.moveTo(q*0.12,-0.1);c.quadraticCurveTo(q*0.36,0.22,q*0.12,0.46);c.stroke();c.lineWidth=0.1;c.strokeStyle=b1;c.stroke();c.restore();
    c.save();c.translate(q*0.14,1.02);c.rotate(q*A.palp*0.22);c.fillStyle=dk;c.strokeStyle=ink;c.lineWidth=L;c.beginPath();c.ellipse(0,0.02,0.13,0.2,0,0,TAU);c.stroke();c.fill();c.beginPath();c.moveTo(-0.07,0.17);c.quadraticCurveTo(q*0.1,0.36,-q*0.05,0.5);c.quadraticCurveTo(-q*0.02,0.3,0.07,0.17);c.closePath();c.stroke();c.fillStyle='#fff0d0';c.fill();c.restore();}
  c.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU,o=1+(i%2?0.05:0);const x=Math.sin(a)*0.52*o,y=0.56-Math.cos(a)*0.56*o;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.lineWidth=L*2;c.strokeStyle=ink;c.stroke();{const g=c.createRadialGradient(-0.14,0.36,0.04,0,0.56,0.66);g.addColorStop(0,lt);g.addColorStop(0.5,b1);g.addColorStop(1,dk);c.fillStyle=g;}c.fill();c.lineWidth=0.05;c.strokeStyle=dA(dk,0.8);c.beginPath();c.moveTo(0,0.12);c.lineTo(0,0.5);for(const q of [-1,1]){c.moveTo(q*0.36,0.3);c.quadraticCurveTo(q*0.14,0.42,0,0.4);}c.stroke();
  // small, wet, and all of them looking the same way
  for(const [x,y,r] of [[-0.15,0.83,0.115],[0.15,0.83,0.115],[-0.35,0.72,0.07],[0.35,0.72,0.07],[-0.12,0.62,0.05],[0.12,0.62,0.05],[-0.28,0.55,0.045],[0.28,0.55,0.045]]){c.fillStyle='#0a0312';c.beginPath();c.arc(x,y,r+0.03,0,TAU);c.fill();c.fillStyle=dMix(P.a2,'#ff3a5a',0.35);c.beginPath();c.arc(x,y+r*0.25,r*0.72,0,TAU);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(x-r*0.32,y-r*0.38,r*0.34,0,TAU);c.fill();}
  c.restore();}
// painted once: for pictures that do not move
function spiStill(c,P,p){c.save();c.translate(p.x,p.y);spiArt(c,P,p.z,spiPose(3.6,p.s),p.s,p.far);c.restore();}
function spiNote(b,D,x,y,hz,z,s,far){y=Math.min(y,hz-z*2.6);const p={x,y,z,s,far},L=D._spi||(D._spi=[]);if(L.some(q=>Math.hypot(q.x-x,q.y-y)<(q.z+z)*2.5))return;if(D.vis){spiStill(b,D.P,p);return;}L.push(p);}
const SPI={D:null,L:null,t0:0,sc:0,at:0};
function spidersLive(c,D,t){const L=bgTrans?null:D._spi;if(!L||!L.length){if(!bgTrans)SPI.L=null;return;}if(SPI.L!==L){SPI.L=L;SPI.D=D;SPI.t0=t;SPI.sc=0;}
  if(t<SPI.t0-0.5)SPI.t0=t-9;const dt=clamp(t-SPI.at,0,0.1);SPI.at=t;SPI.sc=Math.max(0,SPI.sc-dt*0.55,G&&G.shake>0.3?1:0);const pt=LAYOUT.por||[],P=D.P;
  for(const p of L){if(p.hid==null)p.hid=pt.some(o=>Math.abs(o.x-p.x)<(o.rx||60)*1.35+p.z*2&&Math.abs(o.cy-p.y)<(o.ry||60)*1.5+p.z*2);if(p.hid)continue;
    // they come down their threads when the visitor arrives, each in its own time; a loud noise makes them pull in their legs
    const u=clamp((t-SPI.t0-srand(p.s)*1.1)/1.7,0,1),in1=1-Math.pow(1-u,3),A=spiPose(t,p.s),sc=smooth(clamp(SPI.sc*1.6,0,1)),tk=Math.max(A.tuck,1-smooth(clamp((u-0.62)/0.38,0,1)),sc),dy=-(p.y+p.z*4)*(1-in1)+A.drop*p.z-sc*p.z*0.35;if(u<=0)continue;A.tuck=tk;A.r+=(1-in1)*Math.sin(t*5+p.s)*0.3+sc*Math.sin(t*60)*0.03;p.A=A;
    if(u<1||A.drop>0.02){c.lineWidth=1.1;c.strokeStyle='rgba(255,255,255,0.6)';c.beginPath();c.moveTo(p.x,u<1?0:p.y-p.z*2.4);c.lineTo(p.x+A.x*p.z,p.y+dy-p.z*2.2);c.stroke();}
    const S=animSpr(p,'_as','',30,p.z*3.3,p.z*3.5,DPR,b=>{b.lineCap=b.lineJoin='round';spiArt(b,P,p.z,p.A,p.s,p.far);});c.save();c.translate(p.x,p.y+dy);animBlit(c,S);c.restore();}}
// the room he leaves keeps them in its picture
function spidersStay(b){if(SPI.L&&SPI.D)for(const p of SPI.L)if(!p.hid)spiStill(b,SPI.D.P,p);SPI.L=null;}
/* ---------- the furry hill that sleeps: thorns that grow out of its skin, and the snoring ---------- */
function sleepSpines(b,P,R,x,y,s,c,front){// two rows along the ridge. each thorn sits in a cuff of its own hide
  const bz=(A,t)=>{const m=1-t,q=i=>m*m*m*A[0][i]+3*m*m*t*A[1][i]+3*m*t*t*A[2][i]+t*t*t*A[3][i],d=i=>3*m*m*(A[1][i]-A[0][i])+6*m*t*(A[2][i]-A[1][i])+3*t*t*(A[3][i]-A[2][i]);return [q(0),q(1),d(0),d(1)];},A=[[-64,2],[-66,-48],[-28,-68],[4,-64]],B=[[4,-64],[38,-60],[56,-34],[56,2]],bone=dMix('#f4e8cc',P.gl,0.12),tip=dMix(P.a1,P.ink,0.35),n=front?9:8;
  for(let k=0;k<n;k++){const u=(k+(front?0:0.5))/(n-0.5),t=0.3+u*1.05,q=t<1?bz(A,t):bz(B,t-1),d=Math.hypot(q[2],q[3])||1,tx=q[2]/d,ty=q[3]/d,nx=ty,ny=-tx,big=Math.sin(Math.PI*(0.12+0.8*u)),L=(front?13:16)*s*(0.55+0.6*big),w=(front?4.7:5.2)*s*(0.7+0.4*big),ins=(front?4.4:0.5)*s,X=x+q[0]*s-nx*ins,Y=y+q[1]*s-ny*ins;
    b.save();b.translate(X,Y);b.rotate(Math.atan2(nx,-ny)-0.16);
    if(front){b.fillStyle=dA(P.ink,0.22);b.beginPath();b.ellipse(w*0.35,w*0.25,w*1.25,w*0.6,0,0,TAU);b.fill();}
    const p=gPath([[-w,w*0.5,1],[-w*0.74,-L*0.34],[-w*0.5,-L*0.72],[-w*0.95,-L,1],[w*0.25,-L*0.72],[w*0.82,-L*0.3],[w,w*0.5,1]]);dFill(b,p,front?bone:dMix(bone,P.mid,0.28),{d:1*s,lw:1.5*s});b.save();b.clip(p);{const g=b.createLinearGradient(0,-L,0,w*0.5);g.addColorStop(0,tip);g.addColorStop(0.34,dA(tip,0.55));g.addColorStop(0.62,dA(tip,0));g.addColorStop(0.8,dA(P.s0,0));g.addColorStop(1,dA(P.s0,0.6));b.fillStyle=g;b.fillRect(-w*2,-L-2,w*4,L+w+2);}
    b.lineWidth=0.8*s;b.strokeStyle=dA(P.ink,0.3);for(const v of [0.2,0.38,0.54]){b.beginPath();b.moveTo(-w,-L*v+w*0.2);b.quadraticCurveTo(0,-L*v+w*0.55,w,-L*v+w*0.1);b.stroke();}b.lineWidth=1.1*s;b.strokeStyle='rgba(255,255,255,0.75)';b.beginPath();b.moveTo(-w*0.5,-L*0.16);b.quadraticCurveTo(-w*0.36,-L*0.5,-w*0.5,-L*0.78);b.stroke();b.restore();
    if(front){// the cuff: a roll of skin in front of the root, wrinkled where it is stretched
      const f=gPath([[-w*1.5,w*0.75],[-w*1.2,w*0.05],[-w*0.55,-w*0.05],[0,w*0.32],[w*0.55,-w*0.05],[w*1.2,w*0.05],[w*1.5,w*0.75],[w*0.7,w*1.15],[-w*0.7,w*1.15]]);b.fillStyle=c;b.fill(f);b.lineWidth=1.3*s;b.strokeStyle=P.ink;b.beginPath();b.moveTo(-w*1.45,w*0.6);b.bezierCurveTo(-w*1.2,-w*0.1,-w*0.5,-w*0.1,0,w*0.32);b.bezierCurveTo(w*0.5,-w*0.1,w*1.2,-w*0.1,w*1.45,w*0.6);b.stroke();b.lineWidth=0.9*s;b.strokeStyle=dA('#ffffff',0.4);b.beginPath();b.moveTo(-w*1.05,w*0.42);b.quadraticCurveTo(-w*0.6,w*0.2,-w*0.2,w*0.55);b.stroke();b.strokeStyle=dA(P.ink,0.35);b.beginPath();b.moveTo(-w*0.5,w*0.7);b.lineTo(-w*0.62,w*1.25);b.moveTo(w*0.45,w*0.7);b.lineTo(w*0.55,w*1.3);b.stroke();}
    b.restore();}}
function sleepZ(c,P,z,t){const s=z.s,B=4.4,br=(t%B)/B,inh=br<0.45?smooth(br/0.45):1-smooth((br-0.45)/0.55),r=(1.6+6.4*inh)*s;c.save();c.lineJoin='round';
  // the bubble at the nostril keeps time
  c.save();c.translate(z.x+(4+r/s*0.75)*s,z.y+1.5*s+r*0.35);c.scale(1,1+0.05*Math.sin(t*9));c.fillStyle='rgba(206,246,170,0.5)';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.lineWidth=1.3*s;c.strokeStyle=P.ink;c.stroke();c.fillStyle='rgba(255,255,255,0.9)';c.beginPath();c.ellipse(-r*0.36,-r*0.4,r*0.24,r*0.14,-0.7,0,TAU);c.fill();c.restore();
  c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++){const v=t/B+i*0.25,u=v-Math.floor(v),a=Math.min(1,u*6,(1-u)*4),f=(6+13*u)*s;c.save();c.globalAlpha*=a;c.translate(z.x+(9+30*u+Math.sin(u*8+i*1.7)*5)*s,z.y-(10+52*u)*s);c.rotate(Math.sin(u*7+i)*0.28);c.scale(f/20,f/20);c.font='400 20px '+FONT_T;c.lineWidth=5;c.strokeStyle=P.ink;c.strokeText(u>0.42?'Z':'z',0,0);c.fillStyle='#ffffff';c.fillText(u>0.42?'Z':'z',0,0);c.restore();}c.restore();}
