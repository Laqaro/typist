/* ================= WORLD LIGHT: textures, key light, layered haze and rim light for everything painted into a room ================= */
// a seamless cloud-noise tile, mid grey is neutral: laid over flat colour with soft-light it gives stone, soil and gas a surface
let DTEX=null;
function dTex(){if(DTEX)return DTEX;const N=256,R=dRng(90210),v=new Float32Array(N*N);let amp=0.5,sum=0;
  for(const per of [4,8,16,32,64]){const g=new Float32Array(per*per);for(let i=0;i<g.length;i++)g[i]=R();const st=N/per;
    for(let y=0;y<N;y++){const gy=y/st,y0=Math.floor(gy),fy=gy-y0,sy=fy*fy*(3-2*fy),r0=(y0%per)*per,r1=((y0+1)%per)*per;
      for(let x=0;x<N;x++){const gx=x/st,x0=Math.floor(gx),fx=gx-x0,sx=fx*fx*(3-2*fx),a=x0%per,b=(x0+1)%per,p=g[r0+a]+(g[r0+b]-g[r0+a])*sx,q=g[r1+a]+(g[r1+b]-g[r1+a])*sx;v[y*N+x]+=(p+(q-p)*sy)*amp;}}sum+=amp;amp*=0.62;}
  const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);
  for(let i=0;i<N*N;i++){const k=Math.max(0,Math.min(255,128+(v[i]/sum-0.5)*420+(R()-0.5)*26));im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=k;im.data[i*4+3]=255;}x.putImageData(im,0,0);return DTEX=c;}
function dTexFill(c,x,y,w,h,sx,sy,a,op,ox){const p=c.createPattern(dTex(),'repeat');p.setTransform(new DOMMatrix().translate(x+(ox||0),y).scale(sx,sy));c.save();c.globalAlpha=a;c.globalCompositeOperation=op||'soft-light';c.fillStyle=p;c.fillRect(x,y,w,h);c.restore();}
// where the light of this sky comes from: its sun if it has one, else its first moon; under water, the surface
function dKey(D,w,hz){const s=D.bod.find(o=>o.t==='sun')||D.bod[0],sun=s&&s.t==='sun';if(D.sky==='water'||!s)return {x:w*0.4,y:-hz*0.2,c:dMix(D.P.gl,'#ffffff',0.3),dir:-1,sun:false};
  const x=s.t==='giant'?(s.x<0.5?0:w):s.x*w;return {x,y:s.y*hz,c:dMix(sun?s.c1:D.P.gl,'#ffffff',0.35),dir:x<w/2?-1:1,sun};}
const DLAY=[];
function dLayCv(i,W2,H2){let c=DLAY[i];if(!c){c=DLAY[i]=document.createElement('canvas');const r=c.getContext('2d');let p=null;c.getContext=()=>REC?p||(p=recCtx(r)):r;c._r=()=>{p=null;};c._w=c._h=0;}
  if(c._w!==W2||c._h!==H2){c._w=W2;c._h=H2;c._r();if(REC)REC.push([c,'$size',[W2,H2]]);else{c.width=W2;c.height=H2;}}return c;}
/* ---------- painting a whole room costs a graphics card a quarter of a second. so the painters write down what they want done (REC), and the list is then
   worked off a little in every frame of the trip. a stand-in context keeps the state the painters ask back for ---------- */
let REC=null;const REC_ST=new Set(['save','restore','translate','rotate','scale','transform','setTransform','resetTransform','setLineDash']),REC_RD=new Set(['getTransform','createLinearGradient','createRadialGradient','createConicGradient','createPattern','measureText','getLineDash','isPointInPath','isPointInStroke','createImageData']);
function recCtx(real){const cv=document.createElement('canvas');cv.width=cv.height=1;const sh=cv.getContext('2d'),F={};sh.setTransform(real.getTransform());
  return new Proxy({},{get(_,k){if(k==='canvas')return real.canvas;const v=sh[k];if(typeof v!=='function')return v;return F[k]||(F[k]=REC_RD.has(k)?(...a)=>sh[k](...a):(...a)=>{if(REC_ST.has(k))sh[k](...a);if(REC)REC.push([real,k,a]);else return real[k](...a);});},
    set(_,k,v){sh[k]=v;if(REC)REC.push([real,k,v,1]);else real[k]=v;return true;}});}
const REC_W={fill:1,stroke:1,fillText:2,strokeText:3,drawImage:0.6,fillRect:0.6,clip:0.4};
function recPlay(Q,budget){const L=Q.r;let i=Q.i;for(;i<L.length&&budget>0;i++){const o=L[i],k=o[1];if(o[3])o[0][k]=o[2];else if(k==='$size'){o[0].width=o[2][0];o[0].height=o[2][1];}else o[0][k](...o[2]);budget-=REC_W[k]||0.02;}Q.i=i;if(i>=L.length)Q.r=null;return budget;}
// one frame's worth of a queue of painting steps; all: everything now. Q.u: work left in the step being played, RAV: what a step usually costs
let RAV=260;
function slowStep(Q,budget,all){do{if(!Q.r){const f=Q[0];if(!f)return;REC=[];try{f();}finally{Q.r=REC;Q.i=0;REC=null;}if(!Q.r.length&&!all)budget-=40;let u=0;for(const e of Q.r)u+=e[3]?0.02:REC_W[e[1]]||0.02;Q.u=u;RAV+=((u||40)-RAV)*0.05;}
    const b0=budget;budget=recPlay(Q,all?1/0:budget);if(!all)Q.u-=b0-budget;if(!Q.r)Q.shift();}while(all?Q.length:budget>0&&Q.length);}
// paint something on its own sheet, then light it: haze that thickens toward the ground, a tint from the side the light is on,
// a surface texture, and a bright rim along every edge that faces the light
function dLit(b,w,h,o,fn){const s=b.getTransform().a||1,W2=Math.ceil(w*s),H2=Math.ceil(h*s),A=dLayCv(0,W2,H2),B=dLayCv(1,W2,H2),a=A.getContext('2d'),q=B.getContext('2d');
  a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,W2,H2);a.setTransform(s,0,0,s,0,0);a.save();fn(a);a.restore();
  a.setTransform(s,0,0,s,0,0);a.globalCompositeOperation='source-atop';a.globalAlpha=1;
  if(o.tex){const p=a.createPattern(dTex(),'repeat');p.setTransform(new DOMMatrix().scale(o.texS||1.6,(o.texS||1.6)*0.6));a.save();
    // source-atop with a blend mode is not available, so the texture is first cut to the shape on the second sheet
    q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,W2,H2);q.drawImage(A,0,0);q.globalCompositeOperation='source-in';q.setTransform(s,0,0,s,0,0);q.fillStyle=p;q.fillRect(0,0,w,h);
    a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='soft-light';a.globalAlpha=o.tex;a.drawImage(B,0,0);a.restore();}
  const K=o.key;if(K){const g=a.createLinearGradient(K.dir<0?0:w,h*0.2,K.dir<0?w:0,h);g.addColorStop(0,dA(K.c,o.lit||0.16));g.addColorStop(0.5,dA(K.c,0));g.addColorStop(1,dA(o.dark||'#12041e',(o.lit||0.16)*1.3));a.fillStyle=g;a.fillRect(0,0,w,h);}
  if(o.rim){const d=o.rim;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,W2,H2);q.drawImage(A,0,0);q.globalCompositeOperation='destination-out';q.drawImage(A,-(K?K.dir:-1)*d*s*0.8,d*s);
    q.globalCompositeOperation='source-in';q.fillStyle=(K&&K.c)||'#fff';q.fillRect(0,0,W2,H2);a.save();a.setTransform(1,0,0,1,0,0);a.globalAlpha=o.rimA||0.5;a.drawImage(B,0,0);a.restore();}
  if(o.haze){const g=a.createLinearGradient(0,h-(o.hazeH||h*0.4),0,h);g.addColorStop(0,dA(o.hazeC,0));g.addColorStop(0.6,dA(o.hazeC,o.haze*0.45));g.addColorStop(1,dA(o.hazeC,o.haze));a.fillStyle=g;a.fillRect(0,0,w,h);}
  a.globalCompositeOperation='source-over';b.save();b.globalAlpha=o.a||1;b.drawImage(A,0,0,W2,H2,0,0,W2/s,H2/s);b.restore();}

/* ---------- the sky ---------- */
function dStar4(b,x,y,s,col,a){b.save();b.globalCompositeOperation='lighter';b.globalAlpha=a*0.55;b.drawImage(glowSpr(col),x-s*2.2,y-s*2.2,s*4.4,s*4.4);b.globalAlpha=a;b.fillStyle='#ffffff';b.beginPath();
  for(let k=0;k<8;k++){const an=k*Math.PI/4,r=k%2?s*0.13:s*(k%4?0.62:1);b.lineTo(x+Math.sin(an)*r,y-Math.cos(an)*r);}b.closePath();b.fill();b.restore();}
