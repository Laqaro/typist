/* ---------- skill 2: the abduction. a butcher's ship swings in, saws a round plug out of the planet under the monster you are locked on,
   sucks up the plug and everybody standing on it, shuts its jaws, chews, spits out what it does not like and leaves. what stays behind is a clean deep hole ---------- */
const UF={cut:0.45,suck:0.95,chew:1.35,go:1.95,max:2.7},ufoS=()=>AS()*1.45,ufoHov=ty=>Math.max(86*AS(),ty-178*AS());
let UF_SHIP=null;
// the hull never changes: painted once, the lamps, the pilot and the jaws are drawn live on top of it
function ufoHull(k){const key=Math.round(k*8)/8;if(UF_SHIP&&UF_SHIP.k===key)return UF_SHIP;const v=document.createElement('canvas');v.width=Math.ceil(116*key);v.height=Math.ceil(44*key);const c=v.getContext('2d');c.scale(key,key);c.translate(58,16);c.lineJoin=c.lineCap='round';
  // belly
  kP(c,[[-34,5],[-25,15],[-15,19.4],[15,19.4],[25,15],[34,5]]);c.fillStyle=cdG(c,0,4,0,20,'#3a3458','#6a6290','#2a2244');c.fill();c.lineWidth=1.7;c.strokeStyle=MS_INK;c.stroke();for(const x of [-24,-14,14,24])kL(c,[[x,7],[x*0.76,17.6]],0.8,'rgba(20,6,34,0.6)');
  // the lens: lit from above, warm light from below
  const lens=[[-51,3],[-42,-4.4],[-24,-10],[0,-12],[24,-10],[42,-4.4],[51,3],[42,8.6],[22,11.6],[0,12.4],[-22,11.6],[-42,8.6]];kP(c,lens);c.fillStyle=cdG(c,0,-12,0,12,'#f6f8ff','#c2cce2','#8a94b8','#6a6e98');c.fill();c.save();c.clip();
  c.fillStyle='rgba(40,24,80,0.28)';c.beginPath();c.ellipse(0,15,56,12,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,0.55)';c.beginPath();c.ellipse(-13,-7.6,25,2.6,-0.07,0,TAU);c.fill();
  for(const x of [-37,-24,-9,9,24,37])kL(c,[[x*0.62,-12],[x,-1],[x*1.06,5]],0.7,'rgba(50,40,90,0.45)');
  // rust, a patch somebody screwed on, scratches: he has been counting
  for(const [x,y,r] of [[-40,1,5],[31,-6,4],[44,3,4]])kC(c,x,y,r,'rgba(190,96,50,0.3)');kIn(c,28,-3.6,0.16,()=>{kR(c,-6.4,-3.6,12.8,7.2,0.8,'#d8a46a',0.9);for(const [x,y] of [[-4.8,-2.1],[4.8,-2.1],[-4.8,2.1],[4.8,2.1]])kC(c,x,y,0.65,MS_INK);kL(c,[[-1.6,-1.6],[1.6,1.6]],0.8,'#8a5a30');kL(c,[[1.6,-1.6],[-1.6,1.6]],0.8,'#8a5a30');});
  kIn(c,-26,-3.4,-0.16,()=>{for(let i=0;i<4;i++)kL(c,[[i*2.2-3,-2.6],[i*2.2-3.4,2.8]],0.9,'#a82a48');kL(c,[[-5,2],[5,-2]],0.9,'#a82a48');});c.restore();
  // the dark groove the lamps sit in
  c.beginPath();c.ellipse(0,3,50.6,8.6,0,0.02,Math.PI-0.02);c.ellipse(0,0.4,50,5,0,Math.PI,0,true);c.closePath();c.fillStyle='#4a4470';c.fill();c.lineWidth=1.1;c.strokeStyle=MS_INK;c.stroke();
  kP(c,lens);c.lineWidth=1.9;c.strokeStyle=MS_INK;c.stroke();
  // socket of the dome
  c.beginPath();c.ellipse(0,-10.4,19.4,3.6,0,0,TAU);c.fillStyle='#565080';c.fill();c.lineWidth=1.3;c.stroke();return UF_SHIP={k:key,v,x:-58,y:-16,w:116,h:44};}
