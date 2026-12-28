/* ---------- the logo's goo: a thick green drop swells at the top edge of the screen, falls on a letter and runs down it as a real film: the
   thicker it is the faster it flows, so it gathers into a bead in front and leaves a thinning skin behind. at the foot of the letter it hangs,
   stretches and lets go, a few drops, each smaller. it is lit pixel by pixel from its own thickness, in front of the logo, behind the buttons. ---------- */
// where it can land and how it runs, in the logo's own 520x240 space: the first point is the top of the letter, the last its lowest edge
const LGOO_WAY=[
  [[62,18],[61,60],[60,104],[63,134],[71,151],[84,160],[88,172]],
  [[120,64],[118,104],[125,132],[138,146],[149,150],[152,163]],
  [[174,64],[175,118],[171,164],[158,188],[144,197],[140,211]],
  [[204,66],[205,130],[206,190],[206,217]],
  [[233,70],[254,88],[260,118],[248,142],[232,150],[228,163]],
  [[331,22],[346,40],[344,62],[327,76],[318,92],[317,124],[321,150],[323,168]],
  [[371,66],[353,82],[351,101],[366,112],[390,124],[394,142],[380,154],[372,170]],
  [[432,18],[431,60],[430,104],[433,134],[441,151],[453,160],[457,172]]];
const LGOO={el:null,c:null,d:null,wait:1.2,last:-1,img:null,mask:null,z:null,e:null,b:null,id:null};
// the letters as a picture, so the goo knows where it lies on one and where it hangs free
const LGOO_INK=['M62 34 C60 88 57 128 71 150 C79 162 94 158 101 147','M38 80 C56 79 76 77 96 75','M120 80 C116 120 128 150 150 147 C168 144 174 122 174 80','M174 80 C176 142 172 182 151 193 C135 200 120 193 115 183','M204 82 L206 200','M205 104 C209 78 256 72 259 113 C262 152 217 158 206 135','M318 86 C316 112 318 136 322 151','M394 88 C380 74 346 78 350 99 C354 118 390 114 394 134 C398 157 357 161 344 146','M432 34 C430 88 427 128 441 150 C449 162 464 158 471 147','M408 80 C426 79 446 77 466 75'];
function logoMask(){const cv=document.createElement('canvas');cv.width=1040;cv.height=480;const x=cv.getContext('2d',{willReadFrequently:true});x.scale(2,2);x.lineCap=x.lineJoin='round';x.lineWidth=31;for(const p of LGOO_INK)x.stroke(new Path2D(p));x.beginPath();x.arc(321,48,26,0,TAU);x.fill();const D=x.getImageData(0,0,1040,480).data,M=new Uint8Array(1040*480);for(let i=0;i<M.length;i++)M[i]=D[i*4+3];return M;}
// a film on an even row of points: A is its thickness (half width squared), wet where it has already been
function gooFilm(P,step){const pts=[];let last=null,acc=0;for(let s=0;s<P.length-1;s++){const p0=P[Math.max(0,s-1)],p1=P[s],p2=P[s+1],p3=P[Math.min(P.length-1,s+2)];for(let q=0;q<40;q++){const u=q/40,f=k=>0.5*(2*p1[k]+(p2[k]-p0[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*u*u*u),x=f(0),y=f(1);if(last)acc+=Math.hypot(x-last[0],y-last[1]);if(!last||acc>=step){pts.push([x,y]);acc=0;}last=[x,y];}}
  const n=pts.length,sl=new Float32Array(n),hold=new Float32Array(n),w1=Math.random()*9,w2=Math.random()*9;for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];sl[i]=clamp((b[1]-a[1])/(Math.hypot(b[0]-a[0],b[1]-a[1])||1),0.22,1);hold[i]=58+16*Math.sin(i*0.31+w1)+10*Math.sin(i*0.83+w2);}
  for(let i=0;i<n;i++)pts[i][0]+=Math.sin(i*0.17+w1)*1.1+Math.sin(i*0.41+w2)*0.5;return {pts,n,ds:step,A:new Float32Array(n),q:new Float32Array(n+1),sl,hold,fr:0};}
