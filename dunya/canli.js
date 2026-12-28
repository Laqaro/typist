/* ---------- a whole room: sky, three bands of land, a landmark, plants, ground, portals, framing, light ---------- */
// the painting is a list of steps, so that a new room can be painted over several frames while the trip there hides it
function dimPaint(b,D,w,h,o){for(const f of dimPaintSteps(b,D,w,h,o))f();}
function dimPaintSteps(b,D,w,h,o){DC=D;D.vis=!!o.vista;const Q=[],step=f=>Q.push(()=>{DC=D;f();}),por=f=>{step(f);Q.por.push(Q[Q.length-1]);};Q.por=[];const P=D.P,room=o.room||1,R=dRng((D.seed+Math.imul(room,7919)+(o.vista?99991:0))>>>0),hz=o.hz,B=D.B;if(!o.vista&&room)strainSeen(D);
  if(!o.vista){Q.props=propsBuild(D,dRng(D.seed+4242),w,h,hz,o.boss);LAYOUT.por=[];}
  step(()=>{D._spi=[];D._zz=[];dSky(b,D,R,w,h,hz);});
  // each room may swap one band of land for another shape the dimension knows, so the rooms of a floor differ
  const tt=D.terr.slice();step(()=>{if(room>1){const j=Math.floor(R()*3);tt[j]=dPick(R,B.terr[j]);}});
  const key=dKey(D,w,hz),lt=(i,o)=>dLit(b,w,hz+3,Object.assign({key,hazeC:P.s2},o),c=>dTerrain(c,D,dRng(D.seed+room*31+1+i),tt[i],i,w,hz));
  step(()=>{lt(0,{tex:0.4,texS:1.1,lit:0.2,haze:0.62,hazeH:hz*0.36,rim:1.4,rimA:0.42});
  {const g=b.createLinearGradient(0,hz-hz*0.3,0,hz);g.addColorStop(0,dA(P.s2,0));g.addColorStop(1,dA(P.s2,0.34));b.fillStyle=g;b.fillRect(0,hz-hz*0.3,w,hz*0.3+2);}});
  step(()=>{lt(1,{tex:0.55,texS:1.5,lit:0.2,haze:0.42,hazeH:hz*0.24,rim:1.8,rimA:0.5});
  {const g=b.createLinearGradient(0,hz-hz*0.14,0,hz);g.addColorStop(0,dA(P.s2,0));g.addColorStop(1,dA(P.s2,0.26));b.fillStyle=g;b.fillRect(0,hz-hz*0.14,w,hz*0.14+2);}});
  step(()=>lt(2,{tex:0.6,texS:1.9,lit:0.22,haze:0.16,hazeH:hz*0.12,rim:2.2,rimA:0.6}));
  const s0=Math.max(0.7,Math.min(1.5,h/620));
  step(()=>{const mk=dPick(R,B.mark),side=R()<0.5?-1:1,mx=w*(0.5+side*dR(R,0.18,0.36));dMark(b,D,R,mk,mx,hz+3,s0*dR(R,0.75,1));});
  step(()=>{for(let i=0;i<Math.round(w/170);i++){const x=R()*w;dFlora(b,D,dPick(R,D.fl),x,hz+dR(R,1,6),s0*dR(R,0.38,0.6),R);}});
  step(()=>dGround(b,D,R,w,h,hz,room));if(o.boss)step(()=>arenaPaint(b,D,w,h,hz));
  // plants down the sides, larger the closer they stand; the middle stays open for the fight
  if(o.vista)step(()=>{const side=[];for(let i=0;i<10;i++){const y=hz+18+(h-hz-90)*R(),z=dDepth(y,hz,h),x=R()<0.5?w*dR(R,0.01,0.17):w*dR(R,0.83,0.99);side.push([x,y,z]);}
    side.sort((a,c)=>a[1]-c[1]).forEach(([x,y,z])=>dFlora(b,D,dPick(R,D.fl),x,y,s0*(0.6+z*0.8),R));});
  if(!o.vista){
    // a ruler's planet has no portal: he lives here, and so does everybody else on it. they come over the hills and out of the sky
    if(o.boss){LAYOUT.gates=[0.1,0.26,0.74,0.9];LAYOUT.gy=null;LAYOUT.gsz=null;}
    else LAYOUT.gates.forEach((ax,gi)=>{const [aw,ah]=LAYOUT.gsz[gi];por(()=>LAYOUT.por.push(dPortal(b,D,D.por,w*ax,ah*0.5+(LAYOUT.gy?LAYOUT.gy[gi]||0:0),aw*0.42,ah*0.36,dRng(D.seed+room*101+gi))));});}
  // big plants half out of frame in the lower corners
  if(o.vista)step(()=>{for(const sd of [-1,1]){if(R()<0.25)continue;const x=sd<0?w*dR(R,-0.03,0.04):w*dR(R,0.96,1.03);dFlora(b,D,dPick(R,D.fl),x,h+6,s0*dR(R,1.9,2.5),R);}});
  // the light sinks room by room toward the boss; the boss room glows in the dimension's warning colour
  step(()=>{if(o.boss&&!(STR[D.st]&&STR[D.st].day)){const g=b.createRadialGradient(w/2,h*0.2,10,w/2,h*0.2,Math.max(w,h)*0.7);g.addColorStop(0,dA(P.a2,0.18));g.addColorStop(1,dA(P.a2,0));b.fillStyle=g;b.fillRect(0,0,w,h);}
  const vg=b.createRadialGradient(w/2,h*0.55,Math.min(w,h)*0.35,w/2,h*0.55,Math.max(w,h)*0.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,dA(P.s0,o.boss&&STR[D.st]&&STR[D.st].day?0.16:0.55));b.fillStyle=vg;b.fillRect(0,0,w,h);if(o.boss)arenaDusk(b,D,w,h,hz);});
  return Q;}
// what is left of the room being painted: one step a frame during a trip, everything at once when it is needed now
let ROOMQ=[];
/* the first planet of the next run is painted while the menu is being read, a little in every frame, so that the portal has nothing left to do when it opens.
   it shares its working sheets with the landscapes of the menu, so only one of the two is ever at work */
let AHEAD=null;const aheadIs=()=>!!AHEAD&&!AHEAD.pw&&AHEAD.s===W+'x'+H+':'+DPR&&AHEAD.seed===DW.seed,aheadBusy=()=>!G&&aheadIs()&&ROOMQ.length>0;
function roomAhead(all){if(G||BYE.on||screen!=='menu')return;if(DVF>30)BYE.ready();const L=LAYOUT,d=DC;try{
  if(DVF<20)return;if(pwBoot()){if(!AHEAD||!AHEAD.pw||AHEAD.seed!==DW.seed){dimReseed();AHEAD={pw:1,s:'',seed:DW.seed,L:LAYOUT,w:0};}const J=pwRoom(1);if(J&&J.res)pwWarm();return;}if(AHEAD&&AHEAD.pw)AHEAD=null;
  if(!aheadIs()){if(DVJ.key)return;dimReseed();bgKey='';dimRoom(1,1,true);AHEAD={s:W+'x'+H+':'+DPR,seed:DW.seed,L:LAYOUT};}
  else if(ROOMQ.length){LAYOUT=AHEAD.L;slowStep(ROOMQ,[40,32,26,22][PERF.q],all);AHEAD.L=LAYOUT;}
  }catch(er){AHEAD=null;ROOMQ=[];oops(er);}finally{LAYOUT=L;DC=d;}}
// how long a trip can hide the painter: behind the first portal nothing shows for two seconds
const roomBy=()=>bgTrans&&bgTrans.gate?1.9:1.1;
function roomStep(all){if(ROOMQ.wait&&pwWait(all))return;const left=bgTrans?Math.max(4,(roomBy()-bgTrans.t)*1000/Math.max(7,AS_DT)):1;const r=ROOMQ.r?1:0;slowStep(ROOMQ,Math.max(45,((r?ROOMQ.u:0)+RAV*(ROOMQ.length-r))/left),all);}
function dimRoom(floor,room,slow){bgCanvas.width=W*DPR;bgCanvas.height=H*DPR;const b0=bgCanvas.getContext('2d');b0.setTransform(DPR,0,0,DPR,0,0);const b=recCtx(b0);
  const D=dimNow(),k=theme().key||'cave';dimThemeNow();LAYOUT=roomLayout(floor,room,k);ROOMQ=dimPaintSteps(b,D,W,H,{room:1,boss:room===ROOMS_PER_FLOOR,hz:Math.round(H*0.6)});{const Q=ROOMQ,J=slow?pwRoom((floor-1)*ROOMS_PER_FLOOR+room):null;if(J&&J.res)ROOMQ=pwHang(J,Q,b0);else{ROOMQ=Q.concat(Q.props);if(J&&J.res!==null)ROOMQ.wait={J,hang:()=>pwHang(J,Q,b0)};}}if(!slow)roomStep(1);{const P=D.P;bgCanvas._pal={sky:dMix(P.s0,P.s1,0.6),mid:dMix(P.mid,P.near,0.3),gr:P.g0,deep:dMix(P.g1,P.s0,0.25)};}MS_ENV.rim=dMix(D.P.gl,'#e8fbff',0.45);MS_ENV.gnd=dMix(D.P.g0,D.P.a1,0.2);}

/* ---------- live parts, drawn every frame (small and cheap) ---------- */
function dPortalLive(c,D,p,t){if(c!==ctx){dPortalArt(c,D,p,t);return;}
  const S=animSpr(p,'_as','',24,p.rx*1.55+10,p.ry*1.55+10,DPR,b=>{b.translate(-p.x,-p.cy);dPortalArt(b,D,p,t);});c.save();c.translate(p.x,p.cy);animBlit(c,S);c.restore();}
