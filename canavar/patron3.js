/* ================= PATRONLAR III: gezegenin kendi patronu =================
   Rulers that belong to one kind of planet (dunya/patronev.js says which). Same rules as the first eight, see patron.js.
     cakeQueen · drMolar · puppet · widow · piggy · scrapKing */
// one storey of cake: the frosted top, what ran down the side and stayed there, a row of piping round its foot
function rkTier(b,w,y0,y1,fr,sd,o={}){const e=w*0.17,sq=msMix(sd,'#ffffff',0.2);
  kS(b,[[-w,y0,1],[-w*0.985,y1-1.4],[-w*0.86,y1+e*0.62],[0,y1+e],[w*0.86,y1+e*0.62],[w*0.985,y1-1.4],[w,y0,1],[0,y0-e*0.6]],sd,1.5,{noise:0.1,inner:()=>{
    for(let k=-5;k<=5;k++){const x=w*rkSin(k/5.6*1.5);kL(b,[[x,y0-1],[x*1.0,y1+e*rkCos(k/5.6*1.5)]],0.5,msRgba(msSh(sd),0.3));}
    for(let i=0;i<(o.n||16);i++){const x=(msSrand(i*3+w)*2-1)*w*0.92,y=y0+3+msSrand(i*5+w)*(y1-y0-3);kIn(b,x,y,msSrand(i)*3,()=>{b.fillStyle=['#ff5a8a','#5ad8e8','#ffe04a','#8ae85a','#b06aff'][i%5];b.fillRect(-0.8,-0.25,1.6,0.5);});}
    if(o.inner)o.inner(sq);}});
  const L=[[-w-0.5,y0-0.4]],n=o.dr||7;for(let k=0;k<=n;k++){const u=k/n*2-1,x=u*w,l=(2.2+3.4*msSrand(k*7+w))*(1-0.2*Math.abs(u)),yb=y0+e*rkCos(u*1.45)*0.9;if(k<n){const d=w/n;L.push([x+d*0.25,yb+l],[x+d*0.9,yb+l+0.7],[x+d*1.5,yb+l-0.6],[x+d*2,yb+0.6]);}}
  L.push([w+0.5,y0-0.4],[w*0.7,y0-e*0.8],[0,y0-e*1.05],[-w*0.7,y0-e*0.8]);
  kS(b,L,fr,1.3,{hd:0.08,sd:0.1});kC(b,-w*0.42,y0-e*0.34,w*0.26,'rgba(255,255,255,0.6)',e*0.16,-0.08);
  const m=Math.round(w*0.62);for(let k=0;k<=m;k++){const a=(k/m-0.5)*2.9,x=w*1.0*rkSin(a),y=y1-0.6+e*rkCos(a);msBall(b,x,y,w*0.075+0.6,w*0.07+0.55,o.pipe||fr,0,0.8);}}
// where somebody has been: the inside of the cake, layers and jam
function rkSlice(b,x0,x1,y0,y1,sk){const m=(x0+x1)/2;kS(b,[[x0,y0,1],[x1,y0-0.4,1],[x1-0.6,y1,1],[m,y1-1.6,1],[x0+0.8,y1+0.3,1]],'#f2cf8a',1,{noise:0.2,inner:()=>{const h=y1-y0;for(const [u,cl,q] of [[0.26,sk,1.3],[0.52,'#fff4e0',1.2],[0.78,sk,1.3]])kL(b,[[x0-1,y0+h*u],[m,y0+h*u+0.7],[x1+1,y0+h*u-0.2]],q,cl);for(let i=0;i<14;i++)kC(b,x0+msSrand(i*3)*(x1-x0),y0+msSrand(i*5)*h,0.3+0.25*msSrand(i),'rgba(150,90,40,0.5)');const g=b.createLinearGradient(x0,0,m,0);g.addColorStop(0,'rgba(90,20,50,0.6)');g.addColorStop(1,'rgba(90,20,50,0)');b.fillStyle=g;b.fillRect(x0,y0-1,x1-x0,h+3);}});}

/* =============== 9. many happy returns: a birthday nobody was left to celebrate =============== */
MS_RULER.cakeQueen={foot:20,land:0.72,draw(c,K){const {T,A}=K,pk='#ff8ac4',cr='#fff2e4',ch='#8a4a3a',ru='#e8265a',die=K.die,rg=Math.ceil(K.rage*3-0.01);
  // the way in: she is delivered in three parts, and nobody centres them
  const fall=(a,b)=>{const u=rkU(K.born,a,b);return K.born>=1?0:u<=0?-150:-(1-u*u)*130;},sett=(b)=>{const u=K.born-b;return K.born>=1||u<0?0:Math.exp(-u*13)*rkCos(u*42);};
  const o1=fall(0,0.3),o2=fall(0.24,0.5),o3=fall(0.46,0.72),q1=sett(0.3)+sett(0.5)*0.7+sett(0.72)*0.6;
  let mo=Math.max(K.mo,K.rec*0.7),out=0,big=0;if(K.pow>=0){const u=K.pow;if(u<0.3){mo=0.25+0.5*rkSm(u/0.3);}else if(u<0.42){mo=0.3;out=1;}else if(u<0.62){mo=0.12;out=1;}else{mo=1;big=1-rkU(u,0.8,1);}}
  const suck=K.pow>=0&&K.pow<0.3?rkSm(K.pow/0.3):0,sl=die>=0?rkSm(rkU(die,0.1,0.6)):0;
  c.save();c.translate(0,20);c.scale(1+0.12*q1+0.05*suck,1-0.16*q1+0.06*suck);c.translate(0,-20);
  // a silver stand on lion's feet. it walks
  for(const s of [-1,1]){const lf=K.dead?0:A.lift(s);rkAt(c,s*13,17.4-lf,-s*lf*0.05,()=>rkP(c,'foot',-7,-7,7,6,b=>{kS(b,[[-2.4,-6],[2.4,-6],[2.8,-1.4],[4.8,1],[4.6,3.4],[-3.2,3.4],[-3.4,0]],'#c8d0e4',1.2,{gloss:1});for(const x of [-0.6,1.8,4])kS(b,[[x-1,1.6,1],[x+1,1.4],[x+0.6,4.4,1]],'#f4f0e0',0.6);kL(b,[[-1.6,-4.6],[1.6,-4.6]],0.6,'#7a84a8');}),s,1);}
  c.translate(0,o1);
  if(!(die>=0&&sl>0.4))rkP(c,'plate',-28,8,28,20,b=>{msShape(b,()=>{b.beginPath();b.ellipse(0,13.4,25.4,4.6,0,0,TAU);},'#d4dcf0',[-26,9,26,18],{lw:1.5,gloss:1,inner:()=>{for(let k=-9;k<=9;k++)kC(b,25*rkSin(k*0.16),13.6+4*rkCos(k*0.16),0.7,'#8a94b8',0.5);}});for(let k=-7;k<=7;k++){const a=k*0.2;msBall(b,25*rkSin(a),13.6+4.4*rkCos(a),1.3,1,'#f0f4ff',0,0.7);}});
  // the arms: marzipan, twisted while it was still warm
  const twist=(P,N)=>{for(let i=0;i<P.length-1;i++){const [nx,ny,w]=N[i],[mx,my,v]=N[i+1];kL(c,[[P[i][0]+nx*w,P[i][1]+ny*w],[P[i+1][0]-mx*v,P[i+1][1]-my*v]],1.15,i%2?ru:'#ff9ac8');}};
  const arm=s=>{const on=K.side===s||K.bar||K.roar>0,up=on?K.ant:0.15*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0;let hx=27+rkSin(T*1.7+s)*0.8,hy=7+rkCos(T*1.5+s*2)*1.4+(K.dead?0:A.armD*s*2.6);hx=rkL(hx,25,up);hy=rkL(hy,-18,up);hx=rkL(hx,19,hit);hy=rkL(hy,17,hit);if(K.roar>0){hx=rkL(hx,30,K.roar);hy=rkL(hy,-14,K.roar);}if(suck){hx=rkL(hx,20,suck);hy=rkL(hy,-3,suck);}if(big){hx=rkL(hx,31,big);hy=rkL(hy,-10,big);}hy-=K.rec*6;if(die>=0){hy=rkL(hy,16,sl);hx=rkL(hx,30,sl);}
    c.save();c.scale(s,1);c.translate(0,o2);rkTap(c,rkQ([13,-1+8*sl],[25,-3+hy*0.15],[hx,hy],9),5.6,4,'#ffe4ee',{lw:1.1,inner:twist});
    const tl=s>0?0.12+rkSin(T*1.4)*0.05-0.7*up+1.5*hit:-0.2-0.6*up+0.9*hit;
    rkAt(c,hx,hy,tl,()=>{if(s>0)rkP(c,'knife',-5,-26,7,6,b=>{kS(b,[[-1.4,-4,1],[1.4,-4,1],[4.8,-9],[4.4,-18],[0.6,-24.6,1],[-3.4,-17],[-3.2,-9]],'#dfe8f6',1.2,{gloss:1,inner:()=>{kS(b,[[-4,-24],[3,-25],[5,-17],[2.4,-14.6],[1,-16.6],[-0.8,-13],[-2.4,-15.6],[-4,-14]],ru,0.4);}});kDrip(b,-0.8,-13.6,2.6,0.7,ru);kR(b,-1.3,-5,2.6,9,1,'#6a2a4a',1);kC(b,0,-2,0.5,'#ffd84a');kC(b,0,1.4,0.5,'#ffd84a');});
      else rkP(c,'fork',-6,-22,6,6,b=>{kT(b,[[0,4],[0,-10]],1.7,'#c8d0e4');for(const x of [-2.6,0,2.6])kT(b,[[0,-10],[x,-12],[x,-18]],1.1,'#dfe8f6');kIn(b,0.2,-15.6,0.2,()=>{kS(b,[[-3.6,-2.6,1],[3.8,-1.8,1],[3,2.6,1],[-3.2,2,1]],'#f2cf8a',1);kL(b,[[-3.4,0],[3.4,0.6]],0.9,ru);kS(b,[[-3.9,-2.4],[0,-4.4],[4,-1.8],[2,-0.8],[0,-1.8],[-2,-0.9]],pk,0.8);});});
      rkP(c,'hand',-5,-5,5,5,b=>{msBall(b,0,0,3.6,3.3,'#fff6fa',0,1.1);for(const [x,y] of [[-2.3,-1.4],[-2.8,0.6],[-2.1,2.3]])msBall(b,x,y,1.5,1.05,'#fff6fa',0.2,0.8);msBall(b,2,-2,1.2,1.7,'#fff6fa',0.6,0.8);});});c.restore();};
  arm(-1);arm(1);
  c.save();c.translate(0,20);c.scale(1+0.28*sl,1-0.45*sl);c.translate(0,-20);
  rkP(c,'t1'+rg,-25,-5,25,20,b=>{rkTier(b,21,1.4,11.6,pk,ch,{n:0,pipe:cr,inner:()=>{const g=b.createLinearGradient(0,2,0,14);g.addColorStop(0,'rgba(30,0,20,0.55)');g.addColorStop(0.6,'rgba(30,0,20,0)');b.fillStyle=g;b.fillRect(-22,0,44,16);}});
    // icing letters nobody finished
    b.strokeStyle='#fff2e4';b.lineWidth=0.95;kL(b,[[[-16.4,9.4],[-16.2,13.2]],[[-16.3,11.2],[-13.8,11.6]],[[-13.6,9.9],[-13.6,13.6]],[[-11.4,13.8],[-10,10.4],[-8.6,14.2]],[[-10.8,12.8],[-9.2,13]]],0.95,'#fff2e4');kL(b,[[[8.4,10.4],[8.6,14.2]],[[8.6,12.3],[11,11.7],[10.8,14]]],0.95,'#fff2e4');kDrip(b,11.4,13.8,1.8,0.35,'#fff2e4');
    // a guest who arrived early, still holding on
    kIn(b,13.6,9.2,0.5,()=>{kT(b,[[0,4],[0.4,-1.6]],3,'#f0b890');for(const [x,l] of [[-1.8,3],[-0.6,3.8],[0.8,3.7],[2,2.8]])kT(b,[[x*0.6,-1.8],[x,-1.8-l]],1.05,'#f0b890');kT(b,[[1.2,-0.4],[3,-2]],1.1,'#f0b890');kR(b,-2,1.6,4,1.8,0.5,'#ffffff',0.7);kC(b,0,2.5,0.4,'#ffd84a');});
    if(rg>=2)rkSlice(b,-8,3,2.6,13.4,ru);});
  // the gap between the storeys is her mouth
  const gap=mo*8.4+0.6;
  c.restore();
  const s2=sl*5,r2=-0.2*sl,mouthY=2.4+9*sl;
  c.save();c.translate(-6*sl,o2);
  if(!K.dead||sl<0.6){const w=15.4,M=[[-w,mouthY-2.4-gap],[0,mouthY-0.4-gap*0.9],[w,mouthY-2.4-gap],[w*1.02,mouthY-1],[w*0.6,mouthY+1.6],[0,mouthY+2.2],[-w*0.6,mouthY+1.6],[-w*1.02,mouthY-1]];
    c.save();kP(c,M);c.fillStyle='#3a0616';c.fill();c.lineWidth=1.8;c.strokeStyle=MS_INK;c.stroke();c.clip();
    if(mo>0.2){const g=c.createRadialGradient(0,mouthY,0,0,mouthY,14);g.addColorStop(0,'#c81e50');g.addColorStop(1,'rgba(90,0,30,0)');c.fillStyle=g;c.fillRect(-16,mouthY-14,32,18);kC(c,1,mouthY+1.4,7.4,'#ff5a8a',2+mo*2);kL(c,[[0.4,mouthY-0.6],[1.2,mouthY+2.6]],0.7,'#b81a4a');}
    c.strokeStyle='rgba(255,90,140,0.95)';for(let i=0;i<5;i++){const x=-11+i*5.4;c.lineWidth=0.5+0.4*(i%2);c.beginPath();c.moveTo(x,mouthY-gap-2);c.quadraticCurveTo(x+rkSin(T*2.2+i)*1.2,mouthY-gap*0.4,x+1,mouthY+2);c.stroke();}
    rkP(c,'tL',-16,-5,16,5,b=>{for(let k=-6;k<=6;k++)if(k!==2)msTooth(b,k*2.25,2.4+1.4*rkCos(k*0.24),Math.PI,2.1,k%2?4:4.8,{dirty:k%3===0,lw:0.5});});
    c.restore();rkAt(c,0,mouthY+0.4,0,()=>{});}
  c.translate(0,-gap-s2*-1.2+(sl?6*sl:0));c.rotate(r2+(K.dead?0:mo*-0.045));
  rkP(c,'t2'+rg,-20,-17,20,7,b=>{for(let k=-6;k<=6;k++)msTooth(b,k*2.2,1.6+1.8*rkCos(k*0.22),0,k===-1?2.4:2.1,k%2?3.9:3.1,{dirty:k%4===1,lw:0.5});if(1){b.fillStyle='#ffc83a';b.save();b.beginPath();b.rect(5.7,2.6,1.9,4);b.clip();msTooth(b,6.6,1.6+1.8*rkCos(0.66),0,2.1,3.9,{lw:0.5});b.globalCompositeOperation='source-atop';b.fillStyle='rgba(255,190,30,0.75)';b.fillRect(5.7,2,2,5);b.restore();}
    rkTier(b,16,-11,-0.6,cr,pk,{n:22,pipe:ru,dr:6});if(rg>=1)rkSlice(b,8.4,15.6,-8.8,0.6,ru);
    // rouge, laid on with a spoon
    for(const s of [-1,1])kC(b,s*11.2,-2.6,2.6,'rgba(232,38,90,0.45)',1.5);});
  // glazed eyes with sugar lashes
  for(const s of [-1,1]){const x=s*6,y=-5.6,r=s<0?4.5:3.9;for(const [a,l] of [[-0.5,2.6],[-0.05,3],[0.45,2.6]])kL(c,[[x+s*rkSin(a+0.6)*r,y-rkCos(a+0.6)*r],[x+s*rkSin(a+0.75)*(r+l),y-rkCos(a+0.75)*(r+l)]],0.9,MS_INK);rkEye(c,x,y,r,K,{w:'#fff8ec',i:'#e8265a',lid:'#c86aa0',op:0.78,ang:0.34,side:s});}
  if(!K.dead&&((T*0.21)%1)<0.45)kDrip(c,-6.6,-1.2,1+3.2*((T*0.21)%1)/0.45,0.75,ru);
  // the top storey, the happy couple, and the candles that count what is left of her
  const s3=sl;c.translate(12*s3,o3-o2+rkSin(T*1.7)*0.15+16*s3*s3);c.rotate(A.sway*0.1+rkSin(T*1.3)*0.012+0.5*s3);
  const lit=4-rg,cand=(x,y,i)=>{const on=!K.dead&&!out&&i<lit,h=6.4;rkAt(c,x,y,x*0.012,()=>{rkP(c,'can'+i%2,-1.6,-7.6,1.6,1.4,b=>{kR(b,-0.95,-h,1.9,h+0.8,0.4,i%2?'#5ad8e8':'#ffe04a',0.9,{inner:()=>{for(let k=0;k<5;k++)kL(b,[[-1.2,-h+1+k*1.7],[1.2,-h+0.1+k*1.7]],0.6,'#ffffff');}});kL(b,[[0,-h],[0.1,-h-1]],0.4,MS_INK);kDrip(b,-0.7,-h+0.4,1.8,0.45,'#ffffff');});
      if(on){const k=1+suck*0.6*rkSin(T*40)+K.ant*0.35+big*1.5;c.save();c.translate(0,-h-0.7);c.rotate(-suck*0.8*Math.sign(x)*-1);rkGlow(c,0,-2,6*k,'#ffb84a',0.55);rkFire(c,0,0.5,2.6*k,5.4*k,T,i*2,['#ff7a1a','#ffc83a','#fff6c8']);c.restore();}else if(!K.dead||die<0.5)kSteam(c,0,-h-1,T,i*0.3,0.5);});};
  cand(-14.4,-11.6+(-o3+o2)*0,0);cand(14.2,-11.6,1);
  rkP(c,'t3',-13,-24,13,-7,b=>rkTier(b,10,-20,-12.6,pk,cr,{n:12,pipe:ch,dr:5}));
  cand(-6.8,-20.4,2);cand(6.6,-20.4,3);
  rkAt(c,0,-20.6,rkSin(T*2.1)*0.03,()=>rkP(c,'top',-8,-17,9,2,b=>{
    // he: still well dressed
    kS(b,[[0.8,0.6,1],[1.2,-7],[3.4,-8.6],[6.2,-7],[6.6,0.6,1]],'#1e1a34',1);kS(b,[[2.8,-8.2,1],[4.4,-8.2,1],[3.7,-4.4,1]],'#ffffff',0.5);kC(b,3.7,-8.4,1.1,ru,0.6);kDrip(b,3.2,-8.2,2.6,0.4,ru);kDrip(b,4.3,-8.2,1.6,0.35,ru);
    // she: and what she kept of him
    kS(b,[[-6.8,0.8],[-4.6,-6.4],[-3.6,-8.6],[-1.6,-8.6],[-0.8,-6],[1,0.8],[-3,1.6]],'#ffffff',1,{inner:()=>{for(let k=0;k<4;k++)kL(b,[[-2.6,-6],[-6+k*2,1]],0.35,'rgba(120,90,160,0.5)');}});msBall(b,-2.6,-10.4,2.1,2.2,'#f6d0b4',0,0.9);kS(b,[[-4.8,-9.6],[-4.7,-12.4],[-2.5,-13.4],[-0.4,-12.2],[-0.7,-11.2],[-2.8,-11.8],[-3.9,-10.2]],'#5a2a1a',0.8);
    kS(b,[[-4.4,-13.2,1],[-3.8,-15.8,1],[-2.9,-14.2,1],[-2.4,-16.2,1],[-1.8,-14.2,1],[-0.9,-15.6,1],[-0.6,-12.8,1]],MS_GOLD,0.7);kS(b,[[-4.6,-12.8],[-7.6,-8],[-7.4,-2.4],[-5.4,-3.4],[-4.8,-8]],'rgba(255,255,255,0.75)',0.6);kC(b,-3.2,-10.3,0.35,MS_INK);kC(b,-1.8,-10.3,0.35,MS_INK);kL(b,[[-3.5,-9.4],[-2.5,-8.8],[-1.4,-9.4]],0.4,'#c81e50');
    kT(b,[[-1.4,-7],[0.6,-8.6],[1.2,-11]],0.9,'#f6d0b4');msBall(b,1.8,-12.6,1.7,1.9,'#f0c4a0',0.2,0.8);kC(b,1.8,-14.1,1.6,'#3a2018',0.7,0.2);kL(b,[[[0.9,-12.9],[1.5,-12.3]],[[1.5,-12.9],[0.9,-12.3]],[[2.2,-12.8],[2.8,-12.2]],[[2.8,-12.8],[2.2,-12.2]]],0.3,MS_INK);}));
  c.restore();c.restore();
  }};