// o.open 0..1 the jaws; o.full 0..1 something going down; o.glad: knife and fork; o.tilt
function ufoShip(c,x,y,s,t,o){const P=dimNow().P,op=o.open||0,gl=dMix(P.gl,'#fff6d0',0.3),bul=o.full||0,L=[P.a1,'#fff6c8',P.a2,gl];c.save();c.translate(x,y);c.rotate(o.tilt||0);c.scale(s*(1+bul*0.1),s*(1-bul*0.09));c.lineJoin=c.lineCap='round';
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.35+0.4*op;c.drawImage(glowSpr(gl),-46,-14,92,66);c.restore();
  // in the dome: the pilot, a napkin round his neck, knife and fork ready
  {const bb=Math.sin(t*(o.glad?17:5))*(o.glad?1.3:0.5),jw=o.chew?Math.abs(Math.sin(t*19)):0;c.save();c.beginPath();c.ellipse(0,-10.6,17.4,18.4,0,Math.PI,TAU);c.closePath();c.clip();c.fillStyle='#1e3a56';c.fillRect(-20,-32,40,24);c.fillStyle='rgba(120,240,255,0.25)';c.beginPath();c.ellipse(0,-9,19,9,0,0,TAU);c.fill();
    c.translate(0,bb);for(const sd of [-1,1]){kT(c,[[sd*4,-9],[sd*9,-10],[sd*10.6,-15]],2.2,'#c8a0f0');kL(c,[[sd*10.6,-12.4],[sd*11.2,-22.4]],2,MS_INK);kL(c,[[sd*10.6,-12.4],[sd*11.2,-22.4]],1,'#eef4ff');if(sd<0)kS(c,[[-12.2,-17,1],[-13,-24],[-11,-25.4,1],[-10.6,-17,1]],'#eef4ff',0.6);else for(const d of [-1.5,0,1.5]){kL(c,[[11.2+d,-20.4],[11.2+d,-24.4]],1.3,MS_INK);kL(c,[[11.2+d,-20.4],[11.2+d,-24.2]],0.6,'#eef4ff');}}
    kS(c,[[-7,-9],[-7.6,-17],[-4,-23],[0,-24.4],[4,-23],[7.6,-17],[7,-9]],'#c8a0f0',1.1,{gloss:1});for(const [ex,ey,r] of [[-3.5,-16.4,2.1],[3.5,-16.4,2.1],[0,-20.4,1.8]]){kC(c,ex,ey,r+0.55,MS_INK);kC(c,ex,ey,r,'#fff');kC(c,ex+(o.lx||0)*0.5,ey+0.8,r*0.45,MS_INK);}
    kS(c,[[-3.4,-13],[0,-12.4],[3.4,-13],[2,-11.4+jw*1.2],[0,-10.8+jw*1.6],[-2,-11.4+jw*1.2]],'#4a0a2c',0.6);kS(c,[[-6,-11.4],[0,-10],[6,-11.4],[4.4,-5,1],[-4.4,-5,1]],'#fff6ea',0.8);kC(c,1.6,-8.6,0.9,'#d8203a');c.restore();
    c.beginPath();c.ellipse(0,-10.6,17.4,18.4,0,Math.PI,TAU);c.fillStyle='rgba(190,246,255,0.2)';c.fill();c.lineWidth=1.7;c.strokeStyle=MS_INK;c.stroke();c.lineWidth=1.9;c.strokeStyle='rgba(255,255,255,0.85)';c.beginPath();c.arc(0,-11,14.2,Math.PI*1.13,Math.PI*1.4);c.stroke();c.beginPath();c.arc(0,-11,14.2,Math.PI*1.48,Math.PI*1.54);c.stroke();
    kL(c,[[0,-29],[1.4,-35]],1.8,MS_INK);const on=Math.sin(t*14)>0;kC(c,1.5,-36.6,2.5,MS_INK);kC(c,1.5,-36.6,1.7,on?'#ff5a6a':'#8a2a40');if(on){c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#ff5a6a'),-6.5,-44.6,16,16);c.restore();}}
  // the jaws under the belly: a ring of iron teeth that folds open
  {const w=9+7*op,ty=19;c.beginPath();c.ellipse(0,ty,w+2.6,3.4+1.6*op,0,0,TAU);c.fillStyle='#8a90b0';c.fill();c.lineWidth=1.6;c.strokeStyle=MS_INK;c.stroke();c.beginPath();c.ellipse(0,ty+0.3,w,2.2+1.6*op,0,0,TAU);c.fillStyle=op>0.1?dMix('#2a0a2c','#fffbe0',Math.min(1,op*(o.lit??1))):'#2a0a2c';c.fill();c.lineWidth=0.9;c.stroke();
    for(let i=0;i<9;i++){const u=(i-4)/4,a=u*1.25,X=Math.sin(a)*(w+1.4),Y=ty+Math.cos(a)*(2.6+1.6*op),l=5.4*(1-0.25*Math.abs(u)),dx=u*(op*4.6-(1-op)*2.2);c.beginPath();c.moveTo(X-1.8,Y);c.lineTo(X+dx,Y+l);c.lineTo(X+1.8,Y);c.closePath();c.fillStyle=i%2?'#e4ecfa':'#fff';c.fill();c.lineWidth=0.95;c.strokeStyle=MS_INK;c.stroke();}}
  const m=c.getTransform(),H0=ufoHull(Math.min(5,Math.hypot(m.a,m.b)||1));c.drawImage(H0.v,H0.x,H0.y,H0.w,H0.h);
  if(bul>0.02){c.fillStyle='rgba(255,255,255,'+0.35*bul+')';c.beginPath();c.ellipse(0,-3,20,5,0,0,TAU);c.fill();}
  for(let i=0;i<11;i++){const u=(i/10-0.5)*2,X=u*43,Y=4+Math.sqrt(Math.max(0,1-u*u))*4.2,q=(Math.floor(t*(o.glad?22:11))+i)%4,col=L[q],r=2.1+(1-Math.abs(u))*0.5;kC(c,X,Y,r+0.7,MS_INK);kC(c,X,Y,r,q===1?col:dMix(col,'#1a0a30',0.18));if(q===1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.7;c.drawImage(glowSpr(col),X-7,Y-7,14,14);c.restore();}else kC(c,X-0.6,Y-0.7,0.6,'rgba(255,255,255,0.7)');}
  c.restore();}
// the beam: you can see through it, so you see who is in there. o: a how much, w1 width at the ground, up how fast things run up it
function ufoBeam(c,x,y0,x1,y1,s,t,a,w1,P,part){if(a<=0.01)return;const w0=14*s,col=dMix(P.gl,'#fff6d0',0.3),L=y1-y0,at=(u,f)=>[x+(x1-x)*u+(w0+(w1-w0)*Math.pow(u,1.15))*f,y0+L*u],e=0.27;
  const cone=(f,g)=>{c.beginPath();c.moveTo(...at(0,-f));for(let i=1;i<=6;i++)c.lineTo(...at(i/6,-f));c.ellipse(x1,y1,w1*f,w1*f*e,0,Math.PI,0,true);for(let i=5;i>=0;i--)c.lineTo(...at(i/6,f));c.closePath();c.fillStyle=g;c.fill();},G=(...q)=>{const g=c.createLinearGradient(0,y0,0,y1+w1*e);q.forEach(([k,al,cl])=>g.addColorStop(k,dA(cl||col,al*a)));return g;};
  c.save();c.lineCap='round';
  if(part===0){// what lies behind the ones going up
    cone(1.16,G([0,0.24],[1,0.05]));cone(1,G([0,0.5],[0.5,0.3],[1,0.22]));c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr(col),x1-w1*1.35,y1-w1*0.42,w1*2.7,w1*0.84);c.restore();}
  else{c.globalCompositeOperation='lighter';cone(0.3,G([0,0.55,'#ffffff'],[0.5,0.14],[1,0]));
    // bright edges, and coils of light that climb it like a screw
    for(const f of [-1,1]){c.strokeStyle=G([0,0.95,'#ffffff'],[1,0.35]);c.lineWidth=2*s;c.beginPath();c.moveTo(...at(0,f));for(let i=1;i<=6;i++)c.lineTo(...at(i/6,f));c.stroke();}}
  for(let k=0;k<3;k++){const N=18;for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,ph=k*TAU/3+t*9,A0=u0*9+ph,A1=u1*9+ph,front=Math.sin((A0+A1)/2)>0;if(front!==(part===1))continue;const [ax,ay]=at(u0,Math.cos(A0)),[bx,by]=at(u1,Math.cos(A1)),wd=(w0+(w1-w0)*u0);c.strokeStyle=dA('#ffffff',a*(front?0.55:0.2)*Math.min(1,u0*5+0.3));c.lineWidth=(front?2.6:1.6)*s*(0.6+u0*0.7);c.beginPath();c.moveTo(ax,ay+Math.sin(A0)*wd*e*0.8);c.lineTo(bx,by+Math.sin(A1)*wd*e*0.8);c.stroke();}}
  c.restore();}