function dPortalArt(c,D,p,t){const P=D.P,cx=p.x,cy=p.cy,R=Math.max(p.rx,p.ry)*(p.st==='tv'||p.st==='door'?1.5:1.05),asp=p.ry/p.rx,mo=p.st==='mouth';c.save();c.clip(p.clip);
  // a deep well: far light at the bottom, walls that fall into the dark
  const wx=cx+Math.sin(t*0.5+p.sd)*R*0.07,wy=cy+Math.cos(t*0.41+p.sd)*R*0.05,deep=mo?dMix('#2a0418',P.s0,0.3):dMix(P.s0,'#000008',0.45),glow=mo?'#ff5a7a':P.gl;
  {const g=c.createRadialGradient(wx,wy,0,cx,cy,R*1.25);g.addColorStop(0,dMix(glow,'#ffffff',0.3));g.addColorStop(0.08,glow);g.addColorStop(0.3,dMix(glow,P.s1,0.68));g.addColorStop(0.62,dMix(deep,P.s1,0.35));g.addColorStop(1,deep);c.fillStyle=g;c.fillRect(cx-R*1.7,cy-R*1.7,R*3.4,R*3.4);}
  const cols=mo?['#ff7a94','#c83a68','#ff9ab0','#a02a5a']:[P.gl,P.a1,P.a2,P.s2],inw=mo?-1:1;
  // rings of the shaft slide by; each is a band with a lit edge and a shaded one, turning slightly against its neighbour
  for(let i=5;i>=0;i--){const raw=t*0.2*inw+i/6,u=((raw%1)+1)%1,id=i,z=u*u,r=R*(0.1+1.3*z),ox=wx+(cx-wx)*u,oy=wy+(cy-wy)*u,al=Math.min(1,u*5)*Math.min(1,(1-u)*3.5);if(al<=0.01)continue;const w=R*(0.02+0.13*z),col=cols[id%4];c.save();c.translate(ox,oy);c.scale(1,asp);c.rotate(id*1.1+t*(id%2?0.16:-0.12));
    c.globalAlpha=al*0.6;c.strokeStyle=dMix(col,deep,0.42-0.2*u);c.lineWidth=w;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.globalAlpha=al*0.95;c.strokeStyle=dMix(col,'#ffffff',0.45);c.lineWidth=Math.max(0.8,w*0.13);c.beginPath();c.arc(0,0,r-w*0.45,0,TAU);c.stroke();
    c.globalAlpha=al*0.75;c.strokeStyle=dMix(col,'#ffffff',0.1);c.lineWidth=w*0.42;c.setLineDash([r*0.2,r*0.314]);c.beginPath();c.arc(0,0,r+w*0.06,0,TAU);c.stroke();c.setLineDash([]);c.restore();}
  c.globalAlpha=1;c.globalCompositeOperation='lighter';
  for(let k=0;k<16;k++){const u=(((t*0.38*inw+k*0.137+p.sd)%1)+1)%1,a=k*2.4+p.sd+t*0.1,r=u*u*R*1.35,l=R*0.16*u;c.strokeStyle=dA(k%4?'#ffffff':glow,Math.min(1,u*(1-u)*3.6));c.lineWidth=0.7+u*1.9;c.lineCap='round';c.beginPath();c.moveTo(wx+Math.cos(a)*r,wy+Math.sin(a)*r*asp);c.lineTo(wx+Math.cos(a)*(r+l),wy+Math.sin(a)*(r+l)*asp);c.stroke();}
  c.globalAlpha=0.4+0.12*Math.sin(t*2.6+p.sd);c.drawImage(glowSpr(glow),wx-R*0.5,wy-R*0.5*asp,R,R*asp);c.globalAlpha=0.6;c.drawImage(glowSpr('#ffffff'),wx-R*0.2,wy-R*0.2*asp,R*0.4,R*0.4*asp);
  // the rim throws a shadow into the opening
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.save();c.lineWidth=R*0.1;c.strokeStyle=dA('#04000c',0.3);c.translate(2,3);c.stroke(p.clip);c.lineWidth=R*0.045;c.strokeStyle=dA('#04000c',0.42);c.stroke(p.clip);c.restore();
  if(p.st==='eye'){c.fillStyle='rgba(255,255,255,0.88)';c.beginPath();c.ellipse(cx-p.rx*0.2,cy-p.ry*0.26,p.rx*0.11,p.ry*0.075,-0.6,0,TAU);c.fill();c.globalAlpha=0.55;c.beginPath();c.arc(cx+p.rx*0.2,cy+p.ry*0.24,p.rx*0.04,0,TAU);c.fill();c.globalAlpha=1;}
  const tpU=p.st==='tv'?tapeU(t):-1;if(tpU>=0)tapePlay(c,tpU,t,cx+(p.mx??-0.21)*p.rx*1.25,cy,p.rx*2.1,p.ry*2);
  if(p.st==='tv'&&tpU<0){const sh=Math.floor(t*24);for(let k=0;k<9;k++){const y=cy-R+((srand(sh*17+k)*2)*R),hh=1+srand(sh+k*3)*4;c.fillStyle=dA(srand(k+sh)<0.5?'#ffffff':P.gl,0.06+srand(k*7+sh)*0.2);c.fillRect(cx-R*1.6,y,R*3.2,hh);}const rb=((t*0.4)%1)*R*2.4-R*1.2;c.fillStyle=dA('#ffffff',0.09);c.fillRect(cx-R*1.6,cy+rb,R*3.2,R*0.22);}
  // a picture tube: dark at the edges where the glass curves away, fine scan lines, and a sheen across the glass
  if(p.st==='tv'){c.globalCompositeOperation='source-over';c.globalAlpha=1;const tw=p.rx*1.25,th=p.ry*1.05,mx=cx+(p.mx??-0.21)*tw,vg=c.createRadialGradient(mx,cy,Math.min(tw,th)*0.3,mx,cy,Math.max(tw,th)*1.05);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.6)');c.fillStyle=vg;c.fillRect(cx-R*1.6,cy-R*1.6,R*3.2,R*3.2);
    c.fillStyle='rgba(0,0,0,0.16)';c.beginPath();for(let yy=cy-th;yy<cy+th;yy+=3)c.rect(cx-tw,yy,tw*2,1);c.fill();
    c.fillStyle='rgba(255,255,255,0.13)';c.beginPath();c.moveTo(cx-tw*0.86,cy-th*0.8);c.lineTo(cx-tw*0.1,cy-th*0.8);c.lineTo(cx-tw*0.7,cy+th*0.1);c.lineTo(cx-tw*0.86,cy+th*0.1);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,0.22)';c.beginPath();c.ellipse(cx-tw*0.62,cy-th*0.6,tw*0.14,th*0.06,-0.5,0,TAU);c.fill();}
  // a doorway has depth: shadow inside the frame along the top and the hinge side
  if(p.st==='door'){c.globalCompositeOperation='source-over';c.globalAlpha=1;const dw=p.rx*0.95,dh=p.ry*1.25,gt=c.createLinearGradient(0,cy-dh,0,cy-dh+dh*0.35);gt.addColorStop(0,'rgba(0,0,0,0.55)');gt.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gt;c.fillRect(cx-dw,cy-dh,dw*2,dh*0.35);
    const gs=c.createLinearGradient(cx-dw,0,cx-dw+dw*0.3,0);gs.addColorStop(0,'rgba(0,0,0,0.45)');gs.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gs;c.fillRect(cx-dw,cy-dh,dw*0.3,dh*2);}
  c.restore();}
function dLamp(c,D,st,x,y,t,i){if(LMP[st]){aHang(c,D,st,x,y,t,i);return;}const P=D.P,k=AS(),gc=P.gl,ink=P.ink,bob=Math.sin(t*1.6+i*2)*5*k;let face=1;if(st==='bug'&&c===ctx){const B=bugPath(i,t,x,y);x=B.x;y=B.y;face=B.d;if(G&&!bgTrans)LAST_BUG={n:planetNo(G),x:Math.max(-120,Math.min(W+120,x)),y,k:0.95*k/(rideK()*RIDES.bee.s)};}y+=bob;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.38;const gr=105*k*(1+0.05*Math.sin(t*7+i));c.drawImage(glowSpr(gc),x-gr,y-gr,gr*2,gr*2);c.restore();
  if(c!==ctx){dLampArt(c,D,st,x,y,t,i);return;}
  if(st==='drone'){const z=k*DPR,S=animSpr(LAMPS,'d'+i,D.seed,24,72,102,z,b=>{b.scale(1/k,1/k);b.translate(-x,-y-62*k);dLampArt(b,D,st,x,y,t,i);});c.save();c.translate(x,y+62*k);c.scale(k,k);animBlit(c,S);c.restore();return;}
  const S=animSpr(LAMPS,'l'+i,st+D.seed,24,58,58,k*DPR,b=>{b.scale(1/k,1/k);dLampArt(b,D,st,0,0,t,i);});c.save();c.translate(x,y);c.scale(k*face,k);animBlit(c,S);c.restore();}
const LAMPS={};
function dLampArt(c,D,st,x,y,t,i){const P=D.P,k=AS(),gc=P.gl,ink=P.ink;
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';c.lineJoin='round';c.strokeStyle=ink;
  const rad=(cx,cy,r,a,b,e)=>{const g=c.createRadialGradient(cx-r*0.3,cy-r*0.35,r*0.05,cx,cy,r);g.addColorStop(0,a);g.addColorStop(0.55,b);g.addColorStop(1,e);return g;};
  const shine=(cx,cy,rx,ry,rot)=>{c.fillStyle='rgba(255,255,255,0.75)';c.beginPath();c.ellipse(cx,cy,rx,ry,rot||0,0,TAU);c.fill();};
  switch(st){
    case 'bug':c.scale(0.95,0.95);gcBee(c,t+i,P);break;
    case 'drone':dronArt(c,D,x,y,t,i);break;
  }
  c.restore();}
// floating motes in each dimension's own kind
function dMotes(c,D,t,dt){if(PERF.q>2)return;const P=D.P,k=AS();c.save();
  switch(D.fx){
    case 'spore':for(const p of FXP.slice(0,22)){p.y-=dt*0.012*p.s;if(p.y<0){p.y=1;p.x=Math.random();}c.globalAlpha=0.55;const q=(1.4+p.s)*k*1.15;aDraw(c,partSpr('ember',P.a1),(p.x*W+Math.sin(t*0.8+p.p)*10)-q,p.y*H-q,q*2,q*2);}break;
    case 'firefly':for(const p of FXP.slice(0,22)){const x=p.x*W+Math.sin(t*0.5+p.p)*40,y=H*0.2+p.y*H*0.75+Math.cos(t*0.7+p.p)*30,a=Math.max(0,Math.sin(t*2+p.p));c.globalAlpha=a;c.drawImage(glowSpr(P.gl),x-10*k,y-10*k,20*k,20*k);}break;
    case 'dust':for(const p of FXP.slice(0,26)){p.x+=dt*0.01*p.s;if(p.x>1)p.x=0;c.globalAlpha=0.35;const q=(1+p.s)*k*1.15;aDraw(c,partSpr('ember',P.s2),p.x*W-q,p.y*H+Math.sin(t+p.p)*6-q,q*2,q*2);}break;
    case 'bubble':for(const p of FXP.slice(0,26)){p.y-=dt*0.05*p.s;if(p.y<0){p.y=1;p.x=Math.random();}c.strokeStyle=dA(P.gl,0.6);c.lineWidth=1.3;c.beginPath();c.arc(p.x*W+Math.sin(t*2+p.p)*6,p.y*H,(2+p.s*3)*k,0,TAU);c.stroke();}break;
    case 'snow':for(const p of FXP){p.y+=dt*0.04*p.s;if(p.y>1){p.y=0;p.x=Math.random();}c.globalAlpha=0.8;const q=(1+p.s*1.2)*k*1.15;aDraw(c,partSpr('ember','#ffffff'),(p.x*W+Math.sin(t+p.p)*14)-q,p.y*H-q,q*2,q*2);}break;
    case 'glyph':for(const p of FXP.slice(0,14)){p.y-=dt*0.01*p.s;if(p.y<0.05){p.y=0.95;p.x=Math.random();}c.save();c.translate(p.x*W+Math.sin(t*0.6+p.p)*20,p.y*H);c.rotate(Math.sin(t+p.p)*0.6);c.strokeStyle=dA(P.gl,0.55);c.lineWidth=1.6*k;c.beginPath();
      const g=p.i%4;if(g===0){c.arc(0,0,4*k,0,Math.PI*1.5);}else if(g===1){c.moveTo(-4*k,-4*k);c.lineTo(4*k,4*k);c.moveTo(4*k,-4*k);c.lineTo(-4*k,4*k);}else if(g===2){c.moveTo(-4*k,4*k);c.lineTo(0,-4*k);c.lineTo(4*k,4*k);}else{c.rect(-3*k,-3*k,6*k,6*k);}c.stroke();c.restore();}break;
    case 'ember':c.fillStyle=dA(P.a2,0.04+0.03*Math.sin(t*2));c.fillRect(0,0,W,H);for(const p of FXP){p.y-=dt*0.08*p.s;if(p.y<0){p.y=1;p.x=Math.random();}c.globalAlpha=0.9;const q=(1+p.s)*k*1.15;aDraw(c,partSpr('ember',p.i%3?P.a1:P.gl),(p.x*W+Math.sin(t*3+p.p)*10)-q,p.y*H-q,q*2,q*2);}break;
    case 'shard':for(const p of FXP.slice(0,30)){const a=0.2+0.8*Math.abs(Math.sin(t*1.5+p.p));c.fillStyle=dA(p.i%2?P.a1:'#ffffff',a);c.save();c.translate(p.x*W,p.y*H);c.rotate(t*0.5+p.p);c.fillRect(-1.5*k,-1.5*k,3*k,3*k);c.restore();}break;
  }
  c.restore();}