/* =============== 10. the doctor will see you now: all of your teeth, one at a time =============== */
MS_RULER.drMolar={foot:25,land:0.7,draw(c,K){const {T,A}=K,co='#dfeef0',cd='#8ab4bc',sk='#c8d8a8',gl='#4ac0b4',die=K.die,spin=K.ant>0.1||K.pow>=0||K.bar?1:0;
  let pull=0,gone=die>KA_UP?1:0;if(K.pow>=0){const u=K.pow;pull=u<0.4?rkSm(rkU(u,0.05,0.3)):0;gone=u>0.4&&u<0.9?1:0;}
  let mo=Math.max(K.mo,K.rec*0.5);if(K.pow>=0)mo=0.55+0.35*rkSin(K.pow*40)*(K.pow<0.4?1:0.2);
  const drop=die>=0?rkSm(rkU(die,0.25,0.75)):0,shk=die>=0&&die<0.3?rkSin(die*260)*1.3:0;
  c.save();
  // the way in: the lamp comes on, and there he already was
  if(K.born<1){const u=K.born,fl=u<0.35?(rkSin(u*70)>0.2?0.5:0.06):1;const g=c.createLinearGradient(0,-60,0,24);g.addColorStop(0,'rgba(240,255,250,0.75)');g.addColorStop(1,'rgba(240,255,250,0)');c.save();c.globalAlpha*=(1-rkU(u,0.75,1))*fl;c.fillStyle=g;c.beginPath();c.moveTo(-5,-64);c.lineTo(5,-64);c.lineTo(36,26);c.lineTo(-36,26);c.closePath();c.fill();c.restore();c.globalAlpha*=rkU(u,0.3,0.5);c.translate(0,(1-rkOut(rkU(u,0.3,0.7)))*12);}
  c.translate(shk,0);
  // arms: the coat runs on over both shoulders in one piece. a rubber glove comes out of one sleeve, and something he fitted himself out of the other
  const arm=s=>{const on=K.side===s||K.roar>0||K.bar,up=on?K.ant:0.15*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0,dr=s>0;let hx=(dr?22.4:20)+rkSin(T*1.4+s)*0.9,hy=(dr?-0.6:6)+rkCos(T*1.7+s)*1.1+(K.dead?(dr?9:0):A.armD*s*3);hx=rkL(hx,dr?21:25,up);hy=rkL(hy,-17,up);hx=rkL(hx,dr?24:15,hit);hy=rkL(hy,dr?7:16,hit);if(K.roar>0){hx=rkL(hx,dr?22:29,K.roar);hy=rkL(hy,-16,K.roar);}
    if(drop){hx=rkL(hx,dr?25:21,drop);hy=rkL(hy,dr?15:18,drop);}if(pull&&!dr){hx=rkL(hx,15+rkSin(T*30)*0.8,pull);hy=rkL(hy,-12.4+rkCos(T*37)*0.5,pull);}if(K.pow>0.4&&!dr){hx=30;hy=-14;}hy-=K.rec*4;
    const E=rkElb(10,-8.8,hx,hy,dr?10.5:rkL(13,10,pull),dr?10:rkL(14,10,pull),dr?1:-1+2*pull),fa=Math.atan2(E[3]-E[1],E[2]-E[0]),fold=(P,I)=>{c.strokeStyle=msRgba(cd,0.9);c.lineWidth=0.7;c.beginPath();for(const [i,q] of I){const [x,y]=P[i];c.moveTo(x-1.4,y-2.4);c.quadraticCurveTo(x+0.9,y-0.4,x+q,y+2);}c.stroke();};c.save();c.scale(s,1);
    if(dr){// steel where the forearm was: a rod, a hose, a drill. it is all one bone now
      const bz=spin?rkSin(T*95)*0.35:0;rkAt(c,E[2]+bz,E[3],fa+Math.PI/2,()=>{if(spin)rkGlow(c,0,-14,7,'#fff0a0',0.7);
        rkP(c,'drl',-6,-13,6,12,b=>{kR(b,-1.9,-1,3.8,12,1.6,'#a8b8c8',1.1);kL(b,[[-0.7,3],[-0.7,10]],0.6,'#f4fbff');kT(b,[[1.6,9.6],[5,6],[4.4,1.4],[1.8,0.4]],1.2,'#ff8a5a');kR(b,-3,-8,6,11,1.6,'#e8f0f4',1.2);b.fillStyle='#ff4a5a';b.fillRect(-2.6,-3,5.2,1.8);kR(b,-3.5,2,7,2.2,1,'#5a7484',1);kS(b,[[-2.6,-8,1],[2.6,-8,1],[1.4,-11.4,1],[-1.4,-11.4,1]],'#8aa0b0',1);kC(b,0,0.4,0.9,'#3a4a5a');});
        const f=(T*(spin?30:1.4))%1;c.lineCap='butt';c.save();c.translate(0,-11);c.scale(2.2,1.25);c.translate(0,11);kS(c,[[-1.1,-11,1],[1.1,-11,1],[0.2,-18.4,1]],'#ffe9a8',0.65);for(let k=0;k<4;k++){const u=(k+f)/4;kL(c,[[-1.1*(1-u),-11-u*7],[1.1*(1-u),-11.9-u*6.6]],0.42,MS_INK);}c.restore();c.lineCap='round';if(spin)for(let k=0;k<4;k++){const u=(T*5+k*0.27)%1,a=-1.57+(msSrand(k*3+Math.floor(T*5+k*0.27))-0.5)*3;c.globalAlpha=1-u;kC(c,rkCos(a)*u*9,-19.5+rkSin(a)*u*9,0.7,k%2?'#fff':'#ffe07a');c.globalAlpha=1;}});}
    else rkAt(c,E[2],E[3],fa-Math.PI/2,()=>{// the pincers lie across the palm, the fingers close over them
      const op=pull?0.12:0.3+0.1*rkSin(T*3)-0.26*hit;rkAt(c,0,3,pull>0.5?0.14-fa:Math.PI-0.75+0.6*hit,()=>{for(const q of [-1,1])rkAt(c,0,-4,q*op*0.6,()=>rkP(c,'jaw',-3,-9,4,8,b=>{kT(b,[[1.6,6.4],[1.2,2],[0,0]],1.5,'#ff4a5a');kS(b,[[-0.6,1],[1.8,0],[2.4,-4],[0.8,-7.4,1],[0,-6.6,1],[0.6,-3.6],[-0.8,-1]],'#c8d4e0',0.9,{gloss:1});}),q,1);kC(c,0,-4,0.9,'#5a6a7a');
        if(gone||K.pow<0)rkAt(c,0,-10.4,0.2,()=>rkP(c,'mol',-3,-3,3,4,b=>{kS(b,[[-2,-1.6],[-0.7,-1],[0.7,-1],[2,-1.6],[2.1,0.8],[1.4,3.4,1],[0.5,1.7],[-0.5,1.7],[-1.4,3.4,1],[-2.1,0.8]],'#fbf4e0',0.8);kC(b,1.2,3,0.6,'#c81e3a');kC(b,-1.2,3.1,0.5,'#c81e3a');}));});
      rkP(c,'glove',-6,-6,6,8,b=>{kS(b,[[-2.4,-4.6],[2.4,-4.6],[2.2,-0.8],[3.3,1.4],[2.8,4],[0,4.8],[-2.8,4],[-3.3,1.4],[-2.2,-0.8]],gl,1.1,{inner:()=>{kL(b,[[-2,-0.6],[0,0],[2,-0.6]],0.6,msSh(gl));}});for(let k=0;k<4;k++)msBall(b,-2.3+k*1.5,3.4+(k===1||k===2?0.5:0),0.95,1.6,gl,0.1,0.75);msBall(b,3,1.4,1.05,1.9,gl,-0.5,0.75);kC(b,-0.8,1.2,0.7,'rgba(200,30,58,0.9)');kC(b,1.5,2.4,0.4,'rgba(200,30,58,0.9)');});});
    // the sleeve, from inside the coat to the cuff, without a seam in the outline
    const Q=dr?rkQ([10,-8.8],[E[0],E[1]],[rkL(E[0],E[2],0.42),rkL(E[1],E[3],0.42)],10):rkQ([10,-8.8],[E[0],E[1]],[rkL(E[0],E[2],0.86),rkL(E[1],E[3],0.86)],10),n=Q.length,e=Q[n-1],g=Q[n-2],ca=Math.atan2(e[1]-g[1],e[0]-g[0])-Math.PI/2;
    const fr=!dr&&pull;rkTap(c,[fr?[8,-8.2]:[5.6,-7.4],...Q],fr?7.8:9,dr?6.4:5.8,co,{lw:1.2,inner:P=>fold(P,dr?[[5,1.2],[7,0.8]]:[[5,1.4],[6,0.9],[9,1]])});
    rkAt(c,e[0],e[1],ca,()=>rkP(c,'slv'+s,-6,-4,6,5,b=>{kS(b,[[-3.4,-1.4],[0,-0.8],[3.4,-1.4],[3.7,1.2],[0,2],[-3.7,1.2]],msL(co,0.25),1.1,{inner:()=>{kL(b,[[-3.4,0.5],[0,1.2],[3.4,0.5]],0.4,msRgba(cd,0.9));}});for(const [x,yy,r] of [[-1.6,0.4,0.9],[1.9,-0.2,0.5]])kC(b,x,yy,r,'rgba(200,30,58,0.85)');}));
    if(fr)rkWeld(c,8.6,-8,2.5,4.7,0,co,0.8);else rkWeld(c,6.6,-7.4,5.2,5.2,0,co,0.72);kL(c,[[10,-12.6],[8.6,-8.6],[10,-4.4]],0.7,msRgba(cd,0.95));for(let k=0;k<3;k++)kL(c,[[8.2,-10.6+k*2.1],[10,-10.8+k*2.1]],0.45,msRgba(cd,0.95));
    c.restore();};
  const flat=f=>{c.save();c.translate(0,25);c.scale(1+0.09*drop,1-0.2*drop);c.translate(0,-25);f();c.restore();};flat(()=>{
  // rubber shoes, and what they walked through
  // dead: he sits, legs out, toes up
  for(const s of [-1,1]){const lf=K.dead?0:A.lift(s),fx=s*rkL(7.4,21,drop);kT(c,[[s*5,12],[rkL(s*6.4,s*12,drop),rkL(18-lf*0.5,15.6,drop)],[fx-s*0.8,22-lf]],4.2+1.6*drop,'#5a7a84');rkAt(c,fx,22.6-lf,-s*lf*0.05-0.5*drop,()=>rkP(c,'foot',-6,-5,8,5,b=>{kS(b,[[-3.4,-3],[1.6,-3.4],[6.4,0],[6.4,2.8],[-3.6,2.8]],'#f4f8f6',1.2);kS(b,[[-3.8,1.6,1],[6.8,1.6],[6.6,3.4],[-3.8,3.4]],'#5ac0b4',0.8);kC(b,3,-0.6,1,'#c81e3a',0.7);kC(b,4.8,0.4,0.5,'#c81e3a');for(let k=0;k<3;k++)kC(b,-1.6+k*1.6,-1.6,0.35,MS_INK);}),s,1);}
  // the coat: it was white when he started
  const sw=rkSin(T*1.6),hem=[[-15+sw,19.6],[-9,21.4+sw*0.5],[-3.4,19.6],[0.6,21.6],[5,19.8],[10,21.2-sw*0.5],[15+sw,19.2]];
  rkVol(c,()=>kP(c,[[-7,-13],[-12.6,-10],[-12.6,0],[-13.4,9],...hem,[13.4,9],[12.6,0],[12.6,-10],[7,-13]]),co,[-16,-13,16,22],{lw:1.6,inner:()=>{kL(c,[[0.6,-6],[1,8],[0.4,22]],0.9,msSh(co));c.strokeStyle=msRgba(cd,0.8);c.lineWidth=0.8;c.beginPath();for(const s of [-1,1]){c.moveTo(s*11,-2);c.quadraticCurveTo(s*8.6,8,s*10,20);c.moveTo(s*5.6,4);c.quadraticCurveTo(s*5,12,s*6.4,20);}c.stroke();}});
  // both arms are in the coat, not on it: they go on before the lapels do. only a hand in his own mouth comes in front
  arm(1);if(!pull)arm(-1);
  rkP(c,'coat',-14,-14,14,18,b=>{// lapels, a rubber apron, a day's work
    kS(b,[[-6.6,-13],[0,-6.4,1],[6.6,-13],[4,-14],[-4,-14]],gl,1);for(const s of [-1,1])kS(b,[[s*6.8,-13.4,1],[s*9.4,-9,1],[s*6,-6.4,1],[s*7,-4.8,1],[s*0.8,1.4,1],[s*3,-7]],msL(co,0.3),1);
    for(const [x,y,r] of [[-6,6,2.6],[-3.6,9.2,1.4],[-8,9.4,1],[5.4,2.6,1.3],[7.6,12,2],[4.4,14.6,1],[-9,-3,1.1],[-5,13.4,0.7]]){kC(b,x,y,r,'rgba(200,30,58,0.85)',r*0.86,x);for(let k=0;k<4;k++){const a=k*1.7+x;kC(b,x+rkCos(a)*r*1.5,y+rkSin(a)*r*1.5,r*0.2,'rgba(200,30,58,0.85)');}kDrip(b,x+r*0.2,y+r*0.4,r*1.1,r*0.3,'rgba(200,30,58,0.85)');}
    // the pocket: a brush that has seen things, a lolly for the brave
    kIn(b,-7,2.2,-0.16,()=>{kT(b,[[0,2],[0,-5]],1.2,'#5ac0b4');kR(b,-1.3,-8,2.4,3.4,0.5,'#e8f0f4',0.7);for(let k=0;k<4;k++)kL(b,[[-1.4,-7.4+k*0.8],[-3+msSrand(k)*0.8,-7.8+k*1.1]],0.6,k%2?'#ffd0d8':'#c86a7a');});kIn(b,-4.4,2,0.2,()=>{kT(b,[[0,2],[0,-4]],0.8,'#ffffff');msBall(b,0,-5.6,2.1,2.1,'#ff4a8a',0,0.8);kC(b,-0.6,-6.2,0.6,'#fff');kL(b,[[0.6,-7.4],[2,-6.2]],0.9,MS_INK);});
    kR(b,-9.2,0.6,6.6,5.2,1,msL(co,0.2),1);kL(b,[[-8.8,2],[-3,2]],0.5,msSh(co));
    // his name tag says: hello
    kR(b,3.6,-3.6,6,3.8,0.5,'#ffffff',0.7);b.fillStyle='#c81e3a';b.fillRect(3.8,-3.4,5.6,1.3);kL(b,[[4.4,-0.9],[5.4,-1.3],[6.2,-0.7],[7.4,-1.3],[8.8,-0.8]],0.45,MS_INK);
    for(const y of [4,9,14])kC(b,2,y,0.75,'#5a7a84');});
  // a necklace: patients' choice
  rkP(c,'neck',-11,-15,11,1,b=>{kL(b,[[-8,-12.6],[-6,-6],[0,-3.4],[6,-6],[8,-12.6]],0.8,'#7a5a4a');for(const [x,y,a,s] of [[-6.8,-8.4,0.7,0.8],[-4.4,-5.4,0.4,0.95],[-1.5,-3.8,0.1,1.1],[1.7,-3.8,-0.15,1],[4.6,-5.6,-0.45,0.95],[6.9,-8.6,-0.7,0.8]])kIn(b,x,y,a,()=>{kS(b,[[-1.5,-1.2],[-0.5,-0.7],[0.5,-0.7],[1.5,-1.2],[1.6,0.8],[1.1,3,1],[0.4,1.5],[-0.4,1.5],[-1.1,3.1,1],[-1.6,0.8]],x>4?'#ffc83a':'#fbf4e0',0.7);},s);});
  });
  // the head sits low between the shoulders and leans over you
  c.save();if(drop){const b=Math.abs(rkSin(rkU(die,0.45,0.9)*9))*2.4*(1-rkU(die,0.45,0.9));c.translate(-2*drop,8.4*drop*drop-b*(die>0.45?1:0));}c.translate(A.look?A.look[0]*0.5:0,rkSin(T*1.9)*0.4-14);c.rotate(rkSin(T*0.8)*0.05+0.12*pull*rkSin(T*31)+A.rot*0.4+drop*0.3);if(K.pow>0.4&&K.pow<0.5)c.rotate(-0.2);c.translate(0,14);
  rkP(c,'head',-15,-38,15,-8,b=>{// ears, a skull that goes on too long, four hairs and a comb-over
    kH(b,()=>{kS(b,[[9.6,-24],[13.6,-26.4],[14,-22],[11.6,-18.4],[9.4,-19]],sk,1.2);kL(b,[[11,-23.4],[12.6,-24],[12,-20.6]],0.5,msSh(sk));for(let k=0;k<4;k++)kL(b,[[10.6,-19.4],[12+k*0.8,-17+k*0.4]],0.35,MS_INK);});
    kS(b,kM([[0,-35.4],[7,-34.6],[10.6,-28],[9.8,-21],[10.6,-15],[7,-9.8],[0,-8.8]]),sk,1.6,{inner:()=>{for(const s of [-1,1]){kL(b,[[s*8.6,-19],[s*6.8,-16.6],[s*8.4,-13.4]],0.9,msRgba(msSh(sk),0.8));kC(b,s*7.6,-17,2.4,'rgba(200,60,90,0.28)');}for(let k=0;k<3;k++)kL(b,[[-5+k,-32.6+k*1.1],[0,-33+k*1.1],[5-k,-32.4+k*1.1]],0.5,msRgba(msSh(sk),0.8));for(const [x,y] of [[5.6,-31],[-6.4,-28],[7.4,-23.6]])kC(b,x,y,0.7,'rgba(110,80,60,0.6)');}});
    for(let k=0;k<6;k++)kL(b,[[-8.4+k*0.4,-31+k*0.2],[-2,-37+k*0.6],[7.4,-33.4+k*0.5]],0.5,'#2a2030');});
  // the smile. all of it original, none of it his
  {const w=8.6,y=-15.2,h=2.6+mo*5.4,M=[[-w,y-1.6],[-w*0.4,y-0.4],[w*0.4,y-0.4],[w,y-1.6],[w*0.86,y+h*0.72],[0,y+h],[-w*0.86,y+h*0.72]];
    c.save();kP(c,M);c.fillStyle='#4a0a24';c.fill();c.lineWidth=2;c.strokeStyle=MS_INK;c.stroke();c.clip();rkP(c,'gU'+gone,-10,-19,10,-9,b=>{kS(b,[[-10,-19],[10,-19],[9.6,-16],[4,-14.6],[-4,-14.6],[-9.6,-16]],'#ff7a9a',0.8);for(let k=-6;k<=6;k++)if(!(gone&&Math.abs(k)<3))msTooth(b,k*1.32,-15.1-Math.abs(k)*0.17,0,1.32,3,{square:1,lw:0.4});if(gone)for(let k=-2;k<=2;k++)kC(b,k*1.32,-14.6,0.5,'#8a0a2a');});
    rkAt(c,0,y+h-0.6,0,()=>rkP(c,'gL',-10,-4,10,4,b=>{kS(b,[[-10,3.6],[10,3.6],[8,-0.4],[0,1],[-8,-0.4]],'#ff7a9a',0.8);for(let k=-6;k<=6;k++)msTooth(b,k*1.28,0.6-Math.abs(k)*0.24,Math.PI,1.28,k===3?1.6:2.7,{square:1,dirty:k===-4,lw:0.4});}));c.restore();
    for(const s of [-1,1])kL(c,[[s*(w+0.2),y-2.8],[s*(w+1),y-1],[s*(w+0.1),y+0.6]],0.8,MS_INK);}
  rkP(c,'nose',-4,-24,4,-15,b=>kS(b,[[-1.2,-23],[1.2,-23],[2.6,-18.6],[1.4,-16.6],[-1.4,-16.6],[-2.6,-18.6]],msL(sk,0.1),1.1,{inner:()=>{kC(b,-1.2,-17.3,0.5,MS_INK);kC(b,1.2,-17.3,0.5,MS_INK);}}));
  // glasses for looking into other people
  for(const s of [-1,1])rkEye(c,s*4.8,-24,s<0?4.3:3.8,K,{w:'#f6fbe0',i:'#3ab0a4',lid:'#8aa478',op:0.86,ang:0.2,ir:0.5,side:s});
  rkP(c,'spec',-13,-31,13,-18,b=>{for(const s of [-1,1]){b.lineWidth=2.2;b.strokeStyle=MS_INK;b.beginPath();b.arc(s*4.8,-24,4.9,0,TAU);b.stroke();b.lineWidth=1.1;b.strokeStyle='#d8a83a';b.stroke();kL(b,[[s*9.6,-24.6],[s*11.6,-25]],1.1,'#d8a83a');}});
  if(!K.dead)for(const s of [-1,1]){c.strokeStyle='rgba(255,255,255,0.75)';c.lineWidth=0.8;c.beginPath();c.arc(s*4.8,-24,3.9,3.5,4.4);c.stroke();}
  // the mirror on his forehead catches the light, and you
  rkP(c,'mir',-12,-38,12,-28,b=>{kL(b,[[-10.2,-29],[0,-31.4],[10.2,-29]],2.6,MS_INK);kL(b,[[-10.2,-29],[0,-31.4],[10.2,-29]],1.4,'#3a4a5a');msBall(b,0.4,-32.4,5,4.7,'#e8f4fa',0,1.3);kC(b,0.4,-32.4,3.5,'#a8c8d8');kC(b,-0.6,-33.2,2,'#f4fcff',1.6);kC(b,0.4,-32.4,0.85,MS_INK);});
  if(!K.dead){const u=(T*0.27)%1;if(u<0.12){const k=rkSin(u/0.12*Math.PI);c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,'+0.9*k+')';c.translate(-1.6,-34);c.rotate(0.4);for(const [a,b] of [[5*k,0.5],[0.5,5*k]]){c.beginPath();c.ellipse(0,0,a,b,0,0,TAU);c.fill();}c.restore();}}
  // the mask he never puts on
  rkP(c,'mask',-10,-12,10,-3,b=>{kL(b,[[[-9.4,-12],[-5,-8]],[[9.4,-12],[5,-8]]],0.6,'#ffffff');kS(b,[[-6,-8.6],[0,-7.6],[6,-8.6],[5.4,-4.8],[0,-3.4],[-5.4,-4.8]],'#8ae0e8',1,{inner:()=>{for(let k=0;k<3;k++)kL(b,[[-6,-7.4+k*1.2],[0,-6.4+k*1.2],[6,-7.4+k*1.2]],0.4,'#4a9aa8');kC(b,2,-5.6,1.1,'rgba(200,30,58,0.8)');}});});
  if(K.rage>0)rkP(c,'crk'+Math.ceil(K.rage*3),-12,-37,12,-10,b=>{const n=Math.ceil(K.rage*3);[[[8.6,-31],[6.6,-29],[7.8,-27],[6,-25.4]],[[-9,-20],[-7,-18.4],[-8,-16],[-6.2,-14]],[[3,-35],[4.4,-32],[3,-30]]].slice(0,n).forEach(L=>rkCrack(b,L,'#ff5a6a'));});
  c.restore();
  if(pull)flat(()=>arm(-1));
  c.restore();}};

/* =============== 11. the one on strings: ask who is holding the other end =============== */
MS_RULER.puppet={foot:25,land:0.66,own:1,draw(c,K){const {T,A}=K,wd='#e0a868',wk='#8a5a34',rd='#d8283a',nv='#2a2458',st='#f0e8d0',die=K.die,rg=Math.ceil(K.rage*3-0.01);
  let py=0,jig=0;if(K.born<1){const u=K.born;py=u<0.66?-(1-rkSm(u/0.66))*120:Math.exp(-(u-0.66)*9)*rkSin((u-0.66)*36)*5;}
  if(K.pow>=0)jig=rkSin(K.pow*Math.PI);if(K.roar>0)jig=Math.max(jig,K.roar*0.7);
  const cut=die>=0?rkU(die,0.08,0.4):0,dn=cut*cut,bob=K.dead?0:rkSin(T*2.1)*1.2-A.lift(1)*0.3,ang=K.dead?0:rkSin(T*1.05)*0.05+A.rot*0.4;
  // the hand up there. it has other puppets, but none that bite
  const hy=-51+py*0.35-(K.ant*3)+rkSin(T*2.1+0.6)*0.8-dn*3,let_=die>=0?rkU(die,0.42,0.6):0,crz=(K.dead?-0.4*dn:rkSin(T*2.1+0.4)*0.12+0.25*jig*rkSin(T*13))+(K.atk>=0?0.3*rkHit(K.atk)*(K.side||1):0);
  const bar=(x,y)=>[x*rkCos(crz)-y*rkSin(crz),hy+10+x*rkSin(crz)+y*rkCos(crz)];
  const B={x:rkSin(T*1.05)*2+A.x*0.6,y:py+bob+dn*17};
  const hand=s=>{const on=K.side===s||K.bar||K.roar>0,up=on?K.ant:0.15*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0;let x=20,y=6+rkSin(T*2.1+s*1.2)*3;x=rkL(x,23,up);y=rkL(y,-24,up);x=rkL(x,17,hit);y=rkL(y,18,hit);if(jig){y=rkL(y,-6+rkSin(T*15+s*1.6)*15,jig);x=rkL(x,23,jig);}y-=K.rec*8*(K.si%2===(s<0?0:1)?1:0.2);if(dn){x=rkL(x,24,dn);y=rkL(y,11,dn);}return [B.x+s*x,B.y+y];};
  const foot=s=>{const l=K.dead?0:A.lift(s)*1.6+Math.max(0,rkSin(T*15+s*1.6))*8*jig;return [B.x+s*(6.4+dn*9)+rkSin(T*2.1+s)*1,rkL(24,24,dn)-l+Math.min(0,py)];};
  const HL=hand(-1),HR=hand(1),FL=foot(-1),FR=foot(1),hd=[B.x+rkSin(T*1.05+0.5)*1.2,B.y-20+dn*3];
  const str=(p,q,i)=>{const br=i<rg||cut>0.02,k=br?1:0;if(!br){c.lineWidth=0.95;c.strokeStyle='rgba(20,6,30,0.55)';c.beginPath();c.moveTo(p[0],p[1]);const m=[(p[0]+q[0])/2+rkSin(T*3+i)*0.8,(p[1]+q[1])/2];c.quadraticCurveTo(m[0],m[1],q[0],q[1]);c.stroke();c.lineWidth=0.5;c.strokeStyle=st;c.stroke();}
    else{const sw=rkSin(T*2.6+i*2);for(const [x,y,l,d] of [[p[0],p[1],11,1],[q[0],q[1],6,-1]]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sw*2,y+d*l*0.5,x+sw*3.4,y+d*l*(d<0?0.8:1));c.lineWidth=1.3;c.strokeStyle=MS_INK;c.stroke();c.lineWidth=0.6;c.strokeStyle=st;c.stroke();for(const w of [-1,1]){c.beginPath();c.moveTo(x+sw*3.4,y+d*l*(d<0?0.8:1));c.lineTo(x+sw*3.4+w,y+d*(l*(d<0?0.8:1)+1.4));c.lineWidth=0.4;c.strokeStyle=st;c.stroke();}}}};
  {c.globalAlpha=1-let_;str(bar(-24,0),HL,0);str(bar(0,7),[hd[0]-5,hd[1]-13],3);str(bar(0,7),[hd[0]+5,hd[1]-13],4);str(bar(24,0),HR,1);str(bar(13,-3),[FR[0],FR[1]-9],2);c.globalAlpha=1;}
  // the control bar and the glove
  c.save();const cy=let_>0?rkL(hy+10,hd[1]-15.4,let_*let_)-Math.abs(rkSin(rkU(die,0.6,0.9)*7))*3*(1-rkU(die,0.6,0.9)):hy+10;c.translate(let_*hd[0],cy);c.rotate(crz*(1-let_)+0.18*let_);
  rkP(c,'cross',-28,-22,28,10,b=>{kIn(b,0,0,0,()=>{kS(b,[[-1.8,-9,1],[1.8,-9,1],[1.8,8,1],[-1.8,8,1]],msD(wk,0.1),1.1);kS(b,[[-26,-1.8],[26,-1.8],[26,1.8],[-26,1.8]],wk,1.3,{noise:0.2,inner:()=>{for(let k=0;k<5;k++)kL(b,[[-24+k*10,-0.8],[-18+k*10,0.4],[-14+k*10,-0.2]],0.4,msSh(wk));}});for(const x of [-24,-13,13,24])kC(b,x,0.4,0.8,MS_INK);kBolt(b,0,0,1.5,'#d8a83a');});});c.translate(-let_*hd[0],hy+10-cy-60*rkU(die,0.5,0.85));c.rotate(-0.18*let_);
  rkP(c,'glove',-28,-22,28,10,b=>{
    // four fingers over the bar, a sleeve that goes up into the dark
    kS(b,[[-7,-22,1],[7.4,-22,1],[6.4,-13.6],[-6,-13.6]],'#1a1424',1.3);kS(b,[[-7.4,-15.6],[7.6,-15.6],[7,-11.6],[-7,-11.6]],'#f4f0ff',1.1);kC(b,5,-13.6,0.9,'#d8a83a');msBall(b,0,-7.4,7.6,5.4,'#fbf8ff',0,1.4);for(let k=-1;k<=1;k++)kL(b,[[k*2.6,-10.6],[k*2.7,-7]],0.8,'#8a80a8');for(const x of [-5.4,-1.8,1.8,5.2])kS(b,[[x-1.7,-6],[x+1.7,-6],[x+1.8,0.6],[x,3.2],[x-1.8,0.6]],'#fbf8ff',1);kS(b,[[6.4,-8.6],[10,-5],[9.6,-0.6],[7.4,-0.6],[6.6,-3.4]],'#fbf8ff',1);kC(b,-3,-9.6,1.6,'rgba(200,30,58,0.65)',1);});
  c.restore();
  c.save();if(dn){c.translate(0,0);}
  const seg=(x0,y0,x1,y1,n,w,col,l)=>rkBone(c,x0,y0,x1,y1,()=>rkP(c,n,-w,-2,w,l+2,b=>{kS(b,[[-w*0.55,0],[0,-0.8],[w*0.55,0],[w*0.68,l*0.5],[w*0.5,l],[0,l+0.7],[-w*0.5,l],[-w*0.68,l*0.5]],col,1.15,{noise:col===wd?0.14:0,inner:()=>{if(col===wd)for(let k=-1;k<=1;k++)kL(b,[[k*w*0.24,0],[k*w*0.3+0.3,l*0.5],[k*w*0.2,l]],0.35,msRgba(wk,0.7));}});}));
  const jnt=(x,y,r)=>rkAt(c,x,y,0,()=>rkP(c,'j'+r,-r-1,-r-1,r+1,r+1,b=>{msBall(b,0,0,r,r,msL(wd,0.15),0,1);kC(b,0,0,r*0.3,'#5a3a20');}));
  // legs
  for(const [F,s] of [[FL,-1],[FR,1]]){const h=[B.x+s*5,B.y+9],E=rkElb(h[0],h[1],F[0],F[1]-2.6,8,8,-s);seg(h[0],h[1],E[0],E[1],'thigh',5,nv,8);seg(E[0],E[1],E[2],E[3],'shin',4.4,wd,8);jnt(E[0],E[1],2);rkAt(c,E[2],E[3]+0.6,(A.lift?-s*0.03*A.lift(s):0)+dn*s*0.6,()=>rkP(c,'shoe',-4,-3,9,4,b=>{kS(b,[[-2.6,-2.2],[1.6,-2.4],[7.4,0],[7.6,2.6],[-2.8,2.6]],'#2a1a24',1.2,{gloss:1});kL(b,[[-1.4,-1],[1.6,-0.8]],0.5,'#ffffff');}),s,1);}
  // the body: a striped jacket over a hollow box
  c.save();c.translate(B.x,B.y);c.rotate(ang+dn*0.12);
  rkP(c,'body',-15,-13,15,14,b=>{kS(b,kM([[0,-10.6],[9.4,-10.6],[12.2,-6],[9.8,2],[11.4,11],[5,12.4],[0,10.6]]),rd,1.6,{inner:()=>{for(let k=-6;k<=6;k++)kL(b,[[k*2,-12],[k*1.8,2],[k*2.2,14]],0.75,'rgba(255,220,190,0.45)');}});
    kS(b,[[-4.4,-10.8],[4.4,-10.8],[2.8,1.4],[0,3],[-2.8,1.4]],'#f8f0e0',1,{inner:()=>{for(const y of [-5,-2,1])kC(b,0,y,0.6,MS_INK);}});for(const s of [-1,1])kS(b,[[s*4.2,-11,1],[s*8,-7.6,1],[s*5,-5.2,1],[s*1.2,3,1],[s*2.6,-5]],msD(rd,0.25),1);
    // a crank in his side, a price tag, moths
    kIn(b,11,3,0.3,()=>{kT(b,[[0,0],[2.6,0]],1.1,'#8a94a8');});kIn(b,-8.4,6,0.24,()=>{kS(b,[[-2.2,-1.6,1],[1,-1.6,1],[2.2,0],[1,1.6,1],[-2.2,1.6,1]],'#ffe8a8',0.7);kL(b,[[-1.4,-0.4],[0.6,-0.4]],0.4,MS_INK);kL(b,[[-1.4,0.6],[0.2,0.6]],0.4,MS_INK);});for(const [x,y,r] of [[6.4,8,1.1],[-6.6,-4,0.8],[8.4,-3,0.7]]){kC(b,x,y,r,MS_INK);kC(b,x+0.2,y+0.2,r*0.6,'#4a1a20');}
    if(1){kL(b,[[-9,-1],[-7.4,1],[-8.6,3]],0.6,msSh(rd));}});
  rkAt(c,0,-10.4,rkSin(T*2.1)*0.05,()=>rkP(c,'bow',-7,-4,7,4,b=>{kH(b,()=>kS(b,[[0.6,0],[5.6,-3.2,1],[6,0],[5.6,3.2,1]],'#ffe04a',1.1,{inner:()=>{for(const [x,y] of [[3,-0.8],[4.6,1.2],[4.4,-1.6]])kC(b,x,y,0.5,rd);}}));msBall(b,0,0,1.5,1.6,'#ffc83a',0,0.9);}));
  c.restore();
  // arms, jointed where he was told to be jointed
  for(const [H,s] of [[HL,-1],[HR,1]]){const S=[B.x+s*10.6,B.y-7.4],E=rkElb(S[0],S[1],H[0],H[1],12,12,-s);seg(S[0],S[1],E[0],E[1],'upA',5,rd,12);seg(E[0],E[1],E[2],E[3],'loA',4.2,wd,12);jnt(E[0],E[1],2.2);rkAt(c,S[0],S[1],0,()=>rkP(c,'epa',-5,-4.4,5,4.4,b=>{msBall(b,0,0,3.6,3.4,rd,0,1.2);for(let k=-3;k<=3;k++)kL(b,[[k*1.1,1.2],[k*1.2,3.8]],0.7,MS_GOLD);kC(b,0,0.6,3.2,MS_GOLD,1);}));
    rkAt(c,E[2],E[3],Math.atan2(E[3]-E[1],E[2]-E[0])-Math.PI/2,()=>rkP(c,'hand',-5,-3,5,9,b=>{for(const [x,l,a] of [[-2.2,4.6,0.24],[-0.8,5.6,0.06],[0.8,5.5,-0.08],[2.2,4.4,-0.26]])kIn(b,x,1.6,a,()=>kS(b,[[-0.75,0],[0.75,0],[0.85,l*0.6],[0,l+0.4],[-0.85,l*0.6]],wd,0.85));kIn(b,2.6,0.4,-0.9,()=>kS(b,[[-0.75,0],[0.75,0],[0.8,2.6],[0,3.6],[-0.8,2.6]],wd,0.85));msBall(b,0,0.4,3,2.6,msL(wd,0.08),0,1);}),s,1);}
  // the head turns all the way round when he feels like it
  c.translate(hd[0],hd[1]);const tw=K.dead?0:(()=>{const u=(T*0.11)%1;return u<0.06?rkSm(u/0.06):0;})(),flip=tw?rkCos(tw*TAU):1;c.rotate(ang*0.8+rkSin(T*2.1+1)*0.05+dn*0.5+0.1*jig*rkSin(T*13)+(K.ant?0.12*K.ant*K.side:0));
  c.save();c.scale(Math.abs(flip)<0.12?0.12*Math.sign(flip||1):flip,1);const back=flip<0;
  rkP(c,back?'hdB':'hd',-15,-25,15,14,b=>{const hr='#5a2414';kH(b,()=>{msBall(b,11.6,-1,2.2,3.2,wd,0.2,1.1);});
    kS(b,kM([[0,-13.6],[8,-12.8],[11.6,-5],[10.4,4],[7.6,8.6],[0,9.4]]),wd,1.7,{noise:0.12,inner:()=>{for(let k=-5;k<=5;k++)kL(b,[[k*2.4,-14],[k*2.2+0.6*rkSin(k),0],[k*1.7,10]],0.4,msRgba(wk,0.42));if(!back)for(const s of [-1,1])kC(b,s*7.2,2.2,2.6,'rgba(232,40,58,0.6)');if(back){kL(b,[[-4,-6],[4,-6],[4,4],[-4,4],[-4,-6]],0.8,'#5a3a20');for(const [x,y] of [[-3,-5],[3,-5],[-3,3],[3,3]])kC(b,x,y,0.5,'#c8d0e0');}}});
    // hair painted on, a hat nailed on
    kS(b,[[-11.6,-4],[-12,-10],[-6,-14.6],[6,-14.6],[12,-10],[11.6,-4],[9.6,-7],[4,-9.6],[-2,-7.6],[-8,-9.4]],hr,1.1);kS(b,[[-13.4,-11.4],[13.4,-11.4],[12.4,-9.2],[-12.4,-9.2]],'#1a1428',1.3);kIn(b,0,-11.4,0.04,()=>{kS(b,[[-7.6,0,1],[-8.6,-11],[8.6,-11.4],[7.6,0,1]],'#1a1428',1.4,{gloss:1});b.save();b.beginPath();b.rect(-8,-4,16,3.4);b.clip();kS(b,[[-7.9,0,1],[-8.6,-11],[8.6,-11],[7.9,0,1]],rd,0.2,{flat:1});b.restore();kCard(b,5.6,-4.6,2.6,0.3,'h','#d8283a');kC(b,-5,-1.6,0.7,'#c8d0e0');});});
  if(!back){const mo=Math.max(K.mo,K.rec*0.8,jig*Math.max(0,rkSin(T*13)));
    // the slot jaw: it drops straight down, on two pins
    c.save();c.beginPath();c.rect(-5.4,1.6,10.8,8+mo*8);c.clip();c.fillStyle='#2a0610';c.fillRect(-5.2,2,10.4,8+mo*7);c.restore();
    rkAt(c,0,mo*6.4,0,()=>rkP(c,'jaw',-6,0,6,12,b=>{kS(b,[[-4.9,3,1],[4.9,3,1],[4.8,8.6],[2.8,10.6],[-2.8,10.6],[-4.8,8.6]],msL(wd,0.05),1.1,{noise:0.1,inner:()=>kC(b,0,8.8,1.5,'rgba(138,90,52,0.35)',0.8)});for(let k=-3;k<=3;k++)msTooth(b,k*1.28,3.6,Math.PI,1.24,2.5,{square:1,dirty:k===2,lw:0.4});kS(b,[[-4.9,3.4],[0,4.4],[4.9,3.4],[4.6,5],[0,6],[-4.6,5]],'#c81e3a',0.8);}));
    rkP(c,'mU',-7,-2,7,6,b=>{for(let k=-3;k<=3;k++)msTooth(b,k*1.28,1.6,0,1.24,k===-1?1.4:2.4,{square:1,dirty:k===1,lw:0.4});kS(b,[[-5.6,0.8],[0,-0.6],[5.6,0.8],[4.8,2.4],[0,1.6],[-4.8,2.4]],'#c81e3a',0.9);kS(b,[[-6.6,-0.2],[-3,-1.8],[0,-0.6],[3,-1.8],[6.6,-0.2],[3,0.2],[0,0.8],[-3,0.2]],'#2a1018',0.7);});
    for(const s of [-1,1])kL(c,[[s*5.2,1.6],[s*5.3,8.6]],0.7,'#5a3a20');
    rkEye(c,-4.7,-4.4,3.9,K,{w:'#fffaf0',i:'#3a9af0',lid:wd,op:0.92,ang:0.24,ir:0.5,nov:1});rkEye(c,4.7,-4.4,rg?4.4:3.9,K,{w:'#fffaf0',i:rg?'#ff3a2a':'#3a9af0',lid:wd,op:0.92,ang:0.24,ir:rg?0.34:0.5,nov:1});
    rkP(c,'face',-10,-11,10,3,b=>{for(const s of [-1,1])kS(b,[[s*1.8,-8.4],[s*5,-10.4],[s*8.4,-8.2],[s*5,-9]],'#2a1018',0.7);msBall(b,0,-1.6,1.9,1.7,'#e84a4a',0,0.9);kC(b,-0.6,-2.1,0.5,'#fff');b.lineWidth=1.8;b.strokeStyle=MS_INK;b.beginPath();b.arc(4.7,-4.4,4.8,0,TAU);b.stroke();b.lineWidth=0.9;b.strokeStyle=MS_GOLD;b.stroke();});c.strokeStyle='#ffc83a';c.lineWidth=0.5;c.beginPath();c.moveTo(9,-2.4);c.quadraticCurveTo(12.6+rkSin(T*2),5,9.4,11);c.stroke();
    if(rg)rkP(c,'crk'+rg,-12,-13,12,10,b=>{[[[9.6,-9],[7,-7.6],[8.6,-5]],[[-10.4,-2],[-7.6,0],[-9,3],[-7,5.6]],[[-2,-12],[-0.4,-9],[-2,-6.4],[-0.6,-4]]].slice(0,rg).forEach(L=>rkCrack(b,L,'#ffb04a'));});}
  c.restore();c.restore();
  // whoever was holding him lets the cross go. it lands where it always lands
  }};