// the plug it pulls out: a round of ground with its roots, worms and whoever was buried in it, breaking up on the way
function ufoPlug(c,b,u,ux,uy,s){if(!b.pal||u>=1)return;const {dirt,lite,deep,wall,line}=b.pal,rx=b.R*0.66,ry=rx*0.3,mk=(dx,w,d,h,i)=>{const v=clamp((u-0.02*i)/(0.86-0.02*i),0,1);if(v>=1)return;const lift=Math.min(1,v/0.34),go=clamp((v-0.26)/0.74,0,1),q=go*go*(3-2*go),sc=(1-0.84*q),x=b.x+dx*(1-q)*(1+0.16*lift)+(ux-b.x)*q+Math.sin(v*11+i*2)*b.R*0.1*go*(1-go)*4,y=b.gy+d*(1-q)-lift*16*s*(1-go)-Math.sin(lift*3)*3+(uy-b.gy)*q,sh=lift<1?Math.sin(u*90+i)*1.6*(1-lift):0;
      c.save();c.translate(x+sh,y);c.rotate((i-2)*0.12*lift+go*(i%2?1.9:-1.7));c.scale(sc,sc);
      // earth hanging under it, ragged, in layers
      const H0=h*lift+2;kP(c,[[-w,0,1],[w,0,1],[w*0.82,H0*0.5],[w*0.42,H0*0.8,1],[w*0.2,H0*0.7],[-w*0.05,H0*1.1,1],[-w*0.4,H0*0.72],[-w*0.62,H0*0.86,1],[-w*0.86,H0*0.4]]);c.fillStyle=cdG(c,0,0,0,H0,dirt,wall,deep);c.fill();c.lineWidth=1.8;c.strokeStyle=MS_INK;c.stroke();
      for(const [rx0,l] of [[-0.6,1.35],[-0.1,1.6],[0.5,1.3]]){c.lineWidth=1.5;c.strokeStyle=dA(line,0.95);c.beginPath();c.moveTo(rx0*w,H0*0.5);c.quadraticCurveTo(rx0*w+4,H0,rx0*w-3+Math.sin(u*30+i)*3,H0*l);c.stroke();}
      if(i===1)kIn(c,0,H0*0.42,0.5,()=>msBoneB(c,-6,0,6,0,2.6,'#f2e8d0'));if(i===3)kIn(c,0,H0*0.45,0,()=>rkSkull(c,Math.min(6,w*0.3),{lw:1}));
      kP(c,[[-w,0],[-w*0.7,-ry*0.5],[0,-ry*0.66],[w*0.72,-ry*0.46],[w,0],[w*0.6,ry*0.36],[-w*0.1,ry*0.44],[-w*0.7,ry*0.3]]);c.fillStyle=dirt;c.fill();c.lineWidth=1.8;c.stroke();c.fillStyle=dA(lite,0.8);c.beginPath();c.ellipse(-w*0.15,-ry*0.14,w*0.62,ry*0.24,0,0,TAU);c.fill();c.restore();};
  mk(-rx*0.36,rx*0.42,-ry*0.4,24*s,0);mk(rx*0.4,rx*0.42,-ry*0.36,22*s,1);mk(0,rx*0.44,0,30*s,2);mk(-rx*0.6,rx*0.34,ry*0.36,20*s,3);mk(rx*0.52,rx*0.38,ry*0.42,22*s,4);}
