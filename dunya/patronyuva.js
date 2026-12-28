/* ================= AT HOME WITH THE RULERS =================
   What stands on a ruler's own planet and nowhere else: a piece on either side of the fight, whatever hangs above it, and a stain
   where he usually sits. Painted once with the planet (so also by the painter next door: nothing from the monster studio in here).
   Units: a screen 860 high, y=0 on the ground line, x counted outward from the middle of the piece; d is -1 left, 1 right, and the
   light always comes from the same side because nothing is mirrored but the numbers. */
/* jelly hills and a jelly floor for the first one */
TERR2.goo=H=>{const {b,P,R,k,hz,band,cm,ln,S,ink}=H;H.foot(0.24);for(const {x,h,t} of H.rowOf(175,0.5,1.2)){const ww=h*dR(R,0.95,1.5),c=cm(t<0.18?P.a2:t<0.3?P.a1:'#6fd43a'),top=hz-h,q=new Path2D();
    q.moveTo(x-ww*0.62,hz+5);q.bezierCurveTo(x-ww*0.6,hz-h*0.5,x-ww*0.42,top+h*0.06,x-ww*0.22,top);q.quadraticCurveTo(x,top+h*0.07,x+ww*0.2,top);q.bezierCurveTo(x+ww*0.44,top+h*0.08,x+ww*0.6,hz-h*0.5,x+ww*0.64,hz+5);q.closePath();S(q,c);
    b.save();b.clip(q);H.side(x,ww,h);
    if(band){// what it has swallowed is still in there
      const X=x+ww*dR(R,-0.2,0.2),Y=hz-h*dR(R,0.3,0.55),z=h*0.13;b.globalAlpha=0.5;b.strokeStyle='#f4ffe0';b.lineCap='round';b.lineWidth=z*0.42;b.save();b.translate(X,Y);b.rotate(R()*3);if(t<0.6){b.beginPath();b.moveTo(-z,0);b.lineTo(z,0);b.stroke();b.fillStyle='#f4ffe0';for(const [u,v] of [[-1,-1],[-1,1],[1,-1],[1,1]]){b.beginPath();b.arc(u*z*1.1,v*z*0.32,z*0.38,0,TAU);b.fill();}}else{b.lineWidth=z*0.24;b.beginPath();b.arc(0,-z*0.9,z*0.5,0,TAU);b.moveTo(0,-z*0.4);b.lineTo(0,z*1.6);b.stroke();}b.restore();b.globalAlpha=1;
      for(let i=0;i<7;i++){const a=dR(R,-0.42,0.42)*ww,r=h*dR(R,0.018,0.05),yy=hz-h*dR(R,0.08,0.85);b.fillStyle='rgba(255,255,255,0.18)';b.beginPath();b.arc(x+a,yy,r,0,TAU);b.fill();b.strokeStyle='rgba(255,255,255,0.45)';b.lineWidth=1*k;b.stroke();}}
    b.fillStyle='rgba(255,255,255,0.4)';b.beginPath();b.ellipse(x-ww*0.3,hz-h*0.72,ww*0.05,h*0.15,0.42,0,TAU);b.fill();b.beginPath();b.arc(x-ww*0.38,hz-h*0.5,ww*0.025,0,TAU);b.fill();b.restore();
    if(band&&t>0.55){const X=x+ww*0.2;ln(()=>{b.moveTo(X,top+h*0.04);b.quadraticCurveTo(X+4*k,top+h*0.2,X+1*k,top+h*0.34);},dMix(c,'#ffffff',0.25),5*k);b.fillStyle=dMix(c,'#ffffff',0.25);b.beginPath();b.arc(X+1*k,top+h*0.35,3.6*k,0,TAU);b.fill();}}};
GR2.goo=H=>{const {b,P,R,w,h,hz,gh,spot,shad,puddle,ln}=H;for(let i=0;i<70;i++){const y=hz+8+gh*Math.pow(R(),0.8),z=dDepth(y,hz,h),x=R()*w,r=(8+22*R())*(0.4+z);b.fillStyle=dA(i%2?'#ffffff':P.s0,0.06);b.beginPath();b.ellipse(x,y,r*2.4,r*0.55,0,0,TAU);b.fill();}
  spot(9,(x,y,s)=>{const rx=dR(R,24,60)*s,ry=rx*0.26,c=dMix('#8aea3a',P.g1,0.18);shad(x,y+3*s,rx*1.25,ry*1.7,0.4);const q=()=>{b.beginPath();for(let i=0;i<=20;i++){const a=i/20*TAU,m=1+0.12*Math.sin(a*3+x)+0.08*Math.sin(a*5+y);b.lineTo(x+Math.cos(a)*rx*m,y+Math.sin(a)*ry*m);}b.closePath();};
    b.fillStyle=dMix(c,P.s0,0.55);b.save();b.translate(0,3*s);q();b.fill();b.restore();q();const g=b.createLinearGradient(0,y-ry,0,y+ry);g.addColorStop(0,dMix(c,'#ffffff',0.35));g.addColorStop(0.5,c);g.addColorStop(1,dMix(c,P.s0,0.25));b.fillStyle=g;b.fill();b.lineWidth=1.6*s;b.strokeStyle=dA(P.ink,0.7);b.stroke();
    b.strokeStyle='rgba(255,255,255,0.7)';b.lineWidth=2.4*s;b.lineCap='round';b.beginPath();b.ellipse(x,y+ry*0.1,rx*0.78,ry*0.62,0,Math.PI*1.08,Math.PI*1.42);b.stroke();
    for(let i=0;i<3;i++){const a=dR(R,-0.6,0.6)*rx,r=dR(R,3,7)*s,yy=y+dR(R,-0.3,0.3)*ry;b.fillStyle=dMix(c,'#ffffff',0.3);b.beginPath();b.arc(x+a,yy-r*0.4,r,Math.PI,0);b.fill();b.lineWidth=1.2*s;b.strokeStyle=dA(P.ink,0.6);b.stroke();b.fillStyle='#fff';b.beginPath();b.arc(x+a-r*0.35,yy-r*0.85,r*0.2,0,TAU);b.fill();}});};
/* the yard of the scrap king: what is thrown away is stacked by the book. every pile stands straight and is the same on both sides */
TERR2.yard=H=>{const {b,P,R,k,hz,w,hb,band,cm,ln,S,ink,L}=H;H.foot(0.2,cm('#8a7a72'));
  // the low ridge in front of it all: flattened, not scattered
  if(band)for(let i=0,x=-20;x<w+40;i++){const ww=dR(R,34,62)*k,h=dR(R,9,20)*k*(1+band*0.2);S(zRR(x,hz-h+3,ww,h+3,3*k),cm(dPick(R,['#c86a4a','#5a9ab0','#e0b050','#7aa088','#a8b4c0'])));ln(()=>{b.moveTo(x+5*k,hz-h*0.45+3);b.lineTo(x+ww-5*k,hz-h*0.45+3);},dA(P.ink,0.3),1.4*k);x+=ww;}
  const bale=(x,y,ww,hh,c)=>{S(zRR(x-ww/2,y-hh,ww,hh,hh*0.14),cm(c));S(zRR(x-ww*0.34,y-hh*0.84,ww*0.68,hh*0.3,hh*0.06),cm('#3a4a60'));for(const s of [-1,1]){S(dCirc(x+s*ww*0.3,y-hh*0.27,hh*0.17),cm('#3a3446'));b.fillStyle=cm('#c8d2dc');b.beginPath();b.arc(x+s*ww*0.3,y-hh*0.27,hh*0.07,0,TAU);b.fill();}ln(()=>{b.moveTo(x-ww*0.14,y-hh*0.27);b.lineTo(x+ww*0.14,y-hh*0.27);},cm('#eef2f6'),2*k);b.fillStyle='rgba(255,255,255,0.22)';b.fillRect(x-ww*0.44,y-hh*0.96,ww*0.88,hh*0.07);};
  const tyre=(x,y,r)=>{S(dCirc(x,y,r),cm('#46424f'));b.strokeStyle='rgba(255,255,255,0.14)';b.lineWidth=2*k;b.beginPath();b.arc(x,y,r*0.8,0,TAU);b.stroke();S(dCirc(x,y,r*0.5),cm('#aab4c2'));b.fillStyle=cm('#3a3446');for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;b.beginPath();b.arc(x+Math.cos(a)*r*0.27,y+Math.sin(a)*r*0.27,r*0.09,0,TAU);b.fill();}};
  const C=['#d85a4a','#4a9ab8','#e8b040','#5aa880','#b87aa8'];
  for(const {x,h,t} of H.rowOf(172,0.55,1.2)){const c0=Math.floor(t*50)%5;
    if(t<0.34){const n=h>hb*0.85?4:3,hh=h*0.8/n,ww=hh*2;for(let r=0;r<n;r++)for(let i=0;i<n-r;i++)bale(x+(i-(n-r-1)/2)*ww*1.02,hz+3-r*hh,ww,hh,C[(c0+Math.abs(i-(n-r-1)/2)*2+r)%5|0]);}
    else if(t<0.56){const n=3,r=h*0.15;for(let q=n-1;q>=0;q--)for(let i=0;i<=q;i++)tyre(x+(i-q/2)*r*2,hz+3-r-(n-1-q)*r*1.72,r);}
    else if(t<0.8){// the crane: two legs, one beam, and today's catch in the exact middle
      const W2=h*0.6,Y=hz-h*1.15,c=cm('#f0b030');for(const s of [-1,1]){S(zPo([[x+s*W2-h*0.05,hz+3],[x+s*W2-h*0.035,Y],[x+s*W2+h*0.035,Y],[x+s*W2+h*0.05,hz+3]]),c);for(let i=0;i<6;i++)ln(()=>{b.moveTo(x+s*(W2-h*0.03),hz-h*0.18*i);b.lineTo(x+s*(W2+h*0.03),hz-h*0.18*i-h*0.09);},dA(P.ink,0.3),1.3*k);S(zRR(x+s*W2-h*0.09,hz-h*0.05,h*0.18,h*0.09,2),cm('#5a5668'));}
      S(zRR(x-W2-h*0.1,Y-h*0.09,(W2+h*0.1)*2,h*0.1,3),c);for(let i=-4;i<=4;i++){b.fillStyle=dA(P.ink,0.4);b.beginPath();const X=x+i*W2*0.24;b.moveTo(X-h*0.03,Y+h*0.01);b.lineTo(X+h*0.01,Y+h*0.01);b.lineTo(X+h*0.03,Y-h*0.09);b.lineTo(X-h*0.01,Y-h*0.09);b.fill();}
      S(zRR(x-h*0.1,Y-h*0.15,h*0.2,h*0.12,3),cm('#d8483a'));for(const s of [-1,1])ln(()=>{b.moveTo(x+s*h*0.05,Y);b.lineTo(x+s*h*0.05,Y+h*0.4);},band?ink:H.det(0.6),1.6*k);S(zPo([[x-h*0.13,Y+h*0.38],[x+h*0.13,Y+h*0.38],[x+h*0.17,Y+h*0.47],[x-h*0.17,Y+h*0.47]]),cm('#d8483a'));bale(x,Y+h*0.7,h*0.46,h*0.23,C[c0]);}
    else{// one of the family, plugged in to nothing
      const s=h*0.7;S(zRR(x-s/2,hz+3-s*1.1,s,s*1.1,s*0.08),cm('#e8f0f0'));S(zRR(x-s*0.4,hz+3-s*1.03,s*0.8,s*0.16,s*0.03),cm('#5a6a80'));for(const q of [-1,1]){b.fillStyle=cm(P.a1);b.beginPath();b.arc(x+q*s*0.27,hz+3-s*0.95,s*0.045,0,TAU);b.fill();}S(dCirc(x,hz+3-s*0.46,s*0.34),cm('#ffb82a'));b.fillStyle=band?'#1a4058':dA(P.s0,0.6);b.beginPath();b.arc(x,hz+3-s*0.46,s*0.26,0,TAU);b.fill();b.save();b.beginPath();b.arc(x,hz+3-s*0.46,s*0.26,0,TAU);b.clip();b.fillStyle=cm('#fff2d4');for(let i=-3;i<=3;i++)for(const q of [-1,1]){b.beginPath();b.moveTo(x+(i-0.5)*s*0.09,hz+3-s*0.46+q*s*0.27);b.lineTo(x+(i+0.5)*s*0.09,hz+3-s*0.46+q*s*0.27);b.lineTo(x+i*s*0.09,hz+3-s*0.46+q*s*(0.09+0.02*Math.abs(i)));b.fill();}b.restore();}}};
// its floor: steel plates, bolted down, with rust in the seams and a little of the last wash
GR2.yard=H=>{const {b,P,R,w,h,hz,gh,spot,puddle}=H,n=8,Y=j=>hz+gh*Math.pow(j/n,1.7),K=y=>0.4+0.95*(y-hz)/gh,sp=170*h/860,m=Math.ceil(w/2/sp/0.4)+1;
  for(let j=0;j<n;j++){const y0=Y(j),y1=Y(j+1),k0=K(y0)*sp,k1=K(y1)*sp,o=j%2/2;for(let i=-m;i<m;i++){const a=i+o,X=[w/2+a*k0,w/2+(a+1)*k0,w/2+(a+1)*k1,w/2+a*k1];if(Math.max(X[1],X[2])<0||Math.min(X[0],X[3])>w)continue;const v=R(),p=()=>{b.beginPath();b.moveTo(X[0],y0);b.lineTo(X[1],y0);b.lineTo(X[2],y1);b.lineTo(X[3],y1);b.closePath();};p();b.fillStyle=v<0.5?dA('#ffffff',0.05+0.1*(0.5-v)):dA(P.s0,0.02+0.1*(v-0.5));b.fill();
      const z=(y1-y0);b.strokeStyle=dA(P.ink,0.34);b.lineWidth=Math.max(1,z*0.04);p();b.stroke();b.strokeStyle='rgba(255,255,255,0.3)';b.lineWidth=Math.max(0.7,z*0.022);b.beginPath();b.moveTo(X[3]+z*0.06,y1-z*0.06);b.lineTo(X[0]+z*0.06,y0+z*0.06);b.lineTo(X[1]-z*0.06,y0+z*0.06);b.stroke();
      if(j>1)for(const [u,q] of [[0.07,0.16],[0.93,0.16],[0.06,0.86],[0.94,0.86]]){const kx=k0+(k1-k0)*q,x=w/2+(a+u)*kx,y=y0+z*q,r=z*0.055;b.fillStyle=dA(P.ink,0.35);b.beginPath();b.ellipse(x,y+r*0.35,r*1.5,r*0.85,0,0,TAU);b.fill();b.fillStyle=dMix(P.g0,'#ffffff',0.35);b.beginPath();b.ellipse(x,y,r*1.2,r*0.62,0,0,TAU);b.fill();}
      if(v>0.8){const kx=(k0+k1)/2,x=w/2+(a+0.5)*kx;const g=b.createRadialGradient(0,0,0,0,0,kx*0.42);g.addColorStop(0,'rgba(190,96,48,0.4)');g.addColorStop(0.6,'rgba(190,96,48,0.2)');g.addColorStop(1,'rgba(190,96,48,0)');b.save();p();b.clip();b.translate(x,y1);b.scale(1,0.4);b.fillStyle=g;b.fillRect(-kx,-kx,kx*2,kx*2);b.restore();}
      if(v<0.07&&j>1){const kx=(k0+k1)/2,x=w/2+(a+0.5)*kx,y=(y0+y1)/2;b.fillStyle='#2a2438';b.beginPath();b.roundRect(x-kx*0.24,y-z*0.24,kx*0.48,z*0.48,z*0.06);b.fill();b.strokeStyle=dMix(P.g0,'#ffffff',0.2);b.lineWidth=z*0.05;for(let q=-3;q<=3;q++){b.beginPath();b.moveTo(x+q*kx*0.065,y-z*0.2);b.lineTo(x+q*kx*0.067,y+z*0.2);b.stroke();}}}}
  spot(4,(x,y,s)=>{puddle(x,y,s*1.3,'#8adcf0');for(let i=0;i<6;i++){const a=i/6*TAU,r=(2.4+R()*2.4)*s,X=x+Math.cos(a)*15*s,Z=y+Math.sin(a)*4.4*s;b.fillStyle='#ffffff';b.beginPath();b.arc(X,Z-r*0.4,r,0,TAU);b.fill();b.strokeStyle='rgba(70,120,160,0.6)';b.lineWidth=0.9*s;b.stroke();}});};
ST_MAT.yard='scrap';
// a pile of coins, every one exactly on the one below it: a milled edge, a rim, and the nose of the house on the top one
function pgStack(b,f,x,y,r,n){const t=r*0.36,q=r*0.34;for(let i=0;i<n;i++){const Y=y-i*t,p=new Path2D();p.moveTo(x-r,Y-t);p.lineTo(x-r,Y);p.ellipse(x,Y,r,q,0,Math.PI,0,true);p.lineTo(x+r,Y-t);p.ellipse(x,Y-t,r,q,0,0,Math.PI,true);p.closePath();f(p,i%2?'#f0a82a':'#ffc02e',2,4);
    b.strokeStyle='rgba(126,62,4,0.42)';b.lineWidth=1.2;b.beginPath();for(let k=1;k<9;k++){const a=k/9*Math.PI,X=x+Math.cos(a)*r,Z=Y+Math.sin(a)*q;b.moveTo(X,Z-t+2.4);b.lineTo(X,Z-1.6);}b.stroke();}
  const Y=y-n*t;f(dEll(x,Y,r,q),'#ffd75a',2,3);b.strokeStyle='rgba(140,76,8,0.6)';b.lineWidth=1.4;b.beginPath();b.ellipse(x,Y,r*0.74,q*0.72,0,0,TAU);b.stroke();b.fillStyle='rgba(140,76,8,0.6)';for(const s of [-1,1]){b.beginPath();b.ellipse(x+s*r*0.2,Y,r*0.09,q*0.26,0,0,TAU);b.fill();}b.strokeStyle='rgba(255,255,255,0.8)';b.lineWidth=1.8;b.beginPath();b.ellipse(x,Y,r*0.87,q*0.85,0,Math.PI*1.05,Math.PI*1.45);b.stroke();}
