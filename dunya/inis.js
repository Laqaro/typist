/* ---------- five more trips between planets, and the landings. a trip ends on the bare new room; from that very frame the game runs, and the
   wizard is put down inside it by whatever carried him (LAND). every landing: hit = the moment his feet touch, max = when it is all over ---------- */
// 10: a storybook. the old room is a page; it turns, a few drawn pages riffle past, and the last one is the new room
function bookPages(D){if(bgTrans.book)return bgTrans.book;const R=dRng((D.seed^0x2f1b)>>>0),L=[];
  for(let i=0;i<3;i++){const b=document.createElement('canvas'),w=b.width=Math.ceil(W*0.6),h=b.height=Math.ceil(H*0.6),x=b.getContext('2d');x.scale(0.6,0.6);
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fff4d8');g.addColorStop(1,'#ecd3a4');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(120,70,40,0.35)';x.lineWidth=3;rr(x,W*0.04,H*0.05,W*0.92,H*0.9,18);x.stroke();
    for(let q=0;q<26;q++){x.fillStyle='rgba(150,95,50,'+dR(R,0.05,0.16)+')';x.beginPath();x.arc(dR(R,0,W),dR(R,0,H),dR(R,2,16),0,TAU);x.fill();}
    x.fillStyle='rgba(90,50,40,0.5)';for(let q=0;q<4;q++)x.fillRect(W*0.12,H*(0.78+q*0.035),W*(0.76-(q===3?0.35:0)-dR(R,0,0.06)),4);
    const other={sky:[D.P.a1,D.P.gl,D.P.a2][i],mid:[D.P.gl,D.P.a2,D.P.a1][i],gr:dMix([D.P.a2,D.P.a1,D.P.gl][i],'#fff4d8',0.25),deep:dMix(D.P.s0,D.P.a1,0.3)};
    const pr=Math.min(W,H)*0.2;hopPlanet(x,D,other,W*(0.36+0.28*(i%2)),H*0.4,pr,i*0.3,(D.seed^(i*7919))>>>0);
    x.strokeStyle='rgba(90,50,40,0.7)';x.lineWidth=3;x.setLineDash([10,9]);x.beginPath();x.moveTo(W*0.12,H*0.62);x.quadraticCurveTo(W*0.4,H*(0.05+0.1*i),W*0.88,H*0.28);x.stroke();x.setLineDash([]);
    for(let q=0;q<9;q++){starPath(x,dR(R,W*0.08,W*0.92),dR(R,H*0.08,H*0.66),dR(R,6,14),4,5,dR(R,0,1));x.fillStyle='#f2a83a';x.fill();x.lineWidth=1.6;x.strokeStyle='#5a3228';x.stroke();}
    const m=ctx;ctx=x;try{hopWizard(x,1.5+i,W*(0.64-0.28*(i%2)),H*0.5,(i-1)*0.35,1);}finally{ctx=m;}L.push(b);}
  return bgTrans.book=L;}
// one page turning about the left edge: v 0 flat, 1 gone. it is cut in upright strips so the paper bends as it lifts
function pageTurn(c,img,v,P){if(v<=0){c.drawImage(img,0,0,W,H);return;}if(v>=1)return;const N=26,iw=img.width,ih=img.height;let x=0,pa=null;const th=v*Math.PI*0.56,cu=Math.sin(v*Math.PI)*1.5;
  c.save();c.globalAlpha=0.45*Math.sin(v*Math.PI);{let ex=0;for(let i=0;i<N;i++)ex+=Math.cos(th+cu*(i/N-0.35))*W/N;const g=c.createLinearGradient(ex-10,0,ex+W*0.22,0);g.addColorStop(0,'rgba(20,6,30,0.9)');g.addColorStop(1,'rgba(20,6,30,0)');c.fillStyle=g;c.fillRect(ex-10,0,W*0.24,H);}c.restore();
  for(let i=0;i<N;i++){const a=th+cu*(i/N-0.35),w=Math.cos(a)*W/N,lift=Math.sin(Math.max(0,a))*(i/N)*H*0.1,x1=x+w;if(Math.abs(w)>0.2){const back=w<0;c.save();
      if(back){c.fillStyle=dMix('#fff4d8','#b88a5a',Math.min(0.6,-Math.cos(a)*0.5));c.fillRect(x1-0.5,-lift,-w+1.5,H+lift*2);}
      else{c.drawImage(img,iw*i/N,0,iw/N,ih,x-0.5,-lift,w+1.5,H+lift*2);const sh=Math.sin(a);c.fillStyle=sh>0?'rgba(20,6,30,'+Math.min(0.5,sh*0.42)+')':'rgba(255,255,255,'+Math.min(0.3,-sh*0.4)+')';c.fillRect(x-0.5,-lift,w+1.5,H+lift*2);}c.restore();}
    x=x1;pa=lift;}
  c.strokeStyle=P.ink;c.lineWidth=3;c.beginPath();c.moveTo(x,-pa);c.lineTo(x,H+pa);c.stroke();}