/* =============== 12. the widow: seven husbands, eight legs, one very long scarf =============== */
MS_RULER.widow={foot:24,land:0.62,own:0,draw(c,K){const {T,A}=K,bk='#3a2050',ab='#4a1e5a',rd='#ff2a5a',lc='#e8dcf4',die=K.die,E=K.e;
  // the way in: down her own thread, turning slowly, looking for a seat
  let ty=0,tr=0;if(K.born<1){const u=K.born;ty=-(1-rkSm(rkU(u,0,0.6)))*130;tr=(1-rkOut(rkU(u,0.1,0.8)))*TAU*1.5;}
  let yp=0;if(K.pow>=0){const u=K.pow;yp=-10*rkSm(rkU(u,0,0.25))*(1-rkSm(rkU(u,0.8,1)));}
  const curl=die>=0?rkSm(rkU(die,0.25,0.6)):0,flip=die>=0?rkSm(rkU(die,0.05,0.35)):0;
  if(K.born<1||K.pow>=0){c.lineWidth=1.5;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(0,-120);c.lineTo(0,ty+yp-12);c.stroke();c.lineWidth=0.75;c.strokeStyle='#f4f0ff';c.stroke();}
  c.save();if(flip){const u=rkSm(rkU(die,0.4,0.6));c.translate(0,24);c.rotate(-0.1*u);c.scale(1+0.06*u,1-0.16*u);c.translate(0,-24);}c.translate(0,ty+yp-flip*21-rkSin(flip*Math.PI)*14);if(tr>0.01){const q=rkCos(tr);c.scale(Math.abs(q)<0.14?0.14*Math.sign(q||1):q,1);}if(flip){c.translate(0,2);c.rotate(Math.PI*flip);c.translate(0,-2);}
  const kn=K.dead?0:T*5.4;
  // legs in two rows. the front pair never stops knitting
  const leg=(s,i)=>{const on=K.side===s||K.bar||K.roar>0,a=[-0.62,-0.2,0.24,0.7][i],step=K.dead||tr?0:rkSin(T*3.2+i*1.7+(s>0?0.8:0))*1.6;
    let fx=[24,34,33,24][i],fy=[-27,-6,15,24][i]+(i>1?-Math.max(0,step)*1.4:step),kx=[22,30,29,21][i],ky=[-22,-24,-11,2][i];
    if(i===0){fx=6.4+rkSin(kn+(s>0?0:Math.PI))*1.7;fy=10.6+rkCos(kn+(s>0?0:Math.PI))*1.3;kx=22;ky=-5;if(on){const u=K.ant,q=K.atk>=0?rkHit(K.atk):0;fx=rkL(fx,24,u);fy=rkL(fy,-30,u);kx=rkL(kx,25,u);ky=rkL(ky,-14,u);fx=rkL(fx,15,q);fy=rkL(fy,24,q);if(K.roar>0){fx=rkL(fx,30,K.roar);fy=rkL(fy,-32,K.roar);ky=rkL(ky,-16,K.roar);}}}
    else if(K.roar>0){fy-=6*K.roar;fx+=3*K.roar;}
    if(yp&&i){fx-=-yp*0.5;fy+=-yp*0.2;}if(curl){// two pairs fold in over her, one droops, one lets go and lies on the floor
      const q=s>0?1:0;fx=rkL(fx,[[2,7,33,34],[5,10,30,38]][q][i],curl);fy=rkL(fy,[[22,29,3,-33],[27,20,-7,-35]][q][i]+rkSin(T*30+i)*0.5*(1-curl),curl);kx=rkL(kx,[[13,22,27,26],[16,23,29,27]][q][i],curl);ky=rkL(ky,[[29,22,15,1],[30,19,12,-3]][q][i],curl);}
    c.save();c.scale(s,1);const P=[[8,-2+i*2.4],[14,(-2+i*2.4+ky)/2-2],[kx,ky],[(kx+fx)/2+1.6,(ky+fy)/2],[fx,fy]];
    rkTap(c,rkQ([7,-3+i*2.6],[(7+kx)/2,ky*0.8-3],[kx,ky],6),4.6,3.3,bk,{lw:1.1});rkTap(c,rkQ([kx,ky],[(kx+fx)/2+2.4*(i?1:0.4),(ky+fy)/2-1],[fx,fy],7),3.4,0.9,bk,{lw:1.05,inner:p=>{for(const k of [2,4])kL(c,[[p[k][0]-2,p[k][1]],[p[k][0]+2,p[k][1]+0.6]],1.1,rd);}});
    for(let h=0;h<4;h++){const u=h/4,x=rkL(kx,fx,u),y=rkL(ky,fy,u);kL(c,[[x,y],[x+1.9,y-1.5]],0.35,MS_INK);}
    msBall(c,kx,ky,2.1,1.9,bk,0,0.9);if(i>0&&!curl){kS(c,[[fx-1.3,fy-2],[fx+1.1,fy-2.2],[fx+1.8,fy+0.7,1],[fx-0.4,fy+0.9,1]],rd,0.75);}
    if(i===0&&!K.dead)rkAt(c,fx,fy,s>0?0.7:0.7,()=>{kL(c,[[0,4],[0,-9]],1.7,MS_INK);kL(c,[[0,4],[0,-9]],0.9,'#ffd84a');msBall(c,0,-9.4,1.2,1.2,rd,0,0.7);});
    c.restore();};
  for(const i of [1,2])for(const s of [-1,1])leg(s,i);
  // the abdomen: she keeps their faces on it
  const br=1+0.025*rkSin(T*1.8)+0.06*K.ant+(K.pow>=0?0.08*rkSin(K.pow*Math.PI)*(1+0.3*rkSin(T*24)):0);c.save();c.translate(0,-15);c.scale(br,br);c.translate(0,15);
  rkP(c,'abd'+Math.ceil(K.rage*3),-23,-44,23,-1,b=>{for(let k=0;k<26;k++){const a=-Math.PI+k/25*Math.PI,l=2+1.6*msSrand(k);kL(b,[[17*rkCos(a),-22+18*rkSin(a)],[(17+l)*rkCos(a+0.06),-22+(18+l)*rkSin(a+0.06)]],0.5,MS_INK);}
    kS(b,kM([[0,-41],[11,-39.6],[18.4,-30],[18,-17],[9,-6],[0,-4]]),ab,1.8,{hd:0.1,inner:()=>{for(let k=0;k<60;k++){const x=(msSrand(k*3)*2-1)*17,y=-39+msSrand(k*5)*33;kL(b,[[x,y],[x+x*0.05,y+2]],0.35,'rgba(20,4,30,0.5)');}
      // the hourglass is a mouth that never closed
      kS(b,kM([[0,-34.4],[3.6,-38.2],[4.6,-37.2],[1.5,-32.6],[4.6,-27.4],[3.6,-26.2],[0,-30.4]]),rd,0.9,{gloss:1});kH(b,()=>{kC(b,11,-28,2.6,'rgba(255,42,90,0.28)',3.2,0.3);kC(b,10.2,-28.6,0.7,MS_INK,1);kC(b,12.2,-28.2,0.7,MS_INK,1);kL(b,[[9.8,-26],[11,-26.8],[12.4,-25.6]],0.5,MS_INK);kC(b,8.6,-15.4,1.9,'rgba(255,42,90,0.28)',2.4,-0.2);kC(b,8,-16,0.5,MS_INK,0.8);kC(b,9.4,-15.8,0.5,MS_INK,0.8);kL(b,[[7.8,-14],[8.6,-14.6],[9.6,-13.8]],0.4,MS_INK);});}});
    kC(b,-7.4,-36,3.4,'rgba(255,255,255,0.55)',1.4,-0.5);kC(b,-12,-31.6,0.9,'rgba(255,255,255,0.55)',1.6,0.4);
    const n=Math.ceil(K.rage*3);[[[13,-36],[10,-33],[12,-31],[9,-28]],[[-15,-24],[-11,-22],[-12.6,-19],[-9,-16]],[[2,-39.6],[0,-36.6],[2.6,-34.4]]].slice(0,n).forEach(L=>rkCrack(b,L,'#ff8ab0'));});c.restore();
  for(const i of [3])for(const s of [-1,1])leg(s,i);
  // the bodice, the pearls that are not pearls
  rkP(c,'bod',-13,-10,13,19,b=>{kS(b,kM([[0,-7],[7,-6.6],[10.4,-1],[8.4,6],[4.4,12],[0,14.4]]),bk,1.6,{inner:()=>{for(let k=-3;k<=3;k++)kL(b,[[k*3.2,-7],[k*2,14]],0.4,'rgba(200,170,230,0.35)');}});
    kH(b,()=>{for(let k=0;k<4;k++)kC(b,1.7,1.4+k*2.8,0.45,'#ffd84a');});for(let k=0;k<4;k++)kL(b,[[[-1.7,1.4+k*2.8],[1.7,4.2+k*2.8]],[[1.7,1.4+k*2.8],[-1.7,4.2+k*2.8]]],0.4,lc);
    const L=[];for(let k=0;k<=12;k++){const a=k/12*Math.PI;L.push([-9.6*rkCos(a),-4.6+5.6*rkSin(a)]);}L.forEach((p,k)=>{const sk=k%4===2;msBall(b,p[0],p[1],sk?1.7:1.15,sk?1.6:1.15,sk?'#efe4c8':'#fff6ff',0,0.65);if(sk){kC(b,p[0]-0.6,p[1]-0.1,0.4,MS_INK);kC(b,p[0]+0.6,p[1]-0.1,0.4,MS_INK);}});});
  // what she is knitting: small, for somebody with eight arms
  if(!K.dead&&tr<0.3){const l=5+3*rkSin(T*0.23);rkAt(c,0,12+rkSin(kn*2)*0.3,rkSin(T*1.7)*0.09,()=>{rkP(c,'knit',-6,-3,6,16,b=>{kS(b,[[-4.6,-1.6,1],[4.6,-1.6,1],[4.2,11],[5,13.6,1],[2,12.4,1],[0,14.4,1],[-2,12.4,1],[-5,13.6,1],[-4.2,11]],rd,1.1,{inner:()=>{for(let r=0;r<8;r++)for(let k=-3;k<=3;k++)kL(b,[[k*1.4-0.6,-0.6+r*1.8],[k*1.4,0.2+r*1.8],[k*1.4+0.6,-0.6+r*1.8]],0.45,r%4===1?'#fff0f6':'#a01238');}});});});}
  // the head: a hat, a veil, and more eyes than condolences
  c.save();c.translate(K.lx*0.7,-5.4+rkSin(T*1.8+0.6)*0.5+(K.atk>=0?rkHit(K.atk)*2.4:0));c.rotate(rkSin(T*0.9)*0.05+A.rot*0.3+(K.pow>=0?0.12*rkSin(T*9):0));c.scale(1.36,1.36);
  rkP(c,'head',-14,-12,14,10,b=>{kS(b,kM([[0,-9],[7.4,-8.4],[11,-2.4],[9.6,3.4],[5,7],[0,7.6]]),msL(bk,0.1),1.7,{hd:0.09});for(let k=0;k<12;k++)kL(b,[[-10+k*1.8,-7.6+Math.abs(k-5.5)*0.5],[-10.6+k*1.9,-9.8+Math.abs(k-5.5)*0.5]],0.4,MS_INK);});
  const mo=Math.max(K.mo,K.rec*0.7);
  // two fangs in lipstick
  c.save();kP(c,[[-4.6,2.4],[0,3.4],[4.6,2.4],[3.6,4.4+mo*4.4],[0,5.2+mo*5.4],[-3.6,4.4+mo*4.4]]);c.fillStyle='#4a0620';c.fill();c.lineWidth=1.4;c.strokeStyle=MS_INK;c.stroke();c.restore();
  for(const s of [-1,1])rkAt(c,s*2.6,3.4,-s*(0.1+mo*0.45),()=>rkP(c,'fang',-3,-3,3,9,b=>{kS(b,[[-1.9,-1.6],[1.9,-1.6],[2,1.6],[0.6,4.4],[-1.2,2.4]],rd,0.9);kS(b,[[-1,2],[1.3,1.6],[0.2,7.6,1]],'#fff6e0',0.7);}),s,1);
  if(!K.dead&&!tr)kDrip(c,-2.2,9.6+mo*1.4,0.8+1.8*((T*0.6)%1),0.42,'#b8ff5a');
  for(const s of [-1,1]){const x=s*4.4,y=-2.4,r=s<0?3.7:3.4;for(const [a,l] of [[0.3,2],[0.75,2.6],[1.2,2.4]])kL(c,[[x+s*rkSin(a)*r,y-rkCos(a)*r],[x+s*rkSin(a+0.2)*(r+l),y-rkCos(a+0.2)*(r+l)]],0.75,MS_INK);rkEye(c,x,y,r,K,{w:'#fff0f4',i:rd,lid:'#7a4a9a',op:0.7,ang:0.26,side:s});}
  for(const [x,y,r] of [[-8.6,-4,1.7],[8.8,-4.2,1.6],[-2.2,-6.6,1.4],[2.4,-6.8,1.3]]){const bl=((T*0.3+x*0.13)%1+1)%1<0.06||K.dead;msBall(c,x,y,r,bl?r*0.25:r,bl?'#7a4a9a':'#ff5a7a',0,0.8);if(!bl){kC(c,x+K.lx*0.5,y+K.ly*0.4,r*0.45,MS_INK);kC(c,x-r*0.35,y-r*0.4,r*0.25,'#fff');}}
  kC(c,7.2,3,0.55,MS_INK);
  if(flip<0.4)rkP(c,'hat',-16,-20,16,6,wdHat);
  c.restore();
  for(const s of [-1,1])leg(s,0);
  c.restore();
  if(flip>=0.4){// it rolls away and stands there as if nothing had happened
    const u=rkU(die,0.17,0.5),b2=die>0.5?Math.abs(Math.sin((die-0.5)*26))*Math.exp(-(die-0.5)*14)*5:0;rkAt(c,rkL(2,33,u),rkL(-14,21.4,u*u)-Math.sin(u*Math.PI)*16-b2,rkL(Math.PI,TAU+0.16,u),()=>{c.translate(0,6);rkP(c,'hat',-16,-20,16,6,wdHat);},0.98);
    // the needles, stuck in the web, and what is left of the wool
    const v=rkBack(rkU(die,0.42,0.6));if(v>0)rkAt(c,-30,21,0,()=>rkP(c,'wool',-9,-15,12,6,b=>{for(const a of [-0.5,0.42])kIn(b,0,-1,a,()=>{kL(b,[[0,2],[0,-10]],1.8,MS_INK);kL(b,[[0,2],[0,-10]],0.9,'#ffd84a');msBall(b,0,-10.6,1.3,1.3,rd,0,0.8);});msBall(b,0,0,4.8,4.5,rd,0,1.3);b.save();b.beginPath();b.arc(0,0,4.4,0,TAU);b.clip();for(let k=-3;k<=3;k++){kL(b,[[-5,k*1.7-1.6],[0,k*1.7+0.6],[5,k*1.7-1]],0.5,k%2?'#a01238':'#ff8aa8');}b.restore();kL(b,[[3,3.6],[6.4,4.6],[8,3],[10.6,4.2]],1.7,MS_INK);kL(b,[[3,3.6],[6.4,4.6],[8,3],[10.6,4.2]],0.8,rd);}),v);}}};