function dimLive(t,dt){if(G&&G.freeze>0){t=wTime(t);dt=0;}else wTime(t);const D=dimNow();airPlace(D);if(!bgTrans&&D.bod.some(o=>o.t==='eyeb'))skyEyeLive(ctx,D,W,D.eyeHz||afy(),t,dt);if(!bgTrans&&D.bod.some(o=>o.t==='egg'))eggLive(ctx,D,W,D.eyeHz||afy(),t);spidersLive(ctx,D,t);if(!bgTrans&&D._zz)for(const z of D._zz)sleepZ(ctx,D.P,z,t);for(const p of LAYOUT.por||[])dPortalLive(ctx,D,p,t);
  LAYOUT.lights.forEach(([x,y],i)=>dLamp(ctx,D,aPick(D,i),W*x,H*y,t,i));if(!bgTrans)arenaLive(ctx,D,t);dMotes(ctx,D,t,dt);propsStep(t,dt);}
// everything that stands on the ground, sorted by depth with the monsters, junk and little creatures
function worldDrawSorted(g,t){t=wTime(t);if(ST_LEFT.length)stLeftDraw(ctx,g);const L=[];for(const e of g.enemies)if(!e.inCl)L.push([e.y+e.r*0.9,0,e]);for(const p of WPROP.list)L.push([p.y,1,p]);for(const j of WJUNK.list)L.push([j.gy,2,j]);for(const c of WCRIT.list)L.push([c.gy,3,c]);
  // what a ruler has put up in front of himself: whoever is up against you still comes first
  {const b=g.bf,K=b&&BF[b.id];if(K&&K.mid&&b.up>0){const y=K.geo(b).y+100*K.geo(b).z;for(const q of L)if(q[1]===0&&!q[2].boss&&q[0]<y)q[0]=y+0.1+q[0]*1e-4;L.push([y,4,b]);}else if(K&&K.mid&&b.st==='shut')K.mid(ctx,b,g,t,g.enemies.find(o=>o.boss&&!o.dead));}
  if(g.gone)L.push([g.gone.fy,5,0]);
  L.sort((a,b)=>a[0]-b[0]);for(const [,k,o] of L){if(k===5){ctx.save();try{goneDraw(ctx,g,t);}catch(er){g.gone=null;oops(er);}ctx.restore();}else if(k===0)drawEnemy(o,g,t);else if(k===1)propDraw(ctx,o,t);else if(k===2)junkDraw(ctx,o,t);else if(k===4){ctx.save();try{BF[o.id].mid(ctx,o,g,t,g.enemies.find(e=>e.boss&&!e.dead));}catch(er){oops(er);}ctx.restore();}else critDraw(ctx,o,t);}}

/* ---------- moving between places: a portal jump between rooms, a long tumble through a wormhole between dimensions ---------- */
function dWob(c,cx,cy,r,t,amp){c.beginPath();for(let k=0;k<=28;k++){const a=k/28*TAU,rr2=r*(1+amp*Math.sin(a*5+t*3)+amp*0.6*Math.sin(a*3-t*2));k?c.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2):c.moveTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);}c.closePath();}
// one wall ring of the tunnel, painted once per colour: a wobbly disc with a dark lip, a lit rim and an ink line
const TUN={key:''};function tunRing(D,i,col){const key=D.seed+':'+DPR;if(TUN.key!==key){TUN.key=key;TUN.s=[];}if(TUN.s[i])return TUN.s[i];const N=[896,896,768,640][PERF.q],h=N/2,R=h*0.86,c=document.createElement('canvas');c.width=c.height=N;const b=c.getContext('2d');b.translate(h,h);
  dWob(b,0,0,R,i*1.7,0.045);b.lineJoin='round';b.lineWidth=R*0.07;b.strokeStyle='rgba(0,0,0,0.2)';b.stroke();b.fillStyle=col;b.fill();b.save();b.clip();const s=b.createRadialGradient(0,0,R*0.5,0,0,R*1.02);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,dA(D.P.s0,0.42));b.fillStyle=s;b.fillRect(-h,-h,N,N);b.restore();
  const g=b.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'rgba(255,255,255,0.6)');g.addColorStop(0.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,0.3)');b.lineWidth=R*0.018;b.strokeStyle=g;b.stroke();b.lineWidth=R*0.006;b.strokeStyle=dA(D.P.ink,0.65);b.stroke();return TUN.s[i]=c;}
function dimTunnel(c,D,t,sp,cx,cy){const P=D.P,dg=Math.hypot(W,H)*0.8,N=14,cols=[P.s0,P.s1,P.a1,P.s2,P.a2,P.gl,P.mid,P.far],ph=t*sp,fr=ph-Math.floor(ph);
  let top=N-1;for(let j=0;j<N;j++)if(dg*Math.pow((j+fr)/N,2.3)*0.92>dg*0.7){top=j;break;}
  for(let j=top;j>=0;j--){const zf=(j+fr)/N,r=dg*Math.pow(zf,2.3);if(r<2)continue;const id=j-Math.floor(ph),ci=((id%cols.length)+cols.length)%cols.length,S=tunRing(D,ci,cols[ci]),q=r/0.86;
    c.save();c.translate(cx,cy);c.rotate(id*0.4+t*0.25);c.drawImage(S,-q,-q,q*2,q*2);c.restore();}
  // light from the far end floods the deep rings
  c.save();c.globalAlpha*=0.8;{const q=dg*0.42,G1=glowSpr(dMix(P.gl,'#ffffff',0.3));c.drawImage(G1,cx-q,cy-q,q*2,q*2);}c.restore();
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.9;c.drawImage(glowSpr(P.gl),cx-dg*0.12,cy-dg*0.12,dg*0.24,dg*0.24);c.restore();c.fillStyle='#ffffff';c.beginPath();c.arc(cx,cy,4,0,TAU);c.fill();
  c.lineCap='round';for(let k=0;k<26;k++){const a=k*2.399,u=((t*1.3+k*0.37)%1),r0=dg*u*u,r1=dg*Math.min(1,(u+0.12)*(u+0.12));c.strokeStyle=dA('#ffffff',0.6*u);c.lineWidth=1+u*2.5;c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.stroke();}
  for(let j=0;j<4;j++){const v=t*0.32+j/4,u=v-Math.floor(v),n=Math.floor(v)*4+j,a=srand(n*13.1)*TAU,r=dg*0.85*Math.pow(u,2.2),s=0.4+u*5;c.save();c.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.rotate(t*(1+srand(n)*2)+n);c.scale(s,s);c.globalAlpha=Math.min(1,u*3);{const S=junkSprite(JKINDS[Math.floor(srand(n*7.7)*JKINDS.length)],0,4),q=22*S.k;c.drawImage(S.c,-q,-q,q*2,q*2);}c.restore();}
}
function dimCard(D,a,top){if(a<=0)return;const P=D.P,k=Math.min(1,W/520),cw=Math.min(W*0.86,470),ch=(wide=>(wide?116:128)*k)(cw>400),x=(top===2&&W>900?24+cw/2:W/2)-cw/2,cx=x+cw/2,y=top===2&&W>900?H-ch-96:top===true?Math.max(80,H*0.14):H-ch-Math.max(24,H*0.04)-(x<395?74:0);ctx.save();ctx.globalAlpha=a;
  ctx.fillStyle='rgba(6,2,16,0.35)';rr(ctx,x-2,y+9,cw+4,ch,18);ctx.fill();rr(ctx,x,y+5,cw,ch,18);ctx.fillStyle=P.ink;ctx.fill();rr(ctx,x,y,cw,ch,18);{const g=ctx.createLinearGradient(0,y,0,y+ch);g.addColorStop(0,dMix(dMix(P.s0,'#2c2157',0.5),P.gl,0.22));g.addColorStop(0.45,dMix(P.s0,'#1b1439',0.5));g.addColorStop(1,dMix(P.s0,'#0c0818',0.6));ctx.fillStyle=g;}ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=P.ink;ctx.stroke();ctx.lineWidth=2.6;ctx.strokeStyle=P.gl;ctx.stroke();ctx.lineWidth=1.4;ctx.strokeStyle='rgba(255,255,255,0.18)';rr(ctx,x+3.5,y+3.5,cw-7,ch-7,15);ctx.stroke();
  ctx.textAlign='center';tDraw(ctx,D.name,cx,y+44*k,P.gl,6,Math.round(34*k));
  if(!D.st)tDraw(ctx,tr('th')[Math.max(0,THEMES.findIndex(q=>q.key===D.key))],cx,y+70*k,'#fdf8e6',4,Math.round(17*k));
  ctx.font=`700 ${Math.round(13*k)}px ${FONT_W}`;ctx.fillStyle=dMix(P.gl,'#ffffff',0.5);const fs=dimFacts(D).map(([l,v])=>l+': '+v);
  if(ctx.measureText(fs.join('   ·   ')).width<cw-30)ctx.fillText(fs.join('   ·   '),cx,y+96*k);else{ctx.fillText(fs.slice(0,2).join('   ·   '),cx,y+94*k);ctx.fillText(fs[2],cx,y+112*k);}
  ctx.textAlign='left';ctx.restore();}
// a room: a hole opens in the middle, the tunnel rushes, the far end opens onto the new room
function dimPortalTrans(t,k){const D=dimNow(),gate=!!bgTrans.gate,dg=Math.hypot(W,H)*0.62+20,cx=W/2,cy=H*0.46,tt=bgTrans.t;
  const rin=gate?dg*1.3:dg*1.3*smooth(k/0.3),rout=k<0.6?0:dg*1.3*smooth((k-0.6)/0.32);if(rin<=rout+1||rin<1)return;
  ctx.save();const p=new Path2D();for(const [r,dir] of [[rin,1],[rout,-1]]){if(r<1)continue;for(let q=0;q<=28;q++){const a=dir*q/28*TAU,rr2=r*(1+0.04*Math.sin(a*5+tt*6));q?p.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2):p.moveTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);}p.closePath();}
  if(rin<dg*1.25||rout>=1)ctx.clip(p,'evenodd');dimTunnel(ctx,D,tt,1.6,cx+Math.sin(tt*1.4)*W*0.02,cy+Math.cos(tt*1.1)*H*0.02);ctx.restore();
  ctx.save();ctx.lineJoin='round';for(const r of [rin,rout]){if(r<1||r>dg*1.25)continue;dWob(ctx,cx,cy,r,tt*2,0.04);ctx.lineWidth=10;ctx.strokeStyle=dA(D.P.gl,0.5);ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle=D.P.ink;ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle=dMix(D.P.gl,'#ffffff',0.5);ctx.stroke();}ctx.restore();
  if(gate)dimCard(D,Math.min(1,(k-0.08)/0.08,(0.58-k)/0.08));}