function hopBook(c,D,t,tt,u){const L=bookPages(D),P=D.P,all=[prevBg,...L];c.drawImage(bgCanvas,0,0,W,H);
  for(let i=all.length-1;i>=0;i--){const a=i===0?0.1:0.3+(i-1)*0.17,b=i===0?0.46:a+0.3,v=clamp((u-a)/(b-a),0,1);if(v<1&&(i===0||u>0.04))pageTurn(c,all[i],smooth(v),P);}
  // the gutter of the book and its red ribbon, gone again before the room is real
  const a=Math.min(1,u/0.12,(1-u)/0.1);if(a>0){c.save();c.globalAlpha=a;const g=c.createLinearGradient(0,0,W*0.09,0);g.addColorStop(0,'rgba(40,16,30,0.85)');g.addColorStop(0.3,'rgba(40,16,30,0.35)');g.addColorStop(1,'rgba(40,16,30,0)');c.fillStyle=g;c.fillRect(0,0,W*0.09,H);
    c.fillStyle='#e8486a';c.strokeStyle=P.ink;c.lineWidth=2.5;c.beginPath();const rx=W*0.035,rl=H*(0.5+0.03*Math.sin(tt*3));c.moveTo(rx,-4);c.lineTo(rx+18,-4);c.lineTo(rx+18+Math.sin(tt*3)*5,rl);c.lineTo(rx+9+Math.sin(tt*3)*5,rl-13);c.lineTo(rx+Math.sin(tt*3)*5,rl);c.closePath();c.fill();c.stroke();c.restore();}}
// 11: somebody changes the channel. the old room collapses to a line, a few stations flick past, the new room is switched on
let TV_N=null;function tvNoise(){if(!TV_N){TV_N=document.createElement('canvas');TV_N.width=256;TV_N.height=128;const x=TV_N.getContext('2d'),d=x.createImageData(256,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=v*0.9;d.data[i+1]=v*0.92;d.data[i+2]=v;d.data[i+3]=255;}x.putImageData(d,0,0);}return TV_N;}
function tvStatic(c,x,y,w,h){const n=tvNoise(),s=3.2;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.imageSmoothingEnabled=false;const ox=Math.random()*256*s,oy=Math.random()*128*s;for(let a=x-ox;a<x+w;a+=256*s)for(let b=y-oy;b<y+h;b+=128*s)c.drawImage(n,a,b,256*s,128*s);c.imageSmoothingEnabled=true;c.restore();}
function hopTv(c,D,t,tt,u){const P=D.P,cy=H*0.46;c.fillStyle='#07040c';c.fillRect(0,0,W,H);
  const line=(img,v)=>{const h=Math.max(3,H*Math.pow(1-v,2.2)),w=v<0.75?W:W*Math.max(0.004,1-(v-0.75)/0.25);c.save();c.drawImage(img,(W-w)/2,cy-cy*h/H,w,h);c.globalCompositeOperation='lighter';c.fillStyle='rgba(235,245,255,'+(0.15+0.8*v)+')';c.fillRect((W-w)/2,cy-cy*h/H,w,h);const gs=w*0.9;c.globalAlpha=v*0.6;c.drawImage(glowSpr('#dff0ff'),W/2-gs/2,cy-60*v-10,gs,120*v+20);c.restore();};
  if(u<0.18)line(prevBg,u/0.18);
  else if(u<0.8){const n=Math.floor((u-0.2)/0.12),f=((u-0.2)/0.12)%1,ch=((n+(D.seed%4))%4+4)%4;
    if(u<0.2||f<0.2)tvStatic(c,0,0,W,H);
    else if(ch===0){const L=['#f4f0e4',P.gl,P.a1,P.a2,'#4fd08a','#ff5a8a','#3a4ad0'];L.forEach((q,i)=>{c.fillStyle=q;c.fillRect(W*i/7,0,W/7+1,H*0.72);});L.slice().reverse().forEach((q,i)=>{c.fillStyle=dMix(q,'#1a0a22',0.55);c.fillRect(W*i/7,H*0.72,W/7+1,H*0.28);});hopWizard(c,t,W/2,H*0.55,Math.sin(tt*9)*0.12,1.5);}
    else if(ch===1){c.fillStyle='#d8d0c4';c.fillRect(0,0,W,H);c.strokeStyle='#1a0a22';c.lineWidth=3;for(let q=0;q<=12;q++){c.beginPath();c.moveTo(W*q/12,0);c.lineTo(W*q/12,H);c.moveTo(0,H*q/12);c.lineTo(W,H*q/12);c.stroke();}for(const [r,cl] of [[0.38,'#1a0a22'],[0.35,P.a1],[0.26,'#fff8e8'],[0.17,P.gl],[0.09,'#1a0a22']]){c.fillStyle=cl;c.beginPath();c.arc(W/2,cy,H*r,0,TAU);c.fill();}}
    else if(ch===2){hopSpace(c,D,tt,220,0);hopPlanet(c,D,hopPal(bgCanvas),W*0.5,cy,H*0.24,tt*0.2,D.seed^0x51ed);}
    else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,P.a2);g.addColorStop(1,P.a1);c.fillStyle=g;c.fillRect(0,0,W,H);for(let q=0;q<16;q++){c.fillStyle=dA('#ffffff',q%2?0.16:0);c.beginPath();c.moveTo(W/2,cy);c.arc(W/2,cy,W,q/16*TAU+tt,(q+1)/16*TAU+tt);c.closePath();c.fill();}const S=junkSprite(JKINDS[(D.seed+n)%JKINDS.length],0,4),q=H*0.2*(1+0.08*Math.sin(tt*12));c.drawImage(S.c,W/2-q,cy-q,q*2,q*2);}
    // a picture that will not hold still: a torn band slides through it
    const by=((tt*0.9)%1)*H*1.2-H*0.1;tvStatic(c,0,by,W,H*0.035);c.fillStyle='rgba(255,255,255,0.07)';c.fillRect(0,by,W,H*0.12);}
  else line(bgCanvas,Math.pow(1-(u-0.8)/0.2,1.4));
  const a=clamp(Math.min(u/0.08,(1-u)/0.1),0,1);if(a>0){c.save();c.globalAlpha=a;c.fillStyle='rgba(6,2,16,0.2)';for(let y=0;y<H;y+=4)c.fillRect(0,y,W,1.6);const g=c.createRadialGradient(W/2,cy,H*0.4,W/2,cy,Math.hypot(W,H)*0.56);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.75)');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();}}