const wdHat=b=>{const rd='#ff2a5a';b.save();b.globalAlpha=0.55;b.strokeStyle='#1a0a22';b.lineWidth=0.45;b.beginPath();for(let k=-5;k<=5;k++){b.moveTo(k*2.2,-8);b.lineTo(k*2.7+1.4,1.6);b.moveTo(k*2.2,-8);b.lineTo(k*2.7-1.4,1.6);}b.stroke();b.restore();for(let k=-5;k<=5;k++)kC(b,k*2.7,1.8,0.5,'rgba(26,10,34,0.75)');
    kS(b,[[-13.4,-6.6],[-6,-9.6],[6,-10],[13.4,-8],[12.4,-6],[4,-7],[-6,-6.6],[-12,-4.6]],'#241232',1.3);kS(b,[[-6.6,-8.6,1],[-6,-14.6],[1,-16.4],[7,-14.4],[6.6,-9,1]],'#241232',1.3,{gloss:1});kS(b,[[-6.7,-8.6,1],[-6.5,-10.8,1],[6.6,-11.2,1],[6.7,-9,1]],rd,0.8);
    // a rose, and a small hand asking for help
    msBall(b,-6.2,-11,2.5,2.4,rd,0,0.9);kL(b,[[-7.4,-11],[-6,-12],[-5.2,-10.8],[-6.4,-10]],0.5,'#7a0a30');kIn(b,4.6,-15,0.3,()=>{kT(b,[[0,1.6],[0,-1.4]],1.3,'#f0b890');for(const x of [-1,0,1])kT(b,[[x*0.4,-1.4],[x,-3.4]],0.6,'#f0b890');});kS(b,[[9,-8.6],[13.4,-14.6],[15.4,-13.4,1],[11,-7.8]],'#6a4a9a',0.8);};