const ARENA={
  // dessert for a giant: a jelly turned out of its mould, still smiling about the last guest. he is in there, with his spoon
  kSlime(A){const {b,f,l,glow}=A,c1='#5ec62e',c2='#7fdc3e',c3='#a8f04e',lt='#e2ff9a',gd='#ffcf3a';
    A.emb(q=>{q.ring(420,'#2f8a22',9);q.ring(392,'#2f8a22',3);q.fan(16,i=>{q.s([[392,-46],[340,-50],[i%2?270:300,-22],[i%2?256:288,0],[i%2?270:300,22],[340,50],[392,46]],'#2f8a22');});q.p([[-120,90],[-150,-70],[-66,10],[0,-120],[66,10],[150,-70],[120,90]],'#2f8a22');for(const x of [-150,0,150])q.o(x,x?-92:-146,22,'#2f8a22');},0.34);
    A.side((d,X)=>{A.sh(0,6,200,26);
      // two spoons crossed behind it, as on a coat of arms
      A.two(()=>{b.save();b.translate(0,-150);b.rotate(0.5);f(dLimb([[0,150],[0,0],[0,-190]],11,9),'#c8d0e2',2.4,4);f(dEll(0,-222,27,42),'#dde4f0',2.6,6);b.fillStyle='rgba(70,80,120,0.28)';b.beginPath();b.ellipse(2,-220,17,30,0,0,TAU);b.fill();b.fillStyle='rgba(255,255,255,0.85)';b.beginPath();b.ellipse(-10,-234,4,14,0.2,0,TAU);b.fill();b.restore();});
      // what runs over the plate
      f(zSm([[-186,10],[-168,-8],[-120,-14],[0,-16],[120,-14],[168,-8],[186,10],[150,20],[110,16],[70,26],[20,18],[-20,18],[-70,26],[-110,16],[-150,20]]),c1,2.6,5);
      // the plate, on a foot
      f(zSm([[-60,8],[-34,-12],[34,-12],[60,8],[0,14]]),'#b8862a',2.4,4);f(dEll(0,-20,176,20),'#e8a83a',2.6,6);f(dEll(0,-25,168,16),'#fff2d8',2,3);for(let i=-7;i<=7;i++)A.dot(i*22,-10+Math.abs(i)*-0.9,4.4,gd);
      const tier=(w,y0,h,n,c)=>{// a ring of flutes: the ones in the middle are widest, that is what makes it round
        const e=[];for(let i=0;i<=n;i++)e.push(-Math.cos(i/n*Math.PI)*w);const bd=new Path2D();bd.moveTo(-w,y0);bd.quadraticCurveTo(-w*1.04,y0-h*0.6,-w*0.86,y0-h);bd.lineTo(w*0.86,y0-h);bd.quadraticCurveTo(w*1.04,y0-h*0.6,w,y0);bd.quadraticCurveTo(0,y0+w*0.12,-w,y0);bd.closePath();f(bd,c,2.8,8);
        b.save();b.clip(bd);for(let i=0;i<n;i++){const x0=e[i],x1=e[i+1],m=(x0+x1)/2,g=b.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(20,90,10,0.42)');g.addColorStop(0.3,'rgba(255,255,220,0.42)');g.addColorStop(0.62,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,90,10,0.42)');b.fillStyle=g;b.fillRect(x0,y0-h-6,x1-x0,h+w*0.2);b.fillStyle='rgba(255,255,255,0.75)';b.beginPath();b.ellipse(m-(x1-x0)*0.14,y0-h*0.62,(x1-x0)*0.07,h*0.17,0,0,TAU);b.fill();}b.restore();
        b.strokeStyle=A.P.ink;b.lineWidth=2.6;b.stroke(bd);};
      tier(150,-28,104,11,c1);
      // the grin in the bottom tier: that is where the last one went in
      const M=zSm([[-104,-96],[-70,-86],[0,-80],[70,-86],[104,-96],[92,-62],[52,-42],[0,-36],[-52,-42],[-92,-62]]);f(M,'#1c3a12',3,2);A.in(M,()=>{f(dEll(0,-34,46,15),'#ff7aa4',2,4);l([[0,-46],[0,-34]],'#c83a6a',2.4);for(let i=-5;i<=5;i++){const x=i*17,y=-88+Math.abs(i)*-1.6+3;f(zPo([[x-8.6,y-12],[x+8.6,y-12],[x+0.5,y+24-Math.abs(i)*2.4]]),'#fff6d8',2,3);if(i<5){const X=x+8.5,Y=-42-Math.pow(Math.abs(i+0.5)/5,2)*24;f(zPo([[X-7.6,Y+11],[X+7.6,Y+11],[X,Y-14]]),'#fff6d8',2,3);}}});b.strokeStyle=A.P.ink;b.lineWidth=3;b.stroke(M);
      A.two(()=>l([[100,-101],[110,-98],[112,-90]],A.P.ink,3.2));
      tier(112,-130,86,9,c2);
      // the guest, seen through it: skull, ribs, and both hands on the cutlery
      b.save();b.fillStyle='rgba(24,86,14,0.42)';b.beginPath();b.ellipse(0,-168,58,44,0,0,TAU);b.fill();b.globalAlpha=0.85;const bn='#f4ffd0',dk='#2c6a18';l([[0,-172],[0,-136]],bn,5);for(let i=0;i<3;i++)for(const s of [-1,1])l([[0,-166+i*10],[s*(17-i*2),-168+i*10],[s*(19-i*3),-159+i*10]],bn,3.6);A.two(()=>{l([[4,-172],[26,-164],[38,-150]],bn,4.4);l([[38,-150],[40,-186]],bn,3.4);});for(const x of [-5,0,5])l([[-40+x,-186],[-40+x,-196]],bn,2.4);l([[-45,-186],[-35,-186]],bn,2.6);b.fillStyle=bn;b.beginPath();b.ellipse(40,-190,5.4,8,0,0,TAU);b.fill();b.restore();
      A.skull(0,-190,15,'#eeffc4',dk);
      tier(74,-214,66,7,c3);
      // foam of cream, a crown, and the cherry
      for(let i=-3;i<=3;i++)f(dCirc(i*19,-284+Math.abs(i)*2.4,14),'#fffbe6',2,4);
      f(zPo([[-44,-292],[-54,-338],[-26,-316],[0,-350],[26,-316],[54,-338],[44,-292]]),gd,2.8,6);f(zRR(-47,-300,94,13,5),'#ffe07a',2.2,3);for(const [x,y,k] of [[-54,-341,'#ff5a8a'],[54,-341,'#ff5a8a'],[-24,-294,'#5ad0ff'],[24,-294,'#5ad0ff'],[0,-294,'#ff5a8a']])A.dot(x,y,6,k);f(dCirc(0,-362,17),'#e8203e',2.4,5);b.fillStyle='rgba(255,255,255,0.85)';b.beginPath();b.ellipse(-6,-369,3.4,5,0.5,0,TAU);b.fill();l([[0,-378],[3,-394],[12,-404]],'#3a7a22',4);
      // it never sets: four drips a side, all the same
      A.two(()=>{for(const [x,y,h] of [[142,-34,26],[120,-26,36],[84,-20,22],[44,-18,30]]){f(zSm([[x-9,y-8],[x-6,y+h*0.5],[x-8,y+h],[x,y+h+8],[x+8,y+h],[x+6,y+h*0.5],[x+9,y-8]]),c2,2,3);b.fillStyle='rgba(255,255,255,0.7)';b.beginPath();b.ellipse(x-3,y+h,1.8,4,0,0,TAU);b.fill();}});
      glow(0,-190,190,'#b8ff4a',0.3);});},
  // a house that grew. the lamp is on, the door has teeth, and both of the lanterns used to be somebody's pets
  kSpore(A){const {b,f,l,glow}=A,wd='#94623f',rd='#d8442e',cr='#ffe8c8',or='#e8a04a',dkw='#5a3428';
    A.emb(q=>{q.ring(424,'#8a3a24',8);q.fan(12,i=>{q.s([[404,-60],[330,-84],[262,-52],[262,52],[330,84],[404,60]],i%2?'#8a3a24':'#b8642e');q.o(334,-24,17,'#f0c88a');q.o(350,26,11,'#f0c88a');q.s([[262,-18],[206,-12],[206,12],[262,18]],'#8a3a24');});q.ring(196,'#8a3a24',5);q.fan(6,()=>q.l([[40,0],[150,0]],'#8a3a24',7));},0.36);
    A.side((d,X)=>{A.sh(0,4,190,24);
      // the little family, tallest nearest the house
      A.two(()=>{for(const [x,h,w,c] of [[166,40,25,'#ffb03a'],[104,96,34,'#ff7a3a'],[138,66,30,or]]){f(zSm([[x-w*0.36,8],[x-w*0.2,-h*0.5],[x-w*0.24,-h],[x+w*0.24,-h],[x+w*0.2,-h*0.5],[x+w*0.4,8]]),'#f0dcb8',2.2,4);f(dEll(x,-h+2,w*0.8,w*0.18),'#8a4a30',1.6,2);const cp=zSm([[x-w,-h+4],[x-w*0.78,-h-w*0.6],[x-w*0.2,-h-w*0.94],[x+w*0.2,-h-w*0.94],[x+w*0.78,-h-w*0.6],[x+w,-h+4],[x,-h-2]]);f(cp,c,2.4,5);for(const [u,v,r] of [[0,0.6,0.15],[-0.5,0.32,0.11],[0.5,0.32,0.11]])f(dEll(x+u*w,-h-v*w,r*w,r*w*0.8),cr,1,1);}});
      // the trunk, split at the foot into two roots
      const tr=zSm([[-104,10],[-70,-34],[-56,-110],[-54,-210],[-68,-306],[0,-322],[68,-306],[54,-210],[56,-110],[70,-34],[104,10],[50,2],[0,8],[-50,2]]);f(tr,wd,3.2,10);A.in(tr,()=>{A.two(()=>{for(const [x,k] of [[14,0.4],[32,0.62],[48,0.4]])l([[x+k*28,4],[x,-110],[x-3,-210],[x+6,-316]],'rgba(50,16,20,'+k*0.8+')',3);l([[62,-30],[48,-110],[46,-200]],'rgba(255,214,160,0.3)',4);});});
      // brackets, like steps up both sides
      A.two(()=>{for(const [x,y,r] of [[66,-70,25],[60,-126,21],[60,-240,20]]){f(zSm([[x-r*0.9,y+2],[x-r*0.3,y-r*0.75],[x+r*0.7,y-r*0.6],[x+r*1.1,y+2],[x,y+r*0.4]]),or,2.2,4);l([[x-r*0.6,y+4],[x+r*0.9,y+4]],'#ffe6b0',3);}});
      // gills, a skirt, and the hat
      f(dEll(0,-306,172,27),'#6a2c2c',2.4,3);for(let i=-13;i<=13;i++){const u=i/13;l([[u*166,-306+Math.sqrt(1-u*u*0.97)*22],[u*62,-316]],'rgba(255,206,160,0.55)',2.2);}
      const cap=new Path2D();cap.moveTo(-184,-304);cap.bezierCurveTo(-186,-410,-96,-470,0,-470);cap.bezierCurveTo(96,-470,186,-410,184,-304);cap.quadraticCurveTo(150,-322,112,-310);cap.quadraticCurveTo(60,-326,0,-312);cap.quadraticCurveTo(-60,-326,-112,-310);cap.quadraticCurveTo(-150,-322,-184,-304);cap.closePath();f(cap,rd,3.4,13);A.in(cap,()=>{const sp=(x,y,r,q=0.78)=>{b.fillStyle='rgba(90,10,20,0.35)';b.beginPath();b.ellipse(x+2,y+4,r,r*q,0,0,TAU);b.fill();f(dEll(x,y,r,r*q),cr,1.8,4);};sp(0,-398,32);for(const s of [-1,1]){sp(s*76,-424,20);sp(s*88,-356,25);sp(s*146,-378,15,1);sp(s*36,-342,12);sp(s*146,-326,14);}b.fillStyle='rgba(255,255,255,0.4)';for(const s of [-1,1]){b.beginPath();b.ellipse(s*50,-452,22,5,s*0.24,0,TAU);b.fill();}});b.strokeStyle=A.P.ink;b.lineWidth=3.4;b.stroke(cap);
      for(let i=-4;i<=4;i++){const x=i*38+(i>0?-6:i<0?6:0),h=20+(i%2?16:0);l([[x,-304],[x+Math.sign(i)*2,-304+h]],'#6a8a3a',3.4);f(dEll(x+Math.sign(i)*2,-302+h,4,6),'#8ab04a',1.3,2);}
      // his window: round, warm, and somebody is standing in it
      f(dCirc(0,-218,36),dkw,2.8,5);b.fillStyle='#ffc24a';b.beginPath();b.arc(0,-218,27,0,TAU);b.fill();b.save();b.beginPath();b.arc(0,-218,27,0,TAU);b.clip();b.fillStyle='#3a1420';b.beginPath();b.ellipse(0,-190,18,17,0,0,TAU);b.fill();b.beginPath();b.ellipse(0,-212,23,12,0,Math.PI,TAU);b.fill();b.fillRect(-7,-214,14,14);b.restore();l([[0,-245],[0,-191]],dkw,4);l([[-27,-218],[27,-218]],dkw,4);for(let i=0;i<8;i++){const a=(i+0.5)/8*TAU;A.dot(Math.cos(a)*31.5,-218+Math.sin(a)*31.5,2.6,'#e8b070');}glow(0,-218,110,'#ffb03a',0.55);
      // the door
      const dr=new Path2D();dr.moveTo(-34,8);dr.lineTo(-34,-52);dr.quadraticCurveTo(-34,-96,0,-96);dr.quadraticCurveTo(34,-96,34,-52);dr.lineTo(34,8);dr.closePath();f(dr,'#3a1420',3,2);A.in(dr,()=>{dGlow(b,0,-20,52,'#ffa03a',0.75);for(let i=-3;i<=3;i++){f(zPo([[i*10.5-5.6,-98+Math.abs(i)*7],[i*10.5+5.6,-98+Math.abs(i)*7],[i*10.5,-68+Math.abs(i)*9]]),'#fff2d4',1.7,2);f(zPo([[i*10.5-5.6,10],[i*10.5+5.6,10],[i*10.5,-12+Math.abs(i)*2]]),'#fff2d4',1.7,2);}});for(const [w,c] of [[9,A.P.ink],[5,'#c88a54']]){b.lineWidth=w;b.strokeStyle=c;b.stroke(dr);}
      // lanterns on two arms: jars with a light that wants out
      A.two(()=>{l([[52,-160],[96,-176],[118,-160]],A.P.ink,8);l([[52,-160],[96,-176],[118,-160]],'#a8743a',4.6);l([[118,-162],[118,-146]],A.P.ink,2.4);f(zRR(106,-148,24,8,3),'#c8903a',2,2);f(zSm([[104,-140],[104,-112],[118,-104],[132,-112],[132,-140],[118,-142]]),'rgba(255,226,130,0.92)',2.4,3);f(dEll(118,-122,5,8),'#fffbe0',1,1);for(const q of [-1,1])f(dEll(118+q*6,-126,5,3,q*0.5),'#ffffff',1,1);});for(const s of [-1,1])glow(s*118,-122,62,'#ffd04a',0.6);});},
  // the vault, shut. everything he owns is in there, and so is somebody who came to ask for a loan
  kVault(A){const {b,f,l,glow}=A,g1='#ffc83a',g2='#d8902a',st='#93a0b8',sd='#5c6880',ink=A.P.ink;
    // his chip, let into the cloth in front of him: the same on both sides of the middle
    {const y=128;b.save();b.translate(0,y);b.scale(1,0.24);const C=(r,c,w)=>{b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.arc(0,0,r,0,TAU);b.stroke();};b.globalAlpha=0.5;C(430,g1,7);C(404,g1,2.5);C(300,g1,2.5);b.fillStyle=g1;for(let i=0;i<16;i++){const a=(i+0.5)/16*TAU;b.beginPath();b.arc(0,0,396,a-0.11,a+0.11);b.arc(0,0,308,a+0.11,a-0.11,true);b.closePath();b.fill();}b.restore();}
    const coin=(x,y,r,k=1)=>{f(dEll(x,y+r*0.16,r,r*0.44),g2,1.4,1.5);b.fillStyle=k?'#ffd75a':'#ffe58e';b.beginPath();b.ellipse(x,y,r*0.9,r*0.36,0,0,TAU);b.fill();b.strokeStyle='rgba(140,76,8,0.55)';b.lineWidth=1.1;b.beginPath();b.ellipse(x,y,r*0.62,r*0.23,0,0,TAU);b.stroke();};
    A.side((d,X)=>{b.scale(0.92,0.92);A.sh(0,4,196,24);
      for(const s of [-1,1])pgStack(b,f,s*166,10,23,8);
      // steps, walls, columns
      f(zRR(-150,-14,300,22,5),'#8a7aa6',2.6,6);f(zRR(-140,-30,280,18,4),'#9c8cb8',2.4,5);f(zRR(-126,-326,252,300,6),'#6a5a86',3,10);
      b.strokeStyle='rgba(255,255,255,0.16)';b.lineWidth=3;b.stroke(zRR(-112,-314,224,276,8));b.strokeStyle='rgba(20,6,50,0.4)';b.lineWidth=2;b.stroke(zRR(-109,-311,218,270,7));
      for(const s of [-1,1]){f(zRR(s*128-15,-322,30,290,5),g1,2.6,8);for(const u of [-7,0,7])l([[s*128+u,-300],[s*128+u,-52]],'rgba(130,64,6,0.5)',2.6);f(zRR(s*128-21,-330,42,20,5),'#ffdc7a',2.2,4);f(zRR(s*128-21,-46,42,18,5),'#ffdc7a',2.2,4);for(const y of [-296,-56])A.dot(s*100,y,5,'#e6d8f4');}
      // the crest: ears, a snout, a slot with a coin on its way in
      for(const s of [-1,1]){f(zSm([[s*30,-388],[s*42,-428],[s*72,-446,1],[s*78,-410],[s*66,-372]]),'#ff9ab8',2.6,6);f(zSm([[s*44,-392],[s*50,-416],[s*66,-430,1],[s*68,-406],[s*62,-386]]),'#d85a8a',1.4,2);}
      f(dCirc(0,-436,19),g1,2.4,5);b.strokeStyle='rgba(140,76,8,0.7)';b.lineWidth=2;b.beginPath();b.arc(0,-436,12.5,0,TAU);b.stroke();
      const dome=new Path2D();dome.moveTo(-70,-360);dome.bezierCurveTo(-70,-436,70,-436,70,-360);dome.closePath();f(dome,'#ffa8c4',2.8,8);f(zRR(-24,-424,48,8,4),'#4a1430',1.8,2);f(dEll(0,-388,23,15),'#ff86ac',2.4,4);for(const s of [-1,1]){b.fillStyle='#6a1c42';b.beginPath();b.ellipse(s*8,-388,3.8,6.4,0,0,TAU);b.fill();}
      // cornice with a row of teeth under it
      for(let i=-6;i<=6;i++)f(zRR(i*17-6,-338,12,17,3),'#fff2d4',1.5,3);f(zRR(-150,-352,300,18,5),g1,2.6,5);f(zRR(-138,-366,276,17,5),'#ffdc7a',2.4,5);
      // the door
      const cy=-178;glow(0,cy,190,'#ffc83a',0.5);f(dCirc(0,cy,110),st,3.2,9);for(let i=0;i<20;i++){const a=(i+0.5)/20*TAU;A.dot(Math.cos(a)*101,cy+Math.sin(a)*101,4.6,'#e2e9f4');}
      b.fillStyle='#2a1020';b.beginPath();b.arc(0,cy,92,0,TAU);b.fill();b.strokeStyle='#ffd45a';b.lineWidth=4;b.beginPath();b.arc(0,cy,90,0,TAU);b.stroke();
      // the bolts are home
      for(let i=0;i<8;i++){const a=(i+0.5)/8*TAU;b.save();b.translate(Math.cos(a)*84,cy+Math.sin(a)*84);b.rotate(a);f(zRR(-10,-7,23,14,4),g1,2,4);b.restore();}
      f(dCirc(0,cy,83),st,2.8,8);{const g=b.createConicGradient(0,0,cy);for(let i=0;i<=8;i++)g.addColorStop(i/8,i%2?'rgba(255,255,255,0.3)':'rgba(30,20,70,0.2)');b.fillStyle=g;b.beginPath();b.arc(0,cy,80,0,TAU);b.fill();}
      f(dCirc(0,cy,64),sd,2.4,6);f(dCirc(0,cy,57),'#a9b5ca',1.8,6);for(let i=0;i<12;i++){const a=(i+0.5)/12*TAU;A.dot(Math.cos(a)*73.5,cy+Math.sin(a)*73.5,3.4,'#e2e9f4');}
      // the wheel, and the nose you have to turn it by
      for(let i=0;i<6;i++){const a=i/6*TAU-Math.PI/2,x=Math.cos(a),y=Math.sin(a);l([[x*8,cy+y*8],[x*47,cy+y*47]],ink,12);l([[x*8,cy+y*8],[x*47,cy+y*47]],g1,7.4);l([[x*14-1.4,cy+y*14-1.4],[x*42-1.4,cy+y*42-1.4]],'rgba(255,255,255,0.55)',1.8);}
      for(const [w,c] of [[11,ink],[6.6,g1]]){b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.arc(0,cy,37,0,TAU);b.stroke();}b.strokeStyle='rgba(255,255,255,0.7)';b.lineWidth=1.8;b.beginPath();b.arc(0,cy,38.6,Math.PI*1.1,Math.PI*1.5);b.stroke();
      for(let i=0;i<6;i++){const a=i/6*TAU-Math.PI/2;A.dot(Math.cos(a)*50,cy+Math.sin(a)*50,7.4,'#ff7a9e');}
      f(dEll(0,cy,21,17),'#ff9ab8',2.6,5);for(const s of [-1,1]){b.fillStyle='#6a1c42';b.beginPath();b.ellipse(s*7,cy,3.4,6,0,0,TAU);b.fill();}
      // he was nearly out: eight fingers in the gap, and his tie
      const tie=zPo([[-7,cy+84],[7,cy+84],[13,cy+138],[0,cy+152],[-13,cy+138]]);f(tie,'#d8283a',2.4,5);A.in(tie,()=>{for(let i=0;i<5;i++)l([[-16,cy+96+i*13],[0,cy+104+i*13],[16,cy+96+i*13]],'rgba(255,240,220,0.85)',3);});
      for(const s of [-1,1])for(let i=0;i<4;i++){const a=Math.PI/2-s*(0.3+i*0.125),x=Math.cos(a),y=Math.sin(a),r1=106-(i===0||i===3?3:0);f(dLimb([[x*83,cy+y*83],[x*95,cy+y*95],[x*r1,cy+y*r1]],11,10),'#f2c4a4',1.9,3);b.fillStyle='#fff0e4';b.beginPath();b.ellipse(x*(r1-1),cy+y*(r1-1),3.2,3.8,a,0,TAU);b.fill();}
      // what did not fit inside, heaped evenly
      for(let j=4;j>=0;j--){const n=9-j*2;for(let i=0;i<n;i++){const u=i-(n-1)/2;coin(u*15.5,13-j*8.5+Math.abs(u)*0.7,11.5,(i+j)%2);}}
      for(const s of [-1,1]){b.save();b.translate(s*102,10);b.scale(0.72,0.72);f(zSm([[-44,2],[-52,-34],[-24,-70],[-20,-80],[20,-80],[24,-70],[52,-34],[44,2]]),'#d8b684',2.8,7);f(zSm([[-21,-82],[-30,-104],[-10,-97],[0,-106],[10,-97],[30,-104],[21,-82]]),'#d8b684',2.4,4);l([[-22,-78],[0,-75],[22,-78]],ink,10);l([[-22,-78],[0,-75],[22,-78]],'#d8283a',6);f(dEll(0,-32,19,14),'#ff9ab8',2.2,4);for(const q of [-1,1]){b.fillStyle='#6a1c42';b.beginPath();b.ellipse(q*6.4,-32,3,5,0,0,TAU);b.fill();}b.restore();}});},
  // the wedding cake. it was ordered for two hundred; the two hundred are under the table
  kCake(A){const {b,f,l,R,glow}=A,pk='#ff7ab4',ch='#8a4a2e',vn='#fff0da',ws='#ffffff',jam='#e01e48';
    A.emb(q=>{q.ring(424,'#ff7ab4',9);q.ring(398,'#ff7ab4',3);q.fan(20,i=>q.o(411,0,i%2?17:11,i%2?'#ff4a8a':'#ffb0d0'));q.fan(8,()=>{q.s([[372,0],[330,-62],[250,-54],[214,0],[250,54],[330,62]],'#ff9ac8');q.s([[340,0],[312,-32],[262,-26],[240,0],[262,26],[312,32]],'#ffd0e4');});q.ring(196,'#ff7ab4',6);const H=[[0,130],[-150,-10],[-140,-110],[-70,-136],[0,-80],[70,-136],[140,-110],[150,-10]];q.s(H,'#ff4a8a');},0.5);
    A.side((d,X)=>{A.sh(0,4,206,26);
      // candy canes, one each side, bent toward each other over the top
      A.two(()=>{const P=dBez([176,8],[196,-260],[176,-420],[84,-404],26);l(P,A.P.ink,31);l(P,'#fff6f0',25);b.save();b.lineCap='butt';for(let i=0;i<25;i+=2){const p=P[i],q=P[i+1];b.strokeStyle='#ff3a6e';b.lineWidth=25;b.beginPath();b.moveTo(...p);b.lineTo(...q);b.stroke();}b.restore();b.strokeStyle='rgba(255,255,255,0.65)';b.lineWidth=4;b.beginPath();P.forEach(q=>b.lineTo(q[0]-6,q[1]-3));b.stroke();for(const i of [4,12,20])A.rose(P[i][0],P[i][1],15,'#ff5a94');});
      // the table
      const cl=zPo([[-168,8],[-152,-92],[152,-92],[168,8]]);f(cl,'#fff4f0',3,6);A.in(cl,()=>{for(let i=-6;i<=6;i++){l([[i*25,-90],[i*27,8]],'rgba(200,70,130,0.18)',7);l([[i*25+5,-90],[i*27+5,8]],'rgba(255,255,255,0.8)',2);}A.two(()=>{b.fillStyle=jam;b.beginPath();b.ellipse(74,-78,16,8,0,0,TAU);b.fill();l([[70,-76],[70,-40]],jam,5.4);l([[79,-76],[79,-56]],jam,4.4);});});b.strokeStyle=A.P.ink;b.lineWidth=3;b.stroke(cl);
      {const v=new Path2D();v.moveTo(-158,-96);for(let i=0;i<8;i++)v.quadraticCurveTo(-158+(i+0.5)*39.5,-60,-158+(i+1)*39.5,-88);v.lineTo(156,-98);v.closePath();f(v,'#ffc4dc',2.4,4);for(let i=0;i<=8;i++)A.dot(-158+i*39.5,-88,6.6,i%2?'#ffffff':pk);}
      // the cake: four floors, the dripping is the same on both sides
      let y=-92;const T=[[122,72,ch,pk],[94,64,vn,'#ff9ac8'],[67,56,'#ffb8d6',ws],[42,46,vn,pk]];T.forEach(([w,h,k,ic],n)=>{const q=zRR(-w,y-h,w*2,h,9);f(q,k,3,8);A.in(q,()=>{b.fillStyle='rgba(255,255,255,0.22)';b.fillRect(-w,y-h,w*0.3,h);b.fillStyle='rgba(90,10,50,0.12)';b.fillRect(w*0.62,y-h,w*0.4,h);if(n===0)l([[-w,y-h*0.36],[w,y-h*0.36]],'#fff0da',7);});
        const p=new Path2D(),N=n<2?9:7;p.moveTo(-w-6,y-h+3);for(let i=0;i<N;i++){const a=-w-6+(w*2+12)*i/N,e=a+(w*2+12)/N,dp=[30,15,24,12,34,12,24,15,30][N===9?i:i+1];p.bezierCurveTo(a,y-h+dp+8,e,y-h+dp+8,e,y-h+4);}p.lineTo(w+6,y-h-6);p.quadraticCurveTo(0,y-h-18,-w-6,y-h-6);p.closePath();f(p,ic,2.4,5);b.fillStyle='rgba(255,255,255,0.7)';for(const s of [-1,1]){b.beginPath();b.ellipse(s*w*0.6,y-h-4,w*0.16,3,0,0,TAU);b.fill();}
        const m=Math.round(w/11);for(let i=0;i<=m;i++)A.dot(-w+6+(w*2-12)*i/m,y-5,5.6,i%2?ws:n%2?jam:'#ffe05a');y-=h+3;});
      // the bottom floor is a mouth: that is why nobody has cut it yet
      {const M=zSm([[-78,-138],[-46,-131],[0,-128],[46,-131],[78,-138],[66,-112],[34,-100],[0,-98],[-34,-100],[-66,-112]]);f(M,'#3a0a1e',2.8,2);A.in(M,()=>{f(dEll(0,-96,30,9),'#ff5a8a',1.8,3);for(let i=-4;i<=4;i++){f(zPo([[i*16-7,-146],[i*16+7,-146],[i*16,-116-Math.abs(i)*3.4]]),'#fff6e0',1.8,3);if(i<4)f(zPo([[i*16+2,-92-Math.abs(i+0.5)*4],[i*16+14,-92-Math.abs(i+0.5)*4],[i*16+8,-109-Math.abs(i+0.5)*3]]),'#fff6e0',1.8,3);}});b.strokeStyle=A.P.ink;b.lineWidth=2.8;b.stroke(M);}
      // the happy couple, sugar, holding what is left of each other
      const Y=y+2;for(const s of [-1,1]){const x=s*14;if(s<0){f(zPo([[x-9,Y],[x-8,Y-27],[x+8,Y-27],[x+9,Y]]),'#2a2036',2,3);f(zPo([[x-4,Y-27],[x+4,Y-27],[x,Y-14]]),'#ffffff',1.2,1);}else f(zSm([[x-15,Y+1],[x-7,Y-20],[x-6,Y-28],[x+6,Y-28],[x+7,Y-20],[x+15,Y+1]]),'#ffffff',2,4);A.skull(x,Y-39,10.5,'#fff4dc','#3a1a30');if(s<0){f(zRR(x-10,Y-54,20,5,2),'#2a2036',1.6,2);f(zRR(x-6.5,Y-67,13,14,2),'#2a2036',1.8,2);}else{f(zSm([[x-12,Y-44],[x-10,Y-56],[x+10,Y-56],[x+15,Y-40],[x+19,Y-12],[x+11,Y-30],[x+8,Y-48]]),'rgba(255,255,255,0.75)',1.4,2);A.dot(x-6,Y-54,4,pk);A.dot(x+4,Y-55,4,pk);}}l([[-7,Y-16],[7,Y-16]],'#fff4dc',4);
      // candles on every floor
      for(const s of [-1,1])for(const [x,yy,h] of [[107,-170,34],[80,-237,30],[55,-296,26]]){f(zRR(s*x-4.6,yy-h,9.2,h+5,3),'#fff6d0',2,3);for(let i=0;i<3;i++)l([[s*x-4,yy-h+9+i*9],[s*x+4,yy-h+5+i*9]],'#ff5a9a',2.6);A.flame(s*x,yy-h-3,12);glow(s*x,yy-h-12,42,'#ffb84a',0.5);}
      glow(0,-250,170,'#ffd0a0',0.22);});},
  // laundry day. one machine, big enough for a family, and there was a family
  kWash(A){const {b,f,l,glow}=A,en='#e2ecec',yl='#ffb82a',mt='#93a2b4',rs='#b8623a',ink=A.P.ink;
    // his gear, let into the plates in front of him
    {b.save();b.translate(0,128);b.scale(1,0.24);b.globalAlpha=0.5;b.fillStyle=yl;b.beginPath();for(let i=0;i<24;i++)for(const [u,q] of [[0,392],[0.14,432],[0.5,432],[0.64,392]]){const a=(i+u-0.32)/24*TAU+Math.PI/2;b.lineTo(Math.cos(a)*q,Math.sin(a)*q);}b.closePath();b.arc(0,0,330,0,TAU,true);b.fill();b.strokeStyle=yl;b.lineWidth=5;b.beginPath();b.arc(0,0,300,0,TAU);b.stroke();b.fillStyle='#3a2a44';for(let i=0;i<12;i++){const a=(i+0.5)/12*TAU;b.beginPath();b.arc(Math.cos(a)*361,Math.sin(a)*361,12,0,TAU);b.fill();}b.restore();}
    A.side((d,X)=>{b.scale(0.94,0.94);A.sh(0,4,200,24);
      const bolt=(x,y,r)=>{A.dot(x,y,r,'#dfe6ee');};
      // tyres, three and three
      for(const s of [-1,1])for(let i=0;i<4;i++){const x=s*172,y=8-i*21,w=31;f(zRR(x-w,y-22,w*2,22,10),'#4a4658',2.4,5);for(let k=-4;k<=4;k++)l([[x+k*6.6,y-19],[x+k*7.4,y-4]],'rgba(255,255,255,0.13)',2);if(i===3){f(dEll(x,y-22,w-3,8),'#5a566a',2,2);b.fillStyle='#1a1426';b.beginPath();b.ellipse(x,y-22,17,4.6,0,0,TAU);b.fill();}}
      // the two pipes that feed it, up the sides and in at the top
      for(const s of [-1,1]){const P=[[s*142,6],[s*142,-318],[s*138,-352],[s*108,-362],[s*60,-362]],q=(w,c)=>{b.strokeStyle=c;b.lineWidth=w;b.lineCap='butt';b.lineJoin='round';b.beginPath();b.moveTo(s*142,8);b.lineTo(s*142,-330);b.quadraticCurveTo(s*142,-362,s*110,-362);b.lineTo(s*50,-362);b.stroke();};q(31,ink);q(25,'#c87a4a');b.save();b.translate(-5,-3);q(6,'rgba(255,240,210,0.5)');b.restore();for(const y of [-40,-150,-262])f(zRR(s*142-18,y-8,36,16,4),'#e09a62',2.2,4);
        // valves
        const y=-206;f(dCirc(s*142,y,21),'#d8303a',2.6,5);b.fillStyle='#7a1428';for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4;b.beginPath();b.ellipse(s*142+Math.cos(a)*11,y+Math.sin(a)*11,5,3.6,a,0,TAU);b.fill();}bolt(s*142,y,4.6);}
      // the crest: two spanners behind a wheel that still wants to turn
      for(const s of [-1,1]){b.save();b.translate(0,-396);b.rotate(s*0.86);f(zRR(-6.5,-78,13,128,5),mt,2.4,5);b.translate(0,-80);f(zPo([[-19,-8],[-17,-28],[-7,-32],[-7,-14],[7,-14],[7,-32],[17,-28],[19,-8],[9,8],[-9,8]]),mt,2.4,5);b.restore();}
      {const p=new Path2D();for(let i=0;i<12;i++)for(const [u,q] of [[0,40],[0.14,50],[0.5,50],[0.64,40]]){const a=(i+u-0.32)/12*TAU-Math.PI/2;p.lineTo(Math.cos(a)*q,-396+Math.sin(a)*q);}p.closePath();f(p,yl,2.8,7);f(dCirc(0,-396,28),'#e8983a',2,4);const m=zSm([[-19,-402],[0,-397],[19,-402],[13,-383],[0,-378],[-13,-383]]);f(m,'#3a0e28',2,2);b.save();b.clip(m);b.fillStyle='#fff2d4';for(let i=-2;i<=2;i++){b.beginPath();b.moveTo(i*7-3.5,-403);b.lineTo(i*7+3.5,-403);b.lineTo(i*7,-389);b.fill();}b.restore();}
      // the box
      f(zRR(-140,-16,280,24,6),'#5a6478',2.6,6);for(let i=-5;i<=5;i++){b.fillStyle=i%2?yl:'#2a2236';b.beginPath();const x=i*24;b.moveTo(x-12,-12);b.lineTo(x+12,-12);b.lineTo(x+12,3);b.lineTo(x-12,3);b.fill();}b.strokeStyle=ink;b.lineWidth=2;b.strokeRect(-132,-12,264,15);
      f(zRR(-122,-352,244,338,24),en,3.2,11);b.strokeStyle='rgba(255,255,255,0.7)';b.lineWidth=3;b.stroke(zRR(-112,-342,224,318,17));
      // the panel: two of everything, and a programme nobody chose
      f(zRR(-104,-336,208,52,9),'#54627a',2.4,5);for(const s of [-1,1]){f(dCirc(s*76,-310,17),'#e8eef4',2.2,4);l([[s*76,-310],[s*76+s*-6,-322]],'#d8303a',4);for(const x of [44,54])A.dot(s*x,-324,3.4,x===44?'#ff5a5a':'#5affa0');for(const x of [44,54])A.dot(s*x,-312,3.4,x===44?'#ffd24a':'#5ac8ff');}
      f(zRR(-34,-329,68,37,5),'#0c1e1e',2,2);b.fillStyle='#5affb0';b.font='900 22px monospace';b.textAlign='center';b.fillText('13:66',0,-303);
      // the door
      const cy=-152;f(dCirc(0,cy,112),mt,3.2,9);{const g=b.createConicGradient(0,0,cy);for(let i=0;i<=8;i++)g.addColorStop(i/8,i%2?'rgba(255,255,255,0.4)':'rgba(30,20,70,0.16)');b.fillStyle=g;b.beginPath();b.arc(0,cy,109,0,TAU);b.fill();}for(let i=0;i<16;i++){const a=(i+0.5)/16*TAU;bolt(Math.cos(a)*102,cy+Math.sin(a)*102,4.4);}
      f(dCirc(0,cy,92),yl,2.6,6);const gl=dCirc(0,cy,79);f(gl,'#163a52',2.6,2);b.save();b.clip(gl);{const g=b.createLinearGradient(0,cy-79,0,cy+79);g.addColorStop(0,'#0e2036');g.addColorStop(0.5,'#1e5a78');g.addColorStop(1,'#4ab0cc');b.fillStyle=g;b.fillRect(-80,cy-80,160,160);}glow(0,cy+10,70,'#8af0ff',0.35);
      // the holes of the drum
      for(let j=1;j<4;j++)for(let i=0;i<j*7;i++){const a=(i+0.5)/(j*7)*TAU+Math.PI/2;b.fillStyle='rgba(4,10,26,0.45)';b.beginPath();b.arc(Math.cos(a)*j*21,cy+Math.sin(a)*j*21,2.6,0,TAU);b.fill();}
      // somebody is still in there. both palms and the teeth, flat on the glass
      for(const s of [-1,1]){b.save();b.translate(s*41,cy-14);b.scale(s,1);b.rotate(0.12);for(const [x,L,a] of [[-13,17,-0.34],[-5,24,-0.1],[4,24,0.08],[12,19,0.28]]){b.save();b.translate(x,-9);b.rotate(a);f(zRR(-4.6,-L,9.2,L+10,4.6),'#f2c8a8',1.8,2);b.fillStyle='rgba(255,246,236,0.75)';b.beginPath();b.ellipse(0,-L+6,3,4.6,0,0,TAU);b.fill();b.restore();}b.save();b.translate(-15,5);b.rotate(-1);f(zRR(-4.6,-14,9.2,22,4.6),'#f2c8a8',1.8,2);b.restore();f(dEll(0,4,17,16),'#f2c8a8',1.8,3);b.fillStyle='rgba(255,246,236,0.7)';b.beginPath();b.ellipse(0,5,11,10,0,0,TAU);b.fill();b.restore();}
      {const m=dEll(0,cy+27,19,13);f(m,'#e88a8a',2,2);b.fillStyle='#4a0e26';b.beginPath();b.ellipse(0,cy+27,14.500,9,0,0,TAU);b.fill();for(let i=-2;i<=2;i++){f(zRR(i*5.4-2.5,cy+19+Math.abs(i),5,7,1.6),i===1?'#ffd24a':'#fff6e4',1,1);f(zRR(i*5.4-2.5,cy+28-Math.abs(i),5,6,1.6),'#fff6e4',1,1);}}
      // the water line, and what it is washed in
      b.fillStyle='rgba(150,226,244,0.6)';b.fillRect(-80,cy+46,160,60);for(let i=-7;i<=7;i++){const r=8+((i*i*7)%5);b.fillStyle='#f4fcff';b.beginPath();b.arc(i*11,cy+46+(i%2?3:0),r,0,TAU);b.fill();b.strokeStyle='rgba(80,130,170,0.5)';b.lineWidth=1.2;b.stroke();}
      b.restore();b.strokeStyle='rgba(255,255,255,0.75)';b.lineWidth=7;b.lineCap='round';b.beginPath();b.arc(0,cy,67,Math.PI*1.08,Math.PI*1.36);b.stroke();b.lineWidth=5;b.beginPath();b.arc(0,cy,67,Math.PI*1.42,Math.PI*1.47);b.stroke();
      // hinges and clasp come in pairs, so it opens for nobody
      for(const s of [-1,1])f(zRR(s*104-11,cy-22,22,44,5),'#d8303a',2.4,5);
      // it leaks, evenly
      for(const s of [-1,1]){for(const [x,y,L] of [[96,-20,0],[64,-24,0]]){b.fillStyle='rgba(184,98,58,0.4)';b.beginPath();b.ellipse(s*x,y,17,6,0,0,TAU);b.fill();}l([[s*112,-268],[s*112,-232]],'rgba(184,98,58,0.5)',5);}
      for(const s of [-1,1])for(const [x,r] of [[124,13],[106,17],[86,14],[70,9]]){f(dCirc(s*x,8-r*0.6,r),'#f4fcff',1.8,4);b.fillStyle='rgba(255,150,220,0.3)';b.beginPath();b.arc(s*x+r*0.25,8-r*0.4,r*0.4,0,TAU);b.fill();}});},
  // two gates of ice. whoever built them put the last visitors in as decoration
  kFrost(A){const {b,f,l,glow}=A,i1='#8ed0f4',i2='#6ab4e6',i3='#c8ecff',nv='#ffffff';
    const face=(x,w,h,k,y0=8)=>{// a column of ice: left face lit, right face in the shade, a point on top
      f(zPo([[x-w,y0],[x-w*0.92,-h*0.86],[x-w*0.2,-h],[x+w*0.92,-h*0.82],[x+w,y0]]),k,2.8,6);b.fillStyle='rgba(255,255,255,0.5)';b.beginPath();b.moveTo(x-w*0.86,y0-3);b.lineTo(x-w*0.8,-h*0.84);b.lineTo(x-w*0.22,-h+5);b.lineTo(x-w*0.3,y0-3);b.fill();b.fillStyle='rgba(30,80,170,0.22)';b.beginPath();b.moveTo(x+w*0.4,y0-3);b.lineTo(x+w*0.34,-h*0.9);b.lineTo(x+w*0.88,-h*0.81);b.lineTo(x+w*0.94,y0-3);b.fill();l([[x-w*0.3,y0-4],[x-w*0.22,-h+6]],'rgba(255,255,255,0.85)',2);},
      cap=(x,y,w)=>f(zSm([[x-w,y+7],[x-w*0.8,y-9],[x-w*0.2,y-17],[x+w*0.4,y-14],[x+w*0.9,y-5],[x+w,y+7],[x+w*0.55,y+3],[x+w*0.2,y+11],[x-w*0.3,y+4],[x-w*0.65,y+12]]),nv,2.2,4),
      ic=(x,y,w,h)=>{f(zPo([[x-w,y],[x+w,y],[x+w*0.2,y+h]]),i3,1.8,3);l([[x-w*0.4,y+2],[x-w*0.05,y+h*0.6]],'rgba(255,255,255,0.95)',1.8);};
    A.emb(q=>{const k='#5aaee6';q.ring(424,k,8);q.fan(6,()=>{q.l([[60,0],[396,0]],k,17);for(const [r,n] of [[170,64],[258,84],[340,54]])for(const s of [-1,1])q.l([[r,0],[r+n*0.72,s*n]],k,13);q.p([[60,0],[104,-26],[148,0],[104,26]],k);});q.fan(6,()=>{});b.rotate(TAU/12);q.fan(6,()=>q.p([[250,0],[290,-20],[372,0],[290,20]],k));},0.42);
    A.side((d,X)=>{A.sh(0,4,196,24);
      A.two(()=>{face(164,24,150,i2);face(130,30,250,i1);});for(const s of [-1,1]){cap(s*164,-146,25);cap(s*130,-242,32);}
      // the arch: blocks, a keystone, and what has been hanging there all winter
      for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,a2=a+0.02;if(i===4)continue;b.save();b.translate(Math.cos(a)*98,-214+Math.sin(a)*98);b.rotate(a+Math.PI/2);f(zRR(-19.500,-24,39,48,6),i%2?i1:'#a4dcf8',2.6,6);b.fillStyle='rgba(255,255,255,0.55)';b.fillRect(-13,-18,26,6);b.restore();}
      A.two(()=>{face(98,27,214,'#a4dcf8');});
      // behind it: a blue hall, with somebody at the far end
      {const m=new Path2D();m.moveTo(-72,8);m.lineTo(-72,-212);m.arc(0,-214,72,Math.PI,0);m.lineTo(72,8);m.closePath();const g=b.createLinearGradient(0,-280,0,8);g.addColorStop(0,'#12306e');g.addColorStop(0.7,'#2a6ab8');g.addColorStop(1,'#7ad0f4');b.fillStyle=g;b.fill(m);A.in(m,()=>{dGlow(b,0,-60,120,'#5ae0ff',0.5);for(let i=0;i<3;i++){b.strokeStyle='rgba(160,230,255,'+(0.4-i*0.1)+')';b.lineWidth=5-i;b.beginPath();b.moveTo(-54+i*15,8);b.lineTo(-54+i*15,-200+i*22);b.arc(0,-200+i*22,54-i*15,Math.PI,0);b.lineTo(54-i*15,8);b.stroke();}});b.strokeStyle=A.P.ink;b.lineWidth=3;b.stroke(m);}
      // the visitor, in one clear block, still waving
      f(zPo([[-50,10],[-52,-142],[-44,-152],[44,-152],[52,-142],[50,10]]),'#a8e2fa',3,6);b.save();b.globalAlpha=0.92;const sk='#6a9ac8',ct='#d84a4a';l([[-13,-2],[-11,-44]],A.P.ink,17);l([[13,-2],[11,-44]],A.P.ink,17);l([[-13,-2],[-11,-44]],'#3a5a96',12);l([[13,-2],[11,-44]],'#3a5a96',12);f(zSm([[-23,-40],[-26,-84],[-14,-96],[14,-96],[26,-84],[23,-40]]),ct,2.4,4);for(const y of [-54,-70,-84])l([[-23,y],[23,y]],'rgba(255,240,230,0.7)',3.4);A.two(()=>{f(dLimb([[20,-88],[34,-98],[36,-122]],12,10),ct,2.2,3);f(dCirc(36,-127,7.500),'#ffd23a',2,2);});f(dCirc(0,-109,16),'#a8c8e8',2.4,4);f(zSm([[-18,-112],[-16,-130],[0,-137],[16,-130],[18,-112]]),'#3a5a96',2.2,4);A.dot(0,-138,6,'#ffffff');for(const s of [-1,1])for(const [a,e] of [[-1,1],[1,-1]])l([[s*6+a*3,-109-3],[s*6+e*3,-109+3]],A.P.ink,2);f(dEll(0,-99,5,4),'#2a3a5a',1.4,1);b.restore();
      b.fillStyle='rgba(210,244,255,0.3)';b.fillRect(-48,-146,96,152);b.fillStyle='rgba(255,255,255,0.6)';for(const [x,w] of [[-42,10],[-26,4]]){b.beginPath();b.moveTo(x,-144);b.lineTo(x+w,-144);b.lineTo(x+w,4);b.lineTo(x,4);b.fill();}b.strokeStyle='rgba(255,255,255,0.9)';b.lineWidth=2;b.beginPath();b.moveTo(-49,-141);b.lineTo(49,-141);b.stroke();
      // icicles off the arch, longest in the middle of each side, never over his head
      A.two(()=>{for(const [x,w,h] of [[20,6,26],[36,8,46],[54,8,34],[68,5,18]])ic(x,-214-Math.sqrt(Math.max(0,72*72-x*x))+1,w,h);for(const [x,y,h] of [[118,-236,34],[140,-236,46],[158,-142,30],[172,-142,22]])ic(x,y,6,h);});
      // the keystone is his: horns, and a mouthful of ice
      f(zPo([[-32,-336],[32,-336],[24,-274],[-24,-274]]),'#a4dcf8',3,7);A.two(()=>{f(zSm([[24,-326],[56,-330],[78,-354],[80,-386,1],[64,-364],[42,-354],[24,-352]]),'#e8dcc0',2.6,5);for(let i=0;i<4;i++)l([[34+i*11,-331-i*8],[34+i*10,-351-i*7]],'rgba(110,80,50,0.5)',2);});f(zSm([[-24,-312],[24,-312],[18,-284],[-18,-284]]),'#0e2a5a',2,2);for(let i=-2;i<=2;i++){f(zPo([[i*8.4-4,-313],[i*8.4+4,-313],[i*8.4,-298]]),nv,1.3,2);f(zPo([[i*7-3.4,-283],[i*7+3.4,-283],[i*7,-296]]),nv,1.3,2);}cap(0,-332,37);
      for(const s of [-1,1]){cap(s*76,-292,22);cap(s*106,-208,16);}
      // snow at the foot of it, banked up evenly
      A.two(()=>{f(zSm([[58,16],[74,-4],[104,-16],[140,-14],[176,-2],[196,16],[130,24]]),nv,2.4,5);b.fillStyle='rgba(120,180,240,0.28)';b.beginPath();b.ellipse(134,12,52,7,0,0,TAU);b.fill();});
      glow(0,-90,150,'#7ae4ff',0.32);});},
  // the house of the one who pulls the strings. the curtain is as wide as the sky, and the boxes are never empty
  kStage(A){const {b,f,l,R,glow}=A,rd='#d8283e',dr='#8a1030',gd='#ffc83a',H0=A.top-110;
    A.emb(q=>{const k='#ffcf5a';q.ring(424,k,8);q.ring(396,k,3);q.fan(24,i=>q.o(410,0,8,k));q.fan(5,()=>{});const L=[];for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,r=i%2?150:340;L.push([Math.cos(a)*r,Math.sin(a)*r]);}q.p(L,k);q.ring(120,'#8a3a2a',10);},0.42);
    A.side(d=>{const X=x=>-x*d;A.sh(0,4,210,24);
      // the curtain itself, gathered by a rope at the height of a man
      const cu=new Path2D();cu.moveTo(X(-230),H0);cu.lineTo(X(118),H0);cu.bezierCurveTo(X(96),-330,X(20),-214,X(-34),-166);cu.bezierCurveTo(X(6),-116,X(18),-40,X(24),14);cu.lineTo(X(-230),14);cu.closePath();f(cu,rd,3.6,14);
      A.in(cu,()=>{for(let i=0;i<9;i++){const x0=-214+i*42,x1=-180+i*17,x2=-216+i*29;for(const [w,c,o] of [[17,'rgba(90,4,40,0.5)',0],[7,'rgba(255,150,150,0.4)',14]]){b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.moveTo(X(x0+o),H0);b.bezierCurveTo(X(x0+o),-340,X(x1+o+12),-240,X(x1+o*0.5),-166);b.bezierCurveTo(X(x1+o*0.5),-110,X(x2+o),-40,X(x2+o),14);b.stroke();}}for(let y=H0+30;y<-190;y+=86)for(let i=0;i<7;i++){const x=-196+i*52+(Math.round((y-H0)/86)%2)*26;b.globalAlpha=0.3;f(zPo([[X(x),y-9],[X(x)+6,y],[X(x),y+9],[X(x)-6,y]]),gd,1,1);b.globalAlpha=1;}});b.strokeStyle=A.P.ink;b.lineWidth=3.6;b.stroke(cu);
      // gold fringe along the free edge
      for(let i=0;i<=22;i++){const u=i/22,v=1-u,p=q=>v*v*v*q[0]+3*v*v*u*q[1]+3*v*u*u*q[2]+u*u*u*q[3],x=p([118,96,20,-34]),y=p([H0,-330,-214,-166]);f(dLimb([[X(x),y],[X(x+7),y+9],[X(x+8),y+19]],8,6),gd,1.6,2);}
      for(let i=0;i<9;i++)f(dLimb([[X(-206+i*28),8],[X(-206+i*28),23]],11,8),gd,1.7,2);
      // the rope, a knot, and the tassel
      {const P=dBez([X(-232),-178],[X(-160),-140],[X(-90),-140],[X(-28),-170],18);l(P,A.P.ink,26);l(P,gd,20);b.save();b.lineCap='butt';for(let i=1;i<18;i++){const q=P[i];l([[q[0]-5,q[1]+9],[q[0]+5,q[1]-9]],'rgba(150,80,10,0.7)',3);}b.restore();f(dCirc(X(-34),-166,17),gd,2.8,5);f(dLimb([[X(-34),-152],[X(-36),-126]],7,7),gd,2,2);f(dCirc(X(-36),-118,12),'#ffe07a',2.4,3);f(zPo([[X(-46),-112],[X(-26),-112],[X(-18),-54],[X(-54),-54]]),gd,2.4,4);for(let i=-3;i<=3;i++)l([[X(-36+i*2.6),-108],[X(-36+i*5),-57]],'rgba(150,80,10,0.6)',2);}
      // a box in the wall. opening night, and they have been sitting there ever since
      {const x=X(-120),y=-262;b.save();b.translate(x,y);const o=new Path2D();o.moveTo(-54,40);o.lineTo(-54,-26);o.quadraticCurveTo(-54,-74,0,-74);o.quadraticCurveTo(54,-74,54,-26);o.lineTo(54,40);o.closePath();f(o,'#2a0818',3,2);A.in(o,()=>{dGlow(b,0,-20,74,'#ffb85a',0.6);for(const s of [-1,1]){const X2=s*22;f(zSm([[X2-19,44],[X2-16,6],[X2-6,-4],[X2+6,-4],[X2+16,6],[X2+19,44]]),s<0?'#33244e':'#a82a5a',2.2,4);l([[X2-9,20],[X2,8],[X2+9,20]],'#fff0d4',4.4);}});b.strokeStyle=A.P.ink;b.lineWidth=9;b.stroke(o);b.strokeStyle=gd;b.lineWidth=5.400;b.stroke(o);
        f(zPo([[-64,30],[64,30],[54,66],[-54,66]]),gd,2.8,6);for(let i=-3;i<=3;i++)f(zPo([[i*16-6,36],[i*16+6,36],[i*13.800+0,56]]),'#fff0d4',1.4,2);f(zRR(-68,24,136,10,4),'#ffe07a',2.4,3);
        f(dCirc(0,-76,15),gd,2.4,4);b.strokeStyle='#8a3a10';b.lineWidth=2.4;b.beginPath();b.arc(0,-78,6.5,0.3,Math.PI-0.3);b.stroke();for(const s of [-1,1]){b.beginPath();b.arc(s*5,-81,2.4,Math.PI,0);b.stroke();}b.restore();}
      // a floodlight at the foot of it
      f(zPo([[X(56),14],[X(62),-14],[X(104),-14],[X(110),14]]),'#4a3040',2.6,4);f(dEll(X(83),-15,22,8),'#fff2b0',2.2,2);A.beam(X(83),-16,X(10),-330,34,190,'#ffd890',0.16);glow(X(83),-18,70,'#ffe08a',0.6);});},
  // the chair. it has straps, and a machine that asks no questions
  kClinic(A){const {b,f,l,glow}=A,H0=A.top-110,tq='#3ab0a4',st='#c8d8de',dk='#5a7a86',wh='#fbfffa';
    A.emb(q=>{const k='#4ab8ac';q.ring(424,k,9);q.ring(396,k,3);q.fan(12,()=>q.s([[372,-30],[340,-40],[318,-22],[300,-8],[300,8],[318,22],[340,40],[372,30],[356,0]],k));q.s([[-150,-80],[-120,-150],[-60,-160],[0,-120],[60,-160],[120,-150],[150,-80],[130,20],[96,150],[56,150],[30,50],[0,20],[-30,50],[-56,150],[-96,150],[-130,20]],k);},0.4);
    A.side((d,X)=>{A.sh(0,4,186,22);
      // a tiled wall panel with his work on it
      f(zRR(-164,-330,328,302,16),'#d8f2ec',3,8);A.in(zRR(-164,-330,328,302,16),()=>{for(let i=-5;i<=5;i++)l([[i*32,-332],[i*32,-24]],'rgba(60,150,150,0.2)',2.4);for(let i=0;i<10;i++)l([[-166,-300+i*32],[166,-300+i*32]],'rgba(60,150,150,0.2)',2.4);});f(zRR(-172,-34,344,14,5),tq,2.6,4);f(zRR(-172,-340,344,14,5),tq,2.6,4);
      // two x-rays, lit from behind. compare them
      A.two(()=>{f(zRR(70,-306,82,100,7),st,2.8,5);f(zRR(77,-299,68,86,4),'#123848',2,2);});
      for(const s of [-1,1]){const x=s*111;dGlow(b,x,-256,58,'#7af0ff',0.5);b.save();b.beginPath();b.roundRect(x-34,-299,68,86,4);b.clip();const k='rgba(214,250,255,0.92)';if(s<0){for(const [y,q] of [[-272,1],[-242,-1]])for(let i=-3;i<=3;i++){b.fillStyle=k;b.beginPath();b.roundRect(x+i*9.200-3.700,y-9,7.400,17,2.4);b.fill();b.fillStyle='rgba(120,200,220,0.6)';b.beginPath();b.roundRect(x+i*9.200-2,y-q*17-7,4,13,2);b.fill();}}else{b.fillStyle=k;b.beginPath();b.ellipse(x,-262,20,22,0,0,TAU);b.fill();b.fillRect(x-12,-246,24,18);b.fillStyle='#123848';for(const e of [-1,1]){b.beginPath();b.ellipse(x+e*8,-264,5.4,6.4,0,0,TAU);b.fill();}for(let i=-1;i<=1;i++)b.fillRect(x+i*7-1,-243,2,13);b.fillStyle='#ff4a5a';b.beginPath();b.arc(x,-222,0,0,TAU);b.fill();}b.restore();}
      // the lamp: an arm from the ceiling, three bulbs
      l([[0,H0],[0,-318]],A.P.ink,13);l([[0,H0],[0,-318]],st,8);f(zRR(-26,-330,52,14,6),st,2.6,4);const lm=zSm([[-62,-286],[-46,-314],[0,-322],[46,-314],[62,-286],[0,-278]]);f(lm,wh,3,7);f(dEll(0,-285,58,11),'#fffbe0',2.4,2);for(const x of [-32,0,32])f(dEll(x,-285,13,6),'#ffffff',1.6,1);A.beam(0,-284,0,-40,96,230,'#f4ffe8',0.2);glow(0,-282,96,'#f4fff0',0.7);
      // two arms, two tools: the drill, and the pliers that still have hold of one
      A.two(k=>{const L=[[14,-26],[60,-40],[92,-112],[70,-178]];l(L,A.P.ink,15);l(L,st,9.500);for(const q of L.slice(1))f(dCirc(q[0],q[1],9),dk,2.4,3);});
      for(const s of [-1,1]){b.save();b.translate(s*66,-184);b.rotate(s*-0.62);if(s<0){f(zRR(-8,-14,16,30,5),tq,2.4,4);f(zPo([[-6,-14],[6,-14],[3,-26],[-3,-26]]),st,2,2);l([[0,-26],[0,-46]],A.P.ink,6);l([[0,-26],[0,-46]],'#eef6fa',3);for(let i=0;i<4;i++)l([[-3,-29-i*4],[3,-31-i*4]],A.P.ink,1.6);}else{for(const q of [-1,1])f(dLimb([[q*3,14],[q*7,-8],[q*3,-24],[q*5,-34]],8,5),st,2.2,3);f(dCirc(0,-10,5),dk,2,2);A.tooth(0,-42,10);b.fillStyle='#e8283e';b.beginPath();b.ellipse(0,-32,4,3,0,0,TAU);b.fill();}b.restore();}
      // the chair, seen from the front: high back, headrest, arms, footplate
      f(zPo([[-20,6],[-14,-34],[14,-34],[20,6]]),st,2.8,5);f(dEll(0,6,58,13),dk,2.8,4);f(dEll(0,1,52,10),st,2,3);
      A.two(()=>{f(zSm([[46,-92],[68,-96],[74,-86],[72,-54],[60,-50],[50,-58]]),dk,2.6,4);f(zRR(44,-104,36,16,8),tq,2.8,5);});
      f(zSm([[-40,-52],[-48,-120],[-44,-180],[-26,-196],[26,-196],[44,-180],[48,-120],[40,-52]]),tq,3.2,9);l([[-18,-188],[-20,-60]],'rgba(6,70,70,0.4)',3);l([[18,-188],[20,-60]],'rgba(6,70,70,0.4)',3);for(const y of [-160,-130,-100])for(const s of [-1,1])A.dot(s*19,y,2.8,'#8ae0d4');
      f(zSm([[-26,-198],[-30,-222],[-16,-234],[16,-234],[30,-222],[26,-198]]),tq,2.8,6);b.fillStyle='rgba(255,255,255,0.35)';b.beginPath();b.ellipse(-10,-224,9,4,-0.3,0,TAU);b.fill();
      f(zSm([[-52,-66],[-44,-78],[44,-78],[52,-66],[48,-40],[-48,-40]]),'#46c2b4',3,7);
      // the last patient left in a hurry. most of him
      f(zSm([[-12,-64],[-20,-58],[-14,-50],[-16,-36],[-8,-26],[-4,-40],[6,-44],[8,-22],[14,-20],[16,-46],[24,-54],[14,-66],[2,-60]]),'#e0283e',1.8,3);b.fillStyle='rgba(255,255,255,0.7)';b.beginPath();b.ellipse(-4,-57,4,1.8,0,0,TAU);b.fill();
      for(const [y,w] of [[-146,49],[-104,52]]){f(zRR(-w,y,w*2,13,3),'#8a5030',2.4,4);f(zRR(-10,y-3,20,19,3),'#ffcf4a',2.2,3);f(zRR(-5,y+2,10,9,1.5),'#8a5030',1.4,1);}A.two(()=>{f(zRR(48,-108,12,22,3),'#8a5030',2,3);});
      // trays, one each side: tools left, takings right
      A.two(()=>{l([[132,8],[132,-86]],A.P.ink,9);l([[132,8],[132,-86]],st,5.500);f(dEll(132,8,24,6),dk,2.4,2);f(zRR(96,-94,72,10,4),st,2.6,4);});
      for(const [x,h] of [[-154,30],[-142,38],[-130,34]]){l([[x,-94],[x,-94-h]],A.P.ink,5);l([[x,-94],[x,-94-h]],'#eef6fa',2.6);}f(dEll(-154,-126,5,3),'#eef6fa',1.5,1);l([[-142,-132],[-136,-138]],A.P.ink,3.4);f(dCirc(-112,-104,9),wh,2,3);l([[-117,-104],[-107,-104]],'#e0283e',3);
      f(zPo([[116,-96],[112,-134],[152,-134],[148,-96]]),'rgba(190,244,240,0.85)',2.4,4);for(const [x,y] of [[124,-104],[140,-104],[132,-114],[122,-122],[142,-122],[132,-132]])A.tooth(x,y,6.4);
      glow(0,-130,120,'#e8fff4',0.2);});},
  // the reading room: two bookcases facing each other, and the lectern in the middle, which has started without you
  kBook(A){const {b,f,l,R,glow}=A,wd='#9a5a48',w2='#6a3a3e',gd='#ffc83a',pp='#fff2d0',ink=A.P.ink,H=-428,C=['#c8344a','#3a7ab0','#e8a83a','#5a9a5a','#8a4ab8','#d86a3a','#3aa0a0','#d85a8a'];
    A.emb(q=>{const k='#b88af0';q.ring(424,k,8);q.ring(396,k,3);q.fan(16,i=>{if(i%2)q.p([[384,0],[356,-14],[322,0],[356,14]],k);else{q.l([[330,-18],[380,-18]],k,8);q.l([[330,0],[372,0]],k,8);q.l([[330,18],[380,18]],k,8);}});q.ring(292,k,4);for(const s of [-1,1]){q.s([[s*10,-96],[s*90,-136],[s*210,-110],[s*216,96],[s*96,70],[s*10,112]],k);for(let i=0;i<4;i++)q.l([[s*40,-60+i*36],[s*110,-82+i*36],[s*184,-66+i*36]],'#3a2060',8);}},0.42);
    // one plan for the shelves, so that left and right are the same books
    const SH=[];for(let s=0;s<4;s++){const row=[];let x=6;while(x<146){const w=11+R()*12,h=44+R()*26;row.push([x+w/2,w,h,C[Math.floor(R()*8)],R()]);x+=w+1.4;}SH.push(row);}
    A.side((d,X)=>{A.sh(0,4,200,24);
      f(zRR(-184,H,368,-H+8,8),w2,3.2,9);f(zRR(-168,H+14,336,-H-14,4),'#1e0e28',2,2);
      // the shelves run in behind the middle on both sides
      A.two(k=>{for(let s=0;s<4;s++){const y=-12-s*96;for(const [x,w,h,c,r] of SH[s]){if(x>158)continue;f(zRR(x-w/2,y-h,w,h,2.4),c,1.8,3);b.fillStyle='rgba(255,226,150,0.9)';b.fillRect(x-w/2+1.6,y-h*0.84,w-3.2,3);b.fillRect(x-w/2+1.6,y-h*0.2,w-3.2,3);if(r>0.8&&w>15){for(let i=-1;i<=1;i++)f(zPo([[x+i*4-2.2,y-h*0.6],[x+i*4+2.2,y-h*0.6],[x+i*4,y-h*0.6+7]]),pp,0.9,1);}}f(zRR(0,y,168,13,2),wd,2.2,4);}});
      // pillars with rings, and a top like a church
      A.two(()=>{f(zRR(154,H+6,30,-H+4,4),wd,2.8,6);for(const y of [-24,-120,-216,-312,-404]){f(zRR(149,y-7,40,14,4),gd,2,3);}for(let i=0;i<4;i++)f(zPo([[169,-90-i*96],[176,-72-i*96],[169,-54-i*96],[162,-72-i*96]]),'#c8344a',1.6,2);});
      f(zPo([[-198,H+8],[-198,H-14],[-60,H-22],[0,H-74],[60,H-22],[198,H-14],[198,H+8]]),wd,3.2,8);A.skull(0,H-24,21,'#f4e6cc','#2a1430');A.two(()=>{f(dCirc(184,H-26,14),gd,2.4,4);f(zPo([[34,H-10],[140,H-2],[140,H+2],[34,H+2]]),gd,1.4,2);});
      // a ladder up each side, on rails
      A.two(()=>{for(const x of [96,136]){l([[x,8],[x,-372]],ink,10);l([[x,8],[x,-372]],'#d89a5a',6);}for(let i=0;i<10;i++){l([[96,-18-i*37],[136,-18-i*37]],ink,8);l([[96,-18-i*37],[136,-18-i*37]],'#f0b870',4.6);}f(zRR(86,-380,60,9,4),gd,2,3);});
      // the lectern: an owl would be normal. it is a pair of hands
      f(zSm([[-52,10],[-34,-8],[-14,-20],[-12,-96],[12,-96],[14,-20],[34,-8],[52,10]]),wd,3,7);for(const y of [-30,-84])f(zRR(-18,y,36,10,4),gd,2.2,3);A.two(()=>{f(dLimb([[4,-92],[26,-112],[44,-132]],15,12),'#a8c0a0',2.4,4);for(let i=0;i<4;i++)f(dLimb([[40+i*6,-130+i*5],[52+i*6,-138+i*5],[60+i*4,-150+i*5]],8,6),'#a8c0a0',1.8,2);});
      // the book, open at your page
      A.two(()=>{f(zSm([[0,-126,1],[40,-146],[104,-138,1],[108,-220,1],[44,-232],[0,-212,1]]),'#5a2a8a',3,5);f(zSm([[0,-134,1],[40,-152],[96,-146,1],[99,-218,1],[44,-228],[0,-210,1]]),pp,2.2,4);for(let i=0;i<5;i++)l([[14,-202+i*13],[44,-214+i*13],[86,-207+i*13]],'rgba(110,60,80,0.5)',2.6);});
      // and it has a mouth where the pages meet
      const M=zSm([[-52,-196],[-24,-186],[0,-182],[24,-186],[52,-196],[40,-160],[0,-146],[-40,-160]]);f(M,'#3a0a24',2.6,2);A.in(M,()=>{f(zSm([[-15,-164],[15,-164],[12,-140],[-12,-140]]),'#e8385a',1.8,3);for(let i=-3;i<=3;i++){f(zPo([[i*13-6,-202],[i*13+6,-202],[i*13,-170-Math.abs(i)*4]]),'#ffffff',1.6,2);}});b.strokeStyle=ink;b.lineWidth=2.6;b.stroke(M);
      glow(0,-180,130,'#ffd890',0.4);
      // candles on the bottom shelf's edge, melted over the last reader's notes
      A.two(()=>{for(const [x,h] of [[70,38],[86,56],[54,24]]){f(zRR(x-7,8-h,14,h+2,3),'#fff0d0',2,4);}});for(const s of [-1,1]){for(const [x,h] of [[70,38],[86,56],[54,24]])A.flame(s*x,6-h,12);glow(s*70,-46,90,'#ffb84a',0.5);}});},
  // two galleons, stern on. they sank side by side and are still not speaking
  kDeep(A){const {b,f,l,glow}=A,wd='#7a543e',w2='#5a3a30',gd='#e8b03a',bn='#efe6d0',ink=A.P.ink,tn='#d8487e';
    A.emb(q=>{const k='#7ae0f0';q.ring(424,k,8);q.ring(394,k,3);q.fan(8,()=>{const P=[];for(let i=0;i<=20;i++){const u=i/20;P.push([120+u*240,Math.sin(u*5.4)*46*(0.4+u)]);}q.l(P,k,20);for(let i=4;i<20;i+=3)q.o(P[i][0],P[i][1],6,'#0e4a68');});q.ring(120,k,7);q.p([[-12,-96],[12,-96],[12,40],[60,10],[78,34],[0,96],[-78,34],[-60,10],[-12,40]],k);q.p([[-46,-66],[46,-66],[46,-48],[-46,-48]],k);},0.42);
    A.side((d,X)=>{A.sh(0,4,210,26);
      // the mast and the yard, the rags on it, and his flag
      l([[0,-250],[0,-478]],ink,20);l([[0,-250],[0,-478]],wd,14);l([[-3,-256],[-3,-470]],'rgba(255,220,180,0.3)',3);l([[-122,-432],[122,-432]],ink,14);l([[-122,-432],[122,-432]],'#a87a54',9);
      const sl=zPo([[-112,-428],[112,-428],[122,-344],[96,-316],[76,-340],[52,-304],[26,-332],[0,-300],[-26,-332],[-52,-304],[-76,-340],[-96,-316],[-122,-344]]);f(sl,'#c8d4c4',2.8,8);A.in(sl,()=>{A.skull(0,-378,28,'#2a2438','#c8d4c4');for(const s of [-1,1]){l([[s*34,-344],[s*-34,-318]],'#2a2438',8);l([[s*80,-426],[s*90,-330]],'rgba(60,90,90,0.3)',4);}});A.two(()=>{l([[116,-434],[136,-250]],'rgba(230,220,200,0.5)',2.2);l([[4,-476],[130,-254]],'rgba(230,220,200,0.4)',2);});
      // hull, seen from behind: broad at the top, a gallery of windows, a rudder
      const hu=zSm([[-128,-250,1],[-138,-196],[-128,-110],[-92,-24],[-60,14],[60,14],[92,-24],[128,-110],[138,-196],[128,-250,1]]);f(hu,wd,3.4,10);A.in(hu,()=>{for(let i=0;i<9;i++)l([[-150,-226+i*29],[0,-218+i*29],[150,-226+i*29]],'rgba(26,8,20,0.42)',3.4);b.fillStyle='rgba(60,170,140,0.38)';b.beginPath();b.ellipse(0,10,150,46,0,0,TAU);b.fill();for(const s of [-1,1])for(let i=0;i<6;i++)A.dot(s*(112-i*9),-206+i*34,3,'#2a1420');});b.strokeStyle=ink;b.lineWidth=3.4;b.stroke(hu);
      // the crest rail
      const cr=new Path2D();cr.moveTo(-142,-240);cr.lineTo(-146,-282);cr.quadraticCurveTo(-96,-268,-74,-292);cr.quadraticCurveTo(-40,-322,0,-322);cr.quadraticCurveTo(40,-322,74,-292);cr.quadraticCurveTo(96,-268,146,-282);cr.lineTo(142,-240);cr.closePath();f(cr,gd,3,7);A.skull(0,-282,22,bn,'#2a1a20');A.two(()=>{f(dCirc(98,-257,8),'#e83a5a',2,3);f(dCirc(58,-270,8),'#4ae0ff',2,3);
        // stern lanterns, still lit, by what swam into them
        l([[132,-282],[132,-300]],ink,6);f(zSm([[118,-302],[116,-334],[132,-346],[148,-334],[146,-302]]),'rgba(150,250,255,0.9)',2.6,3);f(zPo([[116,-336],[132,-358],[148,-336]]),gd,2.2,3);f(dEll(132,-318,7,5),'#ffb02a',1.6,2);f(zPo([[138,-318],[146,-324],[146,-312]]),'#ffb02a',1.4,1);});for(const s of [-1,1])glow(s*132,-320,80,'#7af4ff',0.6);
      // the cabin windows. the captain is in; so are his tenants
      f(zRR(-104,-214,208,60,8),gd,2.8,5);for(let i=-2;i<=2;i++){const x=i*39,p=new Path2D();p.moveTo(x-15,-160);p.lineTo(x-15,-190);p.quadraticCurveTo(x-15,-208,x,-208);p.quadraticCurveTo(x+15,-208,x+15,-190);p.lineTo(x+15,-160);p.closePath();f(p,i?'#ffd86a':'#9af4ff',2.2,2);if(!i){b.save();b.clip(p);A.skull(x,-178,11,'#1a2a40','#9af4ff');f(zPo([[x-15,-190],[x,-204],[x+15,-190],[x+10,-186],[x-10,-186]]),'#1a2a40',1,1);b.restore();}l([[x,-208],[x,-160]],ink,2);l([[x-15,-184],[x+15,-184]],ink,2);}glow(0,-184,130,'#ffd070',0.35);
      // what holds them down: an arm out of each gun port, wrapped the same way
      const pt=(x,y)=>{f(zRR(x-17,y-15,34,30,4),gd,2.4,4);b.fillStyle='#0a0a1c';b.beginPath();b.roundRect(x-12,y-10,24,20,3);b.fill();};A.two(()=>{pt(38,-116);pt(84,-116);
        const P=dBez([84,-114],[150,-104],[176,-30],[138,-4],18).concat(dBez([138,-4],[112,8],[108,-24],[126,-28],8).slice(1));f(dLimb(P,23,6),tn,2.6,6);for(let i=3;i<P.length-5;i+=2){const q=P[i],n=P[i+1],a=Math.atan2(n[1]-q[1],n[0]-q[0])+Math.PI/2;f(dCirc(q[0]+Math.cos(a)*5,q[1]+Math.sin(a)*5,4.600-i*0.14),'#ffc4dc',1.4,1);}});
      f(zPo([[-15,-92],[15,-92],[20,18],[-20,18]]),w2,2.8,6);for(const y of [-70,-30])f(zRR(-20,y,40,9,3),gd,2,3);
      // the anchor nobody dropped in time, and gold where the floor gave way
      A.two(()=>{for(const [x,h,k] of [[172,64,'#ff7aa8'],[196,40,'#ffb02a'],[150,34,'#ffb02a']])for(const q of [-0.5,0,0.5])f(dLimb([[x,16],[x+q*h*0.3,16-h*0.5],[x+q*h*0.9,16-h*(1-Math.abs(q)*0.3)]],11,7),k,2,4);});
      for(let j=2;j>=0;j--)for(let i=0;i<7-j*2;i++){const u=i-(6-j*2)/2;f(dEll(u*18,18-j*7,11,4.6),(i+j)%2?'#ffd75a':gd,1.7,2);}});
    for(let i=-2;i<=2;i++)A.beam(A.mid*i*0.36,A.top-20,A.mid*i*0.5,40,46,130,'#8af8ff',0.06);},
  // two dead trees with one web each. she keeps the pantry at eye level
  kWeb(A){const {b,f,l,glow}=A,H0=A.top-110,wd='#5a4062',ink=A.P.ink,sk='rgba(244,238,255,',cc='#ece4f8';
    A.emb(q=>{const k='#c89af0';for(const r of [424,340,256,172,92]){b.strokeStyle=k;b.lineWidth=r>400?9:5;b.beginPath();for(let i=0;i<=12;i++){const a=i/12*TAU,x=Math.cos(a)*r,y=Math.sin(a)*r;if(!i)b.moveTo(x,y);else{const m=(i-0.5)/12*TAU;b.quadraticCurveTo(Math.cos(m)*r*0.84,Math.sin(m)*r*0.84,x,y);}}b.stroke();}q.fan(12,()=>q.l([[0,0],[424,0]],k,5));q.p([[-60,-120],[60,-120],[0,0]],'#ff4a7a');q.p([[-60,120],[60,120],[0,0]],'#ff4a7a');},0.42);
    A.side((d,X)=>{A.sh(0,4,200,24);
      // the tree: one trunk, two arms, held up like somebody being robbed
      const tr=zSm([[-96,14],[-58,-22],[-44,-90],[-50,-150],[-92,-226],[-138,-300],[-150,-404,1],[-122,-318],[-76,-262],[-40,-214],[-26,-196],[0,-190],[26,-196],[40,-214],[76,-262],[122,-318],[150,-404,1],[138,-300],[92,-226],[50,-150],[44,-90],[58,-22],[96,14],[44,4],[0,12],[-44,4]]);
      A.two(()=>{for(const L of [[[118,-296],[168,-330],[186,-388]],[[134,-344],[104,-396],[108,-440]],[[84,-240],[140,-236],[178,-262]]])f(dLimb(dBez(L[0],L[1],L[1],L[2],10),20,4),wd,2.6,5);});
      f(tr,wd,3.4,10);A.in(tr,()=>{A.two(()=>{for(const [x,k] of [[12,0.5],[28,0.35]])l([[x*1.8,8],[x,-90],[x*0.8,-190]],'rgba(20,4,32,'+k+')',4);l([[54,-160],[96,-236],[134,-312]],'rgba(20,4,32,0.45)',4);l([[44,-30],[34,-100],[42,-150]],'rgba(230,190,255,0.22)',4);});});b.strokeStyle=ink;b.lineWidth=3.4;b.stroke(tr);
      // the hollow bites
      const h=zSm([[-30,-104],[-24,-138],[0,-150],[24,-138],[30,-104],[22,-70],[0,-60],[-22,-70]]);f(h,'#16061e',3,2);A.in(h,()=>{dGlow(b,0,-100,46,'#ff3a8a',0.7);for(let i=-2;i<=2;i++){f(zPo([[i*11-6,-152+Math.abs(i)*6],[i*11+6,-152+Math.abs(i)*6],[i*11,-116+Math.abs(i)*3]]),'#f4e8d8',1.7,2);f(zPo([[i*10-5.5,-56-Math.abs(i)*4],[i*10+5.5,-56-Math.abs(i)*4],[i*10,-86-Math.abs(i)*2]]),'#f4e8d8',1.7,2);}});b.strokeStyle=ink;b.lineWidth=3;b.stroke(h);
      // the web, between the arms, exactly in the middle
      const cx=0,cy=-316,n=16,rr=i=>[128,112,120,112][i%4]*(i===4?0.9:1);const P=i=>{const a=(i%n)/n*TAU;return [Math.cos(a)*rr(i%n),Math.sin(a)*rr(i%n)*0.98];};
      dGlow(b,cx,cy,150,'#c86aff',0.3);for(let i=0;i<n;i++){const p=P(i);l([[cx,cy],[cx+p[0]*1.06,cy+p[1]*1.06]],sk+'0.75)',1.9);}for(let k=1;k<9;k++){b.strokeStyle=sk+(0.8-k*0.04)+')';b.lineWidth=1.7;b.beginPath();for(let i=0;i<=n;i++){const p=P(i),q=P(i+n-1),u=k/9;if(!i)b.moveTo(cx+p[0]*u,cy+p[1]*u);else b.quadraticCurveTo(cx+(p[0]+q[0])/2*u*0.86,cy+(p[1]+q[1])/2*u*0.86,cx+p[0]*u,cy+p[1]*u);}b.stroke();}
      for(let i=0;i<n;i+=2)for(const u of [0.45,0.78]){const p=P(i);b.fillStyle='rgba(255,255,255,0.95)';b.beginPath();b.arc(cx+p[0]*u,cy+p[1]*u,2.6,0,TAU);b.fill();}
      f(zPo([[-17,-346],[17,-346],[0,-316]]),'#ff2a5a',2.4,3);f(zPo([[-17,-286],[17,-286],[0,-316]]),'#ff2a5a',2.4,3);
      // the larder: two a side, wrapped by the same hands. a hat on one, a shoe on the other
      const co=(x,y0,y,r)=>{l([[x,y0],[x,y-r*1.5]],sk+'0.85)',2.4);const q=zSm([[x-r*0.34,y-r*1.6],[x+r*0.34,y-r*1.6],[x+r,y-r*0.5],[x+r*0.86,y+r],[x,y+r*1.7],[x-r*0.86,y+r],[x-r,y-r*0.5]]);f(q,cc,2.8,7);A.in(q,()=>{for(let i=0;i<9;i++)l([[x-r*1.2,y-r*1.5+i*r*0.38],[x,y-r*1.24+i*r*0.38],[x+r*1.2,y-r*1.5+i*r*0.38]],'rgba(110,80,150,0.42)',2.2);b.fillStyle='rgba(120,60,140,0.24)';b.beginPath();b.ellipse(x,y-r*0.3,r*0.5,r*0.6,0,0,TAU);b.fill();b.beginPath();b.ellipse(x,y+r*0.16,r*0.2,r*0.12,0,0,TAU);b.fill();});};
      // eggs. they are due any minute
      A.two(()=>{for(const [x,r] of [[74,16],[126,18],[100,24]]){f(dEll(x,8-r*0.8,r,r*0.98),'#fbf6ff',2.4,5);b.fillStyle='rgba(180,40,130,0.5)';b.beginPath();b.ellipse(x,10-r*0.8,r*0.5,r*0.56,0,0,TAU);b.fill();for(let i=0;i<3;i++)l([[x+r*0.3,8-r*0.8+(i-1)*r*0.26],[x+r*0.62,8-r*0.8+(i-1)*r*0.42]],'rgba(120,20,90,0.6)',1.7);}});for(const s of [-1,1])glow(s*100,-6,80,'#ff5ab0',0.4);
      A.two(()=>{for(const [x0,y0,x1,y1] of [[56,-26,150,14],[50,-60,170,10]])l([[x0,y0],[(x0+x1)/2,(y0+y1)/2+16],[x1,y1]],sk+'0.5)',1.7);});});},
  // family tomb, no vacancies. the light is on because nobody in there sleeps
  kGrave(A){const {b,f,l,glow}=A,st='#8494a4',s2='#5a6a7a',dk='#404e5e',bn='#efe6d0',gr='#4affb8',ink=A.P.ink;
    A.emb(q=>{const k='#4ab890';q.ring(424,k,9);q.ring(392,k,3);q.fan(12,i=>{if(i%2)q.p([[384,0],[352,-12],[300,0],[352,12]],k);else{q.l([[300,0],[372,0]],k,13);for(const s of [-1,1]){q.o(376,s*9,10,k);q.o(296,s*9,10,k);}}});q.ring(270,k,4);q.s([[-120,-60],[-100,-150],[0,-190],[100,-150],[120,-60],[84,10],[70,90],[-70,90],[-84,10]],k);for(const s of [-1,1])q.o(s*52,-60,34,'#123038');q.p([[0,-22],[-16,14],[16,14]],'#123038');for(const x of [-34,0,34])q.l([[x,50],[x,88]],'#123038',9);},0.42);
    A.side((d,X)=>{A.sh(0,4,200,24);
      // two crosses behind, two stones in front, the same family name on all of them
      A.two(()=>{f(zPo([[158,8],[158,-86],[136,-86],[136,-108],[158,-108],[158,-134],[182,-134],[182,-108],[204,-108],[204,-86],[182,-86],[182,8]]),s2,2.6,6);});
      // three steps, walls, a roof with a head on it
      for(const [w,y,k] of [[142,-4,s2],[130,-18,'#6a7a8a'],[118,-32,'#7a8a9a']])f(zRR(-w,y,w*2,17,3),k,2.4,4);
      f(zPo([[-100,-30],[-100,-232],[100,-232],[100,-30]]),dk,3,8);for(let r=0;r<7;r++)for(let i=-4;i<4;i++)l([[i*26+(r%2?13:0),-50-r*27],[i*26+(r%2?13:0)+20,-50-r*27]],'rgba(10,20,34,0.4)',2);
      f(zPo([[-130,-248],[0,-336],[130,-248]]),st,3.2,9);f(zPo([[-100,-254],[0,-320],[100,-254]]),s2,2,3);f(zRR(-136,-254,272,22,4),'#98a8b6',2.8,5);for(let i=-5;i<=5;i++)A.skull(i*23,-242,7,bn,'#1a2632');
      A.skull(0,-284,24,bn,'#101a24');A.two(()=>{f(zSm([[26,-282],[44,-300],[78,-296],[98,-272],[78,-282],[64,-272],[52,-280],[38,-270]]),bn,1.8,3);});
      f(zPo([[-10,-336],[-10,-352],[-26,-352],[-26,-366],[-10,-366],[-10,-388],[10,-388],[10,-366],[26,-366],[26,-352],[10,-352],[10,-336]]),st,2.6,4);
      A.two(()=>{for(const x of [58,88]){f(zPo([[x-12,-36],[x-10,-222],[x+10,-222],[x+12,-36]]),'#a4b4c2',2.6,6);for(const o of [-5,0,5])l([[x+o,-46],[x+o,-212]],'rgba(20,30,50,0.32)',2);f(zRR(x-17,-234,34,16,3),'#b4c4d0',2.2,4);f(zRR(x-17,-44,34,14,3),'#b4c4d0',2.2,4);}});
      // the way in. it is not empty and it is not shut
      const dr=new Path2D();dr.moveTo(-38,-32);dr.lineTo(-38,-150);dr.quadraticCurveTo(-36,-190,0,-212);dr.quadraticCurveTo(36,-190,38,-150);dr.lineTo(38,-32);dr.closePath();f(dr,'#04090e',3,1);A.in(dr,()=>{const g=b.createLinearGradient(0,-200,0,-30);g.addColorStop(0,'rgba(74,255,184,0.05)');g.addColorStop(1,'rgba(74,255,184,0.7)');b.fillStyle=g;b.fillRect(-40,-214,80,186);
        // he holds the bars from the inside
        f(zSm([[-26,-28],[-24,-98],[-14,-118],[14,-118],[24,-98],[26,-28]]),'#16302e',2,3);A.skull(0,-124,19,bn,'#0a1a18');for(const s of [-1,1])dGlow(b,s*7.600,-126,12,gr,0.9);A.two(()=>f(dLimb([[20,-92],[24,-80],[15,-72]],9,7),'#16302e',1.6,2));});
      for(const x of [-26,-13,0,13,26]){l([[x,-34],[x,-200+Math.abs(x)*1.2]],ink,6.4);l([[x,-34],[x,-200+Math.abs(x)*1.2]],'#6a7a8a',3.2);}for(const y of [-62,-148]){l([[-37,y],[37,y]],ink,7);l([[-37,y],[37,y]],'#6a7a8a',3.8);}
      A.two(()=>{for(let i=0;i<4;i++){l([[8,-79+i*5],[18,-78+i*5]],ink,5.4);l([[8,-79+i*5],[18,-78+i*5]],bn,3.2);}});b.strokeStyle=ink;b.lineWidth=8;b.stroke(dr);b.strokeStyle='#a4b4c2';b.lineWidth=4.6;b.stroke(dr);f(zRR(-9,-114,18,20,3),'#d8a83a',2.4,4);A.dot(0,-105,3.4,'#2a1a10');
      // candelabra: three lights each, all green
      A.two(()=>{l([[124,-14],[124,-124]],ink,10);l([[124,-14],[124,-124]],'#6a5a7a',6);f(dEll(124,-14,19,6),'#6a5a7a',2.2,3);for(const [x,y] of [[98,-134],[124,-154],[150,-134]]){l([[124,-104],[x,-100],[x,y+18]],ink,7.6);l([[124,-104],[x,-100],[x,y+18]],'#6a5a7a',4);f(zRR(x-6,y-9,12,28,2),'#e8f0e0',2,3);f(zSm([[x-7,y-9],[x+7,y-9],[x+6,y+4],[x+2,y],[x-1,y+9],[x-6,y+2]]),'#f8fff0',1.3,1);}});for(const s of [-1,1]){for(const [x,y] of [[98,-134],[124,-154],[150,-134]])A.flame(s*x,y-12,13,gr);glow(s*124,-150,100,gr,0.45);}
      // stones, and the neighbours' hands
      A.two(()=>{const p=new Path2D();p.moveTo(130,14);p.lineTo(130,-32);p.quadraticCurveTo(130,-60,156,-60);p.quadraticCurveTo(182,-60,182,-32);p.lineTo(182,14);p.closePath();f(p,st,2.6,6);for(const y of [-38,-28,-18])l([[142,y],[170,y]],'rgba(16,24,40,0.5)',3.4);f(dEll(156,16,40,8),'#3e362e',2.2,3);f(zSm([[128,8],[132,-6],[138,4],[146,-2],[150,10]]),'#4a9a72',1.5,2);});
      for(const s of [-1,1])f(dEll(s*100,16,26,8),'#3e362e',2.2,3);
      glow(0,-80,140,gr,0.4);});},
  // the kitchen at the end of the world. today: soup. it knows your name
  kPit(A){const {b,f,l,glow}=A,rk='#6a3034',r2='#48202a',hn='#e0c49c',ink=A.P.ink;
    A.emb(q=>{const k='#ff8a2a';q.ring(424,k,9);q.ring(392,k,3);q.fan(16,()=>q.p([[384,-22],[384,22],[318,0]],k));q.ring(300,k,4);q.s([[-104,-40],[-90,-120],[0,-150],[90,-120],[104,-40],[74,16],[58,96],[-58,96],[-74,16]],k);for(const s of [-1,1]){q.s([[s*70,-110],[s*150,-120],[s*214,-190],[s*196,-90],[s*96,-50]],k);q.p([[s*18,-32],[s*76,-60],[s*66,-6]],'#2a0a0c');}q.p([[0,0],[-14,30],[14,30]],'#2a0a0c');for(const x of [-30,0,30])q.l([[x,60],[x,94]],'#2a0a0c',9);},0.5);
    const lava=(L,w)=>{l(L,'#7a1408',w+12);l(L,'#ff5a1a',w);l(L,'#ffb03a',w*0.55);l(L,'#fff0a0',w*0.2);};
    A.side((d,X)=>{A.sh(0,6,206,26);
      // a hearth cut out of one rock, with his head for a mantelpiece
      const bk=zPo([[-186,12],[-176,-120],[-150,-236],[-128,-300],[-70,-344],[0,-352],[70,-344],[128,-300],[150,-236],[176,-120],[186,12]]);f(bk,rk,3.6,13);A.in(bk,()=>{A.two(()=>{for(const [x,y] of [[150,-60],[120,-150],[140,-206],[96,-276],[156,-120]]){f(zPo([[x-26,y-12],[x+18,y-18],[x+30,y+4],[x+8,y+18],[x-24,y+12]]),r2,1.6,3);}});});b.strokeStyle=ink;b.lineWidth=3.6;b.stroke(bk);
      // the fire comes down both sides of it into two gutters
      A.two(()=>{lava([[112,-318],[128,-250],[124,-170],[146,-90],[148,8]],20);f(dEll(150,12,38,9),'#ff7a1a',2.4,2);b.fillStyle='#ffe07a';b.beginPath();b.ellipse(150,11,22,4,0,0,TAU);b.fill();});for(const s of [-1,1])glow(s*138,-120,150,'#ff6a1a',0.5);
      // horns
      A.two(()=>{f(zSm([[62,-330],[112,-336],[158,-372],[176,-432],[164,-480,1],[150,-428],[118,-398],[66,-392]]),hn,3.2,10);for(let i=0;i<6;i++)l([[80+i*13,-336-i*i*2.2],[78+i*11.5,-392-i*i*1.1]],'rgba(110,50,30,0.55)',3);l([[74,-338],[116,-344],[154,-378]],'rgba(255,120,40,0.6)',4);});
      // the brow and the two hot sockets
      const sk=zSm([[-104,-250],[-112,-310],[-84,-366],[0,-388],[84,-366],[112,-310],[104,-250],[62,-232],[0,-226],[-62,-232]]);f(sk,'#7a3a3e',3.2,10);A.two(()=>{const e=zSm([[20,-286],[34,-318],[78,-326],[88,-304],[70,-276],[36,-270]]);f(e,'#2a0610',2.8,2);b.save();b.clip(e);dGlow(b,54,-292,40,'#ff8a1a',1);dGlow(b,54,-288,20,'#fff0a0',0.9);b.restore();f(zSm([[14,-306],[40,-336],[88,-342],[98,-326],[60,-324],[28,-306]]),'#5a262e',2.2,4);});f(zPo([[0,-276],[11,-250],[0,-256],[-11,-250]]),'#2a0610',2,1);for(const s of [-1,1])glow(s*54,-294,80,'#ff7a1a',0.55);
      // the mouth is the oven
      const mo=new Path2D();mo.moveTo(-104,8);mo.lineTo(-108,-150);mo.quadraticCurveTo(-104,-232,0,-236);mo.quadraticCurveTo(104,-232,108,-150);mo.lineTo(104,8);mo.closePath();f(mo,'#2a060c',3.4,2);A.in(mo,()=>{const g=b.createLinearGradient(0,-236,0,8);g.addColorStop(0,'rgba(255,60,10,0.15)');g.addColorStop(1,'rgba(255,120,20,0.95)');b.fillStyle=g;b.fillRect(-110,-240,220,250);for(let i=-4;i<=4;i++){const x=i*23,y=-238+i*i*2.1;f(zPo([[x-11,y-8],[x+11,y-8],[x,y+50-Math.abs(i)*5]]),hn,2.4,4);}});b.strokeStyle=ink;b.lineWidth=3.4;b.stroke(mo);
      for(const [x,q] of [[-74,52],[74,52],[-40,36],[40,36],[0,30]])A.flame(x,8,q);
      // the cauldron, on two chains, with a face of its own
      A.two(()=>{for(let i=0;i<4;i++){b.strokeStyle=ink;b.lineWidth=8;b.beginPath();b.ellipse(60,-178+i*21,i%2?3.4:7,13,0,0,TAU);b.stroke();b.strokeStyle='#a898a8';b.lineWidth=4;b.stroke();}});
      const po=zSm([[-72,-104],[-82,-60],[-58,-14],[0,-2],[58,-14],[82,-60],[72,-104]]);f(po,'#4a4254',3.4,10);A.in(po,()=>{b.fillStyle='rgba(255,110,30,0.4)';b.beginPath();b.ellipse(0,0,78,26,0,0,TAU);b.fill();});f(dEll(0,-106,80,17),'#6a6076',3,5);b.fillStyle='#7ae03a';b.beginPath();b.ellipse(0,-106,67,11.500,0,0,TAU);b.fill();for(const [x,r] of [[-44,7],[-22,9],[22,9],[44,7],[0,6]]){b.fillStyle='#c8ff7a';b.beginPath();b.arc(x,-109,r,0,TAU);b.fill();b.strokeStyle='rgba(20,60,10,0.7)';b.lineWidth=1.8;b.stroke();}
      A.two(()=>{b.fillStyle='#ff9a2a';b.beginPath();b.moveTo(12,-72);b.lineTo(42,-84);b.lineTo(36,-62);b.closePath();b.fill();});b.fillStyle='#ff9a2a';b.beginPath();b.moveTo(-40,-48);for(let i=0;i<=8;i++)b.lineTo(-40+i*10,-48+(i%2?11:0));b.quadraticCurveTo(0,-8,-40,-48);b.fill();
      // somebody is still asking for the bill
      glow(0,-116,90,'#8aff3a',0.45);
      // tools of the trade: one long fork each side
      A.two(()=>{l([[178,8],[178,-196]],ink,10);l([[178,8],[178,-196]],'#8a5a3a',6);f(zPo([[162,-236],[166,-236],[168,-206],[175,-204],[176,-246],[180,-246],[181,-204],[188,-206],[190,-236],[194,-236],[192,-196],[164,-196]]),'#c8b8c8',2.2,4);});});},
  // it has already bitten down on this one: two jaws standing in the sand, and what they were busy with
  kVoid(A){const {b,f,l,R,glow}=A,gm='#a8307a',g2='#7a1c5a',tt='#fbeed4',ink=A.P.ink;
    A.emb(q=>{const k='#ff6ac8';q.ring(424,k,9);q.fan(24,i=>q.p([[404,-34],[404,34],[i%2?320:352,0]],k));q.ring(300,k,4);q.s([[-290,0],[-150,-120],[0,-150],[150,-120],[290,0],[150,120],[0,150],[-150,120]],k);q.o(0,0,112,'#1a0420');q.o(0,0,40,k);},0.42);
    const BP=[];for(let i=0;i<9;i++)BP.push([R(),R(),5+R()*8]);
    A.side((d,X)=>{A.sh(0,6,210,26);glow(0,-210,260,'#ff4ab8',0.34);
      // the ring of gum, thickest at the bottom
      const gu=new Path2D();gu.ellipse(0,-214,184,226,0,0,TAU);const inr=new Path2D();inr.ellipse(0,-214,118,154,0,0,TAU);
      f(gu,gm,3.8,14);b.save();b.clip(gu);A.two(()=>{for(const [u,v,r] of BP){const a=-1.45+u*2.9,q=0.74+v*0.2,x=Math.cos(a)*184*q,y=-214+Math.sin(a)*226*q;if(x<8)continue;b.fillStyle='rgba(40,0,40,0.35)';b.beginPath();b.arc(x+2,y+3,r,0,TAU);b.fill();b.fillStyle='#d85aa4';b.beginPath();b.arc(x,y,r*0.9,0,TAU);b.fill();b.fillStyle='rgba(255,230,245,0.75)';b.beginPath();b.arc(x-r*0.3,y-r*0.35,r*0.24,0,TAU);b.fill();}});b.strokeStyle='rgba(255,190,230,0.4)';b.lineWidth=8;b.beginPath();b.ellipse(0,-214,170,212,0,Math.PI*1.08,Math.PI*1.92);b.stroke();b.restore();b.strokeStyle=ink;b.lineWidth=3.8;b.stroke(gu);
      // the throat: further in, further down, and there are more rings than there should be
      f(inr,'#1c0420',3.4,2);A.in(inr,()=>{for(let i=0;i<5;i++){const u=1-i*0.18;b.fillStyle=['#5a1450','#46104a','#320a40','#1e0630','#0a0014'][i];b.beginPath();b.ellipse(0,-214+i*3,116*u,152*u,0,0,TAU);b.fill();b.strokeStyle='rgba(255,120,210,'+(0.5-i*0.07)+')';b.lineWidth=3;b.stroke();}dGlow(b,0,-204,54,'#ff5ac8',0.8);
        });
      // teeth all round, every one with a root, all pointing at the middle
      for(let i=0;i<18;i++){const a=(i+0.5)/18*TAU,x=Math.cos(a)*122,y=-214+Math.sin(a)*158,z=i%2?40:58;b.save();b.translate(x,y);b.rotate(Math.atan2(-214-y,-x)+Math.PI/2);f(zSm([[-15,10],[-12,-z*0.36],[-3,-z*0.84],[0,-z,1],[3,-z*0.84],[12,-z*0.36],[15,10]]),tt,2.6,6);l([[-5,0],[-3,-z*0.5]],'rgba(255,255,255,0.9)',3);f(zSm([[-21,14],[-17,1],[-7,5],[0,0],[7,5],[17,1],[21,14],[0,20]]),'#c84a94',2.2,3);b.restore();}
      glow(0,-74,70,'#ff9a4a',0.45);
      // what it stands on: claws, holding the edge of the planet
      A.two(()=>{for(const [x,z] of [[150,62],[112,50],[180,44]]){f(dLimb(dBez([x*0.72,-34],[x*0.96,-z],[x*1.02,-z*0.4],[x,10],10),24,17),g2,2.8,6);f(zSm([[x-11,0],[x+11,0],[x+8,14],[x+2,28,1],[x-8,14]]),tt,2.2,4);}});});},
};
// the flickering and breathing lights of each home: [outward x, y, size, colour, how: 0 breath, 1 candle, 2 lamp, 3 deep pulse]
const ARENA_LIT={kSlime:[[0,-120,190,'#a8ff3a',0]],kSpore:[[0,-218,130,'#ffb03a',1],[0,-30,90,'#ff8a3a',1],[118,-122,60,'#ffd04a',3],[-118,-122,60,'#ffd04a',3]],kVault:[[0,-178,190,'#ffc83a',3],[0,-14,80,'#ffd86a',0]],kCake:[[0,-250,150,'#ffb84a',1]],kWash:[[0,-152,150,'#8af0ff',2],[0,-396,70,'#ffb82a',0]],
  kFrost:[[0,-80,150,'#8af0ff',0],[0,-300,120,'#8ac8ff',0]],kStage:[[0,-300,190,'#ff9a5a',0]],kClinic:[[0,-284,150,'#e8fff4',2],[-111,-256,70,'#7af0ff',2],[111,-256,70,'#7af0ff',2]],kBook:[[0,-180,150,'#ffd890',3],[70,-46,90,'#ffb84a',1],[-70,-46,90,'#ffb84a',1]],kDeep:[[0,-184,130,'#ffd070',1],[132,-320,70,'#7af4ff',3],[-132,-320,70,'#7af4ff',3]],kWeb:[[0,-100,90,'#ff3a8a',3],[0,-316,190,'#c86aff',0],[100,-6,80,'#ff5ab0',3],[-100,-6,80,'#ff5ab0',3]],
  kGrave:[[124,-160,120,'#4affb8',1],[-124,-160,120,'#4affb8',1],[0,-100,130,'#4affb8',3]],kPit:[[0,-60,170,'#ff6a1a',1],[130,-140,130,'#ff5a1a',3],[-130,-140,130,'#ff5a1a',3],[0,-290,90,'#ff9a2a',3]],kVoid:[[0,-214,250,'#ff4ab8',3],[0,-70,80,'#ff9a4a',1]]};