function dSky(b,D,R,w,h,hz){const P=D.P,K=dKey(D,w,hz),dg=Math.hypot(w,hz);
  {const g=b.createLinearGradient(0,0,0,hz);g.addColorStop(0,dMix(P.s0,'#000008',0.18));g.addColorStop(0.28,dMix(P.s0,P.s1,0.42));g.addColorStop(0.58,P.s1);g.addColorStop(0.8,dMix(P.s1,P.s2,0.5));g.addColorStop(0.94,dMix(P.s1,P.s2,0.88));g.addColorStop(1,dMix(P.s2,'#ffffff',0.12));b.fillStyle=g;b.fillRect(0,0,w,hz+4);}
  // the sky is lit from where its sun or moon stands
  b.save();b.globalCompositeOperation='lighter';b.globalAlpha=K.sun?0.34:0.17;{const r=dg*(K.sun?0.6:0.45);b.drawImage(glowSpr(K.c),K.x-r,K.y-r,r*2,r*2);}
  // gas, in three soft hues, very faint: no sky is ever one flat ramp
  for(let i=0;i<5;i++){const r=w*dR(R,0.16,0.34),x=R()*w,y=R()*hz*0.6;b.globalAlpha=0.07;b.drawImage(glowSpr(dPick(R,[P.a1,P.a2,P.s2])),x-r,y-r*0.5,r*2,r);}b.restore();
  if(D.sky!=='water'){const many=D.stars||D.sky==='stars'||D.sky==='void'||D.sky==='aurora'||D.sky==='nebula',n=Math.round(w*hz/(many?1500:5200)),mx=R()*w,ma=dR(R,-0.5,0.5),sc=[P.gl,'#ffffff','#ffe9c8','#cfe2ff'];
    for(let i=0;i<n;i++){let x=R()*w,y=R()*hz*0.82;if(many&&i%3===0){const u=(R()-0.5)*dg*1.4,v=(R()+R()+R()-1.5)*hz*0.2;x=mx+Math.cos(ma)*u-Math.sin(ma)*v;y=hz*0.32+Math.sin(ma)*u+Math.cos(ma)*v;if(y>hz*0.82||y<0)continue;}
      const q=R(),r=q>0.985?1.7:q>0.9?1.15:0.65,a=(1-y/(hz*0.86))*dR(R,0.35,1);b.fillStyle=dA(dMix(sc[Math.floor(R()*4)],'#ffffff',0.35),a);b.beginPath();b.arc(x,y,r,0,TAU);b.fill();}
    for(let i=0;i<(many?9:4);i++)dStar4(b,R()*w,R()*hz*0.5,dR(R,3,8),dPick(R,[P.gl,'#ffffff',P.s2]),dR(R,0.5,0.95));}
  switch(D.sky){
    case 'bands':{for(let i=0;i<7;i++){const y=hz*(0.05+i*0.115),th=hz*dR(R,0.035,0.085),ph=R()*TAU,f=dR(R,0.003,0.008),col=i%2?P.s2:P.a2,up=x=>y+Math.sin(x*f+ph)*th*0.5+Math.sin(x*f*2.7+ph*2)*th*0.16,p=new Path2D();p.moveTo(0,up(0));
        for(let x=16;x<=w+16;x+=16)p.lineTo(x,up(x));for(let x=w+16;x>=0;x-=16)p.lineTo(x,up(x)+th*(1.1+0.5*Math.sin(x*f*1.6+ph)));p.closePath();
        const g=b.createLinearGradient(0,y-th*0.5,0,y+th*1.9);g.addColorStop(0,dA(col,0.24));g.addColorStop(1,dA(col,0.02));b.fillStyle=g;b.fill(p);b.save();b.clip(p);b.strokeStyle=dA(dMix(col,'#ffffff',0.5),0.3);b.lineWidth=2.4;b.beginPath();for(let x=0;x<=w+16;x+=16)b.lineTo(x,up(x));b.stroke();b.restore();}break;}
    case 'nebula':{b.save();b.globalCompositeOperation='lighter';for(let i=0;i<5;i++){let x=R()*w,y=dR(R,0.1,0.6)*hz;const col=dPick(R,[P.a1,P.a2,P.gl,P.s2]),an=dR(R,-0.7,0.7);
        for(let k=0;k<13;k++){const r=w*dR(R,0.05,0.13)*(1-k*0.035);x+=Math.cos(an+dR(R,-0.9,0.9))*r*0.55;y+=Math.sin(an+dR(R,-0.9,0.9))*r*0.3;b.globalAlpha=0.09;b.drawImage(glowSpr(k%4===3?dMix(col,'#ffffff',0.5):col),x-r,y-r*0.62,r*2,r*1.24);}}b.restore();break;}
    case 'rays':{const cx=K.sun?K.x:dR(R,0.25,0.75)*w,cy=K.sun?K.y:hz*1.02;b.save();b.globalCompositeOperation='lighter';b.beginPath();b.rect(0,0,w,hz);b.clip();const n=19;for(let i=0;i<n;i++){const a0=i/n*TAU+dR(R,-0.05,0.05),hw=dR(R,0.025,0.085),L=dg*1.25,g=b.createRadialGradient(cx,cy,dg*0.03,cx,cy,L),al=dR(R,0.05,0.15);
        g.addColorStop(0,dA(P.s2,al*1.5));g.addColorStop(0.55,dA(P.s2,al*0.55));g.addColorStop(1,dA(P.s2,0));b.fillStyle=g;for(const k of [1,0.5]){b.beginPath();b.moveTo(cx,cy);b.lineTo(cx+Math.cos(a0-hw*k)*L,cy+Math.sin(a0-hw*k)*L);b.lineTo(cx+Math.cos(a0+hw*k)*L,cy+Math.sin(a0+hw*k)*L);b.closePath();b.fill();}}b.restore();break;}
    case 'clouds':case 'dusk':{const CR=dRng((D.seed^0x5c10d)>>>0),cst=CLOUD_STYLES[Math.floor(CR()*CLOUD_STYLES.length)],cwisp=cst!=='wisp'&&CR()<0.45,ctone=dR(CR,-0.15,0.2);for(let row=0;row<(D.sky==='dusk'?2:3);row++){const y=hz*(0.2+row*0.2),c=dMix(P.s1,P.s2,0.3+row*0.25),n=3+Math.floor(R()*3);
        for(let i=0;i<n;i++){const x=R()*w,cw=dR(R,0.12,0.24)*w,ch=cw*0.22,bumps=4+Math.floor(R()*3),lobes=[];
          for(let k=0;k<bumps;k++){const hA=dR(R,0.8,1.6),hB=dR(R,0.8,1.6),mid=1-Math.abs((k+0.5)/bumps-0.5)*0.9,r=ch*(0.55+(hA+hB)*0.3)*mid;lobes.push([x-cw/2+cw*(k+0.5)/bumps,y-r*0.45,r]);}
          dCloudStyled(b,row===0&&cwisp?'wisp':cst,x,y,cw,ch,lobes,dMix(c,ctone>0?'#ffffff':P.s0,Math.abs(ctone)),P,D.sky==='dusk',dRng(Math.floor(x*13+y*7)));}}break;}
    case 'water':{ // under the sea: the bright skin of the surface far above, its net of ripples, and soft shafts of light
      b.save();b.globalCompositeOperation='lighter';const top=hz*0.13,g=b.createLinearGradient(0,0,0,top*1.5);g.addColorStop(0,dA(P.gl,0.55));g.addColorStop(0.5,dA(P.gl,0.16));g.addColorStop(1,dA(P.gl,0));b.fillStyle=g;b.fillRect(0,0,w,top*1.5);
      b.lineCap='round';for(let k=0;k<9;k++){const y=top*Math.pow(k/9,1.4)+2,ph=R()*TAU,am=1.5+k*0.9;b.strokeStyle=dA('#ffffff',0.34*(1-k/10));b.lineWidth=0.8+k*0.22;b.beginPath();for(let x=0;x<=w+8;x+=8)b.lineTo(x,y+Math.sin(x*(0.05-k*0.0035)+ph)*am+Math.sin(x*0.017+ph*2)*am);b.stroke();}
      for(let i=0;i<11;i++){const x=R()*w*1.1-w*0.15,ww=dR(R,14,64),sl=hz*0.34,g2=b.createLinearGradient(0,0,0,hz);g2.addColorStop(0,dA(P.gl,0.15));g2.addColorStop(0.6,dA(P.gl,0.05));g2.addColorStop(1,dA(P.gl,0));b.fillStyle=g2;for(const q of [1,0.6,0.25]){b.beginPath();b.moveTo(x-ww*q*0.5,0);b.lineTo(x+ww*q*0.5,0);b.lineTo(x+ww*q*1.3+sl,hz);b.lineTo(x-ww*q*1.3+sl,hz);b.closePath();b.fill();}}b.restore();break;}
    case 'aurora':{b.save();b.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const y0=hz*(0.2+k*0.11),col=[P.a1,P.a2,P.gl][k],ph=R()*TAU,ph2=R()*TAU;
        for(let x=-4;x<w+4;x+=4){const y=y0+Math.sin(x*0.0045+ph)*hz*0.08+Math.sin(x*0.013+ph2)*hz*0.018,L=hz*(0.16+0.07*Math.sin(x*0.011+ph2)+0.04*Math.sin(x*0.047+ph)),al=0.13+0.09*Math.sin(x*0.034+k*2+ph)+0.05*Math.sin(x*0.11+ph2),g=b.createLinearGradient(0,y-L,0,y+L*0.18);
          g.addColorStop(0,dA(col,0));g.addColorStop(0.75,dA(col,al));g.addColorStop(0.92,dA(dMix(col,'#ffffff',0.45),al*1.7));g.addColorStop(1,dA(col,0));b.fillStyle=g;b.fillRect(x,y-L,4.6,L*1.2);}}b.restore();break;}
    case 'void':{ // the sky is cracked: pieces of other skies show through the cracks
      for(let i=0;i<6;i++){const x=R()*w,y=R()*hz*0.65,s=dR(R,36,115),p=new Path2D(),n=6,V=[];for(let k=0;k<n;k++){const a=k/n*TAU+R()*0.6,r=s*dR(R,0.5,1);V.push([x+Math.cos(a)*r,y+Math.sin(a)*r*0.7]);}V.forEach((q,k)=>k?p.lineTo(...q):p.moveTo(...q));p.closePath();const c0=dPick(R,[P.a1,P.a2,P.s2,P.gl]),c1=dPick(R,[P.a1,P.a2,P.s2]);
        b.save();b.lineJoin='round';b.globalCompositeOperation='lighter';b.lineWidth=11;b.strokeStyle=dA(P.gl,0.12);b.stroke(p);b.lineWidth=5;b.strokeStyle=dA(P.gl,0.22);b.stroke(p);b.restore();
        b.save();b.clip(p);const g=b.createLinearGradient(x-s,y-s*0.7,x+s,y+s*0.7);g.addColorStop(0,dMix(c0,P.s0,0.45));g.addColorStop(0.55,dMix(c1,P.s0,0.3));g.addColorStop(1,dMix(c1,'#ffffff',0.35));b.fillStyle=g;b.fillRect(x-s,y-s,s*2,s*2);
          for(let q=0;q<16;q++){b.fillStyle=dA('#ffffff',dR(R,0.3,0.9));b.beginPath();b.arc(x+dR(R,-1,1)*s,y+dR(R,-0.7,0.7)*s,dR(R,0.5,1.4),0,TAU);b.fill();}
          b.lineWidth=9;b.strokeStyle=dA(P.s0,0.55);b.save();b.translate(3,4);b.stroke(p);b.restore();b.restore();
        b.strokeStyle=dMix(P.gl,'#ffffff',0.4);b.lineWidth=1.8;b.lineJoin='round';b.stroke(p);
        for(const q of V){const a=Math.atan2(q[1]-y,q[0]-x);let xx=q[0],yy=q[1];b.strokeStyle=dA(P.gl,0.55);b.lineWidth=1.1;b.beginPath();b.moveTo(xx,yy);for(let k=0;k<3;k++){xx+=Math.cos(a+dR(R,-0.7,0.7))*s*0.16;yy+=Math.sin(a+dR(R,-0.7,0.7))*s*0.12;b.lineTo(xx,yy);}b.stroke();}}break;}
  }
  for(const o of D.bod)dBody(b,D,o,w,hz);
  const hg=b.createLinearGradient(0,hz*0.55,0,hz);hg.addColorStop(0,dA(P.s2,0));hg.addColorStop(0.7,dA(P.s2,0.22));hg.addColorStop(1,dA(dMix(P.s2,'#ffffff',0.15),0.55));b.fillStyle=hg;b.fillRect(0,hz*0.55,w,hz*0.45+2);
}
// planets, moons and suns: round, with weather or craters that follow the curve, a night side that sinks into the sky, and a lit rim of air
function dBody(b,D,o,w,hz){const P=D.P,R=dRng(o.sd),K=dKey(D,w,hz),x=skyX(D,o,w,hz),y=o.y*hz,m=Math.min(w,hz*1.6),r=o.r*m,night=dMix(P.s0,P.s1,0.25);if(o.t==='eyeb'){const A=skyEyeAt(o,w,hz,D);dBodyX(b,D,o,A.x,A.y,A.r);D.eyeHz=hz;return;}if(o.t==='egg'){const A=eggAt(o,w,hz,D);dBodyX(b,D,o,A.x,A.y,A.r);D.eyeHz=hz;return;}if(o.t==='clock'){dClock(b,D,o,x,y,r*1.15);return;}if(BODX.has(o.t)){dBodyX(b,D,o,x,y,r*1.15);return;}
  const ball=(cx,cy,rr,col,skin,air)=>{const lx=-0.42,ly=-0.4;dGlow(b,cx,cy,rr*1.9,air||dMix(col,'#ffffff',0.3),0.2);
    b.save();const p=dCirc(cx,cy,rr);b.clip(p);b.fillStyle=col;b.fillRect(cx-rr,cy-rr,rr*2,rr*2);if(skin)skin(cx,cy,rr,col);
    dTexFill(b,cx-rr,cy-rr,rr*2,rr*2,rr/110,rr/190,0.5,'soft-light',R()*200);
    // the day side: a broad soft light, then the line of dusk, then night
    let g=b.createRadialGradient(cx+lx*rr,cy+ly*rr,0,cx+lx*rr,cy+ly*rr,rr*1.75);g.addColorStop(0,'rgba(255,250,225,0.42)');g.addColorStop(0.35,'rgba(255,250,225,0.05)');g.addColorStop(0.55,dA(night,0));g.addColorStop(0.68,dA(night,0.5));g.addColorStop(0.8,dA(night,0.82));g.addColorStop(1,dA(night,0.93));b.fillStyle=g;b.fillRect(cx-rr,cy-rr,rr*2,rr*2);
    // air: a thin bright shell just inside the lit edge
    g=b.createRadialGradient(cx+rr*0.13,cy+rr*0.12,rr*0.82,cx+rr*0.13,cy+rr*0.12,rr*1.17);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,dA(dMix(air||col,'#ffffff',0.6),0.75));b.fillStyle=g;b.fillRect(cx-rr,cy-rr,rr*2,rr*2);b.restore();};
  const craters=(n,k0)=>(cx,cy,rr,col)=>{for(let k=0;k<n;k++){const a=R()*TAU,d=Math.sqrt(R())*0.86,cr=rr*dR(R,0.05,0.17)*(k0||1),sq=Math.sqrt(1-d*d*0.92);b.save();b.translate(cx+Math.cos(a)*d*rr,cy+Math.sin(a)*d*rr);b.rotate(a);b.scale(sq,1);b.fillStyle=dMix(col,P.s0,0.3);b.beginPath();b.arc(0,0,cr,0,TAU);b.fill();
      b.rotate(-a);b.strokeStyle=dMix(col,'#ffffff',0.45);b.lineWidth=cr*0.16;b.beginPath();b.arc(0,0,cr*0.98,-0.35,1.9);b.stroke();b.strokeStyle=dMix(col,P.s0,0.55);b.lineWidth=cr*0.22;b.beginPath();b.arc(0,0,cr*0.86,2.6,5);b.stroke();b.restore();}};
  const weather=(cx,cy,rr,col)=>{b.save();b.translate(cx,cy);b.rotate(o.rot*0.6);const n=7+Math.floor(R()*4);let v=-1;for(let k=0;k<n;k++){const th=dR(R,0.1,0.3),c=dMix(k%2?o.c2:dMix(col,P.s0,0.35),col,dR(R,0.25,0.65)),yy=v*rr,wv=dR(R,0.01,0.035)*rr,ph=R()*9;b.fillStyle=c;b.beginPath();
        for(let q=0;q<=20;q++){const u=q/10-1;b.lineTo(u*rr,yy+(1-u*u)*rr*0.1+Math.sin(u*9+ph)*wv);}for(let q=20;q>=0;q--){const u=q/10-1;b.lineTo(u*rr,yy+th*rr+(1-u*u)*rr*0.1+Math.sin(u*7+ph*2)*wv);}b.closePath();b.fill();v+=th+dR(R,0.02,0.14);if(v>1)break;}
      const sx=dR(R,-0.4,0.35)*rr,sy=dR(R,0.05,0.45)*rr;for(let k=3;k>0;k--){b.fillStyle=dMix(o.c2,k%2?'#ffffff':col,0.3);b.beginPath();b.ellipse(sx,sy,rr*0.075*k,rr*0.036*k,0,0,TAU);b.fill();}b.restore();};
  switch(o.t){
    case 'sun':{const c=o.c1,hot=dMix(c,'#fffdf0',0.8);dGlow(b,x,y,r*6,c,0.42);dGlow(b,x,y,r*3,dMix(c,'#ffffff',0.3),0.6);
      b.save();b.globalCompositeOperation='lighter';b.translate(x,y);for(let k=0;k<26;k++){const a=k/26*TAU+R()*0.1,L=r*dR(R,1.5,2.7),hw=dR(R,0.02,0.055),g=b.createRadialGradient(0,0,r,0,0,L);g.addColorStop(0,dA(c,0.38));g.addColorStop(1,dA(c,0));b.fillStyle=g;b.beginPath();b.moveTo(0,0);b.lineTo(Math.cos(a-hw)*L,Math.sin(a-hw)*L);b.lineTo(Math.cos(a+hw)*L,Math.sin(a+hw)*L);b.fill();}b.restore();
      const g=b.createRadialGradient(x-r*0.2,y-r*0.2,0,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(0.55,hot);g.addColorStop(0.9,dMix(c,'#ffffff',0.42));g.addColorStop(1,dMix(c,'#ffffff',0.15));b.fillStyle=g;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();break;}
    case 'moon':case 'face':{const c=dMix(o.c1,'#e8e4f0',0.55);ball(x,y,r,c,craters(o.t==='face'?7:15));
      if(o.t==='face'){b.strokeStyle=dA(dMix(P.s0,'#1a0a22',0.4),0.85);b.lineWidth=Math.max(1.4,r*0.07);b.lineCap='round';for(const sd of [-1,1]){b.beginPath();b.arc(x+sd*r*0.32,y-r*0.08,r*0.17,0.12*Math.PI,0.88*Math.PI);b.stroke();b.lineWidth=Math.max(1,r*0.035);for(let q=0;q<3;q++){const a=(0.25+q*0.25)*Math.PI;b.beginPath();b.moveTo(x+sd*r*0.32+Math.cos(a)*r*0.17,y-r*0.08+Math.sin(a)*r*0.17);b.lineTo(x+sd*r*0.32+Math.cos(a)*r*0.25,y-r*0.08+Math.sin(a)*r*0.25);b.stroke();}b.lineWidth=Math.max(1.4,r*0.07);
          b.fillStyle=dA('#ff8aa8',0.28);b.beginPath();b.ellipse(x+sd*r*0.52,y+r*0.22,r*0.13,r*0.08,0,0,TAU);b.fill();}
        b.fillStyle=dMix(P.s0,'#1a0a22',0.4);b.beginPath();b.ellipse(x,y+r*0.36,r*0.09,r*0.12,0,0,TAU);b.fill();b.fillStyle=dA('#ff8aa8',0.8);b.beginPath();b.ellipse(x,y+r*0.42,r*0.05,r*0.04,0,0,TAU);b.fill();}break;}
    case 'planet':case 'ring':case 'giant':{const cy=o.t==='giant'?hz*0.05+r*0.2:y,cx=o.t==='giant'?(o.x<0.5?-r*0.25:w+r*0.25):x;
      const ring=front=>{b.save();b.translate(cx,cy);b.rotate(o.rot);const cs=[o.c2,dMix(o.c2,'#ffffff',0.4),dMix(o.c2,P.s0,0.3),dMix(o.c1,'#ffffff',0.35)];for(let k=0;k<13;k++){if(k===8)continue;const e=1.34+k*0.055;b.beginPath();b.ellipse(0,0,r*e,r*e*0.24,0,front?0:Math.PI,front?Math.PI:TAU);b.lineWidth=r*0.05;b.strokeStyle=dA(cs[k%4],(front?0.9:0.6)*(k>10?0.55:1));b.stroke();}b.restore();};
      if(o.t==='ring')ring(false);
      ball(cx,cy,r,o.c1,(a,c,rr,col)=>{weather(a,c,rr,col);if(o.t==='ring'){b.save();b.translate(cx,cy);b.rotate(o.rot);b.strokeStyle=dA(P.s0,0.4);b.lineWidth=r*0.12;b.beginPath();b.ellipse(0,-r*0.1,r*1.5,r*0.3,0,0,Math.PI);b.stroke();b.restore();}});
      if(o.t==='ring')ring(true);break;}
    case 'twin':{for(const [dx,dy,k] of [[0,0,1],[r*2.6,r*0.8,0.6]])ball(x+dx,y+dy,r*k,dMix(o.c1,'#ffffff',0.3),craters(8));break;}
    case 'broken':{const c=dMix(o.c1,'#d8d0e0',0.5);dGlow(b,x,y,r*1.5,P.gl,0.55);
      for(let k=0;k<4;k++){const a=k/4*TAU+o.rot,dx=Math.cos(a)*r*0.2,dy=Math.sin(a)*r*0.2,V=[[0,0]];for(let q=1;q<5;q++){const u=q/5;V.push([Math.cos(a-Math.PI/4+0.04+dR(R,-0.1,0.1))*r*u,Math.sin(a-Math.PI/4+0.04+dR(R,-0.1,0.1))*r*u]);}
        b.save();b.translate(dx,dy);b.beginPath();b.moveTo(x,y);for(const q of V)b.lineTo(x+q[0],y+q[1]);b.arc(x,y,r*1.02,a-Math.PI/4+0.05,a+Math.PI/4-0.05);b.closePath();b.save();b.clip();ball(x,y,r,c,craters(12));
        b.strokeStyle=dMix(P.gl,'#ffffff',0.3);b.lineWidth=r*0.07;b.beginPath();b.moveTo(x+Math.cos(a-Math.PI/4)*r,y+Math.sin(a-Math.PI/4)*r);b.lineTo(x,y);b.lineTo(x+Math.cos(a+Math.PI/4)*r,y+Math.sin(a+Math.PI/4)*r);b.stroke();b.restore();b.restore();}
      for(let k=0;k<16;k++){const a=R()*TAU,d=r*dR(R,1.15,2),q=r*dR(R,0.03,0.1),p=new Path2D();for(let j=0;j<6;j++){const an=j/6*TAU,e=q*dR(R,0.6,1.1);p.lineTo(x+Math.cos(a)*d+Math.cos(an)*e,y+Math.sin(a)*d*0.55+Math.sin(an)*e);}p.closePath();b.fillStyle=dMix(c,P.s0,0.55);b.fill(p);b.save();b.clip(p);b.translate(-q*0.4,-q*0.4);b.fillStyle=c;b.fill(p);b.restore();}break;}
  }
}