/* =============== 13. the bank that always wins: put something in, see what comes out =============== */
// a slope of loose coins: every one lies its own way, the rows in front cover the rows behind
const pgHeap=(b,R)=>{let k=0;for(const [y,w,n] of R){b.fillStyle='#7a3f10';b.beginPath();b.ellipse(0,y+1.6,w+0.6,2.6,0,0,TAU);b.fill();const O=[];for(let i=0;i<n;i++)O.push(i);O.sort((p,q)=>msSrand(p*7+y)-msSrand(q*7+y));for(const i of O){k++;const s=k*3.7+y*11,x=(n>1?i/(n-1)*2-1:0)*w+(msSrand(s)-0.5)*2,Y=y+(msSrand(s+1)-0.5)*1.8+Math.abs(x/w)*1.2,t=0.42+0.5*msSrand(s+2),r=2.35+0.35*msSrand(s+4);kIn(b,x,Y,(msSrand(s+3)-0.5)*0.9,()=>{b.fillStyle=MS_INK;b.beginPath();b.ellipse(0,0.45,r+0.62,r*t+0.95,0,0,TAU);b.fill();b.fillStyle='#b06a14';b.beginPath();b.ellipse(0,0.8,r,r*t,0,0,TAU);b.fill();b.fillStyle='#ffcb3a';b.beginPath();b.ellipse(0,0,r,r*t,0,0,TAU);b.fill();b.lineWidth=0.42;b.strokeStyle='#d8901e';b.beginPath();b.ellipse(0,0,r*0.66,r*t*0.66,0,0,TAU);b.stroke();b.strokeStyle='#fff3b8';b.lineWidth=0.5;b.beginPath();b.ellipse(0,0,r*0.84,r*t*0.84,0,3.3,4.9);b.stroke();});}}};
MS_RULER.piggy={foot:22,land:0.5,draw(c,K){const {T,A}=K,pk='#ff9ab4',pd='#c84a7a',gd='#ffc83a',die=K.die,rg=Math.ceil(K.rage*3-0.01);
  let jy=0,sq=1,jr=0;if(K.born<1){const u=K.born;if(u<0.5){const v=u/0.5;jy=-(1-v*v)*140;sq=1.1;jr=(1-v)*0.5;}else{const v=(u-0.5)/0.5;sq=1-0.3*Math.exp(-v*7)*rkCos(v*20);jr=rkSin(v*26)*0.12*Math.exp(-v*4);}}
  const pw=K.pow;if(pw>=0){if(pw<0.5){jr=rkSin(T*46)*0.16*rkSm(rkU(pw,0,0.15));jy=-Math.abs(rkSin(pw*32))*7;}else{const v=(pw-0.5)/0.5;sq=1-0.26*Math.exp(-v*8);}}
  const brk=die>=0?rkU(die,0.34,0.36):0,shr=die>=0?rkU(die,0.36,0.95):0;if(die>=0&&die<0.34)jr=rkSin(die*170)*0.07*(1+die*3);
  c.save();c.translate(0,22);c.rotate(jr);c.translate(0,jy);c.scale(2-sq,sq);c.translate(0,-22);
  if(brk<1){
  // trotters
  for(const s of [-1,1]){const lf=K.dead||pw>=0?0:A.lift(s);rkAt(c,s*11,17.4-lf,-s*lf*0.05,()=>rkP(c,'foot',-7,-7,7,6,b=>{kS(b,[[-4.6,-6],[4.6,-6],[5,1],[4.2,4.4],[-4.2,4.4],[-5,1]],pk,1.3,{gloss:1});kS(b,[[-4.6,1.4,1],[4.7,1.4,1],[4.2,4.6],[0.4,4.4],[0,2.6,1],[-0.4,4.4],[-4.2,4.6]],'#8a2a4a',0.9);}),s,1);}
  // the tail is a spring that lost its watch
  c.lineWidth=2.6;c.strokeStyle=MS_INK;const tl=()=>{c.beginPath();for(let k=0;k<=26;k++){const u=k/26;c.lineTo(24+u*8+rkCos(u*17)*2.2,-2-u*5+rkSin(u*17)*2.2+rkSin(T*5+u*4)*u*1.6);}};tl();c.stroke();c.lineWidth=1.3;c.strokeStyle=pk;tl();c.stroke();
  // arms: short, and one of them always has a cigar
  const arm=s=>{const on=K.side===s||K.bar||K.roar>0,up=on?K.ant:0.15*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0;let hx=s>0?26:27,hy=s>0?-1+rkSin(T*1.3)*1.4:8+(K.dead?0:A.armD*s*2.4);hx=rkL(hx,25,up);hy=rkL(hy,-20,up);hx=rkL(hx,19,hit);hy=rkL(hy,17,hit);if(K.roar>0){hx=rkL(hx,31,K.roar);hy=rkL(hy,-15,K.roar);}if(pw>=0&&pw<0.5){hx=25;hy=-14+rkSin(T*40+s)*2;}hy-=K.rec*6;
    c.save();c.scale(s,1);rkTap(c,rkQ([16,-1],[26,2],[hx,hy],8),8.6,5.6,pk,{lw:1.2});rkAt(c,hx,hy,-0.3-0.7*up+0.9*hit,()=>{if(s>0)rkP(c,'cig',-3,-15,8,4,b=>{kIn(b,3,-3,0.5,()=>{kR(b,-1.3,-9,2.6,10,0.8,'#8a5a34',0.9);b.fillStyle='#d8283a';b.fillRect(-1.2,-3,2.4,1.5);kC(b,0,-9.2,1.2,'#d8d0dc',0.9);});});rkP(c,'hoof',-6,-6,6,6,b=>{msBall(b,0,0,3.9,3.7,pk,0,1.2);kS(b,[[-3.7,-0.4],[-3.4,-3.4],[-0.4,-4.4],[0,-1.8,1],[0.4,-4.4],[3.4,-3.4],[3.7,-0.4],[0,-1]],'#8a2a4a',1);for(const y of [2])kC(b,0,y,1.3,'rgba(255,255,255,0.4)',0.5);});if(s>0&&!K.dead){const x=7.4,y=-12;rkGlow(c,x,y,3.4+rkSin(T*3),'#ff7a2a',0.8);kSteam(c,x,y-1,T,0.2,0.8);}});c.restore();};
  arm(-1);arm(1);
  // the belly of the bank
  rkP(c,'body'+rg,-28,-25,28,22,b=>{kS(b,kM([[0,-19.6],[13,-19],[22.4,-11],[24.6,1],[20.6,12.4],[11,18.6],[0,19.6]]),pk,1.9,{hd:0.12,sd:0.12,inner:()=>{const g=b.createRadialGradient(-9,-12,1,-6,-6,28);g.addColorStop(0,'rgba(255,255,255,0.65)');g.addColorStop(0.3,'rgba(255,255,255,0.12)');g.addColorStop(1,'rgba(160,20,90,0.35)');b.fillStyle=g;b.fillRect(-28,-24,56,48);
      // flowers, painted by a child who was told to
      for(const [x,y,s] of [[-17,2,1],[17.6,4,0.9],[-12,12.6,0.8],[13,-14.6,0.7],[4,16,0.7]]){for(let k=0;k<5;k++){const a=k/5*TAU+x;kC(b,x+rkCos(a)*2*s,y+rkSin(a)*2*s,1.35*s,'rgba(255,255,255,0.85)');}kC(b,x,y,1.1*s,gd);}
      for(const s of [-1,1])kC(b,s*14.6,-1.4,3.4,'rgba(232,40,100,0.35)',2.2);}});
    kC(b,-13.6,-13.4,4.4,'rgba(255,255,255,0.85)',1.7,-0.7);kC(b,-19,-6.6,1,'rgba(255,255,255,0.8)',2.2,0.35);
    // glued once already
    kPlaster(b,15.4,11.4,-0.5,1.05);kPlaster(b,14.8,11.8,0.9,0.9);
    const C=[[[-23,-6],[-17,-4],[-19,1],[-12.6,3.6]],[[20,-13],[15,-10],[17.4,-6],[12,-4.6]],[[-6,19],[-4,14],[-7.6,11.6],[-4.6,8.6]]];C.slice(0,rg).forEach(L=>rkCrack(b,L,gd));});
  // ears, and the hammer somebody was brave with
  for(const s of [-1,1])rkAt(c,s*13,-17,s*(0.1+rkSin(T*2.2+s)*0.06+A.hair*0.2-0.25*K.ant),()=>rkP(c,'ear',-5,-11,8,4,b=>{kS(b,[[-3.6,2],[-3,-5],[1.6,-9.4,1],[5.6,-4],[4.6,2]],pk,1.4);kS(b,[[-1.4,1],[-0.8,-3.6],[1.8,-6.4,1],[3.6,-3],[3,1]],pd,0.6);}),s,1);
  rkP(c,'ham',2,-40,26,-12,b=>{kIn(b,11,-18.4,0.5,()=>{kT(b,[[0,1],[0,-15]],1.9,'#a8743a');kR(b,-5.4,-3.2,10.8,5.6,1.1,'#8a94ac',1.3,{gloss:1});kL(b,[[-5,-0.4],[5,-0.4]],0.5,'rgba(255,255,255,0.6)');});});
  // the slot on top: tonight's takings, still trying to get out
  const jm=pw>=0&&pw<0.5?rkSin(T*50):0;rkP(c,'slot',-9,-24,9,-15,b=>{kS(b,[[-7,-19.4],[7,-19.6],[6.6,-17.6],[-6.6,-17.4]],MS_INK,0.6,{flat:1});});
  for(const [x,a,n] of [[-3.8,-0.2,0],[1.6,0.14,1]])rkAt(c,x,-18.6,a+rkSin(T*3+x)*0.05+jm*0.2,()=>rkP(c,'note'+n,-4,-10,4,1,b=>{kS(b,[[-3,0.4,1],[-3.2,-6],[-2.4,-8.6,1],[2.8,-8,1],[3.2,-4],[3,0.4,1]],'#8ad87a',0.9,{inner:()=>{b.lineWidth=0.45;b.strokeStyle='#2a7a3a';b.strokeRect(-2.2,-7,4.4,6.6);kC(b,0,-4,1.4,'#c8f0b0');kC(b,0,-4.4,0.55,'#2a7a3a');}});}));
  // a top hat, much too small, held on by confidence
  rkAt(c,-9,-19.4,-0.24+rkSin(T*1.6)*0.04+A.crownTilt*0.5,()=>rkP(c,'hat',-9,-14,9,3,b=>{kS(b,[[-7.4,-0.6],[0,-1.4],[7.4,-0.6],[7,1.4],[0,1.8],[-7,1.4]],'#241a38',1.2);kS(b,[[-4.6,-0.6,1],[-5.2,-10.4],[5.2,-10.8],[4.6,-0.6,1]],'#241a38',1.3,{gloss:1});kS(b,[[-4.7,-0.8,1],[-4.8,-3.6,1],[4.8,-3.7,1],[4.7,-0.8,1]],gd,0.7);}));
  // the face: business
  const mo=Math.max(K.mo,K.rec*0.8,pw>=0.5?0.9*(1-rkU(pw,0.8,1)):0);
  {const w=9.6,y=6.4,h=2.4+mo*7,M=[[-w,y-1.8],[0,y+0.2],[w,y-1.8],[w*0.8,y+h*0.75],[0,y+h],[-w*0.8,y+h*0.75]];c.save();kP(c,M);c.fillStyle='#4a0a28';c.fill();c.lineWidth=1.8;c.strokeStyle=MS_INK;c.stroke();c.clip();
    if(mo>0.25)kC(c,0,y+h,6,'#ff5a7a',2+mo);rkP(c,'tU',-11,3,11,12,b=>{for(let k=-4;k<=4;k++){const g=k===-2||k===3;msTooth(b,k*2.05,5.4-Math.abs(k)*0.3,0,2,3.1,{square:1,lw:0.5});if(g){b.save();b.globalCompositeOperation='source-atop';b.fillStyle='rgba(255,186,20,0.8)';b.fillRect(k*2.05-1,3.4,2,6);b.restore();}}});rkAt(c,0,y+h-0.4,0,()=>rkP(c,'tL',-11,-5,11,3,b=>{for(let k=-3;k<=3;k++)msTooth(b,k*2.1,0.4-Math.abs(k)*0.5,Math.PI,2,k===1?1.6:2.6,{square:1,dirty:k===-1,lw:0.5});}));c.restore();}
  rkAt(c,0,0.6-0.5*mo,0,()=>rkP(c,'snout',-9,-7,9,7,b=>{msShape(b,()=>{b.beginPath();b.ellipse(0,0,7.4,5.2,0,0,TAU);},msL(pk,0.12),[-8,-6,8,6],{lw:1.5});for(const s of [-1,1]){kC(b,s*2.7,0.2,1.35,MS_INK,2);kC(b,s*2.7-0.3,-0.8,0.4,'rgba(255,255,255,0.4)');}kC(b,-3,-3.4,2,'rgba(255,255,255,0.75)',0.7,-0.2);kL(b,[[4.8,1.4],[6.6,4.4],[4.4,5.4],[3.2,3.8]],1.6,MS_INK);kL(b,[[4.8,1.4],[6.6,4.4],[4.4,5.4],[3.2,3.8]],0.9,gd);}));
  rkEye(c,-6.6,-7.4,4.2,K,{w:'#fff6ea',i:rg?'#ffb01a':'#3aa86a',lid:'#e8789a',op:0.7,ang:0.3});rkEye(c,6.8,-7.6,3.9,K,{w:'#fff6ea',i:rg?'#ffb01a':'#3aa86a',lid:'#e8789a',op:0.8,ang:0.3});
  c.lineWidth=1.9;c.strokeStyle=MS_INK;c.beginPath();c.arc(6.8,-7.6,4.9,0,TAU);c.stroke();c.lineWidth=1;c.strokeStyle=gd;c.stroke();c.lineWidth=0.5;c.beginPath();c.moveTo(11.4,-6);c.quadraticCurveTo(17+rkSin(T*2),1,18,8);c.stroke();
  // it leaks
  for(let i=0;i<rg;i++){const u=(T*0.8+i*0.37)%1,[x,y,d]=[[-13,3.6,-1],[12.4,-5,1],[-4.8,9,-0.4]][i];c.globalAlpha=1-u*u;rkAt(c,x+d*u*9,y+u*u*24-u*5,T*8+i,()=>rkP(c,'coin',-3,-3,3,3,b=>{msBall(b,0,0,2,2,gd,0,0.8);kC(b,0,0,0.9,'#c8841a');}),Math.abs(rkCos(T*7+i))*0.8+0.2,1);c.globalAlpha=1;}
  }else{
    // a heap of china, a fountain of gold, and the one who was living in there
    const P=[[-20,14,-0.4,0],[17,15,0.6,1],[-8,17,0.2,2],[8,18,-0.8,1],[24,18,0.3,2],[-27,18.6,0.9,1]];for(const [x,y,a,n] of P){const u=rkOut(rkU(shr,0,0.4)),h=rkSin(u*Math.PI)*22;rkAt(c,x*u,y-h,a+(1-u)*5*(x>0?1:-1),()=>rkP(c,'sh'+n,-9,-8,9,7,b=>{kS(b,[[[-7,3,1],[-4,-5,1],[3,-6.4],[7.4,0,1],[2,4.4,1],[-1,2,1]],[[-6,4,1],[-7,-3],[0,-6],[6,-3,1],[3,0,1],[5,4.6,1]],[[-7,3,1],[-2,-6,1],[6,-3],[7,3.6,1],[0,2,1]]][n],pk,1.4,{gloss:1});kL(b,[[-5,4],[2,3.2],[5,3.6]],0.8,'#fff2ea');}));}
    const hp=rkOut(rkU(shr,0,0.35)),heap=(n,R)=>{c.save();c.translate(0,24);c.scale(0.7+0.3*hp,Math.max(0.05,hp));c.translate(0,-24);rkP(c,n,-31,0,31,28,b=>pgHeap(b,R));c.restore();};heap('gA',[[6.4,6,5],[9,11,8],[11.6,15.6,11]]);
    for(let i=0;i<14;i++){const u=(shr*2.2+i*0.07)%1,a=-Math.PI/2+(msSrand(i*3)-0.5)*1.9,v=34+20*msSrand(i);c.globalAlpha=(1-u)*(1-rkU(shr,0.7,1));rkAt(c,rkCos(a)*v*u,10+rkSin(a)*v*u+38*u*u,0,()=>rkP(c,'coin',-3,-3,3,3,b=>{msBall(b,0,0,2,2,gd,0,0.8);kC(b,0,0,0.9,'#c8841a');}),Math.abs(rkCos(T*9+i))*0.8+0.2,1);c.globalAlpha=1;}
    const pu=rkBack(rkU(shr,0.3,0.5));if(pu>0)rkAt(c,0,15-pu*9.4,rkSin(T*10)*0.08,()=>{rkP(c,'babe',-8,-9,8,9,b=>{for(const s of [-1,1])kS(b,[[s*2.4,-4,1],[s*4.4,-8,1],[s*5.4,-3,1]],pk,0.9);msBall(b,0,1,5.6,5.6,msL(pk,0.2),0,1.2);msBall(b,0,1.8,2,1.4,pk,0,0.8);kC(b,-0.7,1.9,0.4,MS_INK);kC(b,0.7,1.9,0.4,MS_INK);for(const s of [-1,1]){kC(b,s*2.6,-0.8,0.9,MS_INK,1.2);kC(b,s*2.6-0.3,-1.3,0.35,'#fff');}kL(b,[[-1.6,4],[0,4.8],[1.6,4]],0.6,MS_INK);});});heap('gB',[[14,19.4,13],[16.6,22.8,15],[19.2,25.4,16],[21.8,27,15]]);}
  c.restore();}};