// a floor: the trip to the next planet. each jump picks one of thirteen scenes (five of them in inis.js), all of them in a shuffled order before any repeats:
// a tumble through the wormhole, a flight across space from the old planet to the new one, a hyperspace leap,
// or a rift that tears the old planet apart. the card naming the new dimension shows in all of them
const HOP_STYLES=['tunnel','orbit','hyper','rift','swirl','shatter','entry','beam','comet','book','tv','whale','lift'];let HOP_LAST=-1;
function hopWizard(c,t,x,y,rot,sc){const {px,py}=playerPos();{const d=hvWiz(c,x,y,sc);if(d){x+=d[0]*sc*5;y+=d[1]*sc*5;rot+=d[2];}}c.save();c.globalCompositeOperation='lighter';const ga=c.globalAlpha;c.globalAlpha=ga*0.4;const gr=110*sc;c.drawImage(glowSpr('#fff0c8'),x-gr,y-gr*1.25,gr*2,gr*2);c.globalAlpha=ga;c.restore();c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.translate(-px,-py);DW.air=1;try{drawPlayer(t,null);}finally{DW.air=0;}c.restore();}
// deep space: a palette-tinted void, soft nebulae and three layers of stars drifting by (vx, vy: camera speed in px/s)
function hopSpace(c,D,tt,vx,vy){const P=D.P;{const g=c.createRadialGradient(W*0.5,H*0.45,0,W*0.5,H*0.45,Math.hypot(W,H)*0.7);g.addColorStop(0,dMix(P.s1,P.s0,0.35));g.addColorStop(1,dMix(P.s0,'#000000',0.35));c.fillStyle=g;c.fillRect(0,0,W,H);}
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const col=[P.a1,P.a2,P.gl,P.s2][i%4],sz=Math.max(W,H)*(0.35+0.3*srand(i*5+D.seed%97)),x=((srand(i*3+1)*1.4-0.2)*W-tt*vx*0.15)%(W*1.4),y=(srand(i*7+2)*H-tt*vy*0.15);c.globalAlpha=0.16;c.drawImage(glowSpr(col),(x<-W*0.2?x+W*1.4:x)-sz/2,y-sz/2,sz,sz);}c.restore();
  for(let i=0;i<150;i++){const d=0.25+0.75*srand(i*1.7),x=((srand(i*2.3)*W-tt*vx*d)%W+W)%W,y=((srand(i*3.1)*H-tt*vy*d)%H+H)%H,r=0.5+d*1.6,tw=0.55+0.45*Math.sin(tt*(2+srand(i)*4)+i);c.fillStyle=i%9===0?dMix(P.gl,'#ffffff',0.5):'#ffffff';c.globalAlpha=tw*(0.35+0.65*d);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    if(d>0.9&&i%3===0){c.globalAlpha=tw*0.5;c.strokeStyle='#ffffff';c.lineWidth=0.8;c.beginPath();c.moveTo(x-r*3,y);c.lineTo(x+r*3,y);c.moveTo(x,y-r*3);c.lineTo(x,y+r*3);c.stroke();}}c.globalAlpha=1;}
// a planet seen from space, painted from a room's own colours: sky, middle and ground read off a tiny copy of the picture
function hopPal(img){return img._pal||bgCanvas._pal;}
function hopPlanet(c,D,pal,x,y,R,spin,seed){if(R<2)return;const P=D.P,Rn=dRng(seed>>>0),ringed=Rn()<0.55,tilt=dR(Rn,-0.35,0.35),glo=dMix(pal.sky,'#ffffff',0.35);
  c.save();c.globalCompositeOperation='lighter';const ag=c.createRadialGradient(x,y,R*0.95,x,y,R*1.25);ag.addColorStop(0,dA(glo,0.5));ag.addColorStop(1,dA(glo,0));c.fillStyle=ag;c.beginPath();c.arc(x,y,R*1.25,0,TAU);c.fill();c.restore();
  const ringPath=(half)=>{c.save();c.translate(x,y);c.rotate(tilt);c.beginPath();c.ellipse(0,0,R*1.75,R*0.38,0,half?0:Math.PI,half?Math.PI:TAU);c.restore();};
  const ringDraw=half=>{if(!ringed)return;c.save();c.lineCap='round';ringPath(half);c.lineWidth=R*0.2;c.strokeStyle=P.ink;c.stroke();ringPath(half);c.lineWidth=R*0.15;c.strokeStyle=dMix(pal.mid,'#ffffff',0.3);c.stroke();ringPath(half);c.lineWidth=R*0.04;c.strokeStyle=dA(pal.sky,0.8);c.stroke();c.restore();};
  ringDraw(false);
  c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();
  {const g=c.createLinearGradient(x,y-R,x,y+R);g.addColorStop(0,dMix(pal.gr,pal.sky,0.25));g.addColorStop(0.5,pal.gr);g.addColorStop(1,pal.deep);c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2);}
  // bands of weather/land wrapping round it
  for(let i=0;i<6;i++){const by=y+(dR(Rn,-0.85,0.85))*R,bh=R*dR(Rn,0.05,0.16),col=i%2?pal.mid:dMix(pal.deep,pal.mid,0.4);c.fillStyle=dA(col,0.45);c.beginPath();
    for(let q=0;q<=24;q++){const u=q/24,xx=x-R+u*R*2,yy=by+Math.sin(u*9+i*2+spin*6)*bh*0.35;q?c.lineTo(xx,yy):c.moveTo(xx,yy);}for(let q=24;q>=0;q--){const u=q/24;c.lineTo(x-R+u*R*2,by+bh+Math.sin(u*7+i+spin*6)*bh*0.3);}c.closePath();c.fill();}
  // craters riding round with the spin, squeezed toward the edge
  for(let i=0;i<9;i++){const lon=Rn()*TAU+spin*TAU,lat=dR(Rn,-0.8,0.8),cr=R*dR(Rn,0.05,0.13),sx=Math.sin(lon);if(Math.cos(lon)<0.05)continue;const cx=x+sx*R*Math.sqrt(1-lat*lat),cy=y+lat*R,sq=Math.cos(lon);
    c.save();c.translate(cx,cy);c.scale(sq,1);c.fillStyle=dA(pal.deep,0.75);c.beginPath();c.arc(0,0,cr,0,TAU);c.fill();c.fillStyle=dA(dMix(pal.gr,'#ffffff',0.3),0.5);c.beginPath();c.arc(-cr*0.15,-cr*0.2,cr*0.7,Math.PI*0.9,Math.PI*1.9);c.lineWidth=cr*0.2;c.strokeStyle=c.fillStyle;c.stroke();c.restore();}
  // light from the top left, night side at the bottom right
  {const g=c.createRadialGradient(x-R*0.45,y-R*0.5,R*0.1,x-R*0.1,y-R*0.1,R*1.45);g.addColorStop(0,'rgba(255,255,255,0.22)');g.addColorStop(0.45,'rgba(255,255,255,0)');g.addColorStop(0.75,dA(dMix(P.s0,'#000000',0.4),0.35));g.addColorStop(1,dA(dMix(P.s0,'#000000',0.5),0.85));c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2);}
  // the lit limb: a soft crescent that thins to nothing at both ends
  c.globalCompositeOperation='lighter';{const g=c.createRadialGradient(x+R*0.09,y+R*0.12,R*0.9,x+R*0.09,y+R*0.12,R*1.16);g.addColorStop(0,dA(glo,0));g.addColorStop(0.45,dA(glo,0.28));g.addColorStop(1,dA(glo,0.85));c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2);}
  c.restore();
  c.lineWidth=Math.max(2,Math.min(5,R*0.025));c.strokeStyle=P.ink;c.beginPath();c.arc(x,y,R,0,TAU);c.stroke();
  ringDraw(true);}
const hopE=u=>u<0.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
// 2: from orbit. pull up off the old planet, it shrinks away below-left, the wizard drifts across in a bubble,
// the new planet comes in from the right and swells until its surface fills the screen
function hopOrbit(c,D,t,tt,u){const dg=Math.hypot(W,H),pp=hopPal(prevBg),pn=hopPal(bgCanvas),sd=D.seed>>>0;hopSpace(c,D,tt,70,6);
  {const v=eOut(clamp(u/0.5,0,1));const R=dg*0.9*(1-v)+H*0.1*v;if(u<0.55)hopPlanet(c,D,pp,W*0.5-v*W*0.62,H*0.5+R*0.92*(1-v)+v*H*0.2,R,tt*0.03,sd^0x9e37);}
  {const v=clamp((u-0.32)/0.68,0,1),e=v*v*v;if(v>0){const R=H*0.08+(dg*0.95-H*0.08)*e;hopPlanet(c,D,pn,W*(1.08-0.58*hopE(v)),H*(0.4+0.1*v)+R*0.9*e,R,-tt*0.03,sd^0x51ed);}}
  {const a=Math.min(1,(u-0.06)/0.12,(0.86-u)/0.1);if(a>0){const x=W*(0.32+0.34*u),y=H*0.4+Math.sin(tt*1.6)*H*0.025,br=64;c.save();c.globalAlpha=a;
    for(let i=1;i<9;i++){c.globalAlpha=a*(1-i/9)*0.6;c.fillStyle=i%2?D.P.gl:'#ffffff';c.beginPath();c.arc(x-i*14-br*0.6,y+Math.sin(tt*3+i)*4,2.2*(1-i/10),0,TAU);c.fill();}c.globalAlpha=a;
    hopWizard(c,t,x,y+br*0.25,Math.sin(tt*0.9)*0.25,0.62);
    const bg=c.createRadialGradient(x-br*0.3,y-br*0.35,br*0.2,x,y,br);bg.addColorStop(0,'rgba(255,255,255,0.05)');bg.addColorStop(0.85,dA(D.P.gl,0.12));bg.addColorStop(1,dA(D.P.gl,0.35));c.fillStyle=bg;c.beginPath();c.arc(x,y,br,0,TAU);c.fill();
    c.lineWidth=2.5;c.strokeStyle=dA(D.P.ink,0.8);c.stroke();c.lineWidth=1.6;c.strokeStyle=dA('#ffffff',0.75);c.beginPath();c.arc(x,y,br*0.86,Math.PI*1.1,Math.PI*1.45);c.stroke();c.beginPath();c.arc(x+br*0.45,y+br*0.5,3,0,TAU);c.fillStyle='rgba(255,255,255,0.6)';c.fill();c.restore();}}
  // in and out: the old room at the start, the new one coming up through the clouds at the end
  if(u<0.14){c.globalAlpha=1-smooth(u/0.14);c.drawImage(prevBg,0,0,W,H);c.globalAlpha=1;}
  if(u>0.84){const v=smooth((u-0.84)/0.16),z=1.12-0.12*v;c.save();c.globalAlpha=v;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);c.restore();}}