// before the plug comes out: the saw of light runs once round it
function ufoCut(c,x,gy,R,v,t,s,P){const rx=R*0.69,ry=rx*0.3,a0=-0.9,a1=a0+TAU*Math.min(1,v),col=dMix(P.gl,'#fff6d0',0.3);c.save();c.lineCap='round';for(const [w,cl] of [[6*s,'rgba(26,8,34,0.6)'],[3*s,col],[1.2*s,'#ffffff']]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.ellipse(x,gy,rx,ry,0,a0,a1);c.stroke();}
  const X=x+Math.cos(a1)*rx,Y=gy+Math.sin(a1)*ry;c.globalCompositeOperation='lighter';c.drawImage(glowSpr(col),X-22*s,Y-22*s,44*s,44*s);c.restore();if(v<1&&Math.random()<0.9)burst(X,Y,Math.random()<0.6?'#fff0a0':col,2,'ember',240);return [X,Y];}
// the hole: straight walls, the layers of the planet cut like a cake, the things that were buried in it still sticking out
function ufoPit(c,s,t){const {dirt,lite,deep,wall,line,sub}=scarPal(s),u=eOut(Math.min(1,s.t/0.14)),rx=s.R*0.69*u,ry=rx*0.3;if(rx<2)return;const D=Math.min(46,s.R*0.36)*u,E=(f,dy)=>{c.beginPath();c.ellipse(0,dy||0,rx*f,ry*f,0,0,TAU);};
  // the grass and dust round it lies combed flat in rings
  for(const [f,a,w] of [[1.24,0.34,0.075],[1.46,0.24,0.06],[1.7,0.15,0.05]])for(let i=0;i<9;i++){const a0=i/9*TAU+f*3+s.seed%6,l=TAU/9*(0.62+0.3*srand(i+f*9));for(const [dy,cl] of [[0,dA(line,a)],[-1.6,dA(lite,a*0.9)]]){c.lineWidth=dy?1.2:rx*w;c.lineCap='round';c.strokeStyle=cl;c.beginPath();c.ellipse(0,dy,rx*f,ry*f,0,a0,a0+l);c.stroke();}}
  // cracks that ran out from the cut
  c.lineJoin='round';for(let i=0;i<8;i++){const a=i/8*TAU+s.seed%7;let X=Math.cos(a)*rx,Y=Math.sin(a)*ry;c.beginPath();c.moveTo(X,Y);for(let k=0;k<4;k++){const b=a+Math.sin(k*3+i*2)*0.7;X+=Math.cos(b)*rx*0.13;Y+=Math.sin(b)*ry*0.17;c.lineTo(X,Y);}c.lineWidth=2.2*(1-0.4*(i%2));c.strokeStyle=dA('#1a0a22',0.6);c.stroke();}
  // a low lip of loose earth, singed on the inside
  E(1.13,0.8);c.fillStyle=dA('#1a0a22',0.35);c.fill();E(1.11,-1);c.fillStyle=dirt;c.fill();E(1.075,-2);c.fillStyle=dA(lite,0.85);c.fill();E(1.045,-0.4);c.fillStyle=dMix(deep,'#120610',0.5);c.fill();
  c.save();E(1);c.clip();c.fillStyle=dMix(deep,'#0c0414',0.55);c.fillRect(-rx,-ry-2,rx*2,ry*2+4);
  // the far wall, layer under layer
  const LY=[[0,dirt],[0.13,dMix(dirt,'#ffd8a0',0.3)],[0.3,dMix(wall,'#c8643a',0.3)],[0.5,wall],[0.72,dMix(wall,deep,0.6)],[0.94,dMix(deep,'#0c0414',0.4)]];for(let i=0;i<LY.length;i++){const y=D*LY[i][0];c.fillStyle=LY[i][1];if(!i){c.fillRect(-rx,-ry,rx*2,ry*2+D);continue;}c.beginPath();for(let k=0;k<=20;k++){const a=Math.PI+k/20*Math.PI,wv=Math.sin(k*1.7+i*5+s.seed%9)*1.5;c.lineTo(Math.cos(a)*rx*1.01,Math.sin(a)*ry+y+wv);}c.lineTo(rx*1.1,ry*2+D);c.lineTo(-rx*1.1,ry*2+D);c.closePath();c.fill();c.lineWidth=1;c.strokeStyle=dA('#1a0a22',0.4);c.stroke();}
  // the bottom, out of the light
  c.save();c.translate(0,D);c.scale(1,0.3);const bg=c.createRadialGradient(0,0,0,0,0,rx);bg.addColorStop(0,'#08020e');bg.addColorStop(1,dMix(deep,'#0c0414',0.6));c.fillStyle=bg;c.beginPath();c.arc(0,0,rx,0,TAU);c.fill();c.restore();
  // whoever was buried here
  const W0=(a,f)=>[Math.cos(a)*rx*0.96,Math.sin(a)*ry*0.96+D*f],q=s.seed%3;{const [x,y]=W0(4.2,0.46);kIn(c,x,y,-0.25,()=>rkSkull(c,rx*0.075,{lw:1}));}{const [x,y]=W0(5.25,0.36);kIn(c,x,y,0.5,()=>msBoneB(c,-rx*0.07,0,rx*0.07,0,rx*0.03,'#f2e8d0'));}{const [x,y]=W0(4.95,0.66);kIn(c,x,y,-0.7,()=>msBoneB(c,-rx*0.05,0,rx*0.05,0,rx*0.025,'#e0d4b4'));}
  {const [x,y]=W0(q?5.75:3.6,0.42),r=rx*0.055;/* a pipe it cut through, still running */c.fillStyle='rgba(120,230,150,0.85)';c.beginPath();c.moveTo(x-r*0.5,y);c.quadraticCurveTo(x-r*0.2,y+D*0.4,x-r*0.4+Math.sin(t*9)*0.6,y+D);c.lineTo(x+r*0.6,y+D);c.quadraticCurveTo(x+r*0.5,y+D*0.4,x+r*0.6,y);c.closePath();c.fill();kC(c,x,y,r*1.5,MS_INK);kC(c,x,y,r*1.15,'#98a4b8');kC(c,x,y,r*0.7,'#1c3a2a');}
  for(const a of [3.5,4.6,5.5]){const [x,y]=W0(a,0.02);c.lineWidth=1.6;c.strokeStyle=dMix(line,'#8a5a3a',0.4);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4,y+D*0.2,x-1,y+D*0.36);c.stroke();}
  {const g=c.createLinearGradient(-rx,0,rx,0);g.addColorStop(0,'rgba(12,2,20,0.6)');g.addColorStop(0.3,'rgba(12,2,20,0.05)');g.addColorStop(0.75,'rgba(255,240,200,0.12)');g.addColorStop(1,'rgba(12,2,20,0.3)');c.fillStyle=g;c.fillRect(-rx,-ry,rx*2,ry*2);}
  c.restore();
  // the cut edge glows and cools down
  E(1);c.lineWidth=1.8;c.strokeStyle='#1a0a22';c.stroke();c.lineWidth=1.3;c.strokeStyle=dA(lite,0.9);c.beginPath();c.ellipse(0,1.6,rx*1.02,ry*1.03,0,0.25,Math.PI-0.25);c.stroke();const hot=Math.max(0,1-s.t/3.2);if(hot>0){c.save();c.globalCompositeOperation='lighter';for(const [w,cl,al] of [[7,'#ff7a2a',0.35],[3,'#ffc05a',0.8],[1.2,'#ffffff',0.9*hot]]){c.lineWidth=w;c.strokeStyle=dA(cl,al*hot);E(1);c.stroke();}c.restore();}
  for(let i=0;i<9;i++){const [a,b,r]=s.clods[i],m=1.18+(i%4)*0.13,an=Math.atan2(b/0.32,a),x=Math.cos(an)*rx*m,y=Math.sin(an)*ry*m;c.fillStyle=dA('#1a0a22',0.3);c.beginPath();c.ellipse(x+1,y+r*0.6,r*1.1,r*0.4,0,0,TAU);c.fill();kP(c,[[x-r,y+r*0.3,1],[x-r*0.5,y-r*0.7,1],[x+r*0.5,y-r*0.6,1],[x+r,y+r*0.2,1],[x+r*0.3,y+r*0.6,1]]);c.fillStyle=dirt;c.fill();c.lineWidth=1.1;c.strokeStyle=dA('#1a0a22',0.85);c.stroke();c.fillStyle=lite;c.beginPath();c.ellipse(x-r*0.15,y-r*0.3,r*0.45,r*0.2,0,0,TAU);c.fill();}}