/* ---------- land: three bands, paler the farther they are. every form is its own solid piece, drawn back to front ---------- */
function dTerrain(b,D,R,type,band,w,hz){const P=D.P,col=band===0?dMix(P.far,P.s2,0.3):band===1?P.mid:P.near,hb=hz*[0.36,0.24,0.13][band]*dR(R,0.75,1.1),k=1+band*0.35;
  // nt: no texture per piece, the finished layer gets one in dLit (a blend per piece costs a millisecond each)
  const o={nt:1,d:2+band*1.5,lw:band===0?0:band===1?1.2:2,ink:band===1?dA(P.ink,0.55):P.ink,sh:dMix(col,P.s0,band===0?0.18:0.35)};
  const det=a=>dA(band===0?P.s2:P.s0,a),tone=u=>dMix(col,u<0?P.s0:P.s2,Math.abs(u)),oo=(c,x)=>Object.assign({},o,{sh:dMix(c,P.s0,band===0?0.18:0.35)},x);
  const base=(st,f)=>{const p=new Path2D();p.moveTo(-40,hz+2);for(let x=-40;x<=w+40;x+=st)p.lineTo(x,hz-hb*f*(0.5+R()*0.5));p.lineTo(w+40,hz+2);p.closePath();dFill(b,p,col,o);};
  switch(type){
    case 'mesa':case 'arch':{const M=[];let x=-60;while(x<w+60){const ww=dR(R,70,210)*k;M.push({x,ww,h:hb*dR(R,0.42,1),z:R()});x+=ww*dR(R,0.62,1.25);}
      M.sort((a,c)=>c.h-a.h);const ai=type==='arch'?Math.floor(R()*Math.min(3,M.length)):-1;
      M.forEach((m,i)=>{const n=5,sl=m.ww*dR(R,0.1,0.2),p=new Path2D(),L=[],Q=[];for(let q=0;q<=n;q++){const u=q/n,s=Math.floor(u*n)%2?1:0;L.push([m.x+sl*u*0.8+s*sl*0.22,hz+2-m.h*u]);Q.push([m.x+m.ww-sl*u*0.8-s*sl*0.22,hz+2-m.h*u]);}
        L.forEach((v,j)=>j?p.lineTo(...v):p.moveTo(...v));const tx0=L[n][0],tx1=Q[n][0];for(let q=1;q<5;q++)p.lineTo(tx0+(tx1-tx0)*q/5,hz+2-m.h+dR(R,-0.05,0.03)*m.h);Q.reverse().forEach(v=>p.lineTo(...v));p.closePath();
        const c=tone((m.h/hb-0.7)*0.28),hasA=i===ai;let hole=null;if(hasA){const cx=m.x+m.ww*0.5,hw=m.ww*0.2,ah=m.h*0.66;hole=new Path2D();hole.moveTo(cx-hw,hz+3);hole.lineTo(cx-hw*0.94,hz-ah*0.5);hole.bezierCurveTo(cx-hw*0.8,hz-ah*1.15,cx+hw*0.8,hz-ah*1.15,cx+hw*0.94,hz-ah*0.5);hole.lineTo(cx+hw,hz+3);hole.closePath();p.addPath(hole);}
        dFill(b,p,c,oo(c,hasA?{rule:'evenodd'}:{}));b.save();b.clip(p,hasA?'evenodd':'nonzero');
        // layers of rock, each a slightly different colour, and gullies running down the face
        for(let q=0;q<6;q++){const y0=hz-m.h*(0.95-q*0.155),th=m.h*dR(R,0.05,0.1);b.fillStyle=dA(q%2?P.s2:P.s0,band===0?0.1:0.13);b.beginPath();for(let u=0;u<=10;u++)b.lineTo(m.x+m.ww*u/10,y0+Math.sin(u*1.7+q+m.z*9)*2.4);for(let u=10;u>=0;u--)b.lineTo(m.x+m.ww*u/10,y0+th+Math.sin(u*1.3+q*2+m.z*9)*2.4);b.closePath();b.fill();}
        b.strokeStyle=det(0.2);b.lineWidth=1.3;b.lineCap='round';for(let q=0;q<m.ww/22;q++){const gx=m.x+R()*m.ww,gy=hz-m.h*dR(R,0.55,1);b.beginPath();b.moveTo(gx,gy);b.lineTo(gx+dR(R,-3,3),gy+m.h*dR(R,0.12,0.34));b.stroke();}
        {const g=b.createLinearGradient(m.x+m.ww*0.55,0,m.x+m.ww,0);g.addColorStop(0,dA(P.s0,0));g.addColorStop(1,dA(P.s0,band===0?0.14:0.3));b.fillStyle=g;b.fillRect(m.x,hz-m.h*1.1,m.ww+2,m.h*1.2);}
        b.fillStyle=dA(dMix(P.s2,'#ffffff',0.3),band===0?0.22:0.3);b.fillRect(tx0-4,hz-m.h*1.04,tx1-tx0+8,m.h*0.055+2);b.restore();
        if(hasA){b.save();b.clip(hole);b.fillStyle=dMix(c,P.s0,0.5);b.beginPath();b.rect(m.x+m.ww*0.5+m.ww*0.12,0,m.ww,hz+4);b.fill();b.restore();}});break;}
    case 'spire':{const n=Math.round(w/(52/k)),S=[];for(let i=0;i<n;i++)S.push({x:dR(R,-20,w+20),ww:dR(R,11,30)*k,h:hb*dR(R,0.4,1.3)*(R()<0.5?0.6:1)});S.sort((a,c)=>c.h-a.h);
      for(const s of S){const ln=dR(R,-0.16,0.16)*s.h,tx=s.x+ln,ty=hz-s.h,p=new Path2D(),N=6,L=[],Q=[],rj=[];for(let q=0;q<=N;q++){const u=q/N,wd=s.ww*Math.pow(1-u,0.78)+0.4,jx=q&&q<N?dR(R,-0.12,0.12)*s.ww:0,cx=s.x+ln*u*u;L.push([cx-wd+jx,hz+2-s.h*u]);Q.push([cx+wd+jx*0.6,hz+2-s.h*u*0.985]);rj.push([cx+wd*0.18+jx,hz+2-s.h*u]);}
        L.forEach((v,j)=>j?p.lineTo(...v):p.moveTo(...v));Q.slice().reverse().forEach(v=>p.lineTo(...v));p.closePath();const c=tone((s.h/hb-0.6)*0.25);dFill(b,p,c,oo(c));
        b.save();b.clip(p);b.fillStyle=dA(P.s0,band===0?0.15:0.32);b.beginPath();rj.forEach((v,j)=>j?b.lineTo(...v):b.moveTo(...v));Q.slice().reverse().forEach(v=>b.lineTo(v[0]+4,v[1]));b.closePath();b.fill();
        b.strokeStyle=det(0.22);b.lineWidth=1.1;for(let q=0;q<4;q++){const yy=hz-s.h*dR(R,0.1,0.8);b.beginPath();b.moveTo(s.x-s.ww,yy);b.quadraticCurveTo(s.x,yy+3,s.x+s.ww,yy-2);b.stroke();}b.restore();
        // now and then a boulder sits impossibly on the point
        if(R()<0.16&&s.h>hb*0.5){const r=s.ww*dR(R,0.42,0.62),q=new Path2D();for(let j=0;j<9;j++){const a=j/9*TAU,e=r*dR(R,0.84,1.08);q.lineTo(tx+Math.cos(a)*e*1.15,ty-r*0.7+Math.sin(a)*e*0.8);}q.closePath();const c2=dMix(c,P.a1,0.16);dFill(b,q,c2,oo(c2));}}
      base(30,0.14);break;}
    case 'blob':{const M=[];let x=-80;while(x<w+60){const ww=dR(R,70,175)*k;M.push({x,ww,h:hb*dR(R,0.35,0.95)});x+=ww*dR(R,0.4,0.72);}M.sort((a,c)=>c.h-a.h);
      for(const m of M){const p=new Path2D(),sk=dR(R,-0.12,0.12)*m.ww;p.moveTo(m.x,hz+3);p.bezierCurveTo(m.x+m.ww*0.04,hz-m.h*1.28,m.x+m.ww*0.96+sk,hz-m.h*1.36,m.x+m.ww,hz+3);p.closePath();const c=tone((m.h/hb-0.65)*0.3);dFill(b,p,c,oo(c));b.save();b.clip(p);
        const g=b.createRadialGradient(m.x+m.ww*0.34,hz-m.h*0.8,0,m.x+m.ww*0.4,hz-m.h*0.5,m.ww*0.75);g.addColorStop(0,dA(dMix(P.s2,'#ffffff',0.2),band===0?0.3:0.26));g.addColorStop(0.5,dA(P.s2,0));g.addColorStop(1,dA(P.s0,band===0?0.12:0.34));b.fillStyle=g;b.fillRect(m.x-4,hz-m.h*1.3,m.ww+10,m.h*1.4);
        for(let i=0;i<m.ww/15;i++){const q=dR(R,2,6.5)*k,xx=m.x+R()*m.ww,yy=hz-R()*m.h*0.95;b.fillStyle=det(0.15);b.beginPath();b.ellipse(xx,yy,q,q*0.72,0,0,TAU);b.fill();b.strokeStyle=dA(P.s2,band===0?0.12:0.2);b.lineWidth=1;b.beginPath();b.ellipse(xx,yy+0.8,q,q*0.72,0,0.2,2.2);b.stroke();}
        // short grass combed over the crown
        if(band>0){b.strokeStyle=dA(dMix(c,P.s2,0.5),0.55);b.lineWidth=1.2;b.lineCap='round';for(let i=0;i<m.ww/7;i++){const u=R(),xx=m.x+m.ww*u,yy=hz-m.h*(Math.sin(u*Math.PI)*0.98)*dR(R,0.55,0.98);b.beginPath();b.moveTo(xx,yy);b.lineTo(xx+(u-0.5)*5,yy-dR(R,3,6)*k*0.8);b.stroke();}}b.restore();}break;}
    case 'shroom':{const n=Math.round(w/(120/k)),M=[];for(let i=0;i<n;i++)M.push({x:dR(R,-20,w+20),h:hb*dR(R,0.6,1.4),cw:dR(R,24,56)*k,lean:dR(R,-0.2,0.2)});M.sort((a,c)=>c.h-a.h);
      for(const {x,h,cw,lean} of M){const sw=cw*0.2,cx=x+lean*h,st=new Path2D();st.moveTo(x-sw*1.3,hz+2);st.bezierCurveTo(x-sw*0.6+lean*h*0.2,hz-h*0.4,x-sw*0.5+lean*h*0.8,hz-h*0.7,cx-sw*0.75,hz-h);st.lineTo(cx+sw*0.75,hz-h);st.bezierCurveTo(x+sw*0.7+lean*h*0.8,hz-h*0.7,x+sw*0.8+lean*h*0.2,hz-h*0.4,x+sw*1.3,hz+2);st.closePath();
        const sc=dMix(col,'#ffffff',band?0.12:0.05);dFill(b,st,sc,oo(sc));b.save();b.clip(st);b.strokeStyle=det(0.18);b.lineWidth=1.1;for(let q=-1;q<=1;q++){b.beginPath();b.moveTo(x+q*sw*0.6,hz);b.quadraticCurveTo(x+lean*h*0.35+q*sw*0.4,hz-h*0.5,cx+q*sw*0.4,hz-h);b.stroke();}b.fillStyle=dA(P.s0,0.28);b.beginPath();b.ellipse(cx,hz-h+cw*0.18,cw*0.6,cw*0.24,0,0,TAU);b.fill();b.restore();
        const cc=band===0?tone(0.1):dMix(col,dPick(R,[P.a1,P.a2]),0.35),un=new Path2D();un.ellipse(cx,hz-h+cw*0.06,cw*0.93,cw*0.17,0,0,TAU);dFill(b,un,dMix(cc,P.s0,0.42),oo(cc,{sh:dMix(cc,P.s0,0.55)}));b.save();b.clip(un);b.strokeStyle=dA(dMix(cc,'#ffffff',0.3),0.4);b.lineWidth=1;for(let q=-9;q<=9;q++){b.beginPath();b.moveTo(cx,hz-h+cw*0.02);b.lineTo(cx+q*cw*0.115,hz-h+cw*0.26);b.stroke();}b.restore();
        const cp=new Path2D();cp.moveTo(cx-cw,hz-h+cw*0.09);cp.bezierCurveTo(cx-cw*1.02,hz-h-cw*0.92,cx+cw*1.02,hz-h-cw*0.92,cx+cw,hz-h+cw*0.09);cp.quadraticCurveTo(cx,hz-h-cw*0.09,cx-cw,hz-h+cw*0.09);cp.closePath();dFill(b,cp,cc,oo(cc));b.save();b.clip(cp);
        for(let q=0;q<8;q++){const u=dR(R,-0.85,0.85),v=dR(R,0.05,0.55),r=cw*dR(R,0.05,0.13);b.fillStyle=band===0?det(0.2):dA(dMix(cc,'#fff6d8',0.6),0.75);b.beginPath();b.ellipse(cx+u*cw,hz-h-v*cw*(1-u*u*0.6),r*(1-Math.abs(u)*0.4),r*0.75,u*0.5,0,TAU);b.fill();}
        {const g=b.createLinearGradient(cx-cw,0,cx+cw,0);g.addColorStop(0,'rgba(255,250,210,0.24)');g.addColorStop(0.45,'rgba(255,250,210,0)');g.addColorStop(1,dA(P.s0,band===0?0.14:0.34));b.fillStyle=g;b.fillRect(cx-cw,hz-h-cw,cw*2,cw*1.3);}b.restore();}break;}
    case 'city':{const n=Math.round(w/(40/k)),M=[];for(let i=0;i<n;i++)M.push({x:dR(R,-20,w+20),ww:dR(R,16,42)*k,h:hb*dR(R,0.35,1.25)*(R()<0.6?0.7:1),t:R()});M.sort((a,c)=>c.h-a.h);
      for(const {x,ww,h,t} of M){const p=new Path2D(),y=hz-h,c=tone((h/hb-0.6)*0.3);if(t<0.22){p.rect(x-ww/2,y,ww,h+3);p.ellipse(x,y,ww/2,ww*0.42,0,Math.PI,0);}else if(t<0.42){p.moveTo(x-ww/2,hz+3);p.lineTo(x-ww/2,y);p.lineTo(x-ww*0.1,y-ww*0.5);p.lineTo(x+ww*0.15,y-ww*0.25);p.lineTo(x+ww/2,y);p.lineTo(x+ww/2,hz+3);p.closePath();}
        else if(t<0.68){p.moveTo(x-ww/2,hz+3);for(const [u,v] of [[-0.5,0.55],[-0.36,0.55],[-0.36,0.85],[-0.2,0.85],[-0.2,1.04],[0.2,1.04],[0.2,0.85],[0.36,0.85],[0.36,0.55],[0.5,0.55],[0.5,0]])p.lineTo(x+u*ww,hz+3-h*v);p.closePath();}
        else if(t<0.8){p.moveTo(x-ww*0.2,hz+3);p.lineTo(x-ww*0.12,y);p.lineTo(x-ww*0.55,y-ww*0.12);p.quadraticCurveTo(x,y-ww*0.6,x+ww*0.55,y-ww*0.12);p.lineTo(x+ww*0.12,y);p.lineTo(x+ww*0.2,hz+3);p.closePath();}
        else p.rect(x-ww/2,y,ww,h+3);
        if(t>0.3){b.strokeStyle=band===0?c:P.ink;b.lineWidth=1.5*k;b.beginPath();b.moveTo(x,y);b.lineTo(x,y-ww*0.85);b.stroke();b.fillStyle=dA(P.a1,0.95);b.beginPath();b.arc(x,y-ww*0.85,1.7*k,0,TAU);b.fill();dGlow(b,x,y-ww*0.85,9*k,P.a1,0.5);}
        dFill(b,p,c,oo(c));b.save();b.clip(p);b.fillStyle=dA(P.s0,band===0?0.14:0.3);b.fillRect(x+ww*0.12,y-ww,ww,h+ww+4);b.strokeStyle=det(0.2);b.lineWidth=1;for(let q=1;q<5;q++){b.beginPath();b.moveTo(x-ww,hz-h*q/5);b.lineTo(x+ww,hz-h*q/5);b.stroke();}
        {const gs=[P.gl,dMix(P.gl,P.a1,0.5),P.a2],on=dR(R,0.25,0.6);for(let yy=y+6;yy<hz-5;yy+=(band?8:7)*k)for(let xx=x-ww/2+4;xx<x+ww/2-4;xx+=6.5*k){const lit=R()<on;if(!lit&&band===0)continue;b.fillStyle=lit?dA(gs[Math.floor(R()*3)],band===0?0.3:dR(R,0.5,0.95)):det(0.3);b.fillRect(xx,yy,3*k,4*k);}}b.restore();}
      if(band>0)dGlow(b,w/2,hz,w*0.5,P.gl,0.1);break;}
    case 'bones':{const n=1+Math.floor(R()*2+band),bc=band===0?dMix(P.a1,P.s2,0.5):dMix(P.a1,col,0.15);
      // something that lay down and never got up: far ribs, a knuckled spine, near ribs with one snapped, a horned skull whose eye still follows
      const far=dMix(bc,band===0?P.s2:col,0.42),ik=o.ink,dkc=dMix(col,P.s0,0.62);
      for(let i=0;i<n;i++){const L=dR(R,130,250)*k,x=clamp((i+dR(R,0.25,0.75))/n*w,L*0.4,Math.max(L*0.4,w-L*0.4)),h=hb*dR(R,0.62,1.05),dir=R()<0.5?-1:1,lw=dR(R,5,8)*k,brk=1+Math.floor(R()*4),N=8;b.save();b.translate(x,0);b.scale(dir,1);b.lineCap=b.lineJoin='round';
        // the spine from the tail (0) to the neck (1)
        const S=u=>[(-0.62+1.06*u)*L,hz-h*(0.04+0.86*Math.pow(Math.sin(Math.min(1,u*0.94)*Math.PI),0.8)+0.12*u)],
          rib=(u,fr,sn)=>{const [bx,by]=S(u),e=Math.sin(u*Math.PI),rl=(hz+2-by)*(sn?0.5:1),bw=L*0.1*e+6*k,P0=[bx+(fr?5*k:0),by],P1=[bx-bw+(fr?5*k:0),by+rl*0.3],P2=[bx-bw*0.5+(fr?6*k:0),by+rl*0.86],P3=[bx+(sn?-bw*0.5:bw*0.55),by+rl],A=[],B=[];
            for(let j=0;j<=10;j++){const v=j/10,m=1-v,px=m*m*m*P0[0]+3*m*m*v*P1[0]+3*m*v*v*P2[0]+v*v*v*P3[0],py=m*m*m*P0[1]+3*m*m*v*P1[1]+3*m*v*v*P2[1]+v*v*v*P3[1],dx=3*m*m*(P1[0]-P0[0])+6*m*v*(P2[0]-P1[0])+3*v*v*(P3[0]-P2[0]),dy=3*m*m*(P1[1]-P0[1])+6*m*v*(P2[1]-P1[1])+3*v*v*(P3[1]-P2[1]),d=Math.hypot(dx,dy)||1,t2=lw*(fr?0.36:0.46)*(sn?1-0.2*v:1-0.72*v);A.push([px-dy/d*t2,py+dx/d*t2]);B.push([px+dy/d*t2,py-dx/d*t2]);}
            const p=new Path2D();A.forEach((q,j)=>j?p.lineTo(...q):p.moveTo(...q));if(sn){const [q,z]=P3;p.lineTo(q+2*k,z+3*k);p.lineTo(q,z-1*k);p.lineTo(q-3*k,z+2*k);}B.reverse().forEach(q=>p.lineTo(...q));p.closePath();dFill(b,p,fr?far:bc,o);};
        for(let q=0;q<N;q++)rib(0.2+q*0.085,1,0);
        dStroke(b,()=>{for(let q=0;q<=16;q++){const v=S(q/16);q?b.lineTo(...v):b.moveTo(...v);}},bc,lw*0.7,band?ik:null,band?2.2:0);
        for(let q=0;q<=15;q++){const u=q/15,[vx,vy]=S(u),[v2,y2]=S(Math.min(1,u+0.03)),an=Math.atan2(y2-vy,v2-vx)||0,r=lw*(0.42+0.42*Math.sin(u*Math.PI));b.save();b.translate(vx,vy);b.rotate(an);const p=new Path2D();p.moveTo(-r*0.7,-r*0.5);p.quadraticCurveTo(-r*0.7,-r*1.5,-r*0.9,-r*2.4);p.quadraticCurveTo(r*0.3,-r*1.7,r*0.7,-r*0.5);p.lineTo(r*0.7,r*0.7);p.quadraticCurveTo(0,r*1.1,-r*0.7,r*0.7);p.closePath();dFill(b,p,bc,o);b.restore();}
        for(let q=0;q<N;q++)rib(0.17+q*0.085,0,q===brk);
        // the skull rests its chin on the ground
        {const [nx,ny]=S(1),sr=Math.min(h*0.36,L*0.15);b.translate(nx+sr*0.62,Math.min(hz-sr*0.62,Math.max(ny+sr*0.25,hz-sr*1.5)));b.rotate(0.06+(hz-ny)/h*0.35);const Z=(d,c)=>{const p=new Path2D(),m=new Path2D(d);p.addPath(m,new DOMMatrix([sr,0,0,sr,0,0]));dFill(b,p,c,o);};
          Z('M-.55 -.7C-1 -.95 -1.35 -1.5 -1.2 -2C-.85 -1.6 -.5 -1.3 -.05 -1.12Z',dMix(bc,'#8a5a3a',band?0.3:0.12));
          Z('M-.5 .18L1.7 .12C1.95 .2 1.85 .58 1.45 .6L.1 .68C-.5 .7 -.75 .45 -.5 .18Z',bc);
          if(band){b.fillStyle=dMix(bc,'#fffbe8',0.55);b.lineWidth=1;b.strokeStyle=ik||dkc;for(let q=0;q<7;q++)if(q!==3){const tx=(0.28+q*0.21)*sr,tl=(0.26+(q%3)*0.07)*sr;b.beginPath();b.moveTo(tx-0.09*sr,0.02*sr);b.lineTo(tx+0.02*sr,tl);b.lineTo(tx+0.1*sr,0.02*sr);b.closePath();b.fill();b.stroke();}}
          Z('M-.85 -.15C-1.05 -.95 -.45 -1.32 .12 -1.12C.62 -1 1 -.62 1.62 -.5C2.05 -.42 2.1 -.02 1.78 .04L.35 .12C-.05 .42 -.72 .4 -.85 -.15Z',bc);
          b.fillStyle=dkc;b.beginPath();b.ellipse(0.14*sr,-0.5*sr,0.33*sr,0.3*sr,-0.2,0,TAU);b.fill();b.beginPath();b.ellipse(1.6*sr,-0.28*sr,0.12*sr,0.07*sr,0.4,0,TAU);b.fill();
          if(band){b.drawImage(glowSpr(P.gl),-0.36*sr,-1*sr,sr,sr);b.fillStyle=P.gl;b.beginPath();b.arc(0.2*sr,-0.48*sr,0.13*sr,0,TAU);b.fill();b.fillStyle=dkc;b.beginPath();b.ellipse(0.22*sr,-0.48*sr,0.04*sr,0.11*sr,0,0,TAU);b.fill();b.strokeStyle=dA(dkc,0.7);b.lineWidth=1.1;b.beginPath();b.moveTo(-0.3*sr,-1.1*sr);b.lineTo(-0.2*sr,-0.84*sr);b.lineTo(-0.42*sr,-0.7*sr);b.lineTo(-0.32*sr,-0.46*sr);b.stroke();}}
        b.restore();}
      const p=new Path2D();p.moveTo(-40,hz+2);for(let x=-40;x<=w+40;x+=40)p.lineTo(x,hz-hb*0.1*(0.5+R()*0.5));p.lineTo(w+40,hz+2);p.closePath();dFill(b,p,col,o);break;}
    case 'coral':{const cc=band===0?col:dMix(col,dPick(R,[P.a1,P.a2]),0.4),n=Math.round(w/(80/k));
      const br=(x,y,a,L,lw,dep)=>{const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;dStroke(b,()=>{b.moveTo(x,y);b.quadraticCurveTo(x+Math.cos(a+0.3)*L*0.5,y+Math.sin(a+0.3)*L*0.5,x2,y2);},cc,lw,band?o.ink:null,band?2:0);
        if(dep>0){br(x2,y2,a-dR(R,0.3,0.7),L*0.72,lw*0.72,dep-1);br(x2,y2,a+dR(R,0.3,0.7),L*0.72,lw*0.72,dep-1);}else{b.fillStyle=dMix(cc,'#ffffff',0.3);b.beginPath();b.arc(x2,y2,lw*0.6,0,TAU);b.fill();}};
      for(let i=0;i<n;i++){const x=dR(R,-10,w+10);if(R()<0.6)br(x,hz+2,-Math.PI/2+dR(R,-0.3,0.3),hb*dR(R,0.25,0.45),dR(R,5,9)*k,2+Math.floor(R()*2));
        else{const fw=hb*dR(R,0.3,0.6),p=new Path2D();p.moveTo(x,hz+2);p.bezierCurveTo(x-fw,hz-fw*0.8,x-fw*0.6,hz-fw*1.5,x,hz-fw*1.3);p.bezierCurveTo(x+fw*0.6,hz-fw*1.5,x+fw,hz-fw*0.8,x,hz+2);p.closePath();dFill(b,p,cc,o);
          b.save();b.clip(p);b.strokeStyle=det(0.25);b.lineWidth=1;for(let q=-4;q<=4;q++){b.beginPath();b.moveTo(x,hz);b.lineTo(x+q*fw*0.3,hz-fw*1.5);b.stroke();}b.restore();}}
      const p=new Path2D();p.moveTo(-40,hz+2);for(let x=-40;x<=w+40;x+=30)p.lineTo(x,hz-hb*0.08*(0.5+R()*0.5));p.lineTo(w+40,hz+2);p.closePath();dFill(b,p,col,o);break;}
    case 'crystal':{const n=Math.round(w/(80/k)),M=[];for(let i=0;i<n;i++){const x=dR(R,-20,w+20),m=2+Math.floor(R()*4);for(let q=0;q<m;q++){const ww=dR(R,8,19)*k;M.push({bx:x+(q%2?1:-1)*Math.ceil(q/2)*ww*0.95,a:(q%2?1:-1)*Math.ceil(q/2)*dR(R,0.12,0.3)+dR(R,-0.08,0.08),ww,h:hb*dR(R,0.45,1.3)*(q?0.68:1)});}}M.sort((a,c)=>c.h-a.h);
      for(const {bx,a,ww,h} of M){const pt=(u,v)=>[bx+Math.cos(a)*u-Math.sin(a)*v,hz+3+Math.sin(a)*u+Math.cos(a)*v],tp=-h,sh=ww*dR(R,0.9,1.5),rx=ww*dR(R,-0.25,0.3),V=[pt(-ww*0.86,4),pt(-ww,tp+sh),pt(rx*0.4,tp),pt(ww,tp+sh*1.25),pt(ww*0.86,4)],p=new Path2D();V.forEach((v,j)=>j?p.lineTo(...v):p.moveTo(...v));p.closePath();
        const c=dMix(tone((h/hb-0.6)*0.3),dPick(R,[P.a2,P.a1,P.gl]),band===0?0.1:0.2);dFill(b,p,c,oo(c));b.save();b.clip(p);const J=pt(rx,tp+sh*1.6),F=pt(rx,8);
        const f=(pts,cc)=>{b.fillStyle=cc;b.beginPath();pts.forEach((v,j)=>j?b.lineTo(...v):b.moveTo(...v));b.closePath();b.fill();};
        f([V[1],V[2],J],dA('#ffffff',band===0?0.3:0.46));f([V[2],V[3],J],dA('#ffffff',band===0?0.12:0.16));f([V[1],J,F,V[0]],dA('#ffffff',band===0?0.12:0.2));f([J,V[3],V[4],F],dA(P.s0,band===0?0.12:0.32));
        b.strokeStyle=dA('#ffffff',band===0?0.25:0.5);b.lineWidth=1.1;b.beginPath();b.moveTo(...V[1]);b.lineTo(...J);b.lineTo(...V[3]);b.moveTo(...J);b.lineTo(...F);b.stroke();
        for(let q=0;q<2;q++){const u=dR(R,-0.7,0.1)*ww,v0=tp*dR(R,0.3,0.75);b.strokeStyle=dA('#ffffff',0.35);b.beginPath();b.moveTo(...pt(u,v0));b.lineTo(...pt(u,v0+h*0.16));b.stroke();}
        // light gathers at the root
        const g=b.createLinearGradient(0,hz-h*0.55,0,hz);g.addColorStop(0,dA(P.gl,0));g.addColorStop(1,dA(P.gl,band===0?0.2:0.42));b.fillStyle=g;b.fillRect(bx-h,hz-h,h*2,h+6);b.restore();}break;}
    case 'books':{const n=Math.round(w/(70/k));for(let i=0;i<n;i++){let x=dR(R,-10,w+10),y=hz+2,lean=dR(R,-0.08,0.08);const m=4+Math.floor(R()*(band?6:9));
        for(let q=0;q<m;q++){const bw=dR(R,26,46)*k,bh=dR(R,6,11)*k,c=band===0?dMix(col,dPick(R,[P.a1,P.a2,P.gl]),0.15):dMix(col,dPick(R,[P.a1,P.a2,P.gl,'#e8e0d0']),0.45),p=new Path2D();
          b.save();b.translate(x,y);b.rotate(lean*q+dR(R,-0.05,0.05));p.rect(-bw/2,-bh,bw,bh);dFill(b,p,c,Object.assign({},o,{d:1.5}));if(band){b.fillStyle=dA('#fff8e0',0.6);b.fillRect(-bw/2+2,-bh+1.5,bw*0.15,bh-3);}b.restore();
          x+=Math.sin(lean*q)*bh;y-=bh;if(y<hz-hb*1.3)break;}}break;}
    case 'volcano':{const n=1+Math.floor(R()*2+band*0.5),M=[];for(let i=0;i<n;i++)M.push({x:w*((i+dR(R,0.2,0.8))/n),h:hb*dR(R,0.72,1.18)});M.sort((a,c)=>c.h-a.h);
      for(const {x,h} of M){const ww=h*dR(R,1.5,2.1),rm=ww*0.15,p=new Path2D(),yt=hz-h;
        // a plume, lit from below by the crater
        for(let q=9;q>=0;q--){const u=q/9,r=ww*(0.07+u*0.2)*dR(R,0.85,1.15),sx=x+u*u*ww*0.7+dR(R,-0.04,0.04)*ww,sy=yt-u*h*1.05-r*0.3,g=b.createRadialGradient(sx-r*0.2,sy+r*0.3,0,sx,sy,r);g.addColorStop(0,dA(dMix(P.s1,P.gl,0.55*(1-u)),0.6*(1-u*0.72)));g.addColorStop(1,dA(dMix(P.s1,P.s0,0.4),0));b.fillStyle=g;b.beginPath();b.arc(sx,sy,r,0,TAU);b.fill();}
        p.moveTo(x-ww,hz+3);p.bezierCurveTo(x-ww*0.55,hz-h*0.12,x-ww*0.3,hz-h*0.62,x-rm,yt);p.quadraticCurveTo(x-rm*0.5,yt+h*0.06,x,yt+h*0.035);p.quadraticCurveTo(x+rm*0.5,yt+h*0.07,x+rm,yt+h*0.01);p.bezierCurveTo(x+ww*0.3,hz-h*0.6,x+ww*0.6,hz-h*0.1,x+ww,hz+3);p.closePath();
        const c=tone((h/hb-0.8)*0.3);dFill(b,p,c,oo(c));b.save();b.clip(p);
        for(let q=0;q<11;q++){const u=q/10*2-1;b.fillStyle=dA(q%2?P.s0:P.s2,band===0?0.08:0.13);b.beginPath();b.moveTo(x+u*rm*0.9,yt);b.quadraticCurveTo(x+u*ww*0.3,hz-h*0.4,x+u*ww*1.05,hz+4);b.lineTo(x+(u+0.13)*ww*1.05,hz+4);b.quadraticCurveTo(x+(u+0.09)*ww*0.3,hz-h*0.42,x+u*rm*0.9+2,yt);b.fill();}
        {const g=b.createLinearGradient(x-ww*0.1,0,x+ww*0.8,0);g.addColorStop(0,dA(P.s0,0));g.addColorStop(1,dA(P.s0,band===0?0.18:0.42));b.fillStyle=g;b.fillRect(x-ww,yt,ww*2,h+4);}
        const flows=[];const flow=(fx,fy,sp,len)=>{const L=[[fx,fy]];for(let s=0;s<len;s++){fx+=sp*h*0.05+dR(R,-0.035,0.035)*ww;fy+=h*0.115;L.push([fx,fy]);if(s===2&&len>5)flow(fx,fy,sp+(R()<0.5?-1.3:1.3),4);}flows.push(L);};flow(x+rm*dR(R,-0.4,0.4),yt+3,dR(R,-0.7,0.7),8);if(R()<0.6)flow(x+rm*0.5,yt+3,1.4,4);
        b.lineJoin='round';b.lineCap='round';const wd=(band===0?2:3.4+band*1.6);for(const [k2,cc] of [[4.2,dA(P.gl,0.13)],[2.2,dA(P.a1,0.3)],[1.15,dMix(P.a1,P.a2,0.4)],[0.45,dMix(P.gl,'#ffffff',0.5)]])for(const L of flows){for(let s=1;s<L.length;s++){b.strokeStyle=cc;b.lineWidth=wd*k2*(1-s/L.length*0.55);b.beginPath();b.moveTo(...L[s-1]);b.lineTo(...L[s]);b.stroke();}}b.restore();
        dGlow(b,x,yt,ww*0.42,P.gl,0.65);dGlow(b,x,yt,ww*0.16,'#ffffff',0.5);for(let q=0;q<8;q++){const a=dR(R,-2.4,-0.7),d=ww*dR(R,0.1,0.34);b.fillStyle=dMix(P.gl,'#ffffff',0.3);b.beginPath();b.arc(x+Math.cos(a)*d*0.7,yt+Math.sin(a)*d,dR(R,0.8,2.2),0,TAU);b.fill();}}
      base(34,0.1);break;}
    case 'float':{const n=2+Math.floor(R()*3);for(let i=0;i<n;i++){const x=dR(R,0.05,0.95)*w,ww=dR(R,40,90)*k,h=ww*dR(R,0.7,1.2),y=hz-hb*dR(R,0.5,1.4),p=new Path2D();
        p.moveTo(x-ww,y);p.quadraticCurveTo(x,y-ww*0.25,x+ww,y);p.quadraticCurveTo(x+ww*0.5,y+h*0.35,x+ww*0.05,y+h);p.quadraticCurveTo(x-ww*0.5,y+h*0.4,x-ww,y);p.closePath();dFill(b,p,col,o);
        b.strokeStyle=dA(band?P.ink:P.s2,0.45);b.lineWidth=1;for(let q=0;q<4;q++){const rx=x+dR(R,-0.5,0.5)*ww;b.beginPath();b.moveTo(rx,y+h*0.3);b.quadraticCurveTo(rx+5,y+h*0.6,rx-3,y+h*(0.7+R()*0.6));b.stroke();}
        b.fillStyle=dMix(dPick(R,[P.a1,P.a2]),col,band?0.3:0.6);b.beginPath();b.ellipse(x,y-ww*0.08,ww*0.9,ww*0.12,0,Math.PI,TAU);b.fill();}
      const p=new Path2D();p.moveTo(-40,hz+2);for(let x=-40;x<=w+40;x+=50)p.lineTo(x,hz-hb*0.06*(0.4+R()*0.6));p.lineTo(w+40,hz+2);p.closePath();dFill(b,p,col,o);break;}
    default:dTerrainX(b,D,R,type,band,w,hz,{col,hb,k,o,det,tone,oo});
  }
}