/* two pieces, the same on the left as on the right, and he stands exactly between them */
const ARENA_EDGE={kFrost:215,kStage:270,kBook:215,kPit:215,kVoid:205,kVault:200,kWash:200};
function arenaFit(w,h,st){const s=Math.min(h/860,Math.max(0.42,w/1180)*1.05),off=Math.max(w*0.335,w/2-190*s),q=0.88,E=ARENA_EDGE[st];return {s,cx:w/2,off,at:()=>({o:E?Math.max(off,w/2-E*q*s*0.9):Math.max(off,w/2-168*s),q,y:0})};}
function arenaPaint(b,D,w,h,hz){const F=ARENA[D.st];if(!F)return;D._fl=[];const P=D.P,{s,cx,at}=arenaFit(w,h,D.st),R=dRng(D.seed+5),A={b,P,R,w:w/s,hz:hz/s,mid:w/2/s,top:-hz/s,
    f:(p,c,lw=2.4,d=5)=>dFill(b,p,c,{d,lw}),l:(L,c,lw)=>{b.lineCap=b.lineJoin='round';b.strokeStyle=c;b.lineWidth=lw;b.beginPath();if(L.length===3){b.moveTo(...L[0]);b.quadraticCurveTo(2*L[1][0]-(L[0][0]+L[2][0])/2,2*L[1][1]-(L[0][1]+L[2][1])/2,...L[2]);}else for(const q of L)b.lineTo(q[0],q[1]);b.stroke();},
    in:(p,fn)=>{b.save();b.clip(p);fn();b.restore();},glow:(x,y,r,c,a)=>dGlow(b,x,y,r,c,a),dot:(x,y,r,c)=>dFill(b,dCirc(x,y,r),c,{d:Math.max(1.4,r*0.3),lw:1.6}),
    sh:(x,y,rx,ry)=>{const g=b.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,dA(P.s0,0.7));g.addColorStop(0.6,dA(P.s0,0.42));g.addColorStop(1,dA(P.s0,0));b.save();b.translate(x+16,y+7);b.scale(rx*1.2,ry*1.25);b.fillStyle=g;b.fillRect(-1,-1,2,2);b.restore();},
    // drawn once for the right half, and once more for the left
    two:fn=>{for(const k of [1,-1]){b.save();b.scale(k,1);fn(k);b.restore();}},
    // his mark, let into the floor in front of him
    emb:(fn,a=0.5)=>{b.save();b.translate(0,128);b.scale(1,0.24);b.globalAlpha=a;b.lineCap=b.lineJoin='round';fn({ring:(r,c,w)=>{b.strokeStyle=c;b.lineWidth=w;b.beginPath();b.arc(0,0,r,0,TAU);b.stroke();},fan:(n,g)=>{for(let i=0;i<n;i++){b.save();b.rotate(i/n*TAU);g(i);b.restore();}},p:(L,c)=>{b.fillStyle=c;b.fill(zPo(L));},s:(L,c)=>{b.fillStyle=c;b.fill(zSm(L));},o:(x,y,r,c,ry)=>{b.fillStyle=c;b.beginPath();b.ellipse(x,y,r,ry||r,0,0,TAU);b.fill();},l:(L,c,w)=>{b.strokeStyle=c;b.lineWidth=w;b.beginPath();L.forEach(q=>b.lineTo(q[0],q[1]));b.stroke();}});b.restore();},
    ox:0,q:1,oy:0,// a fire is never painted: it is only written down where it burns, and burns live
    flame:(x,y,q,c='#ff9a2a')=>{(D._fl||(D._fl=[])).push([cx+A.ox+x*s*A.q,hz+14*s+A.oy+y*s*A.q,q*s*A.q,c]);},
    coins:(x,y,r,n)=>{for(let i=0;i<n;i++){const X=x+Math.sin(i*2.3)*2.6,Y=y-i*r*0.3;dFill(b,(()=>{const p=new Path2D();p.ellipse(X,Y,r,r*0.4,0,0,Math.PI);p.lineTo(X-r,Y-r*0.3);p.ellipse(X,Y-r*0.3,r,r*0.4,0,Math.PI,TAU);p.closePath();return p;})(),'#e8a02a',{d:3,lw:2});dFill(b,dEll(X,Y-r*0.3,r*0.98,r*0.38),'#ffd23a',{d:2,lw:1.4});}},
    heart:(x,y,q,c)=>{const p=new Path2D();p.moveTo(x,y+q);p.bezierCurveTo(x-q*1.9,y-q*0.3,x-q*0.8,y-q*1.6,x,y-q*0.45);p.bezierCurveTo(x+q*0.8,y-q*1.6,x+q*1.9,y-q*0.3,x,y+q);dFill(b,p,c,{d:3,lw:1.8});},
    rose:(x,y,r,c)=>{for(let i=0;i<6;i++){const a=i/6*TAU;dFill(b,dCirc(x+Math.cos(a)*r*0.6,y+Math.sin(a)*r*0.6,r*0.55),c,{d:3,lw:1.7});}dFill(b,dCirc(x,y,r*0.55),dMix(c,'#ffffff',0.3),{d:3,lw:1.6});b.strokeStyle=dMix(c,P.s0,0.4);b.lineWidth=1.8;b.beginPath();b.arc(x,y,r*0.28,0.4,4.6);b.stroke();},
    tooth:(x,y,z)=>dFill(b,zSm([[x-z,y-z*0.6],[x-z*0.4,y-z],[x,y-z*0.7],[x+z*0.4,y-z],[x+z,y-z*0.6],[x+z*0.7,y+z*0.3],[x+z*0.5,y+z*1.3],[x,y+z*0.4],[x-z*0.5,y+z*1.3],[x-z*0.7,y+z*0.3]]),'#fff6dc',{d:2,lw:1.6}),
    skull:(x,y,q,c,k)=>{dFill(b,zSm([[x-q,y-q*0.3],[x-q*0.6,y-q],[x+q*0.6,y-q],[x+q,y-q*0.3],[x+q*0.7,y+q*0.35],[x+q*0.45,y+q*0.95],[x-q*0.45,y+q*0.95],[x-q*0.7,y+q*0.35]]),c,{d:4,lw:2});b.fillStyle=k;for(const e of [-1,1]){b.beginPath();b.ellipse(x+e*q*0.4,y-q*0.12,q*0.25,q*0.3,e*0.2,0,TAU);b.fill();}b.beginPath();b.moveTo(x,y+q*0.18);b.lineTo(x-q*0.12,y+q*0.44);b.lineTo(x+q*0.12,y+q*0.44);b.fill();b.strokeStyle=k;b.lineWidth=q*0.07;for(const e of [-0.2,0,0.2]){b.beginPath();b.moveTo(x+e*q,y+q*0.6);b.lineTo(x+e*q,y+q*0.92);b.stroke();}},
    beam:(x0,y0,x1,y1,w0,w1,c,a)=>{b.save();b.globalCompositeOperation='lighter';const g=b.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,dA(c,a*2));g.addColorStop(1,dA(c,0));b.fillStyle=g;const an=Math.atan2(y1-y0,x1-x0)+Math.PI/2,C=Math.cos(an),S=Math.sin(an);b.beginPath();b.moveTo(x0-C*w0/2,y0-S*w0/2);b.lineTo(x0+C*w0/2,y0+S*w0/2);b.lineTo(x1+C*w1/2,y1+S*w1/2);b.lineTo(x1-C*w1/2,y1-S*w1/2);b.fill();b.restore();}};
  A.side=fn=>{for(const d of [1,-1]){const F0=at(d),T0=A.top;b.save();b.translate(d*F0.o/s,F0.y/s);b.scale(F0.q,F0.q);A.ox=d*F0.o;A.oy=F0.y;A.q=F0.q;A.top=(-hz/s-F0.y/s)/F0.q;fn(d,x=>x*d);A.ox=A.oy=0;A.q=1;A.top=T0;b.restore();}};
  palacePaint(b,D,w,h,hz,A,s,cx);
  b.save();b.translate(cx,hz+14*s);b.scale(s,s);try{F(A);}finally{b.restore();}
  // the floor in front of him is lit by himself, and the corners fall away
  b.save();b.beginPath();b.rect(0,hz,w,h-hz);b.clip();b.translate(cx,hz+(h-hz)*0.34);b.scale(1,0.3);const dy=STR[D.st]&&STR[D.st].day?0.25:1;dGlow(b,0,0,w*0.36,P.gl,0.26*dy);dGlow(b,0,0,w*0.17,dMix(P.gl,'#ffffff',0.25),0.12*dy);b.restore();}