/* the ones in the beam: still alive while it saws, off their feet; whoever survives it falls back down */
function ufoHold(b,dt){const g=G,R=bombRadius(g),v=Math.min(1,b.t/UF.cut);for(const e of g.enemies){if(e.dead||e.boss||e.spell||e.warden||e.spawn>0.5||(e!==b.e&&Math.hypot(e.x-b.tx,e.y-b.ty)>R+(e.r||20)*0.5))continue;e.stun=Math.max(e.stun||0,0.12);e._uf={on:0.1,v:0};e.lift=(6+16*v*v)*AS()*(0.8+0.3*Math.sin(b.t*13+e.x));}}
function ufoStep(dt){const g=G;for(const e of g.enemies)if(e._uf){const F=e._uf;F.on-=dt;if(F.on>0)continue;F.v+=1500*dt;e.lift=(e.lift||0)-F.v*dt;if(!(e.lift>0)){e.lift=0;e._uf=null;burst(e.x,groundOf(e),'#c8b898',5,'smoke',120);}}
  if(g.blasts)for(const b of g.blasts){if(b.sp)for(const q of b.sp){if(q.st)continue;q.vy+=1300*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;if(q.y>=q.g){q.y=q.g;if(q.vy>240){q.vy*=-0.36;q.vx*=0.6;q.va*=0.5;SFX.thud&&SFX.thud(0.12);}else{q.st=1;}}}
    const at=(k,T,f)=>{if(b.t>=T&&!b[k]){b[k]=1;try{f();}catch(e){oops(e);}}},s=ufoS();
    at('p1',0.02,()=>{if(b.gy!=null){propsImpulse(b.x,b.gy,b.R*2,-1.8);ashKick(b.x,b.gy,b.R*1.6,-420,0);lampsHit(b.x,b.y-40,b.R*1.3,1);ufoDrag(b);}});
    at('p2',UF.suck,()=>{g.shake=Math.max(g.shake||0,0.28);SFX.gulp();if(b.gy!=null){burst(b.x,b.gy-60*s,b.pal?b.pal.dirt:'#8a6a4a',16,'shard',240);burst(b.x,b.gy-10,'#c8b898',10,'smoke',170);}});
    at('p3',UF.chew-0.1,()=>{SFX.boing(0.16);const y=b.uy+24*s;burst(b.ux,y,'#b8f08a',7,'smoke',150);const gy=b.gy??b.y+30;b.sp=[0,1,2,3].map(i=>({k:i,x:b.ux,y,vx:[-190,-80,110,210][i]*AS(),vy:-120-60*(i%2),a:i,va:(i%2?1:-1)*rand(7,12),g:gy+[b.R*0.34,b.R*0.42,b.R*0.38,b.R*0.3][i]}));if(b.gy!=null&&b.n>1&&Math.random()<0.5)junkDrop(b.ux,y,{vz:140});});
    at('p4',UF.chew+0.02,()=>{g.rings.push(ring(b.ux,b.uy,70*s,'#ffffff',0.3,4));});}}