// 12: on the back of a sky whale
function whaleAt(c,x,y,s,t,P,d=1){c.save();c.translate(x,y);c.scale(s,s);const e={d,y:-Math.sin(t*0.6)*8,t:d>0?260/30:(W+260)/30,town:false,max:99};WX.whale.draw(e,t,c,P);c.restore();}
function hopWhale(c,D,t,tt,u){const P=D.P,dg=Math.hypot(W,H),sd=D.seed>>>0,k=Math.min(1.9,W/520)*1;hopSpace(c,D,tt,130,-16);
  {const v=eOut(clamp(u/0.6,0,1));if(u<0.75)hopPlanet(c,D,hopPal(prevBg),W*(0.5-0.42*v),H*(1.1-0.28*v),H*(0.85-0.68*v),tt*0.03,sd^0x9e37);}
  {const v=clamp((u-0.42)/0.58,0,1);if(v>0)hopPlanet(c,D,hopPal(bgCanvas),W*(1.12-0.62*hopE(v)),H*0.4+dg*0.8*v*v*v,H*0.07+dg*0.85*v*v*v,-tt*0.03,sd^0x51ed);}
  if(u<0.12){c.globalAlpha=1-smooth(u/0.12);c.drawImage(prevBg,0,0,W,H);c.globalAlpha=1;}
  if(u>0.84){const v=smooth((u-0.84)/0.16),z=1.14-0.14*v;c.save();c.globalAlpha=v;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);c.restore();}
  // he sits right on the blowhole, which is never quite closed: twice on the way it hiccups, no more than that, and he hops on his seat. it stays in the picture and is still there when the planet is
  const e=eOut(clamp(u/0.45,0,1)),out=hopE(clamp((u-0.66)/0.34,0,1)),[lx,ly,ls]=whLand(0),x=W*(-0.35+0.85*e)*(1-out)+lx*out,y=(H*0.56+Math.sin(tt*1.5)*H*0.025)*(1-out)+ly*out,rot=(Math.sin(tt*1.5+1)*0.04)*(1-out),kk=k*(1-out)+ls*out,s=AS()*1.05*kk;
  const hk=[0.3,0.55].map(a=>clamp((u-a)/0.1,0,1)).reduce((a,b)=>a+Math.sin(b*Math.PI),0),hy=whBack(-WH_HOLE);
  rideGag(c,'whale',t,u,x,y,rot,s,0);c.save();c.translate(x,y);c.rotate(rot);whaleAt(c,0,0,kk,tt*1.6,P);const up=hk*9*s;if(hk>0.02)whSpout(c,WH_HOLE*s,(hy+2)*s,up+8*s*hk,9*s,tt,Math.min(1,hk*3),P);
  whRide(c,t,WH_HOLE*s,(hy+3)*s-up,-rot*0.5+Math.sin(tt*7)*0.05*hk);c.restore();rideGag(c,'whale',t,u,x,y,rot,s,1);}
// where the whale waits above the new planet: x, y, size
const whLand=u=>{const {px}=playerPos(),s=Math.min(1.5,W/620);return [px-W*0.2-WH_HOLE*AS()*1.05*s+W*0.05*u,H*0.47+Math.sin(u*5)*5,s];};
function whRide(c,t,x,y,rot){hvWiz(c,x,y-26,0.95);c.save();c.translate(x,y);sliced(c,'whaleRd',(q,w)=>drawWizSide(q,w,0,0,rot,0.95,'sit'),t);c.restore();}
/* ---------- landings ---------- */
// the wizard with his feet at (px+dx, fy+dy), turned about his middle and squashed about his feet
function landWiz(c,t,g,px,fy,dx,dy,rot=0,sx=1,sy=1){c.save();c.translate(px+dx,fy+dy);if(rot){c.translate(0,-42*sy);c.rotate(rot);c.translate(0,42*sy);}c.scale(sx,sy);c.translate(-px,-fy);DW.air=dy<-3||rot?1:0;try{drawPlayer(t,g);}finally{DW.air=0;}c.restore();
  if(dy<-3){const q=clamp(1+dy/260,0.2,1);c.fillStyle='rgba(20,3,31,'+0.34*q+')';c.beginPath();c.ellipse(px+dx,fy+8,34*q,8*q,0,0,TAU);c.fill();}}