// 3: hyperspace. the old place stretches toward the middle and flashes away, then light streaks pour past the wizard
function hopHyper(c,D,t,tt,u){const P=D.P,cx=W/2,cy=H*0.46,dg=Math.hypot(W,H)*0.6;
  if(u<0.2){const v=u/0.2;c.drawImage(prevBg,0,0,W,H);c.save();c.globalCompositeOperation='lighter';for(let i=1;i<=5;i++){const z=1+v*v*0.5*i;c.globalAlpha=0.16*v;c.drawImage(prevBg,cx-W*z/2,cy-H*z*0.46*2/2,W*z,H*z);}c.restore();
    c.fillStyle=dA(P.gl,0.25*v);c.fillRect(0,0,W,H);}
  else{const v=(u-0.2)/0.8,spd=1+v*2.2;{const g=c.createRadialGradient(cx,cy,0,cx,cy,dg);g.addColorStop(0,dMix(P.s1,'#ffffff',0.15));g.addColorStop(0.35,P.s1);g.addColorStop(1,dMix(P.s0,'#000000',0.3));c.fillStyle=g;c.fillRect(0,0,W,H);}
    // faint rings rushing outward give the speed a beat
    for(let j=0;j<5;j++){const z=((tt*0.9*spd+j/5)%1),r=dg*z*z*1.4;c.strokeStyle=dA(j%2?P.a1:P.a2,0.18*(1-z));c.lineWidth=2+z*10;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();}
    c.lineCap='round';for(let i=0;i<190;i++){const a=srand(i*1.31)*TAU,z=((srand(i*2.7)+tt*0.55*spd)%1),r0=dg*0.05+dg*1.3*z*z*z,len=dg*0.04+dg*0.5*z*z*spd*0.6,col=i%7===0?P.gl:i%11===0?P.a2:'#ffffff';
      c.strokeStyle=dA(col,Math.min(1,z*1.6)*0.85);c.lineWidth=0.6+z*3.2;c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c.lineTo(cx+Math.cos(a)*(r0+len),cy+Math.sin(a)*(r0+len));c.stroke();}
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.9;const gs=dg*(0.35+0.1*Math.sin(tt*7));c.drawImage(glowSpr(P.gl),cx-gs/2,cy-gs/2,gs,gs);c.restore();
    hopWizard(c,t,cx+Math.sin(tt*23)*1.5*spd,H*0.62+Math.cos(tt*19)*1.5*spd,Math.sin(tt*1.2)*0.06,0.75);
    // white-out as the jump finishes
    if(v>0.78){const w=v<0.9?(v-0.78)/0.12:1-(v-0.9)/0.1;if(v>0.88){const q=smooth((v-0.88)/0.12),z=1.25-0.25*q;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);}c.fillStyle=dA(dMix(P.gl,'#ffffff',0.7),Math.max(0,w)*0.8);c.fillRect(0,0,W,H);}}
  if(u>=0.18&&u<0.26){c.fillStyle=dA(dMix(P.gl,'#ffffff',0.6),0.75*(1-Math.abs(u-0.2)/0.06));c.fillRect(0,0,W,H);}}
// 4: a rift. a jagged crack runs across the old planet, the two halves drift apart and away, and behind them is the
// between-place: nebula, tumbling junk, the wizard falling, rings closing to a point at the end
function hopRift(c,D,t,tt,u){const P=D.P,R=dRng((D.seed^0x5f3759df)>>>0),dg=Math.hypot(W,H);
  const a0=dR(R,-0.5,0.5),nx=-Math.sin(a0),ny=Math.cos(a0),pts=[];for(let i=0;i<=14;i++){const s=(i/14-0.5)*dg*1.2;pts.push([W/2+Math.cos(a0)*s+nx*dR(R,-1,1)*H*0.05,H*0.46+Math.sin(a0)*s+ny*dR(R,-1,1)*H*0.05]);}
  const grow=clamp(u/0.14,0,1),open=hopE(clamp((u-0.14)/0.5,0,1)),gap=open*dg*0.7,shake=u<0.2?(1-u/0.2)*6:0;
  // the between-place
  hopSpace(c,D,tt,0,-120);
  {const cx=W/2,cy=H*0.46,cl=clamp((u-0.62)/0.38,0,1);for(let j=0;j<6;j++){const z=(1-((tt*0.35+j/6)%1))*(1-cl*0.85),r=dg*0.75*z*z;c.strokeStyle=dA(j%2?P.a1:P.gl,0.6*z);c.lineWidth=2+z*12;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();c.lineWidth=1.5;c.strokeStyle=dA(P.ink,0.4*z);c.stroke();}}
  {c.save();c.globalCompositeOperation='lighter';const gs=dg*(0.55+0.05*Math.sin(tt*3));c.globalAlpha=0.55;c.drawImage(glowSpr(P.gl),W/2-gs/2,H*0.46-gs/2,gs,gs);c.globalAlpha=0.35;const g2=dg*1.1;c.drawImage(glowSpr(P.a1),W/2-g2/2,H*0.46-g2/2,g2,g2);c.restore();}
  for(let j=0;j<7;j++){const v=((tt*0.22+j/7)%1),n=j+Math.floor(tt*0.22+j/7)*7,x=W*(0.1+0.8*srand(n*3.3)),y=H*1.1-v*H*1.3,sc=0.5+srand(n)*0.9;c.save();c.translate(x,y);c.rotate(tt*(0.6+srand(n*1.7))*(n%2?1:-1));c.scale(sc,sc);c.globalAlpha=Math.min(1,v*4,(1-v)*4);const S=junkSprite(JKINDS[Math.floor(srand(n*7.7)*JKINDS.length)],0,4),q=22*S.k;c.drawImage(S.c,-q,-q,q*2,q*2);c.restore();}
  hopWizard(c,t,W/2+Math.sin(tt*1.1)*W*0.12,H*0.5+Math.sin(tt*1.7)*H*0.05,tt*1.4,0.8);
  // the two halves of the old planet, pushed apart along the crack's normal and turning away
  if(gap<dg){for(const sd of [-1,1]){c.save();const ox=nx*sd*gap*0.5+(shake?(Math.random()-0.5)*shake:0),oy=ny*sd*gap*0.5;c.translate(W/2+ox,H*0.46+oy);c.rotate(sd*open*0.25);c.scale(1-open*0.15,1-open*0.15);c.translate(-W/2,-H*0.46);
      const p=new Path2D();p.moveTo(...pts[0]);for(const q of pts)p.lineTo(...q);const fx=nx*sd*dg,fy=ny*sd*dg;p.lineTo(pts[14][0]+fx,pts[14][1]+fy);p.lineTo(pts[0][0]+fx,pts[0][1]+fy);p.closePath();
      c.save();c.clip(p);c.drawImage(prevBg,0,0,W,H);c.fillStyle='rgba(0,0,0,'+(0.35*open)+')';c.fillRect(-W,-H,W*3,H*3);c.restore();
      c.lineJoin='round';const edge=()=>{c.beginPath();c.moveTo(...pts[0]);for(const q of pts)c.lineTo(...q);};edge();c.lineWidth=12;c.strokeStyle=dA(P.gl,0.45);c.stroke();edge();c.lineWidth=4;c.strokeStyle=P.ink;c.stroke();edge();c.lineWidth=1.6;c.strokeStyle=dMix(P.gl,'#ffffff',0.6);c.stroke();c.restore();}}
  // the crack spreading across the screen before it opens
  if(grow<1||u<0.16){const n=Math.max(1,Math.round(grow*14));c.save();c.lineJoin='round';c.lineCap='round';const ln=()=>{c.beginPath();const m=7;c.moveTo(...pts[m]);for(let i=1;i<=n/2;i++){c.lineTo(...pts[Math.min(14,m+i)]);}c.moveTo(...pts[m]);for(let i=1;i<=n/2;i++)c.lineTo(...pts[Math.max(0,m-i)]);};
    ln();c.lineWidth=10;c.strokeStyle=dA(P.gl,0.5);c.stroke();ln();c.lineWidth=3;c.strokeStyle='#ffffff';c.stroke();c.restore();}
  if(u>0.7){const v=hopE((u-0.7)/0.3),cx=W/2,cy=H*0.46,r=dg*0.62*v;if(r>1){c.save();dWob(c,cx,cy,r,tt*2,0.035);c.clip();const z=1.2-0.2*v;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);c.restore();
    c.save();c.lineJoin='round';dWob(c,cx,cy,r,tt*2,0.035);c.lineWidth=14;c.strokeStyle=dA(P.gl,0.5);c.stroke();c.lineWidth=5;c.strokeStyle=P.ink;c.stroke();c.lineWidth=2;c.strokeStyle=dMix(P.gl,'#ffffff',0.6);c.stroke();c.restore();}}}
// 5: a whirlpool. the old room twists round its middle, ring by ring, and drains into a point; a spiral of light turns
// in the dark; the new room unwinds out of the same point
// the room mirrored past its own edges, baked once per trip, so the turning disc is full right to its rim
function hopWide(img,cx,cy){const k=img===prevBg?'wp':'wn';if(bgTrans[k])return bgTrans[k];const R=Math.ceil(Math.hypot(W,H)*0.62/1.25)+8,b=document.createElement('canvas');b.width=b.height=R*2;const x=b.getContext('2d');
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x0=R-cx+i*W,y0=R-cy+j*H;if(x0>R*2||y0>R*2||x0+W<0||y0+H<0)continue;x.save();x.translate(x0+W/2,y0+H/2);x.scale(i%2?-1:1,j%2?-1:1);x.drawImage(img,-W/2-0.5,-H/2-0.5,W+1,H+1);x.restore();}return bgTrans[k]=b;}
function hopTwist(c,img,cx,cy,tw,sc,al){const dg=Math.hypot(W,H)*0.62,r=dg*Math.max(0.001,sc);if(r<1)return;const P=dimNow().P;
  // the room as a disc, turning as it shrinks; three fainter copies trail behind the turn so it reads as fast spin, not steps
  c.save();c.beginPath();c.arc(cx,cy,r,0,TAU);c.clip();
  for(const [lag,a] of [[0.36,0.22],[0.24,0.3],[0.12,0.45],[0,1]]){c.save();c.globalAlpha=al*a;c.translate(cx,cy);c.rotate(tw*(1-lag*Math.min(1,Math.abs(tw)/4)));const z=Math.max(0.02,sc*1.25);c.scale(z,z);{const w=hopWide(img,cx,cy);c.drawImage(w,-w.width/2,-w.height/2);}c.restore();}
  const vg=c.createRadialGradient(cx,cy,r*0.2,cx,cy,r);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,'+(0.55*(1-sc))+')');c.fillStyle=vg;c.fillRect(cx-r,cy-r,r*2,r*2);c.restore();
  if(sc<0.97){c.save();c.lineWidth=Math.max(2,10*(1-sc));c.strokeStyle=dA(P.gl,0.6*al);c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();c.lineWidth=2;c.strokeStyle=dA('#ffffff',0.8*al);c.stroke();
    c.globalCompositeOperation='lighter';c.lineCap='round';for(let i=0;i<6;i++){const a0=tw+i*TAU/6;c.strokeStyle=dA(P.gl,0.5*al);c.lineWidth=3;c.beginPath();c.arc(cx,cy,r*1.08,a0,a0+0.6);c.stroke();}c.restore();}}