// light things just outside the cut are dragged to the edge and some go over it
function ufoDrag(b){let n=0;for(const p of WPROP.list){if(p.lift||p.fly||p.shat||p.burn||p.drop||n>6)continue;const dx=(p.x-b.x)/1.3,d=Math.hypot(dx,p.y-b.gy);if(d>=b.R*0.85&&d<b.R*1.3&&propSturdy(p)<0.36){n++;p.lift={t:-0.12-Math.random()*0.3,x0:p.x,y0:p.y,tx:b.ux,ty:b.uy+18*ufoS(),spin:(dx>0?-1:1)*rand(3,6)};p.solid=0;p.soft=0;}}}
// how somebody goes up: off the ground, round the beam, longer and thinner, and into the jaws
function ufoGone(c,k){const o=c.e.ufo,v=clamp((c.t-o.i*0.05)/0.72,0,1),q=v*v*(2.2-1.2*v),an=v*8+o.i*2,w=(1-q)*o.R*0.34*Math.min(1,v*3),r=c.e.r;c.x=c.e._x0==null?(c.e._x0=c.x):c.x;const X=c.e._x0+(o.x-c.e._x0)*q+Math.sin(an)*w*0.6,Y=c.y0-o.l+(o.y-c.y0+o.l)*q+r*0.6*q;
  return {x:X,y:Y,a:v>=0.985?0:1,s:1-0.8*q,st:1+0.55*Math.sin(Math.min(1,v*1.15)*Math.PI),rot:Math.sin(an*0.8)*0.5*(1-q)+(o.i%2?1:-1)*q*2.4};}