// after touchdown: a springy squash that dies out
const landSq=(v,p=1)=>{if(v<0||v>0.62)return [1,1];const w=Math.sin(v/0.62*Math.PI*2.2+0.35)*Math.exp(-v*7)*p;return [1+0.2*w,1-0.27*w];};
const landTrail=(c,x,y,n,L,a,col='#ffffff')=>{c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.strokeStyle=dA(col,a);c.lineWidth=2.5;for(let q=0;q<n;q++){const dx=(q-(n-1)/2)*15;c.beginPath();c.moveTo(x+dx,y-90-Math.abs(dx));c.lineTo(x+dx,y-90-L-Math.abs(dx)*1.4);c.stroke();}c.restore();};
function landDust(g,x,y,p=1){g.shake=Math.max(g.shake||0,0.28*p);burst(x-14,y,'#c8b898',Math.round(6*p),'smoke',140*p);burst(x+14,y,'#c8b898',Math.round(6*p),'smoke',140*p);g.rings.push(Object.assign(ring(x,y,W*0.4*p,'#ffffff',0.5,6),{flat:0.28}));if(typeof ashKick==='function')ashKick(x,y,220*p,260*p,0);}
const LAND={
  // out of a ring of light overhead, turning head over heels once
  tunnel:{hit:0.42,max:1.05,hitFx(g,px,fy,P){landDust(g,px,fy);burst(px,fy-4,P.gl,8,'star',240);},
    draw(c,u,q,v,A,t,g,px,fy,P){const o=smooth(u/0.13)*(1-smooth((u-0.42)/0.22)),ry=fy-232;if(o>0){c.save();c.translate(px,ry);c.scale(1,0.42);c.globalCompositeOperation='lighter';c.drawImage(glowSpr(P.gl),-110*o,-110*o,220*o,220*o);c.globalCompositeOperation='source-over';riftRing(c,0,0,66*o,t,1);c.restore();}
      const e=q*q;c.save();if(v<0){c.beginPath();c.rect(px-300,ry,600,H);c.clip();landTrail(c,px,fy-190*(1-e),4,60,0.5*(1-q),P.gl);}const [sx,sy]=landSq(v);landWiz(c,t,g,px,fy,0,-190*(1-e),v<0?(e-1)*TAU:0,sx*(0.7+0.3*q),sy*(0.7+0.3*q));c.restore();}},
  // the bubble sinks down swaying, touches the ground and bursts
  orbit:{hit:0.85,max:1.45,hitFx(g,px,fy,P){burst(px,fy-50,'#ffffff',14,'dot',260);burst(px,fy-50,P.gl,10,'dot',200);g.rings.push(ring(px,fy-46,92,'#ffffff',0.3,5));},
    draw(c,u,q,v,A,t,g,px,fy,P){const e=eOut(q),sw=Math.sin(u*5.5)*34*(1-q),dy=v<0?-(fy*0.95)*(1-e)-16:-16*Math.max(0,1-Math.pow(v/0.12,2)),[sx,sy]=landSq(v-0.12,0.7);landWiz(c,t,g,px,fy,v<0?sw:0,dy,v<0?Math.sin(u*5.5+1)*0.13*(1-q):0,sx,sy);
      if(v<0){const x=px+sw,y=fy+dy-42,wb=Math.sin(u*13)*0.03,sqz=q>0.93?(q-0.93)/0.07*0.12:0;c.save();c.translate(x,y);c.scale(1+wb+sqz,1-wb-sqz);const g2=c.createRadialGradient(-20,-24,10,0,0,68);g2.addColorStop(0,'rgba(255,255,255,0.05)');g2.addColorStop(0.82,dA(P.gl,0.12));g2.addColorStop(1,dA(P.gl,0.42));c.fillStyle=g2;c.beginPath();c.arc(0,0,68,0,TAU);c.fill();c.lineWidth=2.6;c.strokeStyle=dA(P.ink,0.75);c.stroke();c.lineCap='round';c.lineWidth=5;c.strokeStyle='rgba(255,255,255,0.85)';c.beginPath();c.arc(0,0,57,Math.PI*1.1,Math.PI*1.42);c.stroke();c.fillStyle='rgba(255,255,255,0.8)';c.beginPath();c.arc(33,35,4,0,TAU);c.fill();c.restore();}}},
  // a point of light at the horizon becomes the wizard, sliding to a stop
  hyper:{hit:0.3,max:0.95,hitFx(g,px,fy,P){landDust(g,px,fy,1.1);burst(px,fy,'#fff6c0',12,'star',320);},
    draw(c,u,q,v,A,t,g,px,fy,P){const e=q*q*q,x0=W/2-px,y0=H*0.46-fy,s=0.06+0.94*e;if(v<0.16){const f=v<0?1:1-v/0.16,hx=px+x0*(1-e),hy=fy+y0*(1-e)-40*s;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const [w,cl,al] of [[60,P.a1,0.18],[34,P.gl,0.35],[10,'#ffffff',0.85]]){c.strokeStyle=dA(cl,al*f);c.lineWidth=w*Math.max(0.15,s);c.beginPath();c.moveTo(px+x0,fy+y0);c.lineTo(hx,hy);c.stroke();}const r=150*Math.max(0.3,s)*f;c.globalAlpha=0.8*f;c.drawImage(glowSpr(P.gl),hx-r,hy-r,r*2,r*2);c.restore();}
      const lean=v<0?0:0.24*Math.exp(-v*8)*Math.cos(v*16),[sx,sy]=landSq(v);landWiz(c,t,g,px,fy,x0*(1-e),y0*(1-e),lean,s*sx,s*sy);}},
  // a tear in the air; he shoulders his way out of it and it seals behind him
  rift:{hit:0.46,max:1.05,hitFx(g,px,fy,P){landDust(g,px,fy,0.7);burst(px,fy-60,P.gl,10,'star',220);},
    draw(c,u,q,v,A,t,g,px,fy,P){const o=smooth(u/0.2)*(1-smooth((u-0.46)/0.26)),cy=fy-62,h=104*Math.min(1,u/0.1)*(v>0.1?1-smooth((v-0.1)/0.16):1),w=46*o,p=new Path2D(),N=8;p.moveTo(px,cy-h);for(let i=1;i<N;i++)p.lineTo(px+w*Math.sin(i/N*Math.PI)*(i%2?1.12:0.74)+(i%2?4:-3)*o,cy-h+2*h*i/N);p.lineTo(px,cy+h);for(let i=N-1;i>0;i--)p.lineTo(px-w*Math.sin(i/N*Math.PI)*(i%2?0.78:1.1)-(i%2?-3:4)*o,cy-h+2*h*i/N);p.closePath();
      if(h>1){c.save();c.lineJoin='round';c.globalCompositeOperation='lighter';c.globalAlpha=0.6;c.drawImage(glowSpr(P.gl),px-120,cy-170,240,340);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.lineWidth=13;c.strokeStyle=dA(P.gl,0.5);c.stroke(p);c.fillStyle=dMix(P.s0,'#000000',0.45);c.fill(p);c.save();c.clip(p);for(let i=0;i<16;i++){c.fillStyle=i%3?'#ffffff':P.a1;c.fillRect(px+(srand(i*3.1)-0.5)*90,cy-h+srand(i*7.3)*2*h,2.2,2.2);}c.restore();c.lineWidth=4.5;c.strokeStyle=P.ink;c.stroke(p);c.lineWidth=1.8;c.strokeStyle='#ffffff';c.stroke(p);c.restore();}
      if(u>0.12){const e=smooth((u-0.12)/0.34),[sx,sy]=landSq(v,0.8),s=0.62+0.38*e,sq=Math.min(1,0.45+0.55*e);c.save();if(q<0.72)c.clip(p);landWiz(c,t,g,px,fy,0,-26*(1-e)-Math.sin(e*Math.PI)*12,Math.sin(u*26)*0.08*(1-e),s*sq*sx,s*sy);c.restore();}}},
  // a whirl opens flat on the ground and unscrews him out of it
  swirl:{hit:0.62,max:1.2,hitFx(g,px,fy,P){burst(px,fy,P.gl,12,'dot',240);g.rings.push(Object.assign(ring(px,fy+4,W*0.3,P.gl,0.5,6),{flat:0.28}));},
    draw(c,u,q,v,A,t,g,px,fy,P){const o=smooth(u/0.14)*(1-smooth(v/0.3));if(o>0){c.save();c.translate(px,fy+6);c.scale(1,0.3);c.globalCompositeOperation='lighter';c.drawImage(glowSpr(P.gl),-150*o,-150*o,300*o,300*o);c.globalCompositeOperation='source-over';const gg=c.createRadialGradient(0,0,0,0,0,86*o);gg.addColorStop(0,dMix(P.s0,'#000000',0.6));gg.addColorStop(0.75,dA(P.s0,0.85));gg.addColorStop(1,dA(P.s0,0));c.fillStyle=gg;c.beginPath();c.arc(0,0,86*o,0,TAU);c.fill();c.lineCap='round';
          for(let i=0;i<5;i++){const a0=-u*15+i*TAU/5;c.lineWidth=5;c.strokeStyle=i%2?P.a1:P.gl;c.beginPath();for(let k=0;k<=12;k++){const f=k/12,r=(16+72*f)*o,a=a0+f*2.4;k?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r);}c.stroke();c.lineWidth=1.6;c.strokeStyle='rgba(255,255,255,0.8)';c.stroke();}c.restore();}
      const e=eOut(clamp((u-0.08)/0.42,0,1)),tw=Math.pow(1-q,1.7)*Math.PI*8,[sx,sy]=landSq(v,0.6),cs=Math.cos(tw),wx=v<0?(Math.abs(cs)<0.16?0.16*(cs<0?-1:1):cs):1;c.save();c.beginPath();c.rect(px-200,-50,400,fy+62);c.clip();landWiz(c,t,g,px,fy,0,108*(1-e)-(v<0?Math.sin(clamp((u-0.4)/0.22,0,1)*Math.PI)*22:0),0,wx*sx,sy);c.restore();}},
  // the splinters of him fly in from all round and click together
  shatter:{hit:0.44,max:0.95,hitFx(g,px,fy,P){burst(px,fy-48,'#ffffff',14,'star',300);g.rings.push(ring(px,fy-48,110,'#ffffff',0.3,6));},
    draw(c,u,q,v,A,t,g,px,fy,P){if(v>=0){const [sx,sy]=landSq(v,0.6);landWiz(c,t,g,px,fy,0,0,0,sx,sy);if(v<0.22){const f=1-v/0.22;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=f*0.8;c.drawImage(glowSpr('#ffffff'),px-90,fy-140,180,180);c.restore();}return;}
      const N=8,e=1-Math.pow(q,2.2);for(let i=0;i<N;i++){const a0=i/N*TAU+0.3,a1=(i+1)/N*TAU+0.3,am=(a0+a1)/2,d=e*(230+120*srand(i*4.1)),cx=px,cy=fy-48;c.save();c.globalAlpha=Math.min(1,q*4);c.translate(cx+Math.cos(am)*d,cy+Math.sin(am)*d*0.8-e*60);c.rotate((srand(i*2.7)-0.5)*7*e);c.translate(-cx,-cy);
        const p=new Path2D();p.moveTo(cx,cy);p.lineTo(cx+Math.cos(a0)*96,cy+Math.sin(a0)*96);p.lineTo(cx+Math.cos(a1)*96,cy+Math.sin(a1)*96);p.closePath();c.save();c.clip(p);c.fillStyle=dA(P.gl,0.22);c.fillRect(cx-100,cy-100,200,200);DW.air=1;drawPlayer(t,g);DW.air=0;c.restore();c.lineJoin='round';c.lineWidth=2.6;c.strokeStyle=dA(P.ink,Math.min(1,e*4));c.stroke(p);c.lineWidth=1.1;c.strokeStyle=dA('#ffffff',Math.min(1,e*4));c.stroke(p);c.restore();}}},
  // straight down in a ball of fire: a hard hit, smoke, a slow shake of the hat
  entry:{hit:0.27,max:1.15,hitFx(g,px,fy,P){landDust(g,px,fy,1.7);burst(px,fy-6,'#ff8a30',16,'ember',380);burst(px,fy-6,'#ffd070',10,'ember',300);burst(px,fy-20,'#5a4a5a',8,'smoke',120);},
    draw(c,u,q,v,A,t,g,px,fy,P){const e=Math.pow(q,1.35),dy=-(fy+120)*(1-e),f=v<0?1:Math.max(0,1-v/0.3);
      if(f>0){const y=fy+dy;c.save();c.globalCompositeOperation='lighter';const r=130*(0.6+0.4*f);c.globalAlpha=f;c.drawImage(glowSpr('#ff7a2a'),px-r,y-60-r,r*2,r*2);if(v<0)for(const [w,L,cl,al] of [[52,340,'#ff5a2a',0.55],[36,250,'#ffa040',0.7],[18,170,'#fff0b0',0.9]]){const g2=c.createLinearGradient(0,y,0,y-L);g2.addColorStop(0,dA(cl,al));g2.addColorStop(1,dA(cl,0));c.fillStyle=g2;c.beginPath();c.moveTo(px-w,y-30);c.quadraticCurveTo(px-w*0.9+Math.sin(u*60)*6,y-L*0.55,px+Math.sin(u*47)*12,y-L);c.quadraticCurveTo(px+w*0.9+Math.sin(u*53)*6,y-L*0.55,px+w,y-30);c.quadraticCurveTo(px,y+26,px-w,y-30);c.fill();}c.restore();}
      const [sx,sy]=landSq(v,1.7),cr=v>=0?0.16*Math.max(0,1-v/0.45):0;landWiz(c,t,g,px,fy,v>0.3?Math.sin(v*42)*2.4*Math.max(0,1-(v-0.3)/0.35):0,dy,v<0?Math.sin(u*40)*0.05:0,sx*(1+cr*0.5),sy*(1-cr));
      if(v>0.1&&v<0.8){c.save();for(let i=0;i<4;i++){const w=clamp((v-0.1-i*0.08)/0.45,0,1);if(w<=0||w>=1)continue;c.globalAlpha=0.35*(1-w);c.fillStyle='#d8ccd8';c.beginPath();c.arc(px+(i-1.5)*13+Math.sin(w*5+i)*7,fy-86-w*70,6+w*13,0,TAU);c.fill();}c.restore();}}},
  // the saucer lowers him down the beam, tips its hull and leaves
  beam:{hit:0.86,max:1.85,cut:1,hitFx(g,px,fy,P){burst(px,fy,P.gl,10,'dot',160);g.rings.push(Object.assign(ring(px,fy+4,130,P.gl,0.45,5),{flat:0.28}));},
    draw(c,u,q,v,A,t,g,px,fy,P){const k=ufoK(),tt=A.tt+u,lv=clamp((v-0.2)/0.76,0,1),sx0=px+W*0.95*lv*lv*lv,sy0=ufoY()+Math.sin(tt*2.2)*6-H*0.24*lv*lv,a=v<0?clamp(u/0.1,0,1):clamp(1-v/0.16,0,1),d=clamp((q-0.2)/0.8,0,1),e=hopE(d),top=sy0+8*k;
      if(a>0)liftBeam(c,px,sy0+10*k,fy-12,tt,P,a);
      const [sx,sy]=landSq(v,0.5),s=0.3+0.7*Math.pow(e,0.6);if(d>0||v>=0)landWiz(c,t,g,px,fy,0,v<0?(top+30-fy)*(1-e):0,v<0?Math.sin(tt*5)*0.35*(1-e):0,s*sx,s*sy);
      if(lv<1){c.save();c.translate(sx0,sy0);c.rotate(lv>0?0.24*Math.sin(Math.min(1,lv*1.6)*Math.PI*0.5):0);c.scale(k,k);ufoArt(c,t,tt,P,{pop:1-smooth(clamp(q/0.2,0,1)),open:v<0.16,wave:v>0});c.restore();}}},
  // a figure in a pop-up book: folded flat, then up with a snap
  book:{hit:0.24,max:0.95,cut:1,hitFx(g,px,fy,P){for(const cl of ['#fff4d8',P.a1,P.gl])burst(px,fy-30,cl,5,'dot',210);},
    draw(c,u,q,v,A,t,g,px,fy,P){const th=v<0?q*Math.PI/2:Math.PI/2,over=v<0?0:Math.sin(v*17)*Math.exp(-v*6.500),up=Math.sin(th)*(1+0.13*over),f=v<0?1:Math.max(0,1-v/0.4);
      if(f>0){c.save();c.globalAlpha=f;c.translate(px,fy+6);c.fillStyle='rgba(20,3,31,0.35)';c.beginPath();c.ellipse(4,4,70,13,0,0,TAU);c.fill();c.fillStyle='#fff4d8';c.strokeStyle=P.ink;c.lineWidth=2.6;c.lineJoin='round';c.beginPath();c.moveTo(-66,0);c.lineTo(-48,-13);c.lineTo(48,-13);c.lineTo(66,0);c.lineTo(48,12);c.lineTo(-48,12);c.closePath();c.fill();c.stroke();c.setLineDash([6,5]);c.lineWidth=1.6;c.strokeStyle='#b8743a';c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.stroke();c.restore();}
      c.save();c.translate(px,fy);c.transform(1,0,(v<0?0.35*(1-q):-0.1*over),1,0,0);c.translate(-px,-fy);landWiz(c,t,g,px,fy,0,0,0,1-0.04*over,Math.max(0.03,up));c.restore();}},
  // the picture comes in badly: torn strips and colour ghosts slide together
  tv:{hit:0.42,max:0.85,cut:1,hitFx(g,px,fy,P){g.rings.push(ring(px,fy-46,90,'#dff0ff',0.25,4));},
    draw(c,u,q,v,A,t,g,px,fy,P){if(v>=0){const [sx,sy]=landSq(v,0.45);landWiz(c,t,g,px,fy,0,0,0,sx,sy);return;}const N=9,y0=fy-112,h=126/N,e=Math.pow(1-q,1.6),st=Math.floor(u*30);
      for(let i=0;i<N;i++){const on=srand(i*3.7+st*1.9)<0.25+q,off=(srand(i*5.1+st*0.77)-0.5)*230*e;c.save();c.beginPath();c.rect(px-230,y0+i*h,460,h+0.6);c.clip();if(on){for(const [dx,al] of [[-16*e,0.35],[16*e,0.35],[0,1]]){c.save();c.globalAlpha=al*Math.min(1,0.4+q);c.translate(off+dx,0);DW.air=1;drawPlayer(t,g);DW.air=0;c.restore();}}c.restore();if(!on||e>0.5&&i%3===0)tvStatic(c,px-44+off*0.6,y0+i*h,88,h*0.8);}
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.35*e+0.15;c.drawImage(glowSpr('#bfe4ff'),px-110,fy-160,220,220);c.restore();}},
  // the whale holds its breath, he feels it coming, and then it sneezes him clean out of the picture. for a moment there is only his shadow, growing. he comes
  // down head first, sticks, kicks, pulls himself out of the ground and shakes off the water. what had been living in the blowhole comes down last
  whale:{hit:1.66,max:3.25,cut:1,hitFx(g,px,fy,P){landDust(g,px,fy,1.25);g.shake=Math.max(g.shake||0,0.42);burst(px,fy,'#bff2ff',22,'dot',420);burst(px,fy,'#ffffff',12,'dot',300);g.rings.push(Object.assign(ring(px,fy+4,W*0.36,'#bff2ff',0.55,8),{flat:0.28}));},
    draw(c,u,q,v,A,t,g,px,fy,P){const F=0.42,UP=0.36,DN=0.36,go=clamp((u-1.15)/0.95,0,1),[wx,wy,ws]=whLand(u),s=AS()*1.05*ws,sw=u<F?u/F:0,k=u<F?1+0.15*sw*sw:1-0.16*Math.exp(-(u-F)*5)*Math.cos((u-F)*21),x=wx+W*1.3*go*go,y=wy-H*0.25*go*go+(u<F?sw*sw*10:26*Math.exp(-(u-F)*4.5)*Math.cos((u-F)*13)),rot=-0.16*go,hx=WH_HOLE*s,hy=whBack(-WH_HOLE)*s*k,w=u-F;
      if(!A.wh&&w>=0){A.wh=1;g.shake=Math.max(g.shake||0,0.5);burst(x+hx,y+hy,'#dff7ff',22,'dot',560);burst(x+hx,y+hy,'#8fdcff',10,'dot',380);}
      // the jet: up past the edge of the picture, held, and then its foot lets go of the whale and follows the rest
      c.save();c.translate(x,y);c.rotate(rot+(u<F?Math.sin(u*78)*0.02*sw:0));c.save();c.scale(1/k**0.5,k);whaleAt(c,0,0,ws,A.tt*1.6+u*1.6,P);c.restore();
      const top=y+hy+H*0.16,up=clamp(w/(UP*0.94),0,1),b0=clamp((w-0.62)/0.36,0,1);if(w<0&&sw>0.35)whSpout(c,hx,hy+3*s,(sw-0.35)*17*s,10*s,u,1,P);if(w>=0&&w<1)whSpout(c,hx,hy+3*s,Math.max(8,top*up),(30+7*Math.exp(-w*9))*s,u,1,P,1,b0*b0);
      if(w>=0.9){const m=clamp((w-0.9)/0.5,0,1);if(m<1)whSpout(c,hx,hy+3*s,13*s*(1-m)*(0.6+0.4*Math.abs(Math.sin(u*17))),8*s,u,1,P);}
      if(u<F)whRide(c,t,hx+Math.sin(u*84)*2.6*sw,hy+3*s-(sw>0.35?(sw-0.35)*13*s:0),Math.sin(u*66)*0.09*sw);c.restore();
      if(w<0)return;const X0=x+hx-px,Y0=y+hy-fy,rain=clamp((w-0.42)*4,0,1)*clamp((2.05-w)*2.2,0,1);whRain(c,px-W*0.05,W*0.44,-40,fy+26,w,PERF.q>1?16:30,rain,P);
      if(w<UP){// standing on the crown, stretched by the speed of it
        const p=w/UP,dy=Y0-(y+hy+170)*p;c.save();landTrail(c,px+X0,fy+dy+150,5,120,0.55,'#dff7ff');c.restore();landWiz(c,t,g,px,fy,X0,dy,Math.sin(u*40)*0.13,0.9,1.16);return;}
      if(v<0){// gone. a star where he went, and his shadow where he is going to be
        const z=(w-UP)/0.34,f=clamp((v+DN)/DN,0,1),wt=clamp((w-UP)/(1.66-F-UP),0,1);if(z<1){const r=34*Math.sin(z*Math.PI);c.save();c.translate(px+X0*0.9,46);c.rotate(z*1.3);c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#ffffff'),-r*1.6,-r*1.6,r*3.2,r*3.2);c.globalCompositeOperation='source-over';starPath(c,0,0,r,r*0.2,4,0);c.fillStyle='#ffffff';c.fill();c.lineWidth=2.4;c.strokeStyle=P.ink;c.stroke();c.fill();c.restore();}
        c.fillStyle='rgba(20,3,31,'+(0.1+0.34*wt)+')';c.beginPath();c.ellipse(px+Math.sin(w*9)*16*(1-wt),fy+8,14+36*wt*wt,4+7*wt*wt,0,0,TAU);c.fill();
        if(f>0){const dy=-(fy+170)*(1-f*(0.55+0.45*f));landTrail(c,px,fy+dy+30,6,150,0.6,'#ffffff');landWiz(c,t,g,px,fy,0,dy-10,Math.PI+Math.sin(u*46)*0.07,0.92,1.14);}return;}
      const ST=0.5,PO=0.34;if(v<ST){// planted. the hat is in the ground, the feet argue
        const sq=Math.exp(-v*11)*Math.cos(v*34),kick=Math.sin(v*38)*0.13*clamp(v*6-0.5,0,1),dig=v>ST-0.14?(v-ST+0.14)/0.14:0;c.save();c.beginPath();c.rect(px-300,-H,600,H+fy+9);c.clip();landWiz(c,t,g,px,fy,Math.sin(v*61)*1.6,-13+9*dig+7*sq,Math.PI+kick,1+0.2*sq,(1-0.24*sq)*(1-0.1*dig));c.restore();
        c.save();c.lineJoin='round';c.beginPath();for(let i=0;i<=10;i++){const a=i/10*2-1;c.lineTo(px+a*37,fy+11-(1-a*a)*2-(i%2?8:3)*Math.min(1,v*16));}c.quadraticCurveTo(px,fy+21,px-37,fy+11);c.closePath();c.lineWidth=2.8;c.strokeStyle=P.ink;c.stroke();c.fillStyle=dMix(P.g0,P.g1,0.5);c.fill();c.restore();}
      else if(v<ST+PO){// plop: out, over, and on his feet
        const p=(v-ST)/PO,e=smooth(p);if(!A.pop){A.pop=1;burst(px,fy,'#c8b898',9,'smoke',170);burst(px,fy,'#ffffff',5,'dot',220);}landWiz(c,t,g,px,fy,0,-Math.sin(p*Math.PI)*74-13*(1-e),Math.PI+Math.PI*e,1-0.08*Math.sin(p*Math.PI),1+0.12*Math.sin(p*Math.PI));}
      else{const z=v-ST-PO,[sx,sy]=landSq(z,1),sh=z>0.16&&z<0.5?Math.sin((z-0.16)/0.34*Math.PI):0,fb=0.98-ST-PO,bk=z>fb?Math.exp(-(z-fb)*13)*Math.cos((z-fb)*30):0;
        // like a wet dog
        if(sh>0){c.save();c.lineJoin='round';c.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU+z*21,l=44+((z*4.6+srand(i))%1)*62,X=px+Math.cos(a)*l,Y=fy-48+Math.sin(a)*l*0.8,r=3.6*sh;c.moveTo(X+r,Y);c.arc(X,Y,r,0,TAU);}c.lineWidth=2.4;c.strokeStyle=P.ink;c.stroke();c.fillStyle='#9fe4ff';c.fill();c.restore();}
        landWiz(c,t,g,px,fy,0,0,Math.sin(z*74)*0.085*sh,sx*(1+0.12*bk),sy*(1-0.14*bk));}
      // the tenant
      {const B0=0.98,hd=fy-112;if(v>0.62&&v<B0){const p=(v-0.62)/(B0-0.62);whFish(c,px+4,-40+(hd+40)*p*p,-1.4+p*0.6,1,u,P);}else if(v>=B0){if(!A.fi){A.fi=1;burst(px+4,hd,'#ffffff',6,'star',200);}const p=(v-B0)/0.55;if(p<1)whFish(c,px+4+150*p,hd-88*Math.sin(p*Math.PI*0.62)*1.1+(fy-hd)*p*p,p*9,1-0.25*p,u,P);}}}},
};
// the beam the saucer carries people in: the same in the trip and in the landing, so nothing jumps between them
function liftBeam(c,x,sy,gy,tt,P,a){c.save();c.globalCompositeOperation='lighter';for(const [w0,w1,al] of [[18,90,0.12],[12,64,0.14],[6,36,0.18]]){const g=c.createLinearGradient(0,sy,0,gy);g.addColorStop(0,dA(P.gl,al*1.5*a));g.addColorStop(1,dA(P.gl,al*0.6*a));c.fillStyle=g;c.beginPath();c.moveTo(x-w0,sy+16);c.lineTo(x+w0,sy+16);c.lineTo(x+w1,gy);c.lineTo(x-w1,gy);c.closePath();c.fill();}
  for(let q=0;q<6;q++){const v=((tt*0.9+q/6)%1),yy=gy-(gy-sy)*v;c.strokeStyle=dA('#ffffff',0.25*a*(1-v));c.lineWidth=2;c.beginPath();c.ellipse(x,yy,18+60*(1-v),5,0,0,TAU);c.stroke();}
  c.fillStyle=dA(P.gl,0.3*a);c.beginPath();c.ellipse(x,gy,90,14,0,0,TAU);c.fill();c.restore();}