function hopSwirl(c,D,t,tt,u){const P=D.P,cx=W/2,cy=H*0.46,dg=Math.hypot(W,H)*0.62;hopSpace(c,D,tt,0,0);
  // the middle of the trip: a tilted disc of light drains into a dark eye, streaks run faster the nearer they get, junk rides along
  {const a=Math.min(1,Math.max(0,(u-0.25)/0.12),Math.max(0,(0.8-u)/0.12));if(a>0){const r0=dg*0.075,orb=(f,i)=>srand(i*5.1)*TAU+tt*0.5+2.6/(0.22+f),rad=f=>r0*1.15+dg*1.05*Math.pow(f,1.5);
    c.save();c.translate(cx,cy);c.rotate(-0.2);c.scale(1,0.6);c.lineCap='round';
    c.globalCompositeOperation='lighter';c.globalAlpha=a*0.8;for(const [q,cl] of [[1.5,P.a1],[0.95,P.gl]]){const gs=dg*q;c.drawImage(glowSpr(cl),-gs/2,-gs/2,gs,gs);}
    for(let i=0;i<150;i++){const f=1-((srand(i*1.7)+tt*(0.16+0.14*srand(i*3.3)))%1),r=rad(f),an=orb(f,i),len=0.22+0.5*(1-f)+0.2*srand(i),col=i%6===0?'#ffffff':i%3===0?P.a1:i%3===1?P.gl:P.a2,al=a*Math.min(1,(1-f)*5,f*9);
      for(const [w,k] of [[3.2,0.16],[1,0.85]]){c.globalAlpha=al*k;c.strokeStyle=col;c.lineWidth=(1+f*4.6)*w;c.beginPath();c.arc(0,0,r,an-len,an);c.stroke();}}
    c.globalCompositeOperation='source-over';c.globalAlpha=a;{const g=c.createRadialGradient(0,0,0,0,0,r0*1.12);g.addColorStop(0,dMix(P.s0,'#000000',0.75));g.addColorStop(0.8,dMix(P.s0,'#000000',0.6));g.addColorStop(1,dA(P.s0,0));c.fillStyle=g;c.beginPath();c.arc(0,0,r0*1.12,0,TAU);c.fill();}
    for(const [q,w,cl] of [[1.1,7,dA(P.gl,0.4)],[1.1,2.6,'#ffffff'],[0.78,1.6,dA(P.a1,0.8)],[0.48,1.2,dA(P.gl,0.6)]]){c.lineWidth=w;c.strokeStyle=cl;c.beginPath();c.arc(0,0,r0*q,0,TAU);c.stroke();}c.restore();
    for(let j=0;j<7;j++){const f=1-((srand(j*4.4)+tt*0.2)%1),r=rad(f),an=orb(f,j+300),x=Math.cos(an)*r,y=Math.sin(an)*r*0.6,S=junkSprite(JKINDS[Math.floor(srand(j*7.7+D.seed%97)*JKINDS.length)],0,4),q=22*S.k*(0.25+0.95*f);c.save();c.globalAlpha=a*Math.min(1,(1-f)*5,f*8);c.translate(cx+x*0.98+y*0.2,cy+y*0.98-x*0.2);c.rotate(tt*(1+j*0.3));c.drawImage(S.c,-q,-q,q*2,q*2);c.restore();}
    hopWizard(c,t,cx+Math.cos(tt*3)*dg*0.18*(1-a*0.3),cy+Math.sin(tt*3)*dg*0.12,tt*3+Math.PI/2,0.7*(0.6+0.4*a));}}
  if(u<0.42){const v=hopE(u/0.42);hopTwist(c,prevBg,cx,cy,v*v*7,1-v*0.98,1);}
  if(u>0.6){const v=hopE((u-0.6)/0.4);hopTwist(c,bgCanvas,cx,cy,-(1-v)*(1-v)*7,0.02+v*0.98,1);}
  if(u>0.97){c.drawImage(bgCanvas,0,0,W,H);}}
// 6: shattered glass. the old room cracks into shards that fly past the camera, the wizard falls through the black
// behind, then the new room's shards fly in from all round and click back together
function hopShards(D){const key='sh'+W+'x'+H;if(bgTrans[key])return bgTrans[key];const R=dRng((D.seed^0xa5a5)>>>0),nx=7,ny=5,pt=[];
  for(let y=0;y<=ny;y++){pt.push([]);for(let x=0;x<=nx;x++){const ex=x===0||x===nx,ey=y===0||y===ny;pt[y].push([W*x/nx+(ex?0:dR(R,-0.32,0.32)*W/nx),H*y/ny+(ey?0:dR(R,-0.32,0.32)*H/ny)]);}}
  const L=[];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=pt[y][x],b=pt[y][x+1],c2=pt[y+1][x+1],d=pt[y+1][x],flip=R()<0.5;
    for(const tri of flip?[[a,b,c2],[a,c2,d]]:[[a,b,d],[b,c2,d]]){const cx=(tri[0][0]+tri[1][0]+tri[2][0])/3,cy=(tri[0][1]+tri[1][1]+tri[2][1])/3;L.push({tri,cx,cy,dl:Math.hypot(cx-W/2,cy-H*0.46)/Math.hypot(W,H)+R()*0.12,rz:dR(R,-3,3),rx:dR(R,-1,1)});}}
  return bgTrans[key]=L;}
function hopShardDraw(c,img,S,v,dir){// v 0 = in place, 1 = flown out past the camera
  const P=dimNow().P;for(const s of S){const q=clamp(v*1.6-s.dl*0.9,0,1);if(dir<0&&q>=1)continue;if(dir>0&&q>=1)continue;const e=q*q,dx=(s.cx-W/2)*e*2.2,dy=(s.cy-H*0.46)*e*2.2,sc=1+e*1.6;
    c.save();c.translate(s.cx+dx,s.cy+dy);c.rotate(s.rz*e);c.scale(sc*(1-Math.abs(s.rx)*e*0.6),sc);c.translate(-s.cx,-s.cy);c.globalAlpha=1-e*0.4;
    const p=new Path2D();p.moveTo(...s.tri[0]);p.lineTo(...s.tri[1]);p.lineTo(...s.tri[2]);p.closePath();c.save();c.clip(p);c.drawImage(img,0,0,W,H);
    c.fillStyle='rgba(255,255,255,'+(0.08+0.25*e)+')';c.fillRect(0,0,W,H);c.restore();
    if(q>0){c.lineJoin='round';c.lineWidth=2.5;c.strokeStyle=P.ink;c.stroke(p);c.lineWidth=1;c.strokeStyle='rgba(255,255,255,0.8)';c.stroke(p);}c.restore();}}
function hopShatter(c,D,t,tt,u){const P=D.P,S=hopShards(D);hopSpace(c,D,tt,0,-60);
  hopWizard(c,t,W/2+Math.sin(tt*1.3)*W*0.08,H*0.48+Math.sin(tt*1.7)*H*0.05,tt*1.5,0.85);
  if(u<0.1){c.drawImage(prevBg,0,0,W,H);const v=u/0.1;c.save();c.lineCap='round';c.lineJoin='round';const n=Math.floor(S.length*v);
    for(let i=0;i<n;i++){const s=S[i];c.beginPath();c.moveTo(...s.tri[0]);c.lineTo(...s.tri[1]);c.lineTo(...s.tri[2]);c.closePath();c.lineWidth=2.2;c.strokeStyle=dA(P.ink,0.8);c.stroke();c.lineWidth=0.9;c.strokeStyle='rgba(255,255,255,0.9)';c.stroke();}c.restore();
    if(v>0.85){c.fillStyle='rgba(255,255,255,'+((v-0.85)/0.15*0.6)+')';c.fillRect(0,0,W,H);}}
  else if(u<0.56)hopShardDraw(c,prevBg,S,(u-0.1)/0.46*0.82,1);
  if(u>0.44){const v=1-clamp((u-0.44)/0.52,0,1);hopShardDraw(c,bgCanvas,S,v*0.78,-1);}
  if(u>0.96){c.drawImage(bgCanvas,0,0,W,H);const w=1-(u-0.96)/0.04;c.fillStyle='rgba(255,255,255,'+(w*0.5)+')';c.fillRect(0,0,W,H);}}
// 7: atmospheric entry. down through the new planet's sky in a ball of fire, layers of cloud tearing past,
// then out under the clouds and the room below comes up to meet the wizard
function hopCloud(c,x,y,s,col,ink,sh,lit){c.save();c.translate(x,y);c.scale(s,s);const p=new Path2D();p.moveTo(-60,10);p.bezierCurveTo(-70,-8,-48,-22,-32,-14);p.bezierCurveTo(-26,-34,4,-38,12,-20);p.bezierCurveTo(24,-34,52,-26,50,-8);p.bezierCurveTo(70,-6,72,13,55,13);p.bezierCurveTo(46,19,36,14,26,14);p.bezierCurveTo(12,20,-6,16,-16,13);p.bezierCurveTo(-30,18,-44,16,-48,12);p.quadraticCurveTo(-56,14,-60,10);p.closePath();
  {const g=c.createLinearGradient(0,-36,0,16);g.addColorStop(0,dMix(col,'#ffffff',0.65));g.addColorStop(0.5,col);g.addColorStop(1,dMix(col,ink.startsWith('#')?ink:'#4a3a6a',0.3));c.fillStyle=g;}c.fill(p);c.save();c.clip(p);
  // every lobe is lit from above and shades into the next
  for(const [x0,y0,r] of [[-46,2,22],[34,2,26],[-14,-8,28],[14,-6,26],[-30,8,20],[52,8,16]]){const g=c.createRadialGradient(x0-r*0.3,y0-r*0.55,r*0.1,x0,y0,r*1.1);g.addColorStop(0,'rgba(255,255,255,0.5)');g.addColorStop(0.55,'rgba(255,255,255,0.08)');g.addColorStop(0.85,'rgba(60,30,90,0.09)');g.addColorStop(1,'rgba(60,30,90,0)');c.fillStyle=g;c.beginPath();c.arc(x0,y0,r*1.1,0,TAU);c.fill();}
  {const g=c.createLinearGradient(0,-2,0,16);g.addColorStop(0,'rgba(60,30,90,0)');g.addColorStop(1,sh);c.fillStyle=g;c.fillRect(-80,-4,160,24);}if(lit){c.globalCompositeOperation='lighter';const g=c.createLinearGradient(0,-20,0,16);g.addColorStop(0,'rgba(255,150,70,0)');g.addColorStop(1,'rgba(255,150,70,'+lit+')');c.fillStyle=g;c.fillRect(-80,-40,160,60);c.globalCompositeOperation='source-over';}c.restore();
  c.lineWidth=3/s*1.2;c.strokeStyle=ink;c.lineJoin='round';c.stroke(p);c.restore();}