// one step: gravity pulls thick parts faster, tension evens out, and a dry patch has to be pushed over. returns what ran out at the end
function gooFlow(F,dt,open){const {n,A,q,sl,hold,ds}=F,fr=F.fr;q[0]=0;for(let i=0;i<=fr&&i<n;i++){const a=A[i];let f=a>3?1.15*Math.min(a,82)*(a-3)*sl[i]:0;if(i<fr)f+=70*(a-A[i+1])/ds;else if(i<n-1){if(a<hold[i]*(open?1:0.13))f=0;else F.fr=i+1;}else if(!open)f=0;else f*=1.3;q[i+1]=clamp(f,-A[Math.min(n-1,i+1)]*ds*0.3/dt,a*ds*0.45/dt);}
  for(let i=0;i<=fr&&i<n;i++){A[i]+=(q[i]-q[i+1])*dt/ds;if(i<n-1&&i===fr&&F.fr>fr)A[i+1]+=q[i+1]*dt/ds;}return fr===n-1?Math.max(0,q[n])*dt:0;}
function logoDrop(){let i;do i=Math.floor(Math.random()*LGOO_WAY.length);while(i===LGOO.last);LGOO.last=i;const P=LGOO_WAY[i],F=gooFilm(P,2.4),R=rand(9.4,11.6),d0=Math.random()*6;
  // two thin ones that lose their way down the shoulders of the letter and stop there
  const side=(i===5?[]:[-1,1]).map(o=>{const m=Math.min(F.n-1,Math.round(rand(20,30))),at=Math.round(rand(5,8)),S=gooFilm(F.pts.filter((p,k)=>k>=at&&k<=m&&(k-at)%4===0).map((p,k)=>[p[0]+o*Math.min(7.4,2.5+k*2.2),p[1]]),2.4);S.V=o*Math.sin(d0)>0?rand(170,300):rand(60,130);return S;});
  LGOO.d={F,side,R,V:4.6*R*R*R,x0:Math.min(...F.pts.map(p=>p[0])),x1:Math.max(...F.pts.map(p=>p[0])),t:0,ph:'swell',vy:0,y:0,neck:0,sp:[],falls:[],P:0,v:0,th:0,thy:0,since:0};}