// the trip's last picture melts into the living room (its portals, plants and creatures were not in the picture)
function arriveVeil(g){const A=g.arrive;if(!A||A.t>=0.25||A.gate)return;const k=1-A.t/0.25;ctx.save();ctx.globalAlpha=k;ctx.drawImage(bgCanvas,0,0,W,H);if(!LAND[A.style].cut){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=0.41*k;const r=Math.hypot(W,H)*0.8;ctx.drawImage(glowSpr(dMix(dimNow().P.gl,'#ffffff',0.6)),W/2-r,H*0.46-r,r*2,r*2);}ctx.restore();}
function arriveStart(g,style,tt,gate){const s=LAND[style]?style:'tunnel';g.arrive={t:0,style:s,hit:LAND[s].hit,tt:tt||0,gate:!!gate};g.spawnTimer=Math.min(g.spawnTimer,0.6);}
function drawArrive(t,g){const A=g.arrive,L=LAND[A.style],{px,py}=playerPos(),fy=py+32,u=A.t,P=dimNow().P;ctx.save();try{L.draw(ctx,u,Math.min(1,u/L.hit),u-L.hit,A,t,g,px,fy,P);}finally{ctx.restore();DW.air=0;}
  if(!A.land&&u>=L.hit){A.land=1;L.hitFx(g,px,fy,P);}
  if(g.state==='play')A.t+=Math.min(0.05,g._adt||0.016);if(A.t>L.max)g.arrive=null;}