/* =============== 14. the laundry: nothing that goes in comes out in pairs =============== */
/* the mechanic. a rat that lives in the scrap: goggles, two great teeth, a boiler suit, and no idea when to stop. units: feet at 0,0, about 27 high, looks right.
   run: how far it has run, up: 0..1 both hands over its head, hit: 0..1 swings the spanner, mad: 0..1 screams */
function scRatHead(b,mad=0){const fur='#8f7f98',pk='#ffa0b4';msBall(b,2.6,-9.2,3.7,4,fur,0.2,1);kC(b,2.8,-9,2.3,pk,2.6,0.2);
  kS(b,[[-6.4,0],[-6.6,-5.6],[-2.4,-9],[3,-8],[7.6,-4.2],[11.4,-1.8],[11.2,1],[8,2.6],[3,4],[-3,4.4]],fur,1.2,{inner:()=>{kS(b,[[2,3.6],[3.600,-0.2],[8,-2.8],[13,-2],[12,3],[6,5]],'#cbb8c8',0,{flat:1});for(let k=0;k<3;k++)kC(b,6+k*1.3,-0.2+(k%2)*0.7,0.26,MS_INK);}});
  // the near ear has been in a trap
  kS(b,[[-3,-6.6],[-1.4,-11],[-3.2,-14.6],[-5.2,-13,1],[-6.6,-15.2],[-10,-12.6],[-9.6,-7.6],[-6,-5]],fur,1.1);kS(b,[[-4,-7.4],[-3,-10.8],[-5,-12.2],[-7.8,-11.6],[-8,-8.4],[-6,-6.6]],pk,0,{flat:1});
  // the grin: gum, then the two teeth growing out of it
  const o=1.8+3.4*mad;kS(b,[[0.6,1.6,1],[5,2.6],[10.2,0.8,1],[8.600,2+o],[4.4,3+o],[1.4,2.4+o*0.6]],'#4a0e26',0.9,{inner:()=>{kC(b,5,3.6+o,3,'#ff6a84',1.6);}});kL(b,[[5.4,2.5],[8,2],[10,1]],1.1,'#e8788e');kR(b,5.9,2,2.1,3.9,0.6,'#fff2cc',0.7);kR(b,8,1.6,2,3.7,0.6,'#ffe9b0',0.7);
  msBall(b,11.3,-1.5,1.7,1.4,'#ff6a8a',0,0.8);for(const [y,a] of [[-0.4,-0.3],[0.8,0],[1.8,0.25]])kL(b,[[6.6,y],[2.6,y+a*4+0.4]],0.35,'rgba(255,255,255,0.8)');
  // goggles
  kL(b,[[-6.5,-4.6],[-1,-5]],2,MS_INK);kL(b,[[-6.5,-4.6],[-1,-5]],1.1,'#7a4a2a');for(const [x,y,r] of [[6.6,-4.8,2.7],[1.4,-4.8,3.8]]){msBall(b,x,y,r,r,'#e0a040',0,1);kC(b,x,y,r*0.7,'#fffbe0');kC(b,x+(x>5?0.5:-0.4),y+(x>5?-0.3:0.5),r*(mad>0.5?0.16:0.26),MS_INK);kC(b,x-r*0.24,y-r*0.3,r*0.18,'#fff');}
  kL(b,[[-4.4,-1.4],[-2,0.8]],0.6,'#5a1236');for(const u of [0.2,0.5,0.8])kL(b,[[-4.9+u*2.4,-0.6+u*2.2],[-3.9+u*2.4,-1.6+u*2.2]],0.5,'#fff2d8');
  for(const a of [-0.5,-0.1,0.3])kL(b,[[-1,-8.6],[-1+Math.sin(a)*3.4,-8.6-Math.cos(a)*3.4]],0.8,'#5a4a64');}