const arLit=(k,t,i)=>k===1?0.62+0.2*Math.sin(t*13+i*3)+0.12*Math.sin(t*7.3+i):k===2?(Math.sin(t*2.1+i)>0.94&&Math.sin(t*40)>0?0.25:0.72):k===3?0.45+0.35*Math.pow(0.5+0.5*Math.sin(t*1.9+i),2):0.55+0.15*Math.sin(t*1.3+i*2);
function arenaLive(c,D,t){const L=ARENA_LIT[D.st];if(!L)return;arenaAlive(c,D,t);fireLive(c,D,t);if(PERF.q>2)return;const {s,cx,at}=arenaFit(W,H,D.st),dy=STR[D.st]&&STR[D.st].day?0.16:0.34;c.save();c.globalCompositeOperation='lighter';let i=0;for(const d of [-1,1]){const F=at(d),y0=afy()+14*s+F.y,z=s*F.q;for(const [x,y,r,col,k] of L){i++;c.globalAlpha=dy*Math.max(0,arLit(k,t,i));const q=r*z*1.15;c.drawImage(glowSpr(col),cx+d*(F.o+x*z)-q,y0+y*z-q,q*2,q*2);}}c.restore();}

/* ---------- the melt: plates of black rock drifting apart on something that is still very much awake ---------- */
function lavaFloor(b,D,R,w,h,hz,gh){const P=D.P,NY=9,V=[],hot=[];b.save();b.beginPath();b.rect(0,hz,w,gh+2);b.clip();
  const HS=[];for(let i=0;i<7;i++)HS.push([w*dR(R,-0.05,1.05),dR(R,0.12,1),dR(R,0.6,1)]);const heat=(x,v)=>{let q=0;for(const [a,c,k] of HS){const dx=(x-a)/w*3.4,dy=(v-c)*2.6;q=Math.max(q,k*Math.exp(-(dx*dx+dy*dy)*3));}return q;};
  // rows bunch up toward the horizon, so the plain lies down
  for(let j=0;j<=NY;j++){const v0=j/NY,n=Math.round(26-v0*17),L=[];for(let i=0;i<=n;i++){const v=clamp(v0+(j&&j<NY?dR(R,-0.3,0.3)/NY:0),0,1),y=hz+gh*1.04*Math.pow(v,1.75);L.push([w*(-0.06+1.12*(i+(i&&i<n?dR(R,-0.34,0.34):0))/n),y,v]);}V.push(L);}
  {const g=b.createLinearGradient(0,hz,0,h);g.addColorStop(0,'#ff9a3a');g.addColorStop(0.4,'#ff6a14');g.addColorStop(1,'#e8380a');b.fillStyle=g;b.fillRect(0,hz,w,gh+2);}
  for(let i=0;i<60;i++){const v=R(),y=hz+gh*Math.pow(v,1.75),r=dR(R,20,70)*(0.3+v),x=R()*w;b.save();b.translate(x,y);b.scale(1,0.3);const g=b.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,i%3?'rgba(255,226,120,0.95)':'rgba(150,20,6,0.7)');g.addColorStop(1,i%3?'rgba(255,170,40,0)':'rgba(150,20,6,0)');b.fillStyle=g;b.fillRect(-r,-r,r*2,r*2);b.restore();}
  // each plate: the points of the row above and below it, pulled in toward its middle by the heat under it
  const plates=[];for(let j=0;j<NY;j++){const A=V[j],B=V[j+1];let a=0,c=0;while(a<A.length-1||c<B.length-1){const a0=a,c0=c,na=1+(R()<0.35?1:0);a=Math.min(A.length-1,a+na);if(a>=A.length-1){c=B.length-1;}else{const X=A[a][0];while(c<B.length-1&&B[c+1][0]<X+dR(R,-10,30))c++;if(c===c0&&R()<0.6)c=Math.min(B.length-1,c+1);}plates.push([...A.slice(a0,a+1),...B.slice(c0,c+1).reverse()]);if(a===a0&&c===c0)break;}}
  for(const Q of plates){if(Q.length<3)continue;let cx=0,cy=0,v=0;for(const q of Q){cx+=q[0];cy+=q[1];v+=q[2];}cx/=Q.length;cy/=Q.length;v/=Q.length;const z=0.25+v*1.1,H=heat(cx,v),gap=(1.1+H*7.5)*z;
    // rough edges: every side is broken twice
    const E=[];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];E.push([p[0],p[1]]);for(const u of [0.33,0.67])E.push([p[0]+(q[0]-p[0])*u+dR(R,-5,5)*z,p[1]+(q[1]-p[1])*u+dR(R,-2.4,2.4)*z]);}
    const S=E.map(([x,y])=>{const dx=cx-x,dy=cy-y,L=Math.hypot(dx,dy)||1,k=Math.min(0.42,gap/L*(0.7+R()*0.6));return [x+dx*k,y+dy*k*0.8];}),p=new Path2D();S.forEach(q=>p.lineTo(...q));p.closePath();
    // side of the slab, then its top
    b.save();b.translate(0,3.4*z+H*3*z);b.fillStyle='#3a0a08';b.fill(p);b.restore();
    const c=dMix(dMix('#2a161c',P.g0,0.25+R()*0.3),'#0c0408',0.12+R()*0.2),g=b.createLinearGradient(0,cy-30*z,0,cy+30*z);g.addColorStop(0,dMix(c,'#a05a4a',0.3));g.addColorStop(0.4,c);g.addColorStop(1,dMix(c,'#080206',0.45));b.fillStyle=g;b.fill(p);
    b.save();b.clip(p);b.lineJoin='round';for(const [lw,al] of [[15,0.10],[8,0.16],[3.4,0.3]]){b.strokeStyle='rgba(255,96,24,'+al*(0.35+H)+')';b.lineWidth=lw*z*(0.6+H);b.stroke(p);}
    for(let i=0;i<9;i++){const x=cx+dR(R,-60,60)*z,y=cy+dR(R,-16,16)*z,r=dR(R,1,3.4)*z;b.fillStyle='rgba(8,2,6,0.55)';b.beginPath();b.ellipse(x,y,r*1.5,r*0.6,0,0,TAU);b.fill();b.fillStyle='rgba(255,170,130,0.14)';b.beginPath();b.ellipse(x,y+r*0.6,r*1.4,r*0.3,0,0,TAU);b.fill();}
    if(R()<0.5){// a hairline that has not decided yet
      let x=cx-40*z,y=cy+dR(R,-6,6)*z;const L=[[x,y]];for(let i=0;i<6;i++){x+=dR(R,8,20)*z;y+=dR(R,-5,5)*z;L.push([x,y]);}for(const [lw,cc] of [[3,'rgba(120,16,8,0.7)'],[1.1,H>0.35?'#ff8a2a':'#8a2412']]){b.strokeStyle=cc;b.lineWidth=lw*z;b.beginPath();L.forEach(q=>b.lineTo(...q));b.stroke();}}
    b.restore();b.lineWidth=1.3*z;b.strokeStyle='rgba(255,190,130,'+(0.12+H*0.22)+')';b.beginPath();S.slice(0,Math.ceil(S.length/2)).forEach(q=>b.lineTo(q[0],q[1]+1));b.stroke();
    if(H>0.42)hot.push([cx,cy,z,H]);}
  // the light of it stands in the air above the wide places
  b.globalCompositeOperation='lighter';for(const [x,y,z,H] of hot){b.save();b.translate(x,y);b.scale(1,0.45);b.globalAlpha=0.2*H;const r=120*z;b.drawImage(glowSpr('#ff6a1a'),-r,-r,r*2,r*2);b.restore();}
  b.restore();D._hot=hot.map(([x,y,z,H])=>[x,y,150*z*(0.6+H),'#ff8a3a',H*0.5]);for(const [a,v,k] of HS)D._hot.push([a,hz+gh*Math.pow(v,1.75),w*0.13*(0.5+v),'#ff7a2a',k*0.55]);}