function skBombs(t){const g=G;if(!g)return;const P=dimNow().P,s=ufoS(),k=AS();
  if(g.blasts)for(const b of g.blasts){const u=b.t,R=b.R,gy=b.gy??b.y+12,lv=clamp((u-UF.chew)/(UF.go-UF.chew),0,1),dir=b.dir||1,ch=u>UF.suck&&u<UF.chew,ba=u<0.1?1:clamp(1-(u-UF.suck+0.16)/0.16,0,1),in0=u<UF.suck?Math.max(0,Math.sin(u*26))*0.35*Math.min(1,u*4):Math.max(0,1-(u-UF.suck)/0.3)*Math.abs(Math.sin((u-UF.suck)*24)),
      x=b.ux+(ch?Math.sin(u*46)*1.4:0)+dir*lv*lv*lv*W*1.25-dir*Math.sin(Math.min(1,lv*2.4)*Math.PI)*22*k,y=b.uy+Math.sin(t*6)*2*k-lv*lv*150*k;
    ufoBeam(ctx,x,y+20*s,b.x,gy,s,t,ba,R*0.72,P,1);
    if(u<UF.suck){// dust and crumbs on their way up, faster than the plug
      for(let i=0;i<18;i++){const v=clamp(u*(1.7+0.5*srand(i))-0.05*(i%6),0,1);if(v<=0||v>=1)continue;const q=v*v,an=i*2.4+t*7,w=(1-q)*R*0.6,X=b.x+(x-b.x)*q+Math.cos(an)*w,Y=gy+(y+20*s-gy)*q+Math.sin(an)*w*0.26,z=(1-q*0.7)*(2+3.4*srand(i*3))*k;ctx.save();ctx.translate(X,Y);ctx.rotate(an);ctx.fillStyle=i%3?(b.pal?b.pal.dirt:'#a88a6a'):(b.pal?b.pal.deep:'#4a3a3a');ctx.fillRect(-z,-z*0.7,z*2,z*1.4);ctx.lineWidth=1;ctx.strokeStyle='rgba(26,8,34,0.8)';ctx.strokeRect(-z,-z*0.7,z*2,z*1.4);ctx.restore();}}
    if(u<0.14){const q=u/0.14;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-q)*0.55;ctx.drawImage(glowSpr('#fff6d0'),b.x-R*1.1,gy-R*0.5,R*2.2,R);ctx.restore();}
    if(b.sp)for(const q of b.sp){const a=clamp((UF.max-u)/0.4,0,1);ctx.save();ctx.globalAlpha=a;ctx.translate(q.x,q.y);ctx.rotate(q.st?0:q.a);const z=k*1.25;ctx.scale(z,z);if(q.k===0)rkSkull(ctx,6.4,{lw:1.1});else if(q.k===2){kS(ctx,[[-4,-6,1],[2.4,-6,1],[3,-1.6],[8,0],[8,3.4,1],[-4.2,3.4,1]],'#e0485a',1.2,{gloss:1});kR(ctx,-4.6,2.8,13,2,0.6,'#fff0dc',0.9);}else msBoneB(ctx,-7,0,7,0,2.6,'#f2e8d0');ctx.restore();}
    if(lv>0.25&&lv<1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(let i=0;i<5;i++){ctx.strokeStyle=dA(i%2?P.gl:'#ffffff',0.5*(1-lv));ctx.lineWidth=(5-i)*k;const yy=y+(i-2)*7*s;ctx.beginPath();ctx.moveTo(x-dir*30*s,yy);ctx.lineTo(x-dir*(60+170*lv+i*14)*s,yy+lv*30);ctx.stroke();}ctx.restore();}
    if(lv<1)ufoShip(ctx,x,y,s,t,{open:u<UF.suck-0.1?1:clamp(1-(u-UF.suck+0.1)/0.1,0,1)+(u>UF.chew-0.13&&u<UF.chew+0.06?0.6:0),lit:ba,full:in0,chew:ch,glad:u<UF.chew,tilt:dir*(lv<0.25?-lv*0.9:Math.min(0.42,(lv-0.25)*1.6-0.22))});}
  if(g.bombs)for(const b of g.bombs){const R=bombRadius(g),d=b.dir||1;
    if(b.st==='fly'){const v=clamp(b.t/0.55,0,1),gy=Math.max(afy()+16,b.ty+16),lx=b.x+(b.tx-b.x)*0.35+d*30*k;// it feels for him with a thin beam on its way in
      ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<b.tr.length;i++){const [x,y]=b.tr[i];ctx.globalAlpha=i/b.tr.length*0.4;ctx.drawImage(glowSpr(P.gl),x-38*k,y-8*k,76*k,20*k);}ctx.restore();
      if(v>0.25)ufoBeam(ctx,b.x,b.y+20*s,lx,gy,s,t,0.5*Math.min(1,(v-0.25)*4),26*k,P,1);ufoShip(ctx,b.x,b.y,s,t,{open:v*0.4,lit:1,lx:d,tilt:d*(v<0.7?0.34*(1-v*0.6):-0.2*Math.sin((v-0.7)/0.3*Math.PI))});}
    else{const v=b.st==='mark'?Math.min(1,b.t/UF.cut):1,gy=b.gy;if(gy!=null)ufoCut(ctx,b.tx,gy,R,v,t,s,P);ufoBeam(ctx,b.x,b.y+20*s,b.tx,gy??b.ty+14,s,t,0.35+0.65*eOut(v),R*0.72,P,1);
      for(let i=0;i<10;i++){const w=(b.t*1.5+i*0.13)%1,an=i*2.4+t*5,W0=(1-w)*R*0.5,X=b.tx+Math.cos(an)*W0,Y=(gy??b.ty+14)+(b.y+30*s-(gy??b.ty+14))*w*0.7*v+Math.sin(an)*W0*0.25;ctx.globalAlpha=1-w;ctx.fillStyle=i%2?'#a88a6a':'#5a4048';ctx.fillRect(X-2*k,Y-2*k,4*k,4*k);}ctx.globalAlpha=1;
      ufoShip(ctx,b.x,b.y,s,t,{open:Math.min(1,0.4+v),lit:1,glad:1,tilt:Math.sin(t*3)*0.03});}}}
// the half of the beam that is behind them, the ground plug: painted before the monsters
function ufoBack(t){const g=G;if(!g)return;const P=dimNow().P,s=ufoS();if(g.blasts)for(const b of g.blasts){const u=b.t,gy=b.gy??b.y+12,ba=u<0.1?1:clamp(1-(u-UF.suck+0.16)/0.16,0,1);ufoBeam(ctx,b.ux,b.uy+20*s,b.x,gy,s,t,ba,b.R*0.72,P,0);if(b.gy!=null)ufoPlug(ctx,b,u/UF.suck,b.ux,b.uy+20*s,s);}
  if(g.bombs)for(const b of g.bombs)if(b.st!=='fly')ufoBeam(ctx,b.x,b.y+20*s,b.tx,b.gy??b.ty+14,s,t,0.35+0.65*eOut(b.st==='mark'?b.t/UF.cut:1),bombRadius(g)*0.72,P,0);}