function scRatHeadPic(m){return bgPic('ratH'+m,280,280,c=>{c.scale(10,10);scRatHead(c,m);});}
function scRat(c,o){const {T=0,run=0,up=0,hit=0,mad=0,air=0}=o,fur='#8f7f98',pk='#ffa8b8',bl='#3a78b8',S=Math.sin,by=air?0:Math.abs(S(run))*-0.9+S(T*3)*0.15,ln=(run?0.1:0)+air*0.1;
  c.lineCap=c.lineJoin='round';const w=S(T*4+run)*2;kT(c,[[-4,-5+by],[-9,-3],[-13,-6-w],[-17,-11+w*0.5],[-19,-10-w]],1.7,pk);
  const foot=s=>{const p=run+(s>0?0:Math.PI),x=run?Math.cos(p)*4.6:s*2.6,l=air?3:run?Math.max(0,S(p))*2.8:0;kT(c,[[s*2,-6+by],[x*0.6+0.8,-3.4-l*0.8],[x-0.4,-1.6-l]],3,bl);kR(c,x-2,-2.4-l,6.2,2.5,1.2,pk,0.9);};
  const hand=(s)=>{// shoulder, elbow, hand
    const a=[s*3.6+0.6,-15+by];let h=s>0?[7.4,-10+by+S(T*9)*0.2]:[-5.6,-9.400+by];if(s>0&&hit){const q=S(Math.min(1,hit)*Math.PI);h=[7.4-q*4,-10-q*13+by];}h=[h[0]+(s*9+1-h[0])*up,h[1]+(-29+by-h[1])*up];if(run&&!up){h[0]+=Math.cos(run+(s>0?Math.PI:0))*3;}const e=[(a[0]+h[0])/2+s*(1.6+4*up)-(s<0?1:0),(a[1]+h[1])/2+1.4*(1-up)];kT(c,[a,e,h],2.6,fur);
    if(s>0&&!up)kIn(c,h[0],h[1],0.5-S(Math.min(1,hit)*Math.PI)*1.4,()=>{kR(c,-0.9,-9,1.8,11,0.6,'#b8c4d4',0.8);kS(c,[[-2.6,-9,1],[-2.8,-12.6,1],[-1,-13.200,1],[-1,-11,1],[1,-11,1],[1,-13.200,1],[2.8,-12.6,1],[2.6,-9,1],[0,-7.6]],'#b8c4d4',0.8);});
    msBall(c,h[0],h[1],1.7,1.6,pk,0,0.8);};
  c.save();c.rotate(ln);hand(-1);if(up>0.5)hand(1);foot(-1);kS(c,[[-5.2,-5+by],[-6.6,-10+by],[-4.6,-16+by],[0,-17.8+by],[4.6,-16+by],[6.6,-10+by],[5.2,-5+by],[0,-3+by]],fur,1.2,{inner:()=>{kS(c,[[-9,-10.4+by,1],[9,-10.4+by,1],[9,0+by,1],[-9,0+by,1]],bl,0.7,{flat:1});kR(c,-2.6,-14.6+by,6.6,5.4,0.8,bl,0.7,{flat:1});kL(c,[[-2.4,-14+by],[-3.8,-18+by]],1.4,'#2a5a94');kL(c,[[3.800,-14+by],[4,-18+by]],1.4,'#2a5a94');kC(c,-1.8,-13.6+by,0.6,'#ffd23a');kC(c,3.2,-13.6+by,0.6,'#ffd23a');kR(c,-0.8,-12.6+by,3,2.4,0.4,'#d8604a',0.5,{flat:1});}});foot(1);
  c.drawImage(scRatHeadPic(mad>0.5?1:0),1-14,-20+by-14,28,28);if(!(up>0.5))hand(1);c.restore();}
MS_RULER.scrapKing={foot:23,land:0.52,draw(c,K){const pt=K.e._pt,has=p=>!pt||pt===p;const {T,A}=K,wh='#d8e0dc',rs='#c86a2a',yl='#ffb82a',mt='#8a98a8',die=K.die,rg=Math.ceil(K.rage*3-0.01),pw=K.pow;
  let jy=0,sq=1,jr=0,open=0,sp=2.2+6*K.ant+(K.bar?5:0);if(K.born<1){const u=K.born;if(u<0.52){const v=u/0.52;jy=-(1-v*v)*140;jr=(1-v)*-0.7;}else{const v=(u-0.52)/0.48;sq=1-0.2*Math.exp(-v*8)*rkCos(v*24);jr=rkSin(v*30)*0.08*Math.exp(-v*4);}}
  if(pw>=0){if(pw<0.55){const k=rkSm(rkU(pw,0,0.4));sp=2+26*k;jr=rkSin(T*52)*0.1*k;jy=-Math.abs(rkSin(T*23))*3*k;}else{open=1-rkSm(rkU(pw,0.88,1));sp=4;}}
  if(K.roar>0)open=Math.max(open,K.roar*0.8);if(die>=0){sp=0;open=Math.max(0,rkBack(rkU(die,0.3,0.4)));if(die<0.3)jr=rkSin(die*220)*0.12*(1-die*2);}
  if(K.e._dA==null)K.e._dA=0;const dA_=K.dead?0:T*2.2+(K.e._dA+=Math.min(1.2,sp*0.016));
  const tip=die>=0?rkSm(rkU(die,0.5,0.75)):0;
  c.save();c.translate(0,23);c.rotate(jr+tip*0.12);c.translate(0,jy+tip*3);c.scale(2-sq,sq);c.translate(0,-23);
  // wheels from three different accidents
  if(has('wheel'))for(const [x,r,n] of [[-14,6,0],[14.4,5.2,1]]){const lf=K.dead?0:A.lift(Math.sign(x))*0.5;rkAt(c,x*(1+tip*0.4),17.6-lf,K.dead?tip*(x>0?1.3:-0.4):T*1.6+x,()=>rkP(c,'wh'+n,-8,-8,8,8,b=>{msBall(b,0,0,r,r,'#2a2434',0,1.4);for(let k=0;k<12;k++){const a=k/12*TAU;kL(b,[[rkCos(a)*r*0.82,rkSin(a)*r*0.82],[rkCos(a)*r*1.0,rkSin(a)*r*1.0]],0.8,'#0c0612');}msBall(b,0,0,r*0.55,r*0.55,n?rs:mt,0,1);for(let k=0;k<4;k++){const a=k/4*TAU;kC(b,rkCos(a)*r*0.32,rkSin(a)*r*0.32,0.55,MS_INK);}kC(b,0,0,0.8,MS_INK);}));}
  // chimney: whatever it runs on, it is not good
  if(has('pipe'))rkP(c,'pipe',9,-41,22,-14,b=>{kT(b,[[13.6,-15],[13.6,-26],[17.6,-29],[17.6,-36]],4.2,mt);kR(b,14.4,-38.4,6.4,2.8,0.7,rs,1.1);for(const [x,y] of [[13.6,-19],[13.6,-23]])kL(b,[[x-2.4,y],[x+2.4,y]],0.7,MS_INK);});
  if(!K.dead&&!pt){c.save();for(let i=0;i<4;i++){const u=(T*(0.5+sp*0.02)+i/4)%1;c.globalAlpha=0.6*rkSin(u*Math.PI);rkPuff(c,17.6+rkSin(u*5+i)*2+u*4,-39-u*14,2.6+u*4.6,i%2?'#6a5a7a':'#8a9a6a',0.8);}c.restore();}
  // arms. left: a crane's claw. right: a hand that belonged to a mannequin
  const arm=s=>{const on=K.side===s||K.bar||K.roar>0,up=on?K.ant:0.15*K.ant,hit=on&&K.atk>=0?rkHit(K.atk):0;let hx=30,hy=8+rkSin(T*1.5+s)*1.2+(K.dead?0:A.armD*s*2.4);hx=rkL(hx,28,up);hy=rkL(hy,-24,up);hx=rkL(hx,20,hit);hy=rkL(hy,19,hit);if(K.roar>0){hx=rkL(hx,34,K.roar);hy=rkL(hy,-18,K.roar);}if(pw>=0&&pw<0.55){hx=27;hy=-2+rkSin(T*44+s)*2.6;}hy-=K.rec*6;if(tip){hx=rkL(hx,30,tip);hy=rkL(hy,19,tip);}
    const E=rkElb(17,-9,hx,hy,13,14,-1);c.save();c.scale(s,1);
    if(s<0){for(const [x0,y0,x1,y1,w] of [[17,-9,E[0],E[1],5.4],[E[0],E[1],E[2],E[3],4.4]]){kT(c,[[x0,y0],[x1,y1]],w,yl);const d=Math.hypot(x1-x0,y1-y0);rkAt(c,x0,y0,Math.atan2(y1-y0,x1-x0),()=>{c.fillStyle='rgba(30,14,40,0.8)';for(let k=0;k<3;k++){const x=d*(0.24+k*0.24);c.beginPath();c.moveTo(x,-w*0.42);c.lineTo(x+1.7,-w*0.42);c.lineTo(x+0.5,w*0.42);c.lineTo(x-1.2,w*0.42);c.closePath();c.fill();}});}rkAt(c,E[0],E[1],0,()=>rkP(c,'jt',-4,-4,4,4,b=>kBolt(b,0,0,2.9,mt)));
      const op=0.5+0.16*rkSin(T*2.6)+0.3*up-0.55*hit;rkAt(c,E[2],E[3],Math.atan2(E[3]-E[1],E[2]-E[0])-Math.PI/2,()=>{for(const q of [-1,1])rkAt(c,q*1.6,1.6,-q*op*0.5,()=>rkP(c,'clw',-3,-2,8,13,b=>kS(b,[[-1.4,-1],[1.8,-1],[5.4,3.4],[4.4,8.4],[0.4,11.4,1],[1.6,7.4],[2,4.6]],mt,1.2,{gloss:1})),q,1);rkP(c,'clB',-5,-4,5,4,b=>kBolt(b,0,0.4,3.4,yl));});}
    else{rkTap(c,rkQ([17,-9],[E[0]+2,E[1]+2],[E[2],E[3]],9),6,4.4,'#5a6478',{lw:1.2,inner:(P,N)=>{for(let i=1;i<P.length-1;i++){const [nx,ny,w]=N[i];kL(c,[[P[i][0]+nx*w*1.1,P[i][1]+ny*w*1.1],[P[i][0]-nx*w*1.1,P[i][1]-ny*w*1.1]],0.8,'#2a3040');}}});rkAt(c,E[2],E[3],Math.atan2(E[3]-E[1],E[2]-E[0])-Math.PI/2,()=>rkP(c,'hand',-6,-4,6,11,b=>{kR(b,-3.4,-2.6,6.8,3.2,1,rs,1.1);const sk='#f4d8c0';for(const [x,l,a] of [[-2,5.4,0.16],[-0.6,6.6,0.04],[0.8,6.4,-0.06],[2.1,5.2,-0.2]])kIn(b,x,3,a,()=>kS(b,[[-0.8,0],[0.8,0],[0.7,l*0.8],[0,l],[-0.7,l*0.8]],sk,0.8));kIn(b,2.6,1.4,-0.8,()=>kS(b,[[-0.8,0],[0.8,0],[0.7,3.4],[0,4.4],[-0.7,3.4]],sk,0.8));msBall(b,0,2,3,2.6,sk,0,1);kC(b,1,2.4,0.9,'#e8404a');kL(b,[[-2.6,0.8],[-1,1.8]],0.5,'#a87a6a');}));}
    c.restore();};
  if(has('claw'))arm(-1);if(has('hand'))arm(1);
  // the box itself
  if(has('box'))rkP(c,'box'+rg,-22,-26,22,20,b=>{kS(b,[[-18.4,-20],[0,-20.8],[18.4,-20],[19.4,-2],[18.4,16.4],[0,17.4],[-18.4,16.4],[-19.4,-2]],wh,1.9,{inner:()=>{for(const [x,y,r] of [[-17,14,5],[17.6,-17,4],[17,15,4.4],[-18,-6,2.4],[9,-19.6,2.6]]){kC(b,x,y,r,'rgba(200,106,42,0.75)',r*0.8);kC(b,x+0.6,y+0.5,r*0.6,'rgba(120,50,20,0.7)',r*0.5);}for(const [x,y,l] of [[-15.6,-13,6],[16.6,-12,8],[14.6,8,5]])kDrip(b,x,y,l,0.7,'rgba(200,106,42,0.6)');kL(b,[[-19,-9.6],[19,-9.6]],0.9,msSh(wh));}});
    kIn(b,12.4,11.6,-0.12,()=>{kR(b,-4,-2.6,8,5.4,0.4,msMix(rs,wh,0.4),1);for(const [x,y] of [[-3.2,-1.8],[3.2,-1.8],[-3.2,2],[3.2,2]])kBolt(b,x,y,0.55);});
    // controls: the programme it is stuck on
    kR(b,-16.6,-18.6,10.6,7,1,'#4a5468',1);b.fillStyle='#0c1a14';b.fillRect(-15.4,-17.4,8.2,3.6);kL(b,[[-14.6,-15.6],[-13,-16.6],[-11.6,-14.8],[-10,-16.4],[-8.4,-15.2]],0.6,'#5aff8a');for(let k=0;k<4;k++)kC(b,-14.6+k*2.3,-12.8,0.6,['#ff4a5a','#ffc83a','#5aff8a','#5ab8ff'][k]);kBolt(b,14,-15.4,2.6,'#e8ecf4');kBolt(b,8.4,-15.2,1.8,'#e8ecf4');
    const n=rg;[[[-19,2],[-14,4],[-16,8],[-12,10]],[[18.6,-8],[14.4,-6],[16,-2],[12.6,1]],[[2,-20.4],[4,-17],[1,-15],[3.4,-11.6]]].slice(0,n).forEach(L=>rkCrack(b,L,'#5affc8'));});
  // the drum: a mouth full of other people's clothes
  const cx=-0.6,cy=3,R=11.6;
  if(has('drum')){
  rkP(c,'ring',-15,-12,14,18,b=>{msBall(b,cx,cy,R+2,R+2,mt,0,1.6);kC(b,cx,cy,R,'#0c0a1c');});
  c.save();c.beginPath();c.arc(cx,cy,R-0.4,0,TAU);c.clip();{const g=c.createRadialGradient(cx,cy,2,cx,cy,R);g.addColorStop(0,'#2a5a7a');g.addColorStop(1,'#0c1230');c.fillStyle=g;c.fillRect(cx-R,cy-R,R*2,R*2);}
  if(!(die>0.4)){rkAt(c,cx,cy,dA_*1.8,()=>rkP(c,'wash'+(K.e._rat?'r':''),-12,-12,12,12,b=>{const it=['#ff5a7a','#ffe04a','#5ad8a8','#b88aff','#ffffff','#ff9a4a'];for(let k=0;k<6;k++)kIn(b,rkCos(k*1.05)*6.6,rkSin(k*1.05)*6.6,k*1.05+1.9,()=>{if(k===4)rkSkull(b,2.9,{lw:0.8});else if(k===1&&K.e._rat)kIn(b,0,0,0.6,()=>scRatHead(b,1),0.46);else if(k%2)kS(b,[[-2.2,-4.6,1],[1.8,-4.6,1],[2,0.6],[5.4,2.6],[4.6,5],[-0.6,4.4],[-2.4,1]],it[k],0.9,{inner:()=>{for(let q=0;q<3;q++)kL(b,[[-3,-3+q*2.6],[3,-3+q*2.6]],0.8,'rgba(255,255,255,0.6)');}});else kS(b,[[-4,-2],[0,-3.6],[4.4,-1],[3,3],[-1,2],[-4,3.4]],it[k],0.9);});}));
    c.fillStyle='rgba(150,220,255,0.35)';c.beginPath();c.moveTo(cx-R,cy+R);for(let k=0;k<=8;k++)c.lineTo(cx-R+k*R/4,cy+4+rkSin(k*1.4+T*(4+sp*0.4))*(0.7+sp*0.05));c.lineTo(cx+R,cy+R);c.closePath();c.fill();for(let k=0;k<7;k++)kC(c,cx-8+k*2.6,cy+4.4+rkSin(k*1.9+T*5),1+0.6*msSrand(k),'rgba(255,255,255,0.85)');}
  c.restore();
  // teeth round the hatch: it was never a safe machine
  rkP(c,'tth',-15,-12,14,18,b=>{for(let k=0;k<14;k++){const a=k/14*TAU+0.2;msTooth(b,cx+rkCos(a)*(R+0.2),cy+rkSin(a)*(R+0.2),a+Math.PI/2,2.5,k%3?3.4:4.6,{dirty:k%4===0,lw:0.5});}});
  }
  if(open){const n=3;c.save();for(let i=0;i<n;i++)rkPuff(c,cx+(i-1)*7,cy+R+rkSin(T*3+i)*1.4,5*Math.min(1,open),'#f4fcff',0.9);c.restore();}
  // the glass door, on one hinge
  if(has('door')){const o=rkC(open,0,1.1),k=rkCos(o*1.9),x0=cx-R-1.6;c.save();c.translate(x0,cy+(die>0.4?rkU(die,0.4,0.6)**2*8:0));if(die>0.4)c.rotate(rkU(die,0.4,0.6)*-0.5);c.scale(k,1+0.1*o);c.translate(-x0,-cy);rkP(c,'door',-16,-13,15,19,b=>{b.lineWidth=5;b.strokeStyle=MS_INK;b.beginPath();b.arc(cx,cy,R+0.4,0,TAU);b.stroke();b.lineWidth=2.9;b.strokeStyle=yl;b.stroke();b.lineWidth=0.7;b.strokeStyle='#fff2b0';b.beginPath();b.arc(cx-0.3,cy-0.4,R+1.2,3.3,5);b.stroke();b.fillStyle='rgba(190,235,255,0.13)';b.beginPath();b.arc(cx,cy,R-1,0,TAU);b.fill();b.lineWidth=1.5;b.strokeStyle='rgba(255,255,255,0.75)';b.beginPath();b.arc(cx,cy,R-2.6,3.6,4.5);b.stroke();b.beginPath();b.arc(cx,cy,R-2.6,4.75,4.95);b.stroke();kR(b,cx+R-0.8,cy-2.4,3,4.8,0.9,mt,1);for(const y of [-3,3])kBolt(b,cx-R-1,cy+y,0.9);
      kIn(b,cx+3.4,cy+4.4,0.2,()=>{b.strokeStyle='rgba(255,255,255,0.8)';b.lineWidth=0.4;b.beginPath();for(let q=0;q<7;q++){const a=q/7*TAU;b.moveTo(0,0);b.lineTo(rkCos(a)*(2.4+msSrand(q)*2),rkSin(a)*(2.4+msSrand(q+4)*2));}b.stroke();});});c.restore();}
  // two headlamps on top that used to be cars
  if(has('eyes'))for(const s of [-1,1]){const x=s*8,y=-25.6+rkSin(T*2+s)*0.5-K.ant*1.6;kT(c,[[s*6.4,-19.6],[x,y+3]],2,mt);rkP(c,'lmp'+s,x-8,-33,x+8,-17,b=>{});msBall(c,x,y,6,5.8,mt,0,1.5);rkEye(c,x,y,4.7,K,{w:'#fff6c0',i:rg>=2?'#ff3a2a':'#ff8a1a',lid:s<0?yl:rs,op:0.82,ang:0.3,ir:0.5,side:s,nov:1});if(!K.dead)rkGlow(c,x,y,10,'#ffe88a',0.22+0.3*K.ant);}
  // the crown: a colander, forks for points
  const cF=die>KA_UP?kaFly(die,0.7,'coin'):null;if(has('crown'))rkAt(c,0.6,-30+rkSin(T*2)*0.4+tip*1-(cF?Math.sin(cF.u*Math.PI)*46+cF.b*7:0),(cF?0.24*cF.u+cF.u*TAU*2+cF.s:0)+rkSin(T*1.5)*0.05+A.crownTilt*0.6+(pw>=0&&pw<0.55?rkSin(T*50)*0.1:0),()=>rkP(c,'crown',-10,-14,10,3,b=>{for(const [x,a,l] of [[-5.4,-0.36,9],[-1.8,-0.1,11],[1.9,0.12,11],[5.5,0.38,9]])kIn(b,x,-3,a,()=>{kT(b,[[0,0],[0,-l*0.6]],1,'#e8ecf4');for(const q of [-1,0,1])kT(b,[[0,-l*0.55],[q*1.2,-l*0.7],[q*1.2,-l]],0.6,'#e8ecf4');});kS(b,[[-7.6,-4.4],[0,-3.6],[7.6,-4.4],[5.6,0.6],[0,1.8],[-5.6,0.6]],'#c8d0dc',1.2,{gloss:1});for(let k=-4;k<=4;k++)for(const y of [-2.6,-0.8])kC(b,k*1.35,y+0.4*rkCos(k*0.4),0.38,MS_INK);}));
  // a sock is always trying to leave
  if(!K.dead&&has('door'))rkAt(c,cx+R*0.72,cy+R*0.78,0.3+rkSin(T*2.4)*0.16,()=>rkP(c,'sock',-3,-2,7,11,b=>kS(b,[[-1.9,-1,1],[1.9,-1,1],[2,4.4],[5.6,6.6],[4.8,9.4],[0,8.8],[-1.9,6]],'#ff6a9a',1,{inner:()=>{for(let k=0;k<4;k++)kL(b,[[-3,1+k*2.2],[6,1+k*2.2]],0.8,'#fff0f4');}})));
  c.restore();if(die>0.4)scFlood(c,die,T,tip,cx,cy,R);}};