/* ---------- the ground: dunes of soil that rise and fall into the distance, a surface with grain, light from the sky lying on it ---------- */
function dGround(b,D,R,w,h,hz,room){const P=D.P,K=dKey(D,w,hz),gh=h-hz,wet=D.gr==='snow'||D.gr==='tiles'||D.gr==='grid'||D.gr==='basalt',n=7;
  const soil=u=>dMix(dMix(P.g0,P.s2,0.32*(1-u)),dMix(P.g1,P.s0,0.12*u),Math.pow(u,0.8));
  {const g=b.createLinearGradient(0,hz,0,h);for(let i=0;i<=5;i++)g.addColorStop(i/5,soil(i/5));b.fillStyle=g;b.fillRect(0,hz,w,gh+2);}
  // dunes: each has a sunlit crest that melts into shade behind the next one
  for(let i=1;i<n;i++){const u=Math.pow(i/n,1.55),y0=hz+gh*u,ph=R()*TAU,f=dR(R,0.0022,0.0052)/(0.5+u*0.7),amp=2+u*15,up=x=>y0+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3+ph*3)*amp*0.32,p=new Path2D(),bh=gh*(0.1+u*0.2);
    p.moveTo(-10,h+10);for(let x=-10;x<=w+16;x+=16)p.lineTo(x,up(x));p.lineTo(w+16,h+10);p.closePath();const c=soil(u);
    b.save();b.globalAlpha=0.5;b.translate(0,-3-u*6);const s=b.createLinearGradient(0,y0-amp-10,0,y0+amp);s.addColorStop(0,dA(P.s0,0));s.addColorStop(1,dA(P.s0,0.34));b.fillStyle=s;b.fill(p);b.restore();
    const g=b.createLinearGradient(0,y0-amp,0,y0+bh+amp);g.addColorStop(0,dMix(c,dMix(K.c,'#fff4c8',0.4),D.key==='void'||D.key==='hell'?0.14:0.24));g.addColorStop(0.3,c);g.addColorStop(1,dMix(c,P.s0,0.1));b.fillStyle=g;b.fill(p);
    b.strokeStyle=dA(dMix(c,'#ffffff',0.6),0.34);b.lineWidth=1+u*1.6;b.beginPath();for(let x=-10;x<=w+16;x+=16)b.lineTo(x,up(x)+1);b.stroke();}
  // grain: the noise is squeezed toward the horizon so the plain really lies down
  {const N=26;for(let i=0;i<N;i++){const a=Math.pow(i/N,1.7),c=Math.pow((i+1)/N,1.7),z=0.35+a*2.3;dTexFill(b,0,hz+gh*a,w,gh*(c-a)+0.6,z,z*0.3,0.34,'soft-light',(room*37+i*0)%256);}}
  // seen across a glossy floor, the sky and the hills hang upside down
  if(wet){const s=b.getTransform().a||1,rh=gh*(D.gr==='basalt'?0.35:0.6);b.save();b.beginPath();b.rect(0,hz,w,rh);b.clip();const A=dLayCv(0,Math.ceil(w*s),Math.ceil(h*s)),a=A.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;a.globalCompositeOperation='source-over';a.clearRect(0,0,A.width,A.height);
    const src=Math.min(hz,rh*1.7);a.save();a.translate(0,rh*s);a.scale(1,-1);a.drawImage(b.canvas,0,(hz-src)*s,w*s,src*s,0,0,w*s,rh*s);a.restore();a.globalCompositeOperation='destination-in';const g=a.createLinearGradient(0,0,0,rh*s);g.addColorStop(0,'rgba(0,0,0,0.42)');g.addColorStop(0.5,'rgba(0,0,0,0.14)');g.addColorStop(1,'rgba(0,0,0,0)');a.fillStyle=g;a.fillRect(0,0,A.width,A.height);
    for(let i=0;i<26;i++){const y=rh*i/26;b.drawImage(A,0,y*s,w*s,rh/26*s+1,Math.sin(i*1.9)*(1+i*0.22),hz+y,w,rh/26+0.8);}b.restore();}
  // the light of the sun or moon lies on the ground below it, and haze sits on the horizon
  b.save();b.beginPath();b.rect(0,hz,w,gh);b.clip();b.globalCompositeOperation='lighter';b.globalAlpha=K.sun?0.3:0.16;b.drawImage(glowSpr(K.c),K.x-w*0.36,hz-gh*0.62,w*0.72,gh*1.24);if(wet){b.globalAlpha*=1.1;b.drawImage(glowSpr(dMix(K.c,'#ffffff',0.4)),K.x-w*0.055,hz-gh*0.5,w*0.11,gh*1.15);}b.restore();
  {const g=b.createLinearGradient(0,hz,0,hz+gh*0.24);g.addColorStop(0,dA(P.s2,0.42));g.addColorStop(1,dA(P.s2,0));b.fillStyle=g;b.fillRect(0,hz,w,gh*0.24);const q=b.createLinearGradient(0,hz-3,0,hz+7);q.addColorStop(0,dA(P.s0,0));q.addColorStop(0.35,dA(P.s0,0.42));q.addColorStop(1,dA(P.s0,0));b.fillStyle=q;b.fillRect(0,hz-3,w,10);}
  // nothing on the ground grows through anything else: every spot taken is written down, and pools with their real size
  const GTK=[],gWet=(x,y,r)=>{GTK.push([x,y,r]);(D._wet||(D._wet=[])).push([x,y,r]);};D._wet=[];
  const spot=(n,fn,clearMid=0.2)=>{const L=[];for(let i=0;i<n;i++){const y=hz+12+(gh-40)*Math.pow(R(),0.8),z=dDepth(y,hz,h),x=R()*w;if(Math.abs(x-w/2)<w*clearMid&&y>h-150)continue;const s=0.45+z*0.9;let hit=0;for(const q of GTK)if(Math.abs(q[0]-x)<(q[2]+22*s)&&Math.abs(q[1]-y)<(q[2]*0.3+9*s)){hit=1;break;}if(hit)continue;L.push([x,y,s]);GTK.push([x,y,22*s]);}L.sort((a,c)=>a[1]-c[1]).forEach(q=>fn(...q));};
  const shad=(x,y,rx,ry,a=0.38)=>{const g=b.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,dA(P.s0,a));g.addColorStop(0.55,dA(P.s0,a*0.6));g.addColorStop(1,dA(P.s0,0));b.save();b.translate(x,y);b.scale(rx,ry);b.fillStyle=g;b.fillRect(-1,-1,2,2);b.restore();};
  // a stone with a lit top, a front and a dark flank, half sunk in the soil
  const rock=(x,y,s)=>{const rw=dR(R,8,16)*s,rh=rw*dR(R,0.55,0.95),c=dMix(P.g1,P.near,0.55),T=[[-0.75,-0.55],[-0.25,-0.98],[0.4,-0.9],[0.85,-0.42]].map(([u,v])=>[x+(u+dR(R,-0.08,0.08))*rw,y+v*rh]),A=[x-rw,y+1],Z=[x+rw*1.1,y+1],m1=[x-rw*0.18,y-rh*0.42],m2=[x+rw*0.42,y-rh*0.36];
    shad(x+rw*0.5,y+1,rw*1.9,rw*0.42);const f=(pts,cc)=>{b.fillStyle=cc;b.beginPath();pts.forEach(v=>b.lineTo(...v));b.closePath();b.fill();};const all=[A,...T,Z],p=new Path2D();all.forEach(v=>p.lineTo(...v));p.closePath();
    f(all,c);f([T[0],T[1],T[2],T[3],m2,m1],dMix(c,dMix(K.c,'#fff0c0',0.5),0.42));f([A,T[0],m1,[x-rw*0.1,y+1]],dMix(c,P.g0,0.25));f([m2,T[3],Z,[x+rw*0.38,y+1]],dMix(c,P.s0,0.5));
    b.strokeStyle=dA('#ffffff',0.3);b.lineWidth=0.9*s;b.beginPath();b.moveTo(...T[0]);b.lineTo(...m1);b.lineTo(...m2);b.lineTo(...T[3]);b.stroke();b.lineJoin='round';b.lineWidth=1.5*s;b.strokeStyle=P.ink;b.stroke(p);
    for(let k=0;k<3;k++){const q=dR(R,1,2.4)*s,xx=x+dR(R,-1.7,1.9)*rw;b.fillStyle=dMix(c,P.s0,0.35);b.beginPath();b.ellipse(xx,y+dR(R,1,4)*s,q*1.4,q*0.8,0,0,TAU);b.fill();b.fillStyle=dMix(c,'#fff0c0',0.4);b.beginPath();b.ellipse(xx-q*0.3,y+dR(R,1,2)*s-q*0.2,q*0.6,q*0.35,0,0,TAU);b.fill();}};
  const crater=(x,y,s)=>{const r=dR(R,18,40)*s,_=gWet(x,y,r),q=0.3;b.save();b.translate(x,y);b.scale(1,q);let g=b.createRadialGradient(0,0,r*0.8,0,0,r*1.5);g.addColorStop(0,dA(dMix(P.g0,'#ffffff',0.35),0.55));g.addColorStop(1,dA(P.g0,0));b.fillStyle=g;b.beginPath();b.arc(0,0,r*1.5,0,TAU);b.fill();
      g=b.createLinearGradient(0,-r,0,r);g.addColorStop(0,dMix(P.g1,P.s0,0.62));g.addColorStop(0.55,dMix(P.g1,P.s0,0.28));g.addColorStop(1,dMix(P.g0,P.g1,0.4));b.fillStyle=g;b.beginPath();b.arc(0,0,r,0,TAU);b.fill();b.restore();
      b.lineWidth=2.2*s;b.strokeStyle=dA(dMix(P.g0,'#ffffff',0.55),0.75);b.beginPath();b.ellipse(x,y,r,r*q,0,0.15,Math.PI-0.15);b.stroke();b.lineWidth=1.4*s;b.strokeStyle=dA(P.ink,0.55);b.beginPath();b.ellipse(x,y,r,r*q,0,Math.PI,TAU);b.stroke();};
  // standing liquid: the bank, the sky mirrored in it, ripples and a glint
  const puddle=(x,y,s,c)=>{const r=dR(R,16,36)*s,_=gWet(x,y,r*1.1),q=0.28,N=18,ph=R()*9,sh=k=>{const p=new Path2D();for(let i=0;i<N;i++){const a=i/N*TAU,e=1+0.09*Math.sin(a*3+ph)+0.06*Math.sin(a*5+ph*2);p.lineTo(x+Math.cos(a)*r*e*k,y+Math.sin(a)*r*q*e*k);}p.closePath();return p;};
    shad(x,y+2*s,r*1.35,r*0.5,0.3);b.fillStyle=dMix(P.g1,P.s0,0.5);b.fill(sh(1.09));const p=sh(1);b.save();b.clip(p);const g=b.createLinearGradient(0,y-r*q,0,y+r*q);g.addColorStop(0,dMix(c,P.s0,0.5));g.addColorStop(0.5,c);g.addColorStop(1,dMix(c,'#ffffff',0.45));b.fillStyle=g;b.fillRect(x-r*1.3,y-r,r*2.6,r*2);
    b.strokeStyle=dA('#ffffff',0.42);b.lineWidth=1.1*s;for(let k=0;k<3;k++){b.beginPath();b.ellipse(x+r*0.2,y+r*0.02,r*(0.22+k*0.2),r*q*(0.22+k*0.2),0,0.3,2.7);b.stroke();}b.fillStyle='rgba(255,255,255,0.8)';b.beginPath();b.ellipse(x-r*0.42,y-r*0.07,r*0.2,r*0.035,0,0,TAU);b.fill();b.restore();
    b.lineWidth=1.5*s;b.lineJoin='round';b.strokeStyle=P.ink;b.stroke(p);b.strokeStyle=dA(dMix(P.g0,'#ffffff',0.6),0.6);b.lineWidth=1.3*s;b.beginPath();b.ellipse(x,y+1.8*s,r*1.05,r*q*1.08,0,0.35,Math.PI-0.35);b.stroke();};
  const tuft=(x,y,s,c)=>{shad(x,y,12*s,3.5*s,0.3);const m=9;for(let k=0;k<m;k++){const u=k/(m-1)-0.5,L=(9+R()*10)*s*(1-Math.abs(u)*0.7),bx=x+u*11*s,tx=bx+u*16*s+dR(R,-2,2)*s;b.fillStyle=dMix(c,k%3===0?dMix(P.g0,'#fff0a0',0.35):k%3===1?P.g0:P.near,0.5);b.beginPath();b.moveTo(bx-1.5*s,y);b.quadraticCurveTo(bx-1*s,y-L*0.6,tx,y-L);b.quadraticCurveTo(bx+1.6*s,y-L*0.5,bx+1.5*s,y);b.closePath();b.fill();}};
  const crack=(x,y,s,c)=>{const L=[[x,y]];let xx=x,yy=y;for(let k=0;k<6;k++){xx+=dR(R,8,19)*s;yy+=dR(R,-3.4,3.4)*s;L.push([xx,yy]);}const run=(dy,cc,lw)=>{b.strokeStyle=cc;b.lineCap='round';b.lineJoin='round';b.lineWidth=lw;b.beginPath();L.forEach(q=>b.lineTo(q[0],q[1]+dy));for(const j of [2,4]){b.moveTo(L[j][0],L[j][1]+dy);b.lineTo(L[j][0]+8*s,L[j][1]+dy+(j===2?5:-5)*s);}b.stroke();};run(1.3*s,dA(dMix(P.g0,'#ffffff',0.5),0.5),1.5*s);run(0,c,1.7*s);};
  switch(D.gr){
    case 'dust':for(let i=0;i<150;i++){const y=hz+gh*Math.pow(R(),0.75),z=dDepth(y,hz,h),r=(0.6+R()*1.5)*(0.5+z);b.fillStyle=R()<0.5?dA(P.s0,0.28):dA(dMix(P.g0,'#ffffff',0.5),0.5);b.beginPath();b.ellipse(R()*w,y,r*1.5,r*0.7,0,0,TAU);b.fill();}
      spot(5,crater);spot(5,(x,y,s)=>crack(x,y,s,dA(P.s0,0.5)));spot(2,(x,y,s)=>puddle(x,y,s,P.a1));spot(9,rock);break;
    case 'swamp':for(let i=0;i<260;i++){const y=hz+5+gh*Math.pow(R(),0.75),z=dDepth(y,hz,h),x=R()*w,L=(2+R()*4)*(0.5+z);b.strokeStyle=dA(R()<0.5?dMix(P.g0,'#fff0a0',0.35):P.near,0.42);b.lineWidth=0.8+z*0.8;b.beginPath();b.moveTo(x,y);b.lineTo(x+dR(R,-2,2),y-L);b.stroke();}
      spot(4,(x,y,s)=>{puddle(x,y,s*1.5,P.a2);for(let k=0;k<4;k++){const r=dR(R,1.5,3.4)*s,bx=x+dR(R,-14,14)*s,by=y-1*s;b.fillStyle=dA(dMix(P.a2,'#ffffff',0.6),0.75);b.beginPath();b.arc(bx,by,r,Math.PI,TAU);b.fill();b.lineWidth=s;b.strokeStyle=dA(P.ink,0.6);b.stroke();b.fillStyle='#fff';b.beginPath();b.arc(bx-r*0.35,by-r*0.5,r*0.22,0,TAU);b.fill();}});spot(20,(x,y,s)=>tuft(x,y,s,dMix(P.g1,P.near,0.4)),0.12);spot(4,rock);break;
    case 'tiles':{const vx=w/2,vy=hz-gh*1.25,X=(i,y)=>vx+(w/2+i*w/8-vx)*((y-vy)/(h-vy)),Y=k=>hz+gh*Math.pow(k/9,1.7);b.save();for(let k=0;k<9;k++)for(let i=-9;i<9;i++){const y0=Y(k),y1=Y(k+1),q=R();if(X(i+1,y1)<0||X(i,y1)>w)continue;const P4=[[X(i,y0),y0],[X(i+1,y0),y0],[X(i+1,y1),y1],[X(i,y1),y1]],pa=()=>{b.beginPath();P4.forEach(v=>b.lineTo(...v));b.closePath();};
        pa();b.fillStyle=q<0.5?dA(P.s0,q*0.24):dA(dMix(P.g0,'#ffffff',0.4),(q-0.5)*0.3);b.fill();const lw=0.7+k*0.24;b.lineWidth=lw;b.strokeStyle=dA(P.s0,0.4);pa();b.stroke();b.strokeStyle=dA('#ffffff',0.24);b.beginPath();b.moveTo(P4[3][0]+lw,y1-lw);b.lineTo(P4[0][0]+lw,y0+lw);b.lineTo(P4[1][0]-lw,y0+lw);b.stroke();
        if(q>0.93&&k>1){b.fillStyle=dA(P.s0,0.45);b.beginPath();b.moveTo(...P4[2]);b.lineTo(P4[2][0]-(P4[2][0]-P4[3][0])*0.35,y1);b.lineTo(P4[2][0]-(P4[2][0]-P4[3][0])*0.12,y1-(y1-y0)*0.3);b.lineTo(P4[2][0]-1,y1-(y1-y0)*0.5);b.closePath();b.fill();}}b.restore();
      spot(4,(x,y,s)=>puddle(x,y,s,P.a2));spot(7,(x,y,s)=>{const bc=dMix(P.a1,'#ffffff',0.3),a=dR(R,-0.5,0.5),dx=Math.cos(a)*9*s,dy=Math.sin(a)*4*s;shad(x,y+2*s,14*s,4*s);dStroke(b,()=>{b.moveTo(x-dx,y-dy);b.lineTo(x+dx,y+dy);},bc,3*s,P.ink,2*s);for(const e of [-1,1])for(const j of [-1,1]){b.fillStyle=bc;b.strokeStyle=P.ink;b.lineWidth=s;b.beginPath();b.arc(x+dx*e+j*1.2*s,y+dy*e+j*1.7*s,2.3*s,0,TAU);b.stroke();b.fill();}b.strokeStyle='rgba(255,255,255,0.7)';b.lineWidth=0.9*s;b.beginPath();b.moveTo(x-dx*0.8,y-dy-1*s);b.lineTo(x+dx*0.8,y+dy-1*s);b.stroke();});spot(6,(x,y,s)=>crack(x,y,s,dA(P.s0,0.55)));break;}
    case 'sand':{b.save();b.lineCap='round';for(let k=0;k<30;k++){const u=Math.pow(k/30,1.5),y=hz+7+gh*u,ph=R()*TAU,f=0.055-u*0.035,am=1.2+u*3.6,x0=R()*w*0.5-w*0.2,x1=x0+w*dR(R,0.4,1);for(const [dy,cc] of [[0,dA(P.s0,0.17)],[1.6+u*1.8,dA(dMix(P.g0,'#ffffff',0.55),0.42)]]){b.strokeStyle=cc;b.lineWidth=1+u*1.7;b.beginPath();for(let x=x0;x<=x1;x+=9)b.lineTo(x,y+dy+Math.sin(x*f+ph)*am+Math.sin(x*f*0.37+ph)*am);b.stroke();}}b.restore();
      // the net of light that the waves far above throw on the sea bed
      if(D.sky==='water'){b.save();b.globalCompositeOperation='lighter';b.beginPath();b.rect(0,hz,w,gh);b.clip();const NX=17,NY=11,V=[];for(let j=0;j<=NY;j++){const L=[];for(let i=0;i<=NX;i++){const v=Math.pow(Math.max(0,(j+dR(R,-0.38,0.38))/NY),1.7),z=0.55+v*0.75;L.push([w/2+((i+(j%2?0.5:0)+dR(R,-0.36,0.36))/NX-0.5)*w*1.25*z*1.05,hz+gh*v*1.05,z]);}V.push(L);}
        const seg=(A,B)=>{const z=(A[2]+B[2])/2,mx=(A[0]+B[0])/2+dR(R,-12,12)*z,my=(A[1]+B[1])/2+dR(R,-5,5)*z;for(const [lw,al] of [[7*z,0.045],[2.6*z,0.09],[0.9*z,0.16]]){b.lineWidth=lw;b.strokeStyle=dA(P.gl,al);b.beginPath();b.moveTo(A[0],A[1]);b.quadraticCurveTo(mx,my,B[0],B[1]);b.stroke();}};b.lineCap='round';
        for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){if(i<NX&&R()<0.8)seg(V[j][i],V[j][i+1]);if(j<NY){const i2=i+(j%2?1:0);if(R()<0.8&&V[j+1][i2])seg(V[j][i],V[j+1][i2]);}}b.restore();}
      spot(6,(x,y,s)=>{shad(x,y+2*s,12*s,4*s);const c=dPick(R,[P.a1,P.a2]),r0=R()*TAU;b.save();b.translate(x,y);b.scale(1,0.52);const p=new Path2D();for(let k=0;k<10;k++){const a=r0+k*Math.PI/5,A=a+Math.PI/5,r=(k%2?4:10.5)*s,q=(k%2?10.5:4)*s;if(!k)p.moveTo(Math.cos(a)*r,Math.sin(a)*r);p.quadraticCurveTo(Math.cos((a+A)/2)*6.6*s,Math.sin((a+A)/2)*6.6*s,Math.cos(A)*q,Math.sin(A)*q);}p.closePath();b.lineJoin='round';b.lineWidth=2.8*s;b.strokeStyle=P.ink;b.stroke(p);b.fillStyle=c;b.fill(p);b.strokeStyle=dMix(c,'#ffffff',0.5);b.lineWidth=1.3*s;b.setLineDash([0.4*s,2.2*s]);b.lineCap='round';for(let k=0;k<5;k++){const a=r0+k*TAU/5;b.beginPath();b.moveTo(0,0);b.lineTo(Math.cos(a)*8*s,Math.sin(a)*8*s);b.stroke();}b.setLineDash([]);b.restore();});spot(8,rock);break;}
    case 'snow':{for(let k=0;k<13;k++){const y=hz+14+gh*Math.pow(R(),0.85),x=R()*w,ww=dR(R,70,230),hh=ww*0.07,g=b.createLinearGradient(0,y-hh,0,y+hh);g.addColorStop(0,'rgba(255,255,255,0.85)');g.addColorStop(0.5,'rgba(255,255,255,0.22)');g.addColorStop(1,'rgba(255,255,255,0)');b.fillStyle=g;b.beginPath();b.moveTo(x-ww,y);b.bezierCurveTo(x-ww*0.4,y-hh*1.5,x+ww*0.35,y-hh*1.2,x+ww,y);b.quadraticCurveTo(x,y+hh*1.6,x-ww,y);b.fill();const g2=b.createLinearGradient(x,0,x+ww,0);g2.addColorStop(0,dA(P.mid,0));g2.addColorStop(1,dA(P.mid,0.2));b.fillStyle=g2;b.beginPath();b.moveTo(x,y-hh*0.8);b.quadraticCurveTo(x+ww*0.6,y-hh*0.6,x+ww,y);b.quadraticCurveTo(x+ww*0.4,y+hh*0.7,x,y);b.fill();}
      for(let i=0;i<70;i++){const y=hz+gh*R(),z=dDepth(y,hz,h);b.fillStyle=dA('#ffffff',dR(R,0.5,1));b.beginPath();b.arc(R()*w,y,0.5+z*0.9,0,TAU);b.fill();}for(let i=0;i<7;i++)dStar4(b,R()*w,hz+gh*dR(R,0.1,0.95),dR(R,3,6),'#ffffff',0.75);
      spot(6,(x,y,s)=>crack(x,y,s,dA(P.a2,0.75)));spot(7,(x,y,s)=>{const q=dR(R,8,15)*s,c=dMix(P.g1,P.a2,0.3);shad(x+q*0.4,y+1,q*1.8,q*0.4,0.3);const f=(v,cc)=>{b.fillStyle=cc;b.beginPath();v.forEach(([u,z])=>b.lineTo(x+u*q,y+z*q));b.closePath();b.fill();};f([[-1,0],[-0.6,-0.95],[0.2,-1.3],[1,-0.5],[1.05,0]],c);f([[-0.6,-0.95],[0.2,-1.3],[1,-0.5],[0.1,-0.6]],'rgba(255,255,255,0.75)');f([[0.1,-0.6],[1,-0.5],[1.05,0],[0.15,0]],dA(P.near,0.42));b.lineWidth=1.5*s;b.lineJoin='round';b.strokeStyle=P.ink;b.beginPath();[[-1,0],[-0.6,-0.95],[0.2,-1.3],[1,-0.5],[1.05,0]].forEach(([u,z])=>b.lineTo(x+u*q,y+z*q));b.closePath();b.stroke();});break;}
    case 'paper':spot(26,(x,y,s)=>{const a=dR(R,-0.7,0.7),c=dMix('#fbf6e8',P.g0,dR(R,0,0.4));shad(x+2*s,y+3*s,15*s,6*s,0.32);b.save();b.translate(x,y);b.scale(1,0.5);b.rotate(a);const W2=10*s,H2=13*s,p=new Path2D();p.moveTo(-W2,-H2);p.quadraticCurveTo(0,-H2-2*s,W2,-H2);p.lineTo(W2,H2*0.55);p.lineTo(W2*0.5,H2);p.lineTo(-W2,H2);p.closePath();b.fillStyle=c;b.fill(p);b.fillStyle=dMix(c,P.s0,0.25);b.beginPath();b.moveTo(W2,H2*0.55);b.lineTo(W2*0.45,H2*0.5);b.lineTo(W2*0.5,H2);b.closePath();b.fill();
        b.strokeStyle=dA(P.ink,0.5);b.lineWidth=1.1*s;for(let k=0;k<5;k++){b.beginPath();b.moveTo(-W2*0.7,-H2*0.65+k*H2*0.3);b.lineTo(W2*dR(R,0.1,0.7),-H2*0.65+k*H2*0.3);b.stroke();}b.lineWidth=1.5*s;b.strokeStyle=P.ink;b.lineJoin='round';b.stroke(p);b.restore();},0.12);
      spot(4,(x,y,s)=>{puddle(x,y,s,dMix(P.ink,P.a2,0.3));for(let k=0;k<6;k++){b.fillStyle=dMix(P.ink,P.a2,0.3);b.beginPath();b.ellipse(x+dR(R,-46,46)*s,y+dR(R,-9,9)*s,dR(R,1,3)*s,dR(R,0.6,1.4)*s,0,0,TAU);b.fill();}});break;
    case 'basalt':lavaFloor(b,D,R,w,h,hz,gh);spot(9,rock);break;
    case 'grid':{b.save();b.beginPath();b.rect(0,hz,w,gh);b.clip();b.globalCompositeOperation='lighter';const vx=w/2,vy=hz-gh*0.35;for(const [lw,al] of [[6,0.05],[1.4,0.34]]){b.lineWidth=lw;for(let i=-22;i<=22;i++){const x=w/2+i*w/9,g=b.createLinearGradient(0,hz,0,h);g.addColorStop(0,dA(P.a1,al*0.3));g.addColorStop(1,dA(P.a1,al));b.strokeStyle=g;b.beginPath();b.moveTo(vx+(x-vx)*((hz-vy)/(h-vy)),hz);b.lineTo(x,h);b.stroke();}
        for(let k=1;k<13;k++){const y=hz+gh*Math.pow(k/13,2);b.strokeStyle=dA(P.a1,al*(0.4+k/20));b.beginPath();b.moveTo(0,y);b.lineTo(w,y);b.stroke();}}b.restore();
      for(let i=0;i<90;i++){b.fillStyle=dA('#ffffff',dR(R,0.2,0.8));b.beginPath();b.arc(R()*w,hz+R()*gh,dR(R,0.4,1.2),0,TAU);b.fill();}
      spot(8,(x,y,s)=>{const q=dR(R,5,11)*s,up=dR(R,8,34)*s,c=dPick(R,[P.a1,P.a2,P.far]);shad(x,y,q*1.7,q*0.45,0.5);dGlow(b,x,y-up,q*3.4,c,0.35);const f=(v,cc)=>{b.fillStyle=cc;b.beginPath();v.forEach(([u,z])=>b.lineTo(x+u*q,y-up+z*q));b.closePath();b.fill();};f([[-0.9,-0.45],[0,-1],[0.9,-0.45],[0,0.1]],dMix(c,'#ffffff',0.55));f([[-0.9,-0.45],[0,0.1],[0,1.1],[-0.9,0.55]],c);f([[0.9,-0.45],[0,0.1],[0,1.1],[0.9,0.55]],dMix(c,P.s0,0.5));b.lineWidth=1.4*s;b.lineJoin='round';b.strokeStyle=P.ink;b.beginPath();[[-0.9,-0.45],[0,-1],[0.9,-0.45],[0.9,0.55],[0,1.1],[-0.9,0.55]].forEach(([u,z])=>b.lineTo(x+u*q,y-up+z*q));b.closePath();b.stroke();});break;}
    default:dGroundX(b,D,R,w,h,hz,{spot,shad,rock,puddle,crack,gh});
  }
}