/* ---------- dusk: a ruler does not pay for daylight. the whole painting is dimmed, and only what really burns, glows or hums gives any of it back ----------
   what is left without a lamp, how strong the lamps are, and the colour of the opening in the middle */
const DUSK={kSlime:['#3c5a50',1,'#b8ff6a'],kSpore:['#5a4050',1.1,'#ffb86a'],kVault:['#4c3a5a',1.15,'#ffd070'],kCake:['#5c4260',1.1,'#ffb0c8'],kWash:['#46525c',1.1,'#a8e8d8'],kFrost:['#3c5078',1,'#b8ecff'],kStage:['#4a2a44',1.2,'#ffc890'],
  kClinic:['#345450',1.15,'#e0fff4'],kBook:['#48385e',1.2,'#ffc87a'],kDeep:['#2a4a62',1,'#7af0ff'],kWeb:['#46365e',1.05,'#d890ff'],kGrave:['#7a9cac',1,'#6affc8'],kPit:['#4a2a3a',1.25,'#ff8a3a'],kVoid:['#b494e0',1,'#ff7ad0']};
function arenaDusk(b,D,w,h,hz){const K=DUSK[D.st];if(!K)return;const [am,pw,ce]=K,q=4,W2=Math.ceil(w/q),H2=Math.ceil(h/q),mk=()=>{const c=document.createElement('canvas');c.width=W2;c.height=H2;const x=c.getContext('2d');x.scale(1/q,1/q);return x;},{s,cx,at}=arenaFit(w,h,D.st),LT=[];for(const d of [-1,1]){const F=at(d);for(const [X,Y,r,col] of ARENA_LIT[D.st]||[])LT.push([cx+d*(F.o+X*s*F.q),hz+14*s+F.y+Y*s*F.q,r*s*F.q,col,d,hz+14*s+F.y]);}
  // by day there is nothing to give back: only a little of every lamp hangs in the air
  if(STR[D.st]&&STR[D.st].day){const x=mk();x.fillStyle='#000';x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';const g0=(X,Y,r,col,a)=>{x.globalAlpha=a;x.drawImage(glowSpr(col),X-r,Y-r,r*2,r*2);};for(const [X,Y,r,col] of LT)g0(X,Y,r*1.4,col,0.13);for(const [X,Y,r,col] of D._fl||[])g0(X,Y-r*1.6,r*3.4,col,0.13);g0(w*0.3,0,h*0.7,D.P.gl,0.12);b.save();b.globalCompositeOperation='lighter';b.drawImage(x.canvas,0,0,W2*q,H2*q);b.restore();return;}
  let x=mk();
  x.fillStyle=am;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';
  const lit=(X,Y,r,col,a,fl)=>{x.save();x.translate(X,Y);if(fl)x.scale(1,fl);x.globalAlpha=Math.min(1,a);const g=glowSpr(col);x.drawImage(g,-r,-r,r*2,r*2);x.restore();};
  // the way he came in, and the floor he stands on
  lit(w/2,h*0.24,h*0.8,ce,0.5*pw);lit(w/2,hz+(h-hz)*0.4,w*0.42,ce,0.5*pw,0.42);lit(w/2,hz,w*0.7,dMix(ce,D.P.s2,0.5),0.3,0.3);
  for(const [sx,sy,r,col,d,y0] of LT){lit(sx,sy,r*2.1,dMix(col,'#ffffff',0.25),0.8*pw);lit(sx-d*30*s,y0+46*s,r*2,col,0.42*pw,0.36);}
  lit(cx+w*0.175,hz-90*s,210*s,dMix(ce,'#ffffff',0.2),0.6);
  for(const [X,Y,r,col] of D._fl||[]){lit(X,Y-r,r*7,dMix(col,'#ffffff',0.35),0.5);lit(X,Y+r*0.6,r*8,col,0.3,0.34);}
  for(const [X,Y,r,col,a] of D._hot||[])lit(X,Y,r*1.5,dMix(col,'#ffffff',0.2),a*1.3,0.6);
  b.save();b.globalCompositeOperation='multiply';b.drawImage(x.canvas,0,0,W2*q,H2*q);
  // haze: the same lights once more, thin, as if there were something in the air
  x=mk();x.fillStyle='#000';x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';for(const [X,Y,r,col] of LT)lit(X,Y,r*1.5,col,0.22);for(const [X,Y,r,col] of D._fl||[])lit(X,Y-r*1.6,r*4,col,0.17);for(const [X,Y,r,col,a] of D._hot||[])lit(X,Y-8,r*0.9,col,a*0.34,0.5);lit(w/2,h*0.24,h*0.44,ce,0.13);
  b.globalCompositeOperation='lighter';b.drawImage(x.canvas,0,0,W2*q,H2*q);b.restore();}
/* ---------- fire: one loop of it, filmed once a colour. tongues that climb, thin out, tear off and are gone ---------- */
const FIRE_N=28,FIRE_W=96,FIRE_H=150,FIRES={};
function fireFilm(col){if(FIRES[col])return FIRES[col];const c=document.createElement('canvas');c.width=FIRE_W*7;c.height=FIRE_H*4;const x=c.getContext('2d'),gr=col==='#ff9a2a'?['#7a1006','#e8400e','#ff8f1c','#ffd45a','#fffbe0']:[dMix(col,'#041018',0.72),dMix(col,'#062028',0.3),col,dMix(col,'#ffffff',0.5),'#ffffff'];
  const S=[];for(let i=0;i<7;i++)S.push({x:(i-3)*0.24,h:1-Math.abs(i-3)*0.2+(i%2?0.06:-0.04),p:i*0.37,k:1+(i%3)});
  for(let n=0;n<FIRE_N;n++){const T=n/FIRE_N,ox=(n%7)*FIRE_W+FIRE_W/2,oy=Math.floor(n/7)*FIRE_H+FIRE_H-10;x.save();x.beginPath();x.rect(ox-FIRE_W/2,oy-FIRE_H+10,FIRE_W,FIRE_H);x.clip();
    for(const [li,sz,up] of [[0,1.12,1.04],[1,1,1],[2,0.78,0.8],[3,0.52,0.58],[4,0.27,0.36]]){x.fillStyle=gr[li];x.beginPath();
      for(const s of S){const pulse=0.84+0.16*Math.sin(TAU*(T*s.k+s.p)),Ht=104*s.h*up*pulse;for(let i=0;i<26;i++){const u=i/25,sw=Math.sin(TAU*(T-u*0.9+s.p))*u*9+Math.sin(TAU*(T*2-u*1.6+s.p*3))*u*4,X=ox+s.x*46*(1-u*0.62)+sw,Y=oy-u*Ht,r=15*sz*Math.pow(1-u,0.72)*(0.75+0.35*Math.sin(Math.min(1,u*2.4+0.3)*Math.PI*0.6))*(1-Math.abs(s.x)*0.35);if(r<0.4)continue;x.moveTo(X+r,Y);x.arc(X,Y,r,0,TAU);}}
      // pieces that let go
      if(li<4&&li>0)for(let i=0;i<4;i++){const v=(T+i*0.25)%1,X=ox+(i-1.5)*11+Math.sin(TAU*(v+i*0.3))*8,Y=oy-74*up-v*56,r=5.4*sz*Math.sin(v*Math.PI)*(1-v*0.5);if(r>0.4){x.moveTo(X+r*0.7,Y);x.ellipse(X,Y,r*0.7,r*1.5,0,0,TAU);}}
      x.fill();}
    // the foot of a flame is nearly clear, and blue where it is hottest
    x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,oy+12,0,oy-16);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(ox-48,oy-16,96,30);x.restore();}
  return FIRES[col]=c;}