function hopEntry(c,D,t,tt,u){const P=D.P,pn=hopPal(bgCanvas),sky0=dMix(pn.sky,'#000000',0.35),sky1=pn.sky;
  // out of the old room upward: it drops away quickly
  {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,dMix(sky0,sky1,u));g.addColorStop(1,dMix(sky1,pn.mid,0.35*u));c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(u<0.3)for(let i=0;i<60;i++){const x=srand(i*1.3)*W,y=srand(i*2.9)*H;c.fillStyle='rgba(255,255,255,'+(0.6*(1-u/0.3))+')';c.fillRect(x,y,1.5,1.5);}
  const sp=u<0.85?1:1-(u-0.85)/0.15*0.7;
  // cloud layers rushing upward, far ones small and pale, near ones big
  const cfar=dMix(pn.sky,'#ffffff',0.55),cnear=dMix(pn.mid,'#ffffff',0.5);
  for(let L=0;L<3;L++){const d=0.4+L*0.4,n=5,ink=dA(P.ink,0.4+0.25*L),col=dMix(cfar,cnear,L/2),sh=dA(dMix(pn.deep,P.s0,0.4),0.35);
    for(let i=0;i<n;i++){const k=i+L*7,yy=((srand(k*3.1)*H*1.6-tt*H*0.55*d*sp)%(H*1.6)+H*1.6)%(H*1.6)-H*0.3,xx=srand(k*5.7)*W*1.2-W*0.1;if(u<0.12||u>0.88)continue;const nr=1-Math.min(1,Math.abs(xx-W/2)/(W*0.6));hopCloud(c,xx,yy,(0.8+L*0.9)*Math.min(W,H)/560,col,ink,sh,(0.12+0.3*L/2)*nr);}}
  // the wizard falling in a shell of fire
  {const a=Math.min(1,u/0.1,(0.92-u)/0.08);if(a>0){const x=W/2+Math.sin(tt*1.1)*W*0.05,y=H*0.42+Math.sin(tt*2.3)*H*0.02;c.save();c.globalAlpha=a;
    // the shell of fire: tongues torn upward off a hot bow under the hat, drawn as nested flames, embers whipping past
    const bow=y+128,fl=(w,L,ph,am)=>{const N=9,p=new Path2D(),lf=[],rt=[];for(let q=0;q<=N;q++){const v=q/N,yy=bow-L*v,ww=w*Math.pow(Math.sin(Math.PI*Math.min(1,0.16+0.84*(1-v))*0.5),0.9)*(v<0.18?Math.sqrt(v/0.18):1),k=Math.sin(tt*17+ph+q*1.3)*am*v,j=(q%2?1:-1)*w*0.1*Math.min(1,v*2.4)*(1-v*0.5);lf.push([x-ww+k-j,yy]);rt.push([x+ww+k+j,yy]);}
      p.moveTo(x,bow+4);const all=[...lf,[x+Math.sin(tt*17+ph+12)*am*1.5,bow-L*1.14],...rt.reverse()];for(let q=0;q<all.length;q++){const n=all[Math.min(all.length-1,q+1)];p.quadraticCurveTo(all[q][0],all[q][1],(all[q][0]+n[0])/2,(all[q][1]+n[1])/2);}p.closePath();return p;};
    c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSpr('#ff7a2a'),x-230,bow-330,460,460);c.restore();
    for(const [w,L,ph,am,c0,c1,al] of [[86,430,0,20,'#ff5a2a','#b01848',0.6],[68,320,2,15,'#ff9a30','#ff4a2a',0.8],[52,220,4,10,'#ffe07a','#ff9a30',0.85]]){const g=c.createLinearGradient(0,bow,0,bow-L*1.1);g.addColorStop(0,dA(c0,al));g.addColorStop(0.55,dA(c1,al*0.75));g.addColorStop(1,dA(c1,0));c.fillStyle=g;c.fill(fl(w,L,ph,am));}
    c.lineCap='round';for(let q=0;q<22;q++){const v=((tt*1.7+srand(q*2.2))%1),sd=q%2?1:-1,ox=sd*(50+srand(q*4.1)*70)*(1+v*0.5),yy=bow+10-v*430;c.strokeStyle=dA(q%3?'#ffd27a':'#ffffff',0.8*(1-v)*Math.min(1,v*6));c.lineWidth=1+2*srand(q)*(1-v);c.beginPath();c.moveTo(x+ox,yy);c.lineTo(x+ox*1.04,yy-18-34*srand(q*3));c.stroke();}
    hopWizard(c,t,x,y+30,Math.PI+Math.sin(tt*3)*0.15,0.85);
    // the bow wave in front of him: white hot at the middle, thinning up both sides
    c.save();c.globalCompositeOperation='lighter';for(const [r,w,cl,al] of [[70,16,'#ff8a30',0.35],[66,8,'#ffd070',0.6],[63,3,'#ffffff',0.95]]){for(let q=0;q<9;q++){const f=q/8,sp2=0.25+1.05*(1-f);c.globalAlpha=a*al/5;c.strokeStyle=cl;c.lineWidth=w*(0.4+0.6*f);c.beginPath();c.ellipse(x,bow-r*0.78+Math.sin(tt*31)*1.5,r,r*0.92,0,Math.PI/2-sp2,Math.PI/2+sp2);c.stroke();}}c.restore();c.restore();}}
  // under the cloud deck: the room rises to fill the screen
  if(u<0.12){const v=smooth(u/0.12),z=1+v*0.5;c.save();c.globalAlpha=1-v;c.drawImage(prevBg,W*(1-z)/2,H*(1-z)/2-v*H*0.4,W*z,H*z);c.restore();}
  if(u>0.82){const v=smooth((u-0.82)/0.18),z=1.6-0.6*v;c.save();c.globalAlpha=v;c.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)*0.85,W*z,H*z);c.restore();}}
// 8: a lift by saucer. a saucer slides over the old room and beams the wizard up, the camera tracks it across to
// the new room and it lowers the wizard down the beam
// first the light, then the hatch, then the seat next to the pilot: he is swallowed whole and turns up behind the glass
function hopBeam(c,D,t,tt,u){const P=D.P,{px,py}=playerPos(),B=bgTrans,k=ufoK(),at=(q,v,f)=>{if(u>=v&&!B[q]){B[q]=1;f();}},sm=(a,b)=>smooth(clamp((u-a)/(b-a),0,1));
  const arrive=hopE(clamp(u/0.17,0,1)),pull=clamp((u-0.2)/0.17,0,1),gul=clamp((u-0.36)/0.12,0,1),pop=clamp((u-0.41)/0.11,0,1),pan=hopE(clamp((u-0.44)/0.5,0,1))*3,z=sm(0.42,0.56)*(1-sm(0.82,0.97));
  at('s1',0.2,()=>{if(AU.A)TRIP.F.slide(AU.out('sfx',{v:0.5}),AU.now(),260,1300,0.42,0.12);});at('s2',0.36,()=>SFX.gulp());at('s3',0.42,()=>SFX.boing(0.16));
  if(pan>0.02&&pan<2.98)hopSpace(c,D,tt,900,0);if(pan<1)c.drawImage(prevBg,-W*pan,0,W,H);if(pan>2)c.drawImage(bgCanvas,W*(3-pan),0,W,H);
  if(pan>0.6&&pan<2.4){const v=(pan-0.6)/1.8;hopPlanet(c,D,hopPal(bgCanvas),W*(1.25-1.5*v),H*0.68,H*0.17,tt*0.1,D.seed^0x51ed);}
  for(const x of [W*(1-pan),W*(3-pan)])if(pan>0.01&&pan<2.99&&x>-80&&x<W+80){const g=c.createLinearGradient(x-70,0,x+70,0);g.addColorStop(0,dA(P.gl,0));g.addColorStop(0.5,dA(dMix(P.gl,'#ffffff',0.5),0.85));g.addColorStop(1,dA(P.gl,0));c.fillStyle=g;c.fillRect(x-70,0,140,H);}
  const sx=W*(-0.25+0.75*arrive),sy=ufoY()+Math.sin(tt*2.2)*6,Z=1+(ufoZ()-1)*z,beam=u<0.38?clamp((u-0.16)/0.04,0,1):1-clamp((u-0.38)/0.04,0,1),tilt=-0.12*(1-arrive)+0.11*Math.sin(clamp((u-0.44)/0.5,0,1)*Math.PI)+Math.sin(tt*2.6)*0.025*z,sq=Math.sin(gul*Math.PI*2)*(1-gul)*0.2;
  if(beam>0)liftBeam(c,sx,sy+10*k,py+20,tt,P,beam);
  // up the light: spun, pulled thin, and gone through a hatch that is much too small
  if(u<0.2)hopWizard(c,t,px,py,0,1);else if(pull<1){const e=pull*pull*(1.6-0.6*pull),yy=py+(sy+8*k-py)*e,w=0.3+0.7*Math.pow(1-e,0.7);c.save();c.translate(sx,yy);c.scale(1-0.25*e,1+0.5*Math.sin(e*Math.PI));c.translate(-sx,-yy);hopWizard(c,t,sx,yy,Math.sin(pull*9)*0.5*(1-e*0.6),w);c.restore();}
  c.save();c.translate(lerp2(sx,W*0.5,z),lerp2(sy-14*k,H*0.4,z));c.scale(Z,Z);c.translate(-sx,-(sy-14*k));c.translate(sx,sy);c.rotate(tilt);c.scale(k*(1+sq),k*(1-sq));{const o={pop:u<0.41?0:pop<1?1+Math.sin(pop*Math.PI*1.5)*0.16*(1-pop)-Math.pow(1-pop,3):1,open:u>0.17&&u<0.385,look:sm(0.53,0.58)*(1-sm(0.72,0.78))};sliced(c,'ufo',(q,w)=>ufoArt(q,w,Math.max(0,tt+w-t),P,o),t);}c.restore();}