const gooRad=V=>Math.cbrt(Math.max(0,V)/2.6);
function logoGooHide(){if(LGOO.el&&LGOO.el.style.display!=='none')LGOO.el.style.display='none';LGOO.d=null;}
// a drop hanging from (x,y): ball radius r, its middle len below the edge, neck n (1 full .. 0 gone)
function gooHang(L,x,y,r,len,n,w){const m=Math.max(16,Math.ceil(len/1.3));for(let q=0;q<=m;q++){const u=q/m,root=Math.pow(1-u,2.2)*0.62*n,ball=Math.pow(u,3),nk=0.1+0.5*n*n;L.push([x+w*Math.sin(u*2.4)*u,y+len*u,r*Math.max(root,ball,nk*(0.7+0.3*u)),1]);}}
// a drop on its way down: a round head and a tail that it pulls back in
function gooFall(L,x,y,r,tail,wob){const m=6+Math.ceil(r*tail/1.2);for(let q=0;q<m;q++){const u=q/(m-1);L.push([x,y-r*tail*(1-u),r*Math.max(0.1,Math.pow(u,1.7)*(1-wob*0.12)),1]);}if(Math.abs(wob)>0.03){L.push([x-r*0.16*wob,y,r*0.94,1],[x+r*0.16*wob,y,r*0.94,1]);}}
function logoGoo(dt,now){const m=BYE.on?null:screen==='menu'?$('menu'):screen==='welcome'?$('welcome'):null;if(G||!m||m.classList.contains('hidden')){logoGooHide();return;}
  dt=Math.min(dt,0.04);if(!LGOO.d){LGOO.wait-=dt;if(LGOO.wait>0)return;const im=m.querySelector('.lsvg');if(!im||!im.complete)return;LGOO.img=im;LGOO.mask=LGOO.mask||logoMask();logoDrop();}
  if(!LGOO.el){LGOO.el=document.createElement('canvas');LGOO.el.className='goo';LGOO.el.setAttribute('aria-hidden','true');LGOO.c=LGOO.el.getContext('2d');}
  if(LGOO.el.parentNode!==m)m.appendChild(LGOO.el);
  const d=LGOO.d,b=LGOO.img.getBoundingClientRect(),k=b.width/520,VH=innerHeight,pad=30*k+8,w=Math.ceil((d.x1-d.x0)*k+pad*2),dp=PERF.half?1.25:2,left=b.left+d.x0*k-pad,el=LGOO.el,c=LGOO.c;if(!b.width){logoGooHide();return;}
  if(el.width!==Math.ceil(w*dp)||el.height!==Math.ceil(VH*dp)){el.width=Math.ceil(w*dp);el.height=Math.ceil(VH*dp);el.style.width=el.width/dp+'px';el.style.height=el.height/dp+'px';}else c.clearRect(0,0,el.width,el.height);
  el.style.display='block';el.style.transform='translate('+left.toFixed(1)+'px,0)';
  // everything below is in logo units; TOP is the edge of the screen, g what pulls it down
  const F=d.F,n=F.n,TOP=-b.top/k,BOT=(VH-b.top)/k,[xl,yl]=F.pts[0],[xe,ye]=F.pts[n-1],g=1500/k,L=[];d.t+=dt;
  if(d.ph==='swell'){const s=clamp(d.t/1.2,0,1),sag=clamp((d.t-0.8)/0.75,0,1),e=sag*sag*sag,r=d.R*(0.35+0.65*Math.sqrt(s)),len=-d.R*0.8+s*d.R*1.5+e*Math.min(46,(yl-TOP)*0.5);gooHang(L,xl,TOP-2,r,len,1-e*0.92,Math.sin(d.t*2.6)*0.6);if(sag>=1){d.ph='fall';d.y=TOP-2+len;d.vy=150/k;d.neck=1;d.nl=len;d.ta=0;}}
  if(d.ph!=='swell'&&d.neck>0){d.neck-=dt/0.4;const q=Math.max(0,d.neck);if(q>0)gooHang(L,xl,TOP-2,d.R*0.55*q,d.nl*0.7*q*q,q*0.7,0);}
  if(d.ph==='fall'){d.ta+=dt;d.vy+=g*dt;d.y+=d.vy*dt;if(d.y>=yl-d.R*0.3){d.ph='run';d.t=0;d.left=d.V;const kk=130/k;for(let q=0;q<9;q++){const a=-Math.PI*(0.08+0.84*q/8);d.sp.push([xl,yl,Math.cos(a)*rand(0.5,1.1)*kk,Math.sin(a)*rand(0.7,1.7)*kk,rand(1.2,3)]);}}
    else gooFall(L,xl,d.y,d.R,1.2+3*Math.exp(-d.ta*7)+clamp(d.vy*k/900,0,1)*1.2,Math.sin(d.ta*26)*Math.exp(-d.ta*4)*0.8);}
  if(d.ph==='run'){// ---- on the letter
    d.since+=dt;const give=Math.min(d.left,d.V*dt/0.5);d.left-=give;F.fr=Math.max(F.fr,4);for(let q=0;q<5;q++)F.A[q]+=give/5/F.ds;
    for(const S of d.side)if(d.t>0.4&&S.V>0){const v=Math.min(S.V,S.V*dt/0.3+1);S.V-=v;S.fr=Math.max(S.fr,1);S.A[0]+=v/2/S.ds;S.A[1]+=v/2/S.ds;}
    const dry=Math.exp(-dt*(d.t>8.5?1.5:0.05)),nn=Math.max(1,Math.ceil(dt/0.006));for(let q=0;q<nn;q++){d.P+=gooFlow(F,dt/nn,true);for(const S of d.side)gooFlow(S,dt/nn,false);}
    for(const S of [F,...d.side])for(let i=0;i<=S.fr;i++)S.A[i]*=dry;
    // the blow flattens it first, then it rounds up again
    const im=Math.exp(-d.t*7),put=(S,cap)=>{for(let i=0;i<=S.fr&&i<S.n;i++){const a=(S.A[Math.max(0,i-1)]+2*S.A[i]+S.A[Math.min(S.fr,i+1)])/4,r=Math.min(cap,Math.sqrt(a)*1.04);if(r>0.55){const h=clamp(0.36+a/70,0.36,1),p=S.pts[i],o=i?S.pts[i-1]:p;L.push([p[0],p[1],r,h]);if(i&&r<4.5)for(const u of r<2.4?[0.33,0.67]:[0.5])L.push([p[0]+(o[0]-p[0])*u,p[1]+(o[1]-p[1])*u,r,h]);}}};
    put(F,9.6);for(const S of d.side)put(S,3.2);
    // the bead each one pushes ahead of itself, between two points of the row so that it glides
    for(const S of [F,...d.side]){const i=Math.min(S.fr,S.n-1);if(i<2||(S===F&&i>=n-1))continue;let a=0;for(let q=0;q<5;q++)a+=S.A[Math.max(0,i-q)]/5;const u=clamp(S.A[i]/S.hold[i],0,1),p0=S.pts[i-1],p1=S.pts[i],sw=clamp((d.t-0.1)*4,0,1),r=Math.min(S===F?10.4:3.9,Math.sqrt(a)*(S===F?1.32:1.4))*sw;if(r>0.8)for(const [o,z] of [[0,1],[-0.55,0.86]])L.push([p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u+o*r,r*z,1]);}if(im>0.04)for(const o of [-1,-0.6,0.6,1])L.push([xl+o*d.R*1.3*im,yl+2+Math.abs(o)*4*im,d.R*(0.9-0.4*Math.abs(o))*(0.35+0.65*im),0.7]);
    // ---- at its foot: it hangs until it is too heavy, then stretches and lets go
    if(d.t>8.5)d.P*=dry;const VC=620,rb=gooRad(d.P);if(d.v>0){d.v+=dt/0.85;const e=d.v*d.v*d.v,r=gooRad(d.P),len=r*0.75+e*34;if(d.v>=1){d.falls.push({y:ye-1+len,vy:120/k,r:gooRad(d.P*0.86),t:0});d.falls.push({y:ye-1+len*0.42,vy:30/k,r:rand(1.3,2),t:0.3});d.P*=0.14;d.v=0;d.th=1;d.thy=len*0.55;}else gooHang(L,xe,ye-1,r,len,1-e*0.95,Math.sin(d.t*3)*0.5);}
    else if(d.P>12){if(d.P>VC&&d.t<9)d.v=0.18;gooHang(L,xe,ye-1,rb,rb*(0.35+0.4*clamp(d.P/VC,0,1)),1,Math.sin(d.t*2.2)*0.4);}
    if(d.th>0){d.th-=dt/0.3;const q=Math.max(0,d.th);if(q>0)gooHang(L,xe,ye-1,3.4*q+1,d.thy*q*q+1,q*0.6,0);}
    if(d.t>11.2){LGOO.d=null;LGOO.wait=rand(1.6,4.2);el.style.display='none';return;}}
  d.falls=d.falls.filter(f=>{f.t+=dt;f.vy+=g*dt;f.y+=f.vy*dt;gooFall(L,xe,f.y,f.r,0.9+3.2*Math.exp(-f.t*7)+clamp(f.vy*k/1100,0,1)*1.1,Math.sin(f.t*24)*Math.exp(-f.t*3.4)*0.8);return f.y<BOT+f.r*7;});
  d.sp=d.sp.filter(p=>{p[3]+=900/k*dt;p[0]+=p[2]*dt;p[1]+=p[3]*dt;p[4]-=dt*2.4;if(p[4]>0.4)L.push([p[0],p[1],p[4],1]);return p[4]>0.4;});
  el.style.opacity=d.ph==='run'?clamp((11-d.t)/1.3,0,1):1;if(L.length)logoGooPaint(c,L,d.x0-pad/k,TOP,k*dp,el.width,el.height);}