// one flame with its foot at x,y; q is its half height
function fireAt(c,x,y,q,col,t,i=0){const F=fireFilm(col),n=Math.floor(t*30+i*7.3)%FIRE_N,k=q/52*(0.95+0.05*Math.sin(t*9+i));c.drawImage(F,(n%7)*FIRE_W,Math.floor(n/7)*FIRE_H,FIRE_W,FIRE_H,x-FIRE_W/2*k,y-(FIRE_H-10)*k,FIRE_W*k,FIRE_H*k);}
// the painter next door does not say where it left the fires: the piece is walked through once here with a dead brush
function fireList(D){const k=W+'x'+H;if(D._fk===k)return D._fl||[];D._fk=k;D._fl=[];const none=new Proxy(function(){},{get:(o,p)=>p===Symbol.toPrimitive?()=>0:p==='canvas'?{width:1,height:1}:none,set:()=>true,apply:()=>none}),d0=DC;DC=D;try{arenaPaint(none,D,W,H,Math.round(H*0.6));}catch(e){}finally{DC=d0;}return D._fl;}
// a candle: one leaf of flame that leans and stretches, dark round the wick
function candleAt(c,x,y,q,col,t,i){const w=Math.sin(t*5.3+i*2.1)*0.13+Math.sin(t*13+i*3.7)*0.05,h=1+0.1*Math.sin(t*9+i*1.3)+0.06*Math.sin(t*21+i),gr=/4affb8/i.test(col),K=gr?['#0e8a5a','#4affb8','#e8fff4']:['#ff5a14','#ffb42a','#fff6c0'];c.save();c.translate(x,y+q*0.12);c.transform(1,0,-w,h,0,0);[[0.46,1.75],[0.34,1.3],[0.19,0.74]].forEach(([a,b],k)=>{const A=a*q,B=b*q;c.fillStyle=K[k];c.beginPath();c.moveTo(0,-B);c.bezierCurveTo(A*0.5,-B*0.62,A*1.35,-B*0.4,A*0.8,-B*0.08);c.quadraticCurveTo(0,B*0.12,-A*0.8,-B*0.08);c.bezierCurveTo(-A*1.35,-B*0.4,-A*0.5,-B*0.62,0,-B);c.fill();});c.strokeStyle='rgba(40,14,20,0.8)';c.lineWidth=Math.max(1,q*0.1);c.beginPath();c.moveTo(0,q*0.1);c.lineTo(0,-q*0.2);c.stroke();c.restore();}
function fireLive(c,D,t){const L=fireList(D);if(!L.length)return;for(let i=0;i<L.length;i++){const [x,y,q,col]=L[i];if(q<17)candleAt(c,x,y,q,col,t,i);else fireAt(c,x,y+q*0.12,q*1.05,col,t,i);}
  if(PERF.q>2)return;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<L.length;i++){const [x,y,q,col]=L[i],a=0.24+0.08*Math.sin(t*11+i*2)+0.05*Math.sin(t*23+i),r=q*3.2;c.globalAlpha=a;c.drawImage(glowSpr(col),x-r,y-q*0.8-r,r*2,r*2);
    if(q>16)for(let j=0;j<3;j++){const v=(t*0.55+i*0.31+j*0.33)%1,X=x+Math.sin(v*7+i+j*2)*q*0.6,Y=y-q-v*q*3.4;c.globalAlpha=Math.sin(v*Math.PI);c.fillStyle=j?'#ffb04a':'#fff0b0';c.beginPath();c.arc(X,Y,1.8*(1-v*0.6),0,TAU);c.fill();}}c.restore();}