function dimHopTrans(t,a){const D=dimNow(),tt=bgTrans.t,k=Math.min(1,bgTrans.t/bgTrans.max),st=hopStyle(),u=clamp(k/CL_B,0,1);if(!bgTrans.tune)tripSong(bgTrans);ctx.save();ctx.globalAlpha=a;hvTrip(st,u);
  if(st==='orbit')hopOrbit(ctx,D,t,tt,u);
  else if(st==='hyper')hopHyper(ctx,D,t,tt,u);
  else if(st==='rift')hopRift(ctx,D,t,tt,u);
  else if(st==='swirl')hopSwirl(ctx,D,t,tt,u);
  else if(st==='shatter')hopShatter(ctx,D,t,tt,u);
  else if(st==='entry')hopEntry(ctx,D,t,tt,u);
  else if(st==='beam')hopBeam(ctx,D,t,tt,u);
  else if(st==='comet')hopComet(ctx,D,t,tt,u);
  else if(st==='book')hopBook(ctx,D,t,tt,u);
  else if(st==='tv')hopTv(ctx,D,t,tt,u);
  else if(st==='whale')hopWhale(ctx,D,t,tt,u);
  else if(st==='lift')hopLift(ctx,D,t,tt,u);
  else if(st!=='tunnel')hopMount(ctx,D,t,tt,u,st);
  else{dimTunnel(ctx,D,tt,2.3,W/2+Math.sin(tt*0.9)*W*0.03,H*0.46);const w=clamp((u-0.62)/0.24,0,1),v=hopE(clamp((u-0.72)/0.28,0,1)),r=Math.hypot(W,H)*0.6*v;if(r>1){ctx.save();dWob(ctx,W/2,H*0.46,r,tt*2,0.04);ctx.clip();const z=1.2-0.2*v;ctx.drawImage(bgCanvas,W*(1-z)/2,H*(1-z)/2,W*z,H*z);ctx.restore();if(v<0.97){ctx.save();ctx.lineJoin='round';dWob(ctx,W/2,H*0.46,r,tt*2,0.04);ctx.lineWidth=12;ctx.strokeStyle=dA(D.P.gl,0.5);ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#ffffff';ctx.stroke();ctx.restore();}}
    if(w<1)hopWizard(ctx,t,W/2+Math.sin(tt*1.3)*W*0.1*(1-w),H*(0.6-0.14*w)+Math.sin(tt*1.9)*H*0.04*(1-w),tt*1.7,0.85*(1-w*0.95));}
  hvRun(ctx,1,u);hopGrade(ctx,D,tt,k,a);ctx.restore();dimCard(D,a*Math.min(1,(k-0.12)/0.08,(0.64-k)/0.08),bgTrans.style==='lift'?true:['slot','claw','pinball','stage'].includes(bgTrans.style)?2:0);}
// the finishing light: a soft key-light bloom, a light leak drifting across, a vignette, and a bloom of light as the new room breaks through
function hopGrade(c,D,tt,k,a0){if(GS_HOP[bgTrans.style])return;const P=D.P,a=a0*clamp((CL_B-k)/0.07,0,1);c.save();c.globalCompositeOperation='lighter';const r=Math.max(W,H)*0.75;c.globalAlpha=a*0.16;c.drawImage(glowSpr(P.gl),W/2-r,H*0.42-r,r*2,r*2);
  const lx=W*(-0.4+1.8*((tt*0.16)%1));c.globalAlpha=a*0.07;c.drawImage(glowSpr(dMix(P.a1,'#ffffff',0.3)),lx-W*0.45,-H*0.35,W*0.9,H*1.3);
  const fl=LAND[bgTrans.style]&&LAND[bgTrans.style].cut?0:Math.max(0,1-Math.abs(k-CL_B)/0.06)*0.75;if(fl>0){c.globalAlpha=fl*0.55;const fr=Math.hypot(W,H)*0.8;c.drawImage(glowSpr(dMix(P.gl,'#ffffff',0.6)),W/2-fr,H*0.46-fr,fr*2,fr*2);}c.restore();
  const g=c.createRadialGradient(W/2,H*0.46,Math.min(W,H)*0.32,W/2,H*0.46,Math.hypot(W,H)*0.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.5)');c.save();c.globalAlpha=a*clamp((CL_B-k)/0.07,0,1);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();}

/* ---------- the title screen: a slow tour of random dimensions, the wizard on a cliff in front ---------- */
const DVL={};
function dimVistaDim(j){const k='v'+j;if(DW.vcache[k])return DW.vcache[k];const R=dRng((DW.vseed+Math.imul(j,977))>>>0),key=dPick(R,Object.keys(DB)),st=dPick(R,['',...STRAINS[key]]);return DW.vcache[k]=dimMake((DW.vseed^Math.imul(j+1,40503))>>>0,key,1+Math.floor(R()*8),st);}
// j's painting; with slow it is made one step per call and null comes back until it is done
const DVJ={key:''};function dimVistaLayer(j,slow){const key=j+':'+W+'x'+H;if(DVL[key])return DVL[key];if(aheadBusy()){if(slow)return null;roomAhead(1);}if(slow&&!DVJ.key&&pwBoot()){const J=DVJ.pw;if(!J||J.key!==key){const s0=DW.vseed;DVJ.pw=pwSend({key},{vista:j,vseed:s0},m=>{if(!m)return;const c=document.createElement('canvas');c.width=m.bmp.width;c.height=m.bmp.height;c.getContext('2d').drawImage(m.bmp,0,0);m.bmp.close();for(const q of Object.keys(DVL))if(!q.startsWith((j-1)+':')&&!q.startsWith((j+1)+':'))delete DVL[q];DVL[key]={c,D:dimVistaDim(j)};});return null;}if(J.res!==null)return DVL[key]||null;}
  if(DVJ.key!==key){DVJ.key=key;DVJ.q=dimVistaSteps(j,key);}
  slowStep(DVJ.q,PERF.q?24:36,!slow);return DVL[key]||null;}
function dimVistaSteps(j,key){for(const q of Object.keys(DVL))if(!q.startsWith((j-1)+':')&&!q.startsWith((j+1)+':'))delete DVL[q];
  const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*DPR));c.height=Math.max(1,Math.round(H*DPR));const b0=c.getContext('2d');b0.setTransform(DPR,0,0,DPR,0,0);const b=recCtx(b0);const D=dimVistaDim(j),P=D.P;
  const Q=dimPaintSteps(b,D,W,H,{vista:true,room:1+j%5,hz:Math.round(H*0.66)});Q.push(()=>{DC=D;
  // the cliff the wizard stands on
  const gy=H-60,cl=new Path2D();cl.moveTo(-10,H+10);cl.lineTo(-10,gy+18);cl.quadraticCurveTo(W*0.25,gy-6,W*0.5,gy+4);cl.quadraticCurveTo(W*0.75,gy+12,W+10,gy-10);cl.lineTo(W+10,H+10);cl.closePath();
  dFill(b,cl,dMix(P.near,P.s0,0.25),{d:4,lw:3});const R=dRng(D.seed+5);b.strokeStyle=dMix(P.a1,P.near,0.4);b.lineCap='round';
  for(let x=4;x<W;x+=9){const yb=x<=W/2?(1-x/(W/2))**2*(gy+18)+2*(1-x/(W/2))*(x/(W/2))*(gy-6)+(x/(W/2))**2*(gy+4):(()=>{const u=(x-W/2)/(W/2);return (1-u)**2*(gy+4)+2*(1-u)*u*(gy+12)+u*u*(gy-10);})(),h=5+R()*10;
    b.lineWidth=2;b.beginPath();b.moveTo(x,yb+3);b.quadraticCurveTo(x+2,yb-h*0.5,x+(R()-0.5)*6,yb-h);b.stroke();}
  for(const sd of [-1,1])dFlora(b,D,dPick(R,D.fl),sd<0?W*0.06:W*0.93,gy+(sd<0?14:-4),Math.max(0.9,Math.min(1.6,H/560)),R);
  DVL[key]={c,D};DVJ.key='';});return Q;}
let DVF=0;const DVWX={cave:'clear',moss:'fireflies',crypt:'clear',sunken:'clear',ice:'clear',library:'fireflies',hell:'clear',void:'fireflies'};
// the tour has its own clock: slower on a weak computer, and it waits for a picture that is not finished rather than painting it in one go
let DVK=0;function dimVista(t,dt){const PER=12,FADE=3;{const nk=DVK+Math.min(dt||0,0.1)/(PERF.q>1?PER*3:PER);if((nk%1)*PER<=PER-FADE||DVL[(Math.floor(nk)+1)+':'+W+'x'+H])DVK=nk;}const kk=DVK,ki=Math.floor(kk),fp=(kk%1)*PER,fk=fp>PER-FADE?(fp-(PER-FADE))/FADE:0;
  const shot=(j,u,al)=>{const L=dimVistaLayer(j),z=1.03+0.05*u,dx=(j%2?1:-1)*(u-0.5)*W*0.02;ctx.globalAlpha=al;ctx.drawImage(L.c,W*(1-z)/2+dx,H*(1-z)/2,W*z,H*z);ctx.globalAlpha=1;if(al===1)skyEyeLive(ctx,L.D,W,Math.round(H*0.66),t,dt,{x:W*(1-z)/2+dx,y:H*(1-z)/2,z});return L;};
  const L0=shot(ki,(fp+FADE)/(PER+FADE),1);DVF++;if(!fk&&!BYE.on&&fp>PER*0.4&&!DVL[(ki+1)+':'+W+'x'+H])dimVistaLayer(ki+1,true);if(fk)shot(ki+1,(fp-(PER-FADE))/(PER+FADE),fk);
  const D=fk>0.5?dimVistaDim(ki+1):L0.D;VISTA.t=t;VISTA.wx0=DVWX[L0.D.key]||'clear';VISTA.wx1=DVWX[dimVistaDim(ki+1).key]||'clear';VISTA.fk=fk;
  dMotes(ctx,D,t,dt);
  vistaPass(t,dt,D.P);
  drawMenuHero(t,D);roomAhead();}
// with room beside the card the wizard stands big on the cliff, in the light of a portal turning behind; on small screens he keeps his usual spot
const MHERO={w:0,n:0,l:0};
function drawMenuHero(t,D){if(W<1080||H<560){drawPlayer(t,null);return;}// he fills the room the card leaves him, staff and all
  if(MHERO.w!==W||(MHERO.n=(MHERO.n+1)%40)===0){const cd=document.querySelector('#menu .card'),q=cd&&cd.getBoundingClientRect();MHERO.w=W;MHERO.l=q&&q.width&&q.left>200?q.left:W*0.4;}
  const {px,py}=playerPos(),k=Math.min(3.6,H/290,(MHERO.l-24)/92),x=Math.min(MHERO.l*0.5-3*k,MHERO.l-49*k-10),y=H-40,P=D.P;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=0.55;const r=78*k;ctx.drawImage(glowSpr(P.gl),x-r*1.5,y-r*1.75,r*3,r*3);ctx.restore();
  const him=t=>{ctx.fillStyle='rgba(8,2,18,0.45)';ctx.beginPath();ctx.ellipse(4,2,44,7,0,0,TAU);ctx.fill();ctx.translate(-px,-py-42);drawPlayer(t,null);};ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  // six hundred curves are too many for one frame: he is painted beside the screen, one slice of him a frame, and two finished pictures melt into each other
  {const M=MHERO,z=k*DPR,pw=Math.ceil(136*z),ph=Math.ceil(184*z),n=PERF.q>1?5:PERF.q?4:3;if(M.pw!==pw||M.ph!==ph||!M.b){M.pw=pw;M.ph=ph;M.b=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;return {c,x:c.getContext('2d')};});M.i=0;M.at=0;M.per=60;}
    const paint=(B,y0,y1,tt)=>{const x2=B.x,m=ctx;x2.save();x2.beginPath();x2.rect(0,y0,pw,y1-y0);x2.clip();x2.clearRect(0,y0,pw,y1-y0);x2.setTransform(z,0,0,z,pw/2,ph-20*z);ctx=x2;try{him(tt);}catch(er){oops(er);}finally{ctx=m;x2.restore();}};
    const now=performance.now();if(!M.at){for(const B of M.b)paint(B,0,ph,t);M.at=now;}
    // the slices are cut so that each holds about as much work: his face and robe are the busy part
    if(!M.i)M.t=t;const cut=j=>Math.round(ph*(j<=0?0:j>=n?1:0.2+0.72*j/n));paint(M.b[2],cut(M.i),cut(M.i+1),M.t);if(++M.i>=n){M.i=0;M.b.push(M.b.shift());M.per=Math.min(140,now-M.at);M.at=now;}
    const u=Math.min(1,(now-M.at)/M.per),d=B=>ctx.drawImage(B.c,-pw/2/z,-(ph-20*z)/z,pw/z,ph/z);d(M.b[0]);if(u>0.02){ctx.globalAlpha=u;d(M.b[1]);ctx.globalAlpha=1;}}ctx.restore();
  for(let i=0;i<16;i++){const f=(t*0.09+srand(i*3.1))%1,a=srand(i*7.3)*TAU,xx=x+Math.cos(a+t*0.2)*r*(0.5+0.7*srand(i)),yy=y-f*r*2.2;ctx.globalAlpha=Math.sin(f*Math.PI)*0.9;pSparkle(ctx,xx,yy,(2+4*srand(i*5))*(0.7+0.3*Math.sin(t*5+i)),i%3?P.gl:'#ffffff');}ctx.globalAlpha=1;}