/* the last rinse: it runs out over the lip of the drum in one sheet, spreads flat on the floor and leaves suds, a sock and whoever was in there with it.
   drawn on the ground, not on the machine, so it stays level when the machine leans */
const scSud=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,TAU);const g=c.createRadialGradient(x-r*0.35,y-r*0.4,r*0.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(0.62,'#eaf7ff');g.addColorStop(1,'#a9cdea');c.fillStyle=g;c.fill();c.lineWidth=0.45;c.strokeStyle='rgba(52,92,140,0.75)';c.stroke();if(r>1.3){c.lineWidth=0.4;c.strokeStyle='rgba(255,130,210,0.55)';c.beginPath();c.arc(x,y,r*0.66,0.3,1.4);c.stroke();}};
// a heap of suds sitting on the water: big ones low, small ones on top
const scHeap=(c,x,y,w,n,sd,k,T)=>{const L=[];for(let i=0;i<n;i++){const u=msSrand(sd+i*3.1)*2-1,v=msSrand(sd+i*5.3),h=(1-u*u)*w*0.5*v;L.push([x+u*w,y-h+Math.sin(T*2+i)*0.12,(0.9+1.5*msSrand(sd+i*7.7))*(1-0.35*v)*k]);}L.sort((a,b)=>a[1]-b[1]);for(const [X,Y,r] of L)if(r>0.15)scSud(c,X,Y,r);};
function scFlood(c,die,T,tip,cx,cy,R){const u=1-(1-rkU(die,0.44,0.86))**2.4,on=rkSm(rkU(die,0.4,0.47)),dry=rkSm(rkU(die,0.74,1)),fl=on*(1-0.82*dry),a=tip*0.12,at=(x,y)=>[x*Math.cos(a)-(y-23)*Math.sin(a),23+tip*3+x*Math.sin(a)+(y-23)*Math.cos(a)];
  const gy=26.4;
  if(u>0.01){const N=40,E=k=>{c.beginPath();for(let i=0;i<=N;i++){const q=i/N*TAU,w=1+0.1*Math.sin(q*3+1.2)+0.075*Math.sin(q*5+0.6)+0.05*Math.sin(q*8+2.1),x=1+Math.cos(q)*31*u*w*k,y=gy+Math.sin(q)*5.3*Math.sqrt(u)*w*k;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();};
    // a thin rim that stands up a little, clear water, the sky in it
    E(1);c.save();c.translate(0,0.7);c.fillStyle='rgba(18,20,60,0.4)';c.fill();c.restore();E(1);const g=c.createLinearGradient(0,gy-5.5,0,gy+5.5);g.addColorStop(0,'rgba(74,146,196,0.86)');g.addColorStop(0.55,'rgba(120,200,232,0.8)');g.addColorStop(1,'rgba(196,240,252,0.88)');c.fillStyle=g;c.fill();c.lineWidth=1;c.strokeStyle='rgba(24,50,96,0.9)';c.stroke();
    c.save();c.clip();E(0.95);c.lineWidth=0.6;c.strokeStyle='rgba(255,255,255,0.75)';c.stroke();
    // rings running out from where it lands, soap colours turning in them
    for(let q=0;q<3;q++){const v=((T*0.55+q/3)%1);c.lineWidth=0.7;c.strokeStyle='rgba(255,255,255,'+0.6*(1-v)*(1-0.6*dry)+')';c.beginPath();c.ellipse(1,gy-1,5+v*24*u,(5+v*24*u)*0.17,0,0,TAU);c.stroke();}
    for(const [x,y,r,cl] of [[-17,0.6,7,'255,120,210'],[-16.4,0.9,5,'255,226,110'],[15,1.6,8,'120,255,214'],[15.8,1.9,5.6,'176,140,255']]){c.lineWidth=0.9;c.strokeStyle='rgba('+cl+',0.5)';c.beginPath();c.ellipse(x*u,gy+y,r*u,r*0.2*u,0,0.2,4.4);c.stroke();}
    for(const [x,y,l] of [[-23,-1.4,5],[-6,3.2,7],[10,-2.6,4],[22,0.2,5]])kL(c,[[x*u-l*u/2,gy+y*u],[x*u+l*u/2,gy+y*u-0.2]],0.8,'rgba(255,255,255,0.85)');
    c.restore();}
  // what is still in the drum, sinking
  {const [X,Y]=at(cx,cy),lv=rkL(-2,R*0.62,rkU(die,0.42,0.85));c.save();c.translate(X,Y);c.rotate(a);c.beginPath();c.arc(0,0,R-1.6,0,TAU);c.clip();c.rotate(-a);const y=lv+Math.sin(T*3)*0.2;c.fillStyle='#8ad0ee';c.beginPath();c.moveTo(-R,y);c.quadraticCurveTo(-R/2,y-0.7*fl,0,y);c.quadraticCurveTo(R/2,y+0.7*fl,R,y);c.lineTo(R,R);c.lineTo(-R,R);c.fill();kL(c,[[-R,y],[0,y+0.1],[R,y]],0.7,'rgba(255,255,255,0.9)');c.restore();}
  // the sheet over the lip: narrow at the lip, a bend, wider where it breaks; glassy with streaks that run
  if(fl>0.02){const w0=7.4*fl+0.5,w1=rkL(4.4,8.6,Math.min(1,u*2.4))*fl+0.6,[lx,ly]=at(cx,cy+R*0.72),[bx,by]=at(cx,cy+R+2.6),fy=ly+(gy-0.6-ly)*Math.min(1,on*1.05),X=q=>q<0.35?rkL(lx,bx,q/0.35):bx+(q-0.35)*0.6,W=q=>(q<0.42?rkL(w0*1.12,w0*0.7,rkSm(q/0.42)):rkL(w0*0.7,w1,((q-0.42)/0.58)**1.7))+Math.sin(q*8-T*9)*0.34*fl,path=()=>{c.beginPath();const n=16;for(let i=0;i<=n;i++){const q=i/n,y=rkL(ly,fy,q);i?c.lineTo(X(q)-W(q),y):c.moveTo(X(q)-W(q),y);}for(let i=n;i>=0;i--){const q=i/n;c.lineTo(X(q)+W(q),rkL(ly,fy,q));}c.closePath();};
    c.save();c.beginPath();c.rect(-60,ly+1.4,120,60);c.clip();path();c.lineWidth=1.7;c.strokeStyle='rgba(24,50,96,0.9)';c.stroke();c.restore();path();const g=c.createLinearGradient(lx-w1,0,lx+w1,0);g.addColorStop(0,'#d6f4ff');g.addColorStop(0.28,'#8fd6f2');g.addColorStop(0.7,'#5fb2de');g.addColorStop(1,'#3f82bc');c.fillStyle=g;c.fill();c.save();c.clip();
    for(let q=0;q<7;q++){const o=(q+0.5)/7*2-1,v=(T*1.9+msSrand(q*3.7))%1,y0=ly+(fy-ly)*(v*1.5-0.5),l=(fy-ly)*(0.3+0.3*msSrand(q));kL(c,[[lx+o*w0*0.86,y0],[bx+o*w1*0.9,y0+l]],(0.5+0.7*msSrand(q*5))*Math.min(1,fl*2),q%3?'rgba(255,255,255,0.8)':'rgba(40,96,160,0.4)');}
    kL(c,[[bx-w0*0.8,by-1.2],[bx-w0*0.3,by-0.2],[bx+w0*0.3,by-0.2],[bx+w0*0.8,by-1.2]],0.8,'rgba(255,255,255,0.7)');c.restore();
    // where it breaks
    if(u>0.02&&dry<0.9)for(let q=0;q<8;q++){const v=(T*2.3+q/8)%1,sd=q%2?1:-1,z=(4+7*msSrand(q))*v;kC(c,bx+sd*(w1*0.7+z),gy-1.4-Math.sin(v*Math.PI)*(2.4+3.4*msSrand(q+3))*fl,(0.45+0.5*msSrand(q))*(1-v*0.5),'#e6f8ff');}}
  if(u>0.05){const k=rkSm(rkU(u,0.05,0.7));
    // the one from the wash has got out at last. wearing a hat of suds
    kIn(c,17.5*u,gy-2.6,0.22+0.1*Math.sin(T*1.6)*(1-dry),()=>{rkSkull(c,3.3*k,{lw:0.8});});if(k>0.4)scHeap(c,17*u,gy-6,2.7,7,41,k*0.8,T);
    scHeap(c,1.5,gy+0.5,8.6,16,3,k*(1-0.25*dry),T);scHeap(c,-21*u,gy+0.8,5,9,17,k,T);scHeap(c,24*u,gy+1.6,3.6,7,29,k*0.9,T);
    kIn(c,-12.5*u,gy+0.6,1.85,()=>{c.scale(k,k);kS(c,[[-1.9,-1,1],[1.9,-1,1],[2,4.4],[5.6,6.6],[4.8,9.4],[0,8.8],[-1.9,6]],'#5ad8a8',0.9,{inner:()=>{for(let q=0;q<4;q++)kL(c,[[-3,1+q*2.2],[6,1+q*2.2]],0.8,'#eafff6');}});});}
  // and a few that got away
  if(dry<1)for(let q=0;q<5;q++){const v=(T*0.42+q/5)%1,x=(msSrand(q*9)*2-1)*20+Math.sin(v*6+q)*2,y=gy-4-v*30,r=0.8+1.3*msSrand(q+1);c.globalAlpha=Math.sin(v*Math.PI)*on*(1-dry);c.lineWidth=0.5;c.strokeStyle='#e8faff';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();kC(c,x-r*0.35,y-r*0.35,r*0.25,'#ffffff');}c.globalAlpha=1;}
/* ---------- their rows for the studio: only names and the way they carry themselves, the drawing is above ---------- */
for(const [id,row,g] of [['cakeQueen',['Pasta Kraliçe','golem','proud','angular skin heavy','2 round 1','chomp 1.2',{l:'2 0.3',tier:'boss'}],{g:'waddle',hz:0.7,am:0.8,k:'slam'}],
  ['drMolar',['Diş Hekimi','undead','creepy','drop skin mid','2 round 1.1','grin 1.2',{l:'2 0.6',tier:'boss'}],{g:'lurch',hz:0.8,am:0.7,k:'stab'}],
  ['puppet',['İpli Kukla','golem','chaotic','angular wood mid','2 round 1.1','chomp 1',{l:'2 0.6',tier:'boss'}],{g:'hang',hz:1,am:0.7,k:'hurl'}],
  ['widow',['Kara Dul','insect','sneaky','sphere chitin heavy','6 round 1','fangs 1',{l:'8 0.8',tier:'boss'}],{g:'hang',hz:0.8,am:0.5,k:'stab'}],
  ['piggy',['Kumbara','golem','proud','sphere skin heavy','2 round 1','chomp 1.1',{l:'2 0.3',tier:'boss'}],{g:'waddle',hz:0.8,am:0.9,k:'butt'}],
  ['scrapKing',['Hurda Kral','golem','chaotic','angular metal heavy','2 round 1','chomp 1.2',{l:'2 0.3',tier:'boss'}],{g:'waddle',hz:0.9,am:0.6,k:'shake'}]]){MS_ROWS[id]=row;MS_GENOMES[id]=msParseGenome(id,row);MS_MOTION[id]=g;}