// light on goo. L: beads [x,y,radius,height]; they become one skin, and its slope at every pixel decides what it reflects
function logoGooPaint(c,L,ox,oy,K,W,H){const ink=2.5*K+0.4,B=L.map(p=>[(p[0]-ox)*K,(p[1]-oy)*K,Math.max(0.7,p[2]*K),p[3]]).sort((a,b)=>a[1]-a[2]-b[1]+b[2]),M=LGOO.mask;let s=0;
  while(s<B.length){let bot=B[s][1]+B[s][2],e=s+1,x0=B[s][0]-B[s][2],x1=B[s][0]+B[s][2];const top=B[s][1]-B[s][2];while(e<B.length&&B[e][1]-B[e][2]<bot+ink*2+6){const p=B[e];bot=Math.max(bot,p[1]+p[2]);x0=Math.min(x0,p[0]-p[2]);x1=Math.max(x1,p[0]+p[2]);e++;}
    const X0=Math.max(0,Math.floor(x0-ink-3)),Y0=Math.max(0,Math.floor(top-ink-3)),w=Math.min(W,Math.ceil(x1+ink+5))-X0,h=Math.min(H,Math.ceil(bot+ink+5))-Y0,N=w*h;
    if(w>4&&h>4){if(!LGOO.z||LGOO.z.length<N){LGOO.z=new Float32Array(N*1.4|0);LGOO.e=new Float32Array(N*1.4|0);LGOO.b=new Float32Array(N*1.4|0);}const Z=LGOO.z,E=LGOO.e,Q=LGOO.b;Z.fill(0,0,N);E.fill(0,0,N);
      for(let q=s;q<e;q++){const [bx,by,r,f]=B[q],x=bx-X0,y=by-Y0,o=r+Math.min(ink,r*0.75),ya=Math.max(0,Math.floor(y-o)),yb=Math.min(h-1,Math.ceil(y+o)),r2=r*r;for(let j=ya;j<=yb;j++){const dy=j-y,v=o*o-dy*dy;if(v<=0)continue;const hx=Math.sqrt(v),xa=Math.max(0,Math.ceil(x-hx)),xb=Math.min(w-1,Math.floor(x+hx));for(let i=xa;i<=xb;i++){const dx=i-x,D=dx*dx+dy*dy,t=j*w+i,l=(o-Math.sqrt(D))*ink/(o-r);if(l>E[t])E[t]=l;if(D<r2){const z=Math.sqrt(r2-D)*f;if(z>Z[t])Z[t]=z;}}}}
      for(let pass=0;pass<(K>1.7?3:K>0.9?2:1);pass++){for(let j=0;j<h;j++){const o=j*w;Q[o]=Z[o];Q[o+w-1]=Z[o+w-1];for(let i=1;i<w-1;i++)Q[o+i]=(Z[o+i-1]+2*Z[o+i]+Z[o+i+1])*0.25;}for(let i=0;i<w;i++){Z[i]=Q[i];const l=(h-1)*w+i;Z[l]=Q[l];}for(let j=1;j<h-1;j++){const o=j*w;for(let i=0;i<w;i++)Z[o+i]=(Q[o+i-w]+2*Q[o+i]+Q[o+i+w])*0.25;}}
      if(!LGOO.id||LGOO.id.width!==W||LGOO.id.height<h)LGOO.id=c.createImageData(W,Math.min(H,Math.ceil(h*1.3)));const O=LGOO.id.data,sh=Math.max(1,Math.round(1.6*K)),mk=2/K,tk=1/(8*K);
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){const t=j*w+i,u=(j*W+i)*4,z=Z[t],ed=E[t];let sd=0;if(i>=sh&&j>=sh)sd=E[t-sh*w-sh];if(z<0.02&&ed<=0&&sd<=0){O[u+3]=0;continue;}
        const lx=((i+X0)*mk+ox*2)|0,ly=((j+Y0)*mk+oy*2)|0,on=lx>=0&&lx<1040&&ly>=0&&ly<480?M[ly*1040+lx]/255:0;
        // under it: ink where it hangs free, a soft shadow where it lies on a letter
        const ua=(ed>1?1:ed>0?ed:0)*(1-on)+Math.max(ed>ink*0.52?0.78*Math.min(1,(ed-ink*0.52)*1.2):0,Math.min(0.42,Math.max(0,sd)/(ink*1.6)*0.5))*on,ur=18+on*2,ug=10+on*62,ub=30-on*6;
        const x=i&&i<w-1?(Z[t+1]-Z[t-1])*0.5:0,y=j&&j<h-1?(Z[t+w]-Z[t-w])*0.5:0,nz=1/Math.sqrt(1+x*x+y*y),nx=-x*nz,ny=-y*nz,cov=z>1.2?1:z/1.2,th=Math.min(1,z*tk),df=Math.max(0,-0.48*nx-0.62*ny+0.62*nz),fr=(1-nz)*(1-nz),
          v=Math.min(1,0.1+0.72*df+0.5*Math.max(0,0.5*nx+0.68*ny)*(1-fr)*(0.35+th)),sp=Math.max(0,(-0.33*nx-0.41*ny+0.85*nz-0.945)/0.028),gl=Math.min(1,sp)*Math.min(1,0.25+th*1.6),rim=Math.max(0,(0.5*nx+0.62*ny+0.6*nz-0.93)/0.07)*0.45*th;
        let r,gn,bl;if(v<0.55){const q=v/0.55;r=30+(112-30)*q;gn=96+(210-96)*q;bl=30+(34-30)*q;}else{const q=(v-0.55)/0.45;r=112+(226-112)*q;gn=210+(255-210)*q;bl=34+(110-34)*q;}
        const dk=1-0.5*fr;r=r*dk+(255-r*dk)*gl;gn=gn*dk+(255-gn*dk)*gl;bl=bl*dk+(246-bl*dk)*gl;r+=(230-r)*rim;gn+=(255-gn)*rim;bl+=(150-bl)*rim;
        // a thin skin lets the letter through, a thick bead does not
        const a=cov*(1-on*(1-Math.min(1,0.5+0.75*th+fr*0.4+gl))),oa=a+ua*(1-a);if(oa<=0.003){O[u+3]=0;continue;}const qa=a/oa,qb=1-qa;O[u]=r*qa+ur*qb;O[u+1]=gn*qa+ug*qb;O[u+2]=bl*qa+ub*qb;O[u+3]=oa*255;}
      c.putImageData(LGOO.id,X0,Y0,0,0,w,h);}
    s=e;}}
