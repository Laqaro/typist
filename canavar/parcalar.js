/* ================= CANAVAR STÜDYOSU 1: parçalar =================
   Shared drawing parts: colour helpers, sticker-style cel shading (three hard tones lit from the upper left,
   shadows shifted to purple, lights to warm yellow, rim light, variable ink line), eyes, mouths, teeth, horns,
   hair, hats, feet, legs, tentacles, bat wings and arms. canavar/studyo.js builds monsters out of them. */
const MS_INK='#1a0a22';
const MS_MEMO=new Map();
function msHex(h){h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,x=>x+x);const n=parseInt(h.slice(0,6),16);return isNaN(n)?[128,128,128]:[n>>16&255,n>>8&255,n&255];}
function msMix(a,b,k){const key=a+b+k;let v=MS_MEMO.get(key);if(v)return v;const A=msHex(a),B=msHex(b);
  v='#'+A.map((x,i)=>Math.round(x+(B[i]-x)*k).toString(16).padStart(2,'0')).join('');MS_MEMO.set(key,v);return v;}
const msL=(c,k=0.4)=>msMix(c,'#ffffff',k),msD=(c,k=0.4)=>msMix(c,'#14031f',k);
const msQ=(p0,p1,p2,u)=>{const v=1-u;return [v*v*p0[0]+2*v*u*p1[0]+u*u*p2[0],v*v*p0[1]+2*v*u*p1[1]+u*u*p2[1]];};
// ---- sticker-quality cel shading: three hard tones lit from the upper left (shadows lean purple, lights lean warm yellow),
//      a cool rim light on the far edge, ambient occlusion where parts meet, and an ink line that thickens on the shadow side ----
const MS_SHADOW='#3a1670',MS_LIGHT='#fff0a0',MS_RIMC='#c8f6ff';
const msSh=c0=>msMix(c0,MS_SHADOW,0.42),msHi=c0=>msMix(c0,MS_LIGHT,0.4),msRim=c0=>msMix(c0,MS_ENV.rim,0.62);
// the light of the planet the monster stands on: the colour on its far edge and what the ground throws back up at it
const MS_ENV={ink:1,rim:MS_RIMC,gnd:'#7a5ac8'};
const msRgba=(c0,a)=>{const v=msHex(c0);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';};
// a fine grain for rough skins, made once
let MS_NOISE=null;const MS_NPAT=new WeakMap();
function msNoise(c){if(!MS_NOISE){MS_NOISE=document.createElement('canvas');MS_NOISE.width=MS_NOISE.height=48;const x=MS_NOISE.getContext('2d');if(!x){MS_NOISE=null;return null;}
    for(let i=0;i<520;i++){const v=Math.random();x.fillStyle=v<0.55?'rgba(40,10,80,'+(0.25+Math.random()*0.5)+')':'rgba(255,245,200,'+(0.2+Math.random()*0.45)+')';const s=Math.random()<0.8?1:2;x.fillRect(Math.floor(Math.random()*48),Math.floor(Math.random()*48),s,s);}}
  let p=MS_NPAT.get(c);if(!p){p=c.createPattern(MS_NOISE,'repeat');if(p&&p.setTransform&&typeof DOMMatrix!=="undefined")p.setTransform(new DOMMatrix().scale(0.35));MS_NPAT.set(c,p);}return p;}
function msShape(c,build,col,b,o={}){
  const [x0,y0,x1,y1]=b,w=x1-x0,h=y1-y0,s=Math.max(w,h),lw=(o.lw||2)*MS_ENV.ink,big=[x0-s*2,y0-s*2,s*5,s*5];
  const at=(dx,dy)=>{c.save();c.translate(dx,dy);build();c.restore();};
  c.lineJoin='round';c.lineCap='round';
  // the heavy side of the line: the same shape in ink, nudged toward the lower right, under the fill
  if(!o.noLine){const k=lw*0.45;at(k*0.75,k);c.fillStyle=MS_INK;c.fill();}
  build();c.fillStyle=col;c.fill();
  c.save();build();c.clip();
  if(!o.flat){
    // light tone: the band the shape uncovers when slid away from the light
    const dh=s*(o.hd||0.1);at(dh*0.8,dh);c.rect(...big);c.fillStyle=msHi(col);c.fill('evenodd');
    // shadow tone: the band it uncovers when slid toward the light
    const d1=s*(o.sd||0.16);if(s>9){at(-d1*1.28,-d1*1.6);c.rect(...big);c.globalAlpha=0.38;c.fillStyle=msSh(col);c.fill('evenodd');c.globalAlpha=1;}at(-d1*0.8,-d1);c.rect(...big);c.fillStyle=msSh(col);c.fill('evenodd');
    if(o.noise>0){const p=msNoise(c);if(p){c.globalAlpha=o.noise;c.fillStyle=p;c.fillRect(x0-2,y0-2,w+4,h+4);c.globalAlpha=1;}}
    // roundness: a soft pool of light where the sun hits, the far side falling away, the ground's colour on the belly
    if(s>9){let g=c.createRadialGradient(x0+w*0.34,y0+h*0.26,0,x0+w*0.42,y0+h*0.4,s*0.86);g.addColorStop(0,'rgba(255,250,222,0.42)');g.addColorStop(0.34,'rgba(255,250,222,0.1)');g.addColorStop(0.6,'rgba(48,12,96,0)');g.addColorStop(1,'rgba(48,12,96,0.42)');c.fillStyle=g;c.fillRect(x0-3,y0-3,w+6,h+6);
      g=c.createLinearGradient(0,y1-h*0.34,0,y1);g.addColorStop(0,msRgba(MS_ENV.gnd,0));g.addColorStop(1,msRgba(MS_ENV.gnd,0.42));c.fillStyle=g;c.fillRect(x0-3,y1-h*0.34,w+6,h*0.34+4);}
    // rim light: a thin cool sliver right on the shadowed edge
    if(!o.noRim){const d2=Math.max(0.6,s*0.035);at(-d2*0.8,-d2);c.rect(...big);c.globalAlpha=0.7;c.fillStyle=msRim(col);c.fill('evenodd');c.globalAlpha=1;}
    if(o.gloss){c.fillStyle='rgba(255,255,255,0.8)';c.beginPath();c.ellipse(x0+w*0.3,y0+h*0.2,w*0.1,h*0.06,-0.6,0,TAU);c.fill();}
  }
  if(o.inner)o.inner();
  c.restore();
  if(!o.noLine){build();c.lineWidth=lw*0.72;c.strokeStyle=MS_INK;c.stroke();}
}
// tubes (arms, legs, stalks, tentacles): heavy ink below, shadow tone, base slid toward the light, a warm highlight, a cool rim
function msTube(c,path,th,col,o={}){c.lineCap='round';c.lineJoin='round';
  c.save();c.translate(0.45,0.6);path();c.lineWidth=th+2.2*MS_ENV.ink;c.strokeStyle=MS_INK;c.stroke();c.restore();
  path();c.lineWidth=th+1.5*MS_ENV.ink;c.strokeStyle=MS_INK;c.stroke();
  path();c.lineWidth=th;c.strokeStyle=msSh(col);c.stroke();
  if(th>2.4){c.save();c.translate(-th*0.07,-th*0.09);path();c.lineWidth=th*0.82;c.strokeStyle=msMix(msSh(col),col,0.55);c.stroke();c.restore();}
  c.save();c.translate(-th*0.13,-th*0.16);path();c.lineWidth=th*0.62;c.strokeStyle=col;c.stroke();c.restore();
  if(th>2){c.save();c.translate(-th*0.24,-th*0.28);path();c.lineWidth=Math.max(0.5,th*0.18);c.strokeStyle=msHi(col);c.stroke();c.restore();
    c.save();c.translate(th*0.33,th*0.36);path();c.lineWidth=Math.max(0.4,th*0.1);c.globalAlpha=0.6;c.strokeStyle=msRim(col);c.stroke();c.restore();}}
// small round parts (fingers, toes, feet, knobs) with the same tones
function msBall(c,x,y,rx,ry,col,rot=0,lw=1){c.save();c.translate(x,y);c.rotate(rot);
  c.fillStyle=MS_INK;c.beginPath();c.ellipse(lw*0.2,lw*0.28,rx+lw*0.5,ry+lw*0.5,0,0,TAU);c.fill();
  c.fillStyle=msSh(col);c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();
  c.fillStyle=col;c.beginPath();c.ellipse(-rx*0.14,-ry*0.16,rx*0.82,ry*0.78,0,0,TAU);c.fill();
  c.fillStyle=msHi(col);c.beginPath();c.ellipse(-rx*0.36,-ry*0.4,rx*0.36,ry*0.26,-0.5,0,TAU);c.fill();
  if(rx>1.6){c.strokeStyle=msRim(col);c.globalAlpha=0.6;c.lineWidth=Math.max(0.4,rx*0.14);c.beginPath();c.ellipse(0,0,rx*0.84,ry*0.84,0,Math.PI*0.05,Math.PI*0.55);c.stroke();c.globalAlpha=1;}
  c.restore();}
// a soft purple pocket where parts meet
function msAO(c,x,y,r,a=0.5){a*=0.7;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(40,8,80,'+a+')');g.addColorStop(1,'rgba(40,8,80,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
// hard-edged two-tone fill across x for teeth, claws and tusks
function msBone(c,x0,x1,light,dark){const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,light);g.addColorStop(0.55,light);g.addColorStop(0.56,dark);g.addColorStop(1,dark);return g;}
function msShine(c,x,y,rx,ry,a=0.55,rot=-0.5){a*=0.75;c.fillStyle='rgba(255,255,255,'+a+')';c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill();}

/* ---------- bodies ---------- */
// fur: a round body whose edge is a ring of pointed, slightly curled tufts
function msFurPath(c,cx,cy,rx,ry,n,dep,seed){c.beginPath();
  for(let i=0;i<n;i++){const a=i/n*TAU-Math.PI/2,a2=(i+1)/n*TAU-Math.PI/2,am=(a+a2)/2,j=0.6+0.8*srand(seed+Math.min(i,n-1-i)*1.7);
    const p=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry],q=[cx+Math.cos(a2)*rx,cy+Math.sin(a2)*ry],tp=[cx+Math.cos(am)*rx*(1+dep*j),cy+Math.sin(am)*ry*(1+dep*j)];
    if(!i)c.moveTo(p[0],p[1]);
    const c1=(a+am)/2,c2=(am+a2)/2,k=1+dep*j*0.42;c.quadraticCurveTo(cx+Math.cos(c1)*rx*k,cy+Math.sin(c1)*ry*k,tp[0],tp[1]);
    c.quadraticCurveTo(cx+Math.cos(c2)*rx*k,cy+Math.sin(c2)*ry*k,q[0],q[1]);}
  c.closePath();}
function msBlobPath(c,w,h,t,seed){c.beginPath();const n=18;
  for(let i=0;i<=n;i++){const a=i/n*TAU-Math.PI/2,lo=Math.sin(a)>0.35;let rx=w,ry=h;
    const wob=Math.sin(t*3+i*1.3+seed)*0.03;let x=Math.cos(a)*rx*(1+wob),y=Math.sin(a)*ry*(1+wob);
    if(lo&&i%3===1)y+=h*(0.18+0.12*Math.sin(t*2+i));
    i?c.lineTo(x,y):c.moveTo(x,y);}
  c.closePath();}
function msBlobSmooth(c,w,h,t,seed){// smooth version of the blob outline (drips as round lobes)
  const P=[],n=16;for(let i=0;i<n;i++){const a=i/n*TAU-Math.PI/2,lo=Math.sin(a)>0.3,j=Math.min(i,n-i),wob=Math.sin(t*3+j*1.3+seed)*0.03;
    let x=Math.cos(a)*w*(1+wob),y=Math.sin(a)*h*(1+wob);if(lo&&(j===8||j===6))y+=h*(0.2+0.08*Math.sin(t*2+j));P.push([x,y]);}
  c.beginPath();for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];i?c.quadraticCurveTo(p[0],p[1],m[0],m[1]):c.moveTo(m[0],m[1]);}
  const p=P[0],q=P[1];c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);c.closePath();}
// a body's patterns stay inside its outline
function msPattern(c,S,P,t){if(!S.pat)return;const w=S.bw,h=S.bh,sd=S.seed;c.save();
  msBodyBuild(c,S,t);c.clip();
  if(S.pat==='spots'){c.fillStyle=msSh(P.b);for(let i=0;i<4;i++){const a=-Math.PI/2+srand(sd+i*3)*Math.PI,d=0.4+0.5*srand(sd+i*5),x=Math.max(2.5,Math.cos(a)*w*d),y=Math.sin(a)*h*d,rx=1.2+srand(sd+i)*1.8,ry=1+srand(sd+i*7)*1.4;for(const sg of [-1,1]){c.beginPath();c.ellipse(sg*x,y,rx,ry,sg*0.4,0,TAU);c.fill();}}}
  else if(S.pat==='belly'){const bb=()=>{c.beginPath();c.ellipse(0,h*0.5,w*0.62,h*0.55,0,0,TAU);};msShape(c,bb,P.l,[-w*0.62,-h*0.05,w*0.62,h*1.05],{noLine:1,noRim:1,sd:0.12,hd:0.08});bb();c.lineWidth=0.8;c.strokeStyle=msSh(P.b);c.stroke();}
  else if(S.pat==='stripes'){c.strokeStyle=msD(P.b,0.25);c.lineWidth=2.2;for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(-w,k*h*0.35-2);c.quadraticCurveTo(0,k*h*0.35+3,w,k*h*0.35-2);c.stroke();}}
  else if(S.pat==='warts'){for(let q=0;q<10;q++){const i=q>>1,sg=q&1?-1:1,a=-Math.PI/2+srand(sd+i*3)*Math.PI,d=0.3+0.62*srand(sd+i*5),x=sg*Math.max(2,Math.cos(a)*w*d),y=Math.sin(a)*h*d,r=0.8+srand(sd+i)*1.2;c.fillStyle=msL(P.b,0.25);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle=msD(P.b,0.3);c.beginPath();c.arc(x+r*0.3,y+r*0.3,r*0.4,0,TAU);c.fill();}}
  else if(S.pat==='rings'){c.strokeStyle=msD(P.b,0.3);c.lineWidth=1.3;for(let k=0;k<6;k++){const y=-h*0.15+k*h*0.24;c.beginPath();c.moveTo(-w*1.1,y-2);c.quadraticCurveTo(0,y+3,w*1.1,y-2);c.stroke();}
    c.strokeStyle=msL(P.b,0.3);c.lineWidth=0.8;for(let k=0;k<6;k++){const y=-h*0.15+k*h*0.24+1.4;c.beginPath();c.moveTo(-w*0.8,y-1);c.quadraticCurveTo(0,y+2.6,w*0.8,y-1);c.stroke();}}
  else if(S.pat==='scales'){c.strokeStyle=msD(P.b,0.28);c.lineWidth=1;for(let r=0;r<7;r++)for(let k=-4;k<=4;k++){const x=k*4.2+(r%2)*2.1,y=-h+r*4.4;c.beginPath();c.arc(x,y,2.6,0.1,Math.PI-0.1);c.stroke();}}
  // soft fur strokes give furry bodies texture
  // fur strands: short curved hairs that flow out and down from the crown, light on the lit side and dark on the shadow side
  if(S.body==='fur'||S.furEdge||S.body==='cloud'){const n=S.body==='fur'?40:22,L1=[],L2=[];for(let i=0;i<n;i++){const a=-Math.PI/2+srand(sd+i*11)*Math.PI,d=0.18+0.78*srand(sd+i*13),L=1.6+srand(sd+i*5)*2.3;for(const sg of [-1,1]){const x=sg*Math.cos(a)*w*d,y=Math.sin(a)*h*d,dir=Math.atan2(y+h*0.7,x);(y<-h*0.15?L1:L2).push([x,y,dir,L,sg]);}}
    for(const [L,col] of [[L1,msHi(P.b)],[L2,msSh(P.b)]]){c.strokeStyle=col;c.lineWidth=0.85;c.beginPath();for(const [x,y,dir,len,sg] of L){c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(dir)*len*0.6,y+Math.sin(dir)*len*0.6,x+Math.cos(dir+0.4*sg)*len,y+Math.sin(dir+0.4*sg)*len);}c.stroke();}}
  c.restore();}

/* ---------- eyes ---------- */
// sticker eyes: a wet white with the lid's shadow across its top, a fibred iris with a dark rim, a pupil, two catch-lights,
// and a heavier line along the upper lid
function msEye(c,x,y,r,lx,ly,blink,o={}){
  const P=o.P||{},rx=r*0.96,ry=r*1.08,lwE=Math.max(0.9,r*0.15),big=r>=2.4;c.save();
  const oval=()=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);};
  // a soft purple socket behind the eye
  if(big)msAO(c,x+r*0.1,y+r*0.15,r*1.55,0.5);
  oval();c.fillStyle=o.white||(o.veins?'#fff0ec':'#fffdf4');c.fill();
  c.save();oval();c.clip();
  // the white is round: cooler and darker toward its lower right
  if(big){const g=c.createRadialGradient(x-rx*0.35,y-ry*0.3,r*0.1,x,y,r*1.15);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.7,'rgba(200,190,240,0.15)');g.addColorStop(1,'rgba(120,90,180,0.45)');c.fillStyle=g;c.fillRect(x-r*1.3,y-r*1.3,r*2.6,r*2.6);}
  if(o.veins){c.strokeStyle='rgba(220,50,80,0.8)';c.lineWidth=Math.max(0.45,r*0.06);for(let k=0;k<5;k++){const a=k/5*TAU+0.5;c.beginPath();c.moveTo(x+Math.cos(a)*rx,y+Math.sin(a)*ry);c.lineTo(x+Math.cos(a+0.25)*rx*0.62,y+Math.sin(a+0.25)*ry*0.62);c.lineTo(x+Math.cos(a-0.05)*rx*0.45,y+Math.sin(a-0.05)*ry*0.45);c.stroke();}}
  if(!blink){
    const dv=(x>0.6?1:x<-0.6?-1:0)*rx*0.14,px=x+(lx||0)*rx*0.42+dv,py=y+(ly||0)*ry*0.4,ic=o.iris||P.iris||'#5ab0ff';
    const IR=o.slit?r*0.56:r*(o.pupil?Math.min(0.6,0.36+o.pupil*0.3):0.5);
    if(big||o.slit){
      // iris: lighter low and in the middle, darker toward its rim, fine fibres running out from the pupil
      const ig=c.createRadialGradient(px+IR*0.15,py+IR*0.25,IR*0.1,px,py,IR);ig.addColorStop(0,msMix(ic,'#fff4b0',0.45));ig.addColorStop(0.6,ic);ig.addColorStop(1,msMix(ic,MS_SHADOW,0.5));
      c.fillStyle=ig;c.beginPath();c.arc(px,py,IR,0,TAU);c.fill();
      if(IR>1.6){c.strokeStyle=msMix(ic,MS_SHADOW,0.45);c.globalAlpha=0.55;c.lineWidth=Math.max(0.25,IR*0.06);c.beginPath();const n=IR>4?18:12;for(let k=0;k<n;k++){const a=k/n*TAU;c.moveTo(px+Math.cos(a)*IR*0.42,py+Math.sin(a)*IR*0.42);c.lineTo(px+Math.cos(a+0.08)*IR*0.9,py+Math.sin(a+0.08)*IR*0.9);}c.stroke();
        c.strokeStyle=msMix(ic,'#ffffff',0.55);c.globalAlpha=0.45;c.beginPath();for(let k=0;k<n;k+=2){const a=k/n*TAU+0.12;c.moveTo(px+Math.cos(a)*IR*0.5,py+Math.sin(a)*IR*0.5);c.lineTo(px+Math.cos(a)*IR*0.78,py+Math.sin(a)*IR*0.78);}c.stroke();c.globalAlpha=1;
        c.lineWidth=Math.max(0.4,IR*0.13);c.strokeStyle=msMix(ic,MS_INK,0.6);c.beginPath();c.arc(px,py,IR*0.94,0,TAU);c.stroke();}
      c.fillStyle='#0c0212';c.beginPath();if(o.slit)c.ellipse(px,py,r*0.11,r*0.44,0,0,TAU);else c.arc(px,py,IR*0.44,0,TAU);c.fill();
    }else{c.fillStyle='#0c0212';c.beginPath();c.arc(px,py,r*0.3,0,TAU);c.fill();}
    // the lid's shadow falls across the top of the eye
    if(big){const lg=c.createLinearGradient(0,y-ry,0,y-ry*0.15);lg.addColorStop(0,'rgba(50,16,96,0.55)');lg.addColorStop(1,'rgba(50,16,96,0)');c.fillStyle=lg;c.fillRect(x-r*1.3,y-ry*1.2,r*2.6,ry*1.05);}
    // two catch-lights: a big one up-left, a small one down-right
    const hr=big?Math.max(0.55,IR*0.36):Math.max(0.4,r*0.24);c.fillStyle='#ffffff';c.beginPath();c.ellipse(px-hr*1.05,py-hr*1.15,hr,hr*0.78,-0.5,0,TAU);c.fill();
    if(big){c.beginPath();c.arc(px+IR*0.4,py+IR*0.4,Math.max(0.35,hr*0.38),0,TAU);c.fill();}
    if(o.squint>0.02&&!o.lid){c.fillStyle=P.b||'#5a2a6a';c.fillRect(x-r*1.2,y-ry*1.2,r*2.4,ry*(0.2+o.squint*1.3));c.lineWidth=lwE;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(x-r,y-ry+ry*o.squint*1.3);c.lineTo(x+r,y-ry+ry*o.squint*1.3);c.stroke();}
    const lc=o.lid&&P.b?P.b:null;
    if(o.lid==='angry'){const sd=o.side||1;c.beginPath();c.moveTo(x-r*1.2,y-ry*1.2);c.lineTo(x+r*1.2,y-ry*1.2);c.lineTo(x+r*1.2,y-ry*(sd>0?0.05:0.6));c.lineTo(x-r*1.2,y-ry*(sd>0?0.6:0.05));c.closePath();c.fillStyle=lc||'#5a2a6a';c.fill();
      c.fillStyle='rgba(255,240,160,0.35)';c.fillRect(x-r*1.2,y-ry*1.2,r*2.4,ry*0.25);
      c.lineWidth=lwE*1.3;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(x-r*1.1,y-ry*(sd>0?0.6:0.05));c.lineTo(x+r*1.1,y-ry*(sd>0?0.05:0.6));c.stroke();}
    else if(o.lid==='sleepy'){c.fillStyle=lc||'#5a2a6a';c.fillRect(x-r*1.2,y-ry*1.2,r*2.4,ry*1.05);c.fillStyle='rgba(255,240,160,0.35)';c.fillRect(x-r*1.2,y-ry*1.2,r*2.4,ry*0.3);c.lineWidth=lwE*1.3;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(x-r,y-ry*0.15);c.lineTo(x+r,y-ry*0.15);c.stroke();}
  }else{c.fillStyle=P.b||'#5a2a6a';c.fillRect(x-r*1.2,y-ry*1.2,r*2.4,ry*2.4);c.fillStyle=msSh(P.b||'#5a2a6a');c.fillRect(x-r*1.2,y+ry*0.15,r*2.4,ry*1.2);c.lineWidth=lwE*1.2;c.strokeStyle=MS_INK;c.beginPath();c.moveTo(x-rx*0.85,y+ry*0.1);c.quadraticCurveTo(x,y+ry*0.45,x+rx*0.85,y+ry*0.1);c.stroke();}
  c.restore();
  oval();c.lineWidth=lwE;c.strokeStyle=MS_INK;c.stroke();
  // the upper lid line is heavier than the lower
  if(big){c.lineWidth=lwE*1.7;c.beginPath();c.ellipse(x,y,rx,ry,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
    c.lineWidth=lwE*0.55;c.globalAlpha=0.7;c.beginPath();c.ellipse(x,y+ry*0.2,rx*1.02,ry*1.05,0,Math.PI*0.25,Math.PI*0.75);c.stroke();c.globalAlpha=1;}
  c.restore();}
// an eye on a stalk or tentacle tip
function msStalkEye(c,x0,y0,x1,y1,r,col,lx,ly,blink,o){
  const mx=(x0+x1)/2+(y1-y0)*0.25,my=(y0+y1)/2-(x1-x0)*0.25;msTube(c,()=>{c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);},r*0.95,col);
  msAO(c,x1,y1+r*0.5,r*1.2,0.45);msEye(c,x1,y1,r,lx,ly,blink,o);}

/* ---------- mouths ---------- */
// one tooth: it grows out of the gum at (x,y); a = 0 points down. Stained at the root, bright at the tip, round in cross-section
function msTooth(c,x,y,a,wd,L,o={}){c.save();c.translate(x,y);c.rotate(a);const r=Math.min(L*0.3,wd*0.6),cu=o.curl||0,build=()=>{c.beginPath();c.moveTo(-wd*0.44,-r);
    if(o.square){c.bezierCurveTo(-wd*0.52,L*0.3,-wd*0.5,L*0.75,-wd*0.36,L*0.94);c.quadraticCurveTo(0,L*1.08,wd*0.38,L*0.92);c.bezierCurveTo(wd*0.52,L*0.7,wd*0.52,L*0.3,wd*0.44,-r);}
    else{c.bezierCurveTo(-wd*0.62,L*0.28,-wd*0.34+cu*L*0.2,L*0.72,cu*L*0.42,L);c.bezierCurveTo(wd*0.3+cu*L*0.34,L*0.72,wd*0.62,L*0.3,wd*0.44,-r);}c.closePath();};
  build();const g=c.createLinearGradient(0,-r,0,L),d=o.dirty;g.addColorStop(0,d?'#8a5a3a':'#b87a5c');g.addColorStop(0.3,d?'#d8bb82':'#ecd2a4');g.addColorStop(0.65,d?'#efe0b4':'#fbf0d2');g.addColorStop(1,'#fffdf2');c.fillStyle=g;c.fill();
  c.save();build();c.clip();c.fillStyle='rgba(96,40,96,0.3)';c.beginPath();c.moveTo(wd*0.12,-r);c.quadraticCurveTo(wd*0.2+cu*L*0.1,L*0.5,cu*L*0.42,L);c.lineTo(wd,L);c.lineTo(wd,-r);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,0.9)';c.lineWidth=Math.max(0.25,wd*0.13);c.lineCap='round';c.beginPath();c.moveTo(-wd*0.24,L*0.22);c.quadraticCurveTo(-wd*0.24+cu*L*0.08,L*0.45,-wd*0.12+cu*L*0.18,L*0.62);c.stroke();
  if(o.rings){c.strokeStyle='rgba(120,70,60,0.35)';c.lineWidth=0.35;for(let k=1;k<4;k++){const v=L*(0.08+k*0.13);c.beginPath();c.moveTo(-wd,v);c.quadraticCurveTo(0,v+wd*0.25,wd,v);c.stroke();}}c.restore();
  build();c.lineWidth=o.lw||0.55;c.strokeStyle='#2c0a22';c.stroke();c.restore();}
const msGum=(P,d)=>d?msMix(msMix('#8a4a56',P.b,0.3),'#2a0a1e',0.2):msMix('#d64f7c',P.b,0.2);
const msLipCol=P=>msMix(msMix(P.b,'#c83a68',0.2),MS_SHADOW,0.16);
// flesh that holds a tooth: a little cushion over its root
function msGumCap(c,x,y,a,wd,P,d){const G=msGum(P,d);c.save();c.translate(x,y);c.rotate(a);const b=()=>{c.beginPath();c.moveTo(-wd*0.72,-wd*0.55);c.quadraticCurveTo(-wd*0.72,wd*0.34,-wd*0.42,wd*0.26);c.quadraticCurveTo(0,-wd*0.12,wd*0.42,wd*0.26);c.quadraticCurveTo(wd*0.72,wd*0.34,wd*0.72,-wd*0.55);c.closePath();};b();c.fillStyle=G;c.fill();c.lineWidth=0.4;c.strokeStyle='rgba(60,4,40,0.7)';c.beginPath();c.moveTo(-wd*0.6,wd*0.28);c.quadraticCurveTo(0,-wd*0.12,wd*0.6,wd*0.28);c.stroke();c.fillStyle='rgba(255,225,235,0.55)';c.beginPath();c.ellipse(-wd*0.34,-wd*0.02,wd*0.14,wd*0.1,0,0,TAU);c.fill();c.restore();}
function msTeeth(c,pts,dir,P,o={}){// pts: points along the gum line; dir 1 = teeth hang down, -1 = point up. teeth first, then the gum that grips them
  const n=pts.length-1,mid=(pts[0][0]+pts[n][0])/2,W2=Math.max(1,Math.abs(pts[n][0]-pts[0][0])/2),len0=o.len||3.2,T=[];
  for(let i=0;i<n;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],big=o.fangs&&(i===0||i===n-1),j=Math.min(i,n-1-i),v=srand(j*3.1+(o.seed||0)),mx=(ax+bx)/2,my=(ay+by)/2,wd=Math.hypot(bx-ax,by-ay)*(0.92+0.14*v),u=(mx-mid)/W2;
    T.push([mx,my,wd]);if(o.skip&&o.skip(i,n))continue;const lean=u*0.3*(o.lean??1)+(v-0.5)*0.12*Math.sign(u||1);msTooth(c,mx,my+dir*len0*0.12,dir>0?lean:Math.PI-lean,Math.min(wd,len0*1.15),len0*(big?1.45:0.8+0.32*v),{square:o.square,dirty:o.dirty,curl:big?-Math.sign(u)*0.25:0});}
  const g=len0*0.24,build=()=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]-dir*len0);c.lineTo(pts[0][0],pts[0][1]+dir*g);for(let i=0;i<n;i++){const q=pts[i+1];c.quadraticCurveTo(T[i][0],T[i][1]-dir*g*0.55,q[0],q[1]+dir*g);}c.lineTo(pts[n][0],pts[n][1]-dir*len0);for(let i=n;i>=0;i--)c.lineTo(pts[i][0],pts[i][1]-dir*len0);c.closePath();};
  build();c.fillStyle=msGum(P,o.dirty);c.fill();c.lineWidth=0.4;c.strokeStyle='rgba(60,4,40,0.75)';c.stroke();c.fillStyle='rgba(255,220,232,0.5)';for(let i=1;i<n;i++){c.beginPath();c.ellipse(pts[i][0]-0.15,pts[i][1]+dir*g*0.25,g*0.32,g*0.42,0,0,TAU);c.fill();}}
function msMouth(c,M,P,A){if(!M)return;const w=M.w*0.9*(1-0.05*A.snap),h=M.h,y=M.y||0,x=M.x||0,open=A.open,LC=msLipCol(P),LW=M.great||M.type==='tusks'?Math.min(2,w*0.17):Math.min(1.15,Math.max(0.7,w*0.1));
  c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';
  const inside=(build)=>{build();const R=Math.max(w,h*2),g=c.createRadialGradient(0,h*0.7,0,0,h*0.5,R);g.addColorStop(0,'#14020c');g.addColorStop(0.55,'#3a0a22');g.addColorStop(1,'#7a1a40');c.fillStyle=g;c.fill();
    c.save();build();c.clip();const lg=c.createLinearGradient(0,-h*0.6,0,h*0.5);lg.addColorStop(0,'rgba(10,0,10,0.6)');lg.addColorStop(1,'rgba(10,0,10,0)');c.fillStyle=lg;c.fillRect(-w*1.3,-h*1.2,w*2.6,h*1.7);c.restore();};
  // the lip: a roll of the monster's own skin round the opening
  const lip=(path,k=1)=>{const l=LW*k;c.save();c.translate(0.15,0.25);path();c.lineWidth=l+1.7*MS_ENV.ink;c.strokeStyle=MS_INK;c.stroke();c.restore();path();c.lineWidth=l+1.1*MS_ENV.ink;c.strokeStyle=MS_INK;c.stroke();path();c.lineWidth=l;c.strokeStyle=msSh(LC);c.stroke();c.save();c.translate(-l*0.08,-l*0.16);path();c.lineWidth=l*0.62;c.strokeStyle=LC;c.stroke();c.translate(-l*0.04,-l*0.1);path();c.lineWidth=l*0.2;c.strokeStyle=msRgba(msHi(LC),0.85);c.stroke();c.restore();};
  const tongue=(ty,tw,th)=>{const tc=P.tongue||'#ff5a84';c.beginPath();c.ellipse(0,ty,tw,th,0,0,TAU);c.fillStyle=msSh(tc);c.fill();c.beginPath();c.ellipse(-tw*0.1,ty-th*0.14,tw*0.86,th*0.8,0,0,TAU);c.fillStyle=tc;c.fill();
    c.fillStyle=msHi(tc);c.beginPath();c.ellipse(-tw*0.3,ty-th*0.35,tw*0.35,th*0.28,-0.2,0,TAU);c.fill();
    c.lineWidth=0.8;c.strokeStyle='rgba(90,0,30,0.6)';c.beginPath();c.moveTo(0,ty-th*0.6);c.lineTo(0,ty+th*0.2);c.stroke();
    c.fillStyle='rgba(255,255,255,0.8)';c.beginPath();c.ellipse(-tw*0.45,ty-th*0.25,Math.max(0.4,tw*0.14),Math.max(0.3,th*0.12),-0.4,0,TAU);c.fill();};
  // two long teeth out of the upper gum: rooted inside the mouth, hanging over the lower lip
  const great=(at,L,k=0.6)=>{for(const sd of [-1,1]){const gx=sd*w*k,gy=at(gx),wd=Math.min(3.1,L*0.46);msTooth(c,gx,gy+0.7,sd*-0.04,wd,L,{curl:-sd*0.16,lw:0.7,dirty:M.dirty});msGumCap(c,gx,gy+0.75,0,wd,P,M.dirty);}};
  const quadY=(y0,yc)=>q=>{const u=(q/w+1)/2;return y0*(1-u)*(1-u)+2*u*(1-u)*yc+y0*u*u;},GL=M.great?M.great*(0.92+0.14*Math.min(1.5,open)):0;
  switch(M.type){
    case 'grin':case 'tongue':{// a wide crescent grin, teeth top and bottom, a tongue at the back
      const top=[[-w,-h*0.3],[0,h*0.3],[w,-h*0.3]],bot=[[-w,-h*0.3],[0,h*(2.6*open)],[w,-h*0.3]],upP=()=>{c.beginPath();c.moveTo(top[0][0],top[0][1]);c.quadraticCurveTo(top[1][0],top[1][1],top[2][0],top[2][1]);};
      const build=()=>{upP();c.quadraticCurveTo(bot[1][0],bot[1][1],bot[0][0],bot[0][1]);c.closePath();};
      inside(build);c.save();build();c.clip();tongue(h*1.35*open+h*0.25,w*0.32,h*0.46);
      const n=Math.min(M.n||9,7),up=[],lo=[];for(let i=0;i<=n;i++){const u=i/n;up.push(msQ(top[0],top[1],top[2],u));lo.push(msQ(bot[0],bot[1],bot[2],u));}
      msTeeth(c,lo.slice(1,-1).map(q=>[q[0],q[1]-0.3]),-1,P,{len:h*0.42,seed:(M.seed||0)+5,dirty:M.dirty});msTeeth(c,up.map(q=>[q[0],q[1]+0.5]),1,P,{len:Math.max(h*0.52,w*0.17),fangs:M.fangs&&!GL,seed:M.seed||0,dirty:M.dirty,skip:GL?(i,k)=>i===1||i===k-2:null});c.restore();
      lip(build);if(GL){great(quadY(-h*0.3,h*0.3),GL);lip(upP);}break;}
    case 'chomp':{// a big round open mouth, rows of teeth, a deep throat
      const H=h*open,cy=h*0.35,build=()=>{c.beginPath();c.ellipse(0,cy,w,H,0,0,TAU);},upP=()=>{c.beginPath();c.ellipse(0,cy,w,H,0,Math.PI*1.06,Math.PI*1.94);};inside(build);
      c.save();build();c.clip();c.fillStyle='rgba(0,0,0,0.45)';c.beginPath();c.ellipse(0,h*0.5,w*0.45,h*0.45,0,0,TAU);c.fill();
      tongue(h*0.45+H*0.75,w*0.42,h*0.34);
      const n=Math.min(M.n||10,8),up=[],lo=[];for(let i=0;i<=n;i++){const a=Math.PI+i/n*Math.PI;up.push([Math.cos(a)*w*0.93,cy+Math.sin(a)*H*0.88]);const b=i/n*Math.PI;lo.unshift([Math.cos(b)*w*0.93,cy+Math.sin(b)*H*0.88]);}
      msTeeth(c,lo,-1,P,{len:Math.max(h*0.4,w*0.22),fangs:M.fangs&&!GL,seed:(M.seed||0)+3,dirty:M.dirty,lean:1.6});msTeeth(c,up,1,P,{len:Math.max(h*0.6,w*0.34),fangs:M.fangs&&!GL,seed:M.seed||0,dirty:M.dirty,lean:1.6,skip:GL?(i,k)=>i===1||i===k-2:null});c.restore();
      lip(build);if(GL){great(q=>cy-H*0.9*Math.sqrt(1-(q/w)*(q/w)),GL,0.62);lip(upP);}break;}
    case 'fangs':{// a sly smile with two fangs under the upper lip; it drops open when it bites
      const d=Math.max(0.5,h*Math.max(0,open-0.25)*2.4),upP=()=>{c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(0,h*1.1,w,0);},build=()=>{upP();c.quadraticCurveTo(0,h*1.1+d*2,-w,0);c.closePath();};
      inside(build);if(d>1){c.save();build();c.clip();tongue(h*0.6+d,w*0.4,Math.max(1,d*0.45));c.restore();}
      lip(build,0.8);const at=quadY(0,h*1.1),L=h*0.85+1.6;for(const sd of [-1,1]){const gx=sd*w*0.46;msTooth(c,gx,at(gx)+0.3,sd*-0.06,Math.min(2.7,w*0.4),L,{curl:-sd*0.14,lw:0.6});msGumCap(c,gx,at(gx)+0.5,sd*-0.3,Math.min(2.4,w*0.36),P);}lip(upP,0.8);break;}
    case 'buck':{// a nervous mouth and two big front teeth
      const d=Math.max(0.4,h*Math.max(0,open-0.25)*2.2),upP=()=>{c.beginPath();c.moveTo(-w*0.8,h*0.1);c.quadraticCurveTo(0,-h*0.35,w*0.8,h*0.1);},build=()=>{upP();c.quadraticCurveTo(w*0.6,h*0.6+d*1.2,0,h*0.6+d*1.2);c.quadraticCurveTo(-w*0.6,h*0.6+d*1.2,-w*0.8,h*0.1);c.closePath();};
      inside(build);c.save();build();c.clip();tongue(h*0.7+d,w*0.4,Math.max(1,d*0.5));c.restore();lip(build,0.8);
      const tw=Math.min(3.4,w*0.44);for(const sd of [-1,1])msTooth(c,sd*tw*0.53,h*0.12,-sd*0.05,tw,h*0.95+0.6,{square:true,lw:0.65});for(const sd of [-1,1])msGumCap(c,sd*tw*0.53,h*0.08,0,tw,P);lip(upP,0.8);break;}
    case 'tusks':{// a wide underbite: lower teeth in their gum and two tusks that push up past the upper lip
      const upP=()=>{c.beginPath();c.moveTo(-w,-h*0.1);c.quadraticCurveTo(0,h*0.35,w,-h*0.1);},loP=()=>{c.beginPath();c.moveTo(w,-h*0.1);c.bezierCurveTo(w*1.02,h*1.25,w*0.5,h*1.72,0,h*1.72);c.bezierCurveTo(-w*0.5,h*1.72,-w*1.02,h*1.25,-w,-h*0.1);},build=()=>{loP();c.quadraticCurveTo(0,h*0.35,w,-h*0.1);c.closePath();};
      inside(build);c.save();build();c.clip();tongue(h*1.08,w*0.46,h*0.42);
      const up=[],lo=[];for(let i=0;i<=8;i++){const u=i/8;up.push([-w+2*w*u,quadY(-h*0.1,h*0.35)(-w+2*w*u)+0.5]);}for(let i=0;i<=6;i++){const u=i/6*2-1;lo.push([u*w*0.62,h*(1.52-0.16*u*u)]);}
      msTeeth(c,up,1,P,{len:h*0.36,seed:(M.seed||0)+2});msTeeth(c,lo,-1,P,{len:h*0.46,seed:M.seed||0});c.restore();lip(build);
      for(const sd of [-1,1]){const bx=sd*w*0.72,by=h*1.18,wd=Math.min(3.6,w*0.32);msTooth(c,bx,by,Math.PI+sd*0.1,wd,h*1.5,{curl:-sd*0.3,lw:0.75,rings:1});msGumCap(c,bx,by-0.2,Math.PI+sd*0.1,wd,P);}
      lip(()=>{c.beginPath();c.moveTo(w*0.96,h*0.5);c.bezierCurveTo(w*0.86,h*1.4,w*0.45,h*1.72,0,h*1.72);c.bezierCurveTo(-w*0.45,h*1.72,-w*0.86,h*1.4,-w*0.96,h*0.5);});break;}
    case 'lamprey':{// a round mouth ringed with teeth all the way round
      const cy=h*0.3,build=()=>{c.beginPath();c.arc(0,cy,w,0,TAU);};inside(build);c.save();build();c.clip();
      for(let ring=1;ring>=0;ring--){const R=w*(1-ring*0.36),n=12-ring*4;for(let i=0;i<n;i++){const a=i/n*TAU+ring*0.3;msTooth(c,Math.cos(a)*R*0.86,cy+Math.sin(a)*R*0.86,a+Math.PI/2,R*TAU/n*0.62,R*0.42,{dirty:ring});}c.lineWidth=R*0.26;c.strokeStyle=ring?msD(msGum(P),0.3):msGum(P);c.beginPath();c.arc(0,cy,R*0.98,0,TAU);c.stroke();c.lineWidth=0.35;c.strokeStyle='rgba(60,4,40,0.7)';c.beginPath();c.arc(0,cy,R*0.85,0,TAU);c.stroke();}
      c.restore();lip(build);break;}
    case 'o':{const ww=Math.max(w*0.35,w*open),build=()=>{c.beginPath();c.ellipse(0,0,ww,h,0,0,TAU);};inside(build);c.save();build();c.clip();tongue(h*0.8,ww*0.72,h*0.5);c.restore();lip(build,0.75);break;}
    case 'smile':{const lo=h*(1.4+Math.max(0,open-0.2)*2.6),upP=()=>{c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(0,h*0.5,w,0);},build=()=>{upP();c.quadraticCurveTo(0,lo,-w,0);c.closePath();};
      inside(build);c.save();build();c.clip();if(lo>h*1.8)tongue(lo*0.6,w*0.38,(lo-h*1.2)*0.35);
      const up=[];for(let i=0;i<=4;i++)up.push(msQ([-w*0.72,h*0.12],[0,h*0.42],[w*0.72,h*0.12],i/4));msTeeth(c,up,1,P,{len:h*0.48,square:true,seed:M.seed||0,lean:0.4});c.restore();
      lip(build,0.8);break;}
  }
  c.restore();}
/* ---------- horns, hair, hats ---------- */
function msHorn(c,x,y,len,wid,ang,curl,col,ridge){c.save();c.translate(x,y);c.rotate(ang);
  const build=()=>{c.beginPath();c.moveTo(-wid/2,0);c.bezierCurveTo(-wid*0.6,-len*0.5,curl*len*0.2,-len*0.95,curl*len*0.55,-len);c.bezierCurveTo(curl*len*0.15+wid*0.15,-len*0.65,wid*0.55,-len*0.4,wid/2,0);c.closePath();};
  msShape(c,build,col,[Math.min(-wid,curl*len*0.55),-len,Math.max(wid,curl*len*0.55),0],{lw:1.5,sd:0.2,hd:0.12,inner:ridge?()=>{c.strokeStyle=msSh(col);c.lineWidth=0.8;for(let k=1;k<5;k++){const v=k/5,yy=-len*v,xx=curl*len*0.3*v*v;c.beginPath();c.moveTo(xx-wid,yy+wid*0.25);c.quadraticCurveTo(xx,yy-wid*0.15,xx+wid,yy+wid*0.25);c.stroke();}}:null});
  c.restore();}

function msHorns(c,S,P){const H=S.horns;if(!H)return;const w=S.bw,h=S.bh,col=P.a;
  // [x, y, length, width, tilt outward, curl]
  const pairs={bull:[w*0.66,-h*0.66,h*0.78,4.4,1.05,-1.0],ram:[w*0.72,-h*0.5,h*0.62,4.8,1.5,-1.9],nubs:[w*0.42,-h*0.88,h*0.34,3.6,0.35,0.15],cones:[w*0.48,-h*0.84,h*0.66,4.4,0.42,0.12],long:[w*0.55,-h*0.8,h*1.0,3.9,0.6,-0.7]}[H];
  if(H==='uni'){msHorn(c,0,-h*0.92,h*0.75,4,0,0.15,col,true);return;}
  if(H==='ears'){for(const sd of [-1,1]){c.save();c.scale(sd,1);msShape(c,()=>{c.beginPath();c.moveTo(w*0.3,-h*0.7);c.quadraticCurveTo(w*0.9,-h*1.6,w*1.05,-h*1.25);c.quadraticCurveTo(w*0.95,-h*0.75,w*0.75,-h*0.4);c.closePath();},P.b,[w*0.3,-h*1.5,w*1.05,-h*0.4],{flat:1});
    c.beginPath();c.moveTo(w*0.45,-h*0.72);c.quadraticCurveTo(w*0.85,-h*1.3,w*0.92,-h*1.12);c.quadraticCurveTo(w*0.85,-h*0.8,w*0.72,-h*0.55);c.closePath();c.fillStyle=P.tongue||'#ff7aa0';c.fill();c.restore();}return;}
  if(!pairs)return;const [hx,hy,len,wid,ang,curl]=pairs;
  for(const sd of [-1,1]){c.save();c.scale(sd,1);msHorn(c,hx,hy,len,wid,ang,curl,col,H!=='nubs');c.restore();}}
function msHair(c,S,P,A){const Hr=S.hair;if(!Hr)return;const w=S.bw,h=S.bh,col=P.hair||msD(P.b,0.55),sw=A.hair;
  const spike=(bx,by,a,L,wd)=>{c.save();c.translate(bx,by);c.rotate(a);const path=()=>{c.beginPath();c.moveTo(-wd,1);c.quadraticCurveTo(-wd*0.4,-L*0.55,0,-L);c.quadraticCurveTo(wd*0.4,-L*0.55,wd,1);c.closePath();};
    path();c.fillStyle=col;c.fill();c.lineWidth=0.8;c.strokeStyle=MS_INK;c.stroke();c.save();path();c.clip();c.fillStyle=msHi(col);c.beginPath();c.moveTo(-wd*0.6,0);c.quadraticCurveTo(-wd*0.3,-L*0.5,-wd*0.05,-L*0.85);c.lineTo(-wd*0.15,0);c.closePath();c.fill();c.restore();c.restore();};
  if(Hr==='spiky'){const n=9;for(let i=0;i<n;i++){const u=i/(n-1)-0.5,j=Math.min(i,n-1-i),L=h*(0.5+0.32*srand(S.seed+j));spike(u*w*1.1,-h*0.92+Math.abs(u)*h*0.25,u*1.5*(1+sw*2)+Math.sign(u)*sw,L,1.6);}}
  else if(Hr==='tuft'){for(let i=0;i<4;i++){const u=(i-1.5)/1.5;spike(u*3,-h*0.95,u*0.5+Math.sign(u)*sw*1.5,h*(0.5-Math.abs(u)*0.08),1.4);}}
  else if(Hr==='bangs'){msShape(c,()=>{c.beginPath();c.moveTo(-w*1.02,-h*0.2);c.bezierCurveTo(-w*1.1,-h*1.35,w*1.1,-h*1.35,w*1.02,-h*0.2);const n=6;for(let i=0;i<n;i++){const x0=w*1.02-(i/n)*w*2.04,x1=w*1.02-((i+1)/n)*w*2.04;c.quadraticCurveTo((x0+x1)/2,-h*(0.05+0.2*(i%2))+sw*4,x1,-h*0.35);}c.closePath();},P.hair||msL(P.a,0.1),[-w,-h*1.2,w,-h*0.1]);}
  else if(Hr==='mohawk'){for(let i=0;i<6;i++){const u=(i-2.5)/2.5;spike(u*6,-h*0.98+Math.abs(u)*1.6,u*0.35+Math.sign(u)*sw,h*(0.5-Math.abs(u)*0.15)+((i===2||i===3)?2:0),2);}}}
function msHat(c,S,P,t){const w=S.bw,h=S.bh;
  if(S.hat==='shrooms'){const L=[[-w*0.52,-h*0.8,4.8,-0.38],[w*0.52,-h*0.8,4.8,0.38],[0,-h*1.02,6.8,0]];for(const [x,y,r,a] of L){c.save();c.translate(x,y);c.rotate(a);
      c.beginPath();rr(c,-1.6,-r*0.6,3.2,r*1.1,1.4);c.fillStyle='#f4ecd8';c.fill();c.lineWidth=0.9;c.strokeStyle=MS_INK;c.stroke();
      msShape(c,()=>{c.beginPath();c.moveTo(-r,-r*0.5);c.bezierCurveTo(-r,-r*1.6,r,-r*1.6,r,-r*0.5);c.quadraticCurveTo(0,-r*0.25,-r,-r*0.5);c.closePath();},P.hat||'#3fc8d8',[-r,-r*1.4,r,-r*0.3],{lw:1.3});
      c.fillStyle='rgba(255,255,255,0.85)';for(const [dx,dy,rr2] of [[-r*0.4,-r*0.95,r*0.17],[r*0.35,-r*1.0,r*0.13],[0,-r*0.7,r*0.1]]){c.beginPath();c.arc(dx,dy,rr2,0,TAU);c.fill();}c.restore();}}
  else if(S.hat==='pyramid'){msShape(c,()=>{c.beginPath();c.moveTo(-w*0.75,-h*0.82);c.lineTo(0,-h*1.85);c.lineTo(w*0.75,-h*0.82);c.closePath();},P.hat||'#ffb83a',[-w*0.75,-h*1.85,w*0.75,-h*0.8]);
    c.strokeStyle='rgba(120,60,0,0.5)';c.lineWidth=0.9;c.beginPath();for(let k=1;k<4;k++){const y=-h*0.82-k*h*0.26,hw=w*0.75*(1-k*0.26/1.03);c.moveTo(-hw,y);c.lineTo(hw,y);}c.stroke();}
  else if(S.hat==='crown'){const cw=w*0.75,y=-h*0.88;c.save();c.translate(0,y);
    msShape(c,()=>{c.beginPath();c.moveTo(-cw,0);c.lineTo(-cw*1.05,-h*0.55);c.lineTo(-cw*0.5,-h*0.25);c.lineTo(0,-h*0.7);c.lineTo(cw*0.5,-h*0.25);c.lineTo(cw*1.05,-h*0.55);c.lineTo(cw,0);c.closePath();},'#ffd84a',[-cw,-h*0.7,cw,0],{lw:1.5});
    for(const [x,col] of [[-cw*0.5,'#ff3fa4'],[0,'#2ec4b6'],[cw*0.5,'#ff3fa4']]){c.beginPath();c.arc(x,-h*0.12,1.8,0,TAU);c.fillStyle=col;c.fill();c.lineWidth=0.7;c.strokeStyle=MS_INK;c.stroke();}c.restore();}
  else if(S.hat==='helmet'){// armour until the first word knocks it off: whatever was hanging in the kitchen, worn above the eyes so the face stays readable
    let y=-h*0.62;if(S.eyes&&S.eyes.list)for(const q of S.eyes.list)y=Math.min(y,q[1]-q[2]*1.02);y=Math.max(y,-h*1.25);
    const W=w*0.86,H=Math.max(7.5,h*0.72),v=Math.round(w*7+h*3)%3,col=v===1?'#8a93ac':v===2?'#c8a878':'#b8c0d8',ln=(L,lw,q)=>{c.lineCap='round';c.lineJoin='round';c.lineWidth=lw;c.strokeStyle=q;c.beginPath();L.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();};
    c.save();c.translate(0,y);c.rotate(0.07);
    if(v===1){ln([[W*0.8,-H*0.42],[W*1.75,-H*0.62]],4.2,MS_INK);ln([[W*0.8,-H*0.42],[W*1.75,-H*0.62]],2.2,'#4a3a4a');}
    else if(v===0){msShape(c,()=>{c.beginPath();c.moveTo(-1.8,-H*0.85);c.lineTo(0.4,-H*1.5);c.lineTo(1.8,-H*0.85);c.closePath();},'#ffc85a',[-1.8,-H*1.5,1.8,-H*0.85],{lw:1});}
    msShape(c,()=>{c.beginPath();if(v===0){c.moveTo(-W,0);c.bezierCurveTo(-W*1.02,-H*1.3,W*1.02,-H*1.3,W,0);}else if(v===1){c.moveTo(-W,0);c.lineTo(-W*0.94,-H*0.78);c.quadraticCurveTo(-W*0.9,-H,-W*0.7,-H);c.lineTo(W*0.7,-H);c.quadraticCurveTo(W*0.9,-H,W*0.94,-H*0.78);c.lineTo(W,0);}else{c.moveTo(-W,0);c.lineTo(-W*0.68,-H*1.08);c.lineTo(W*0.68,-H*1.08);c.lineTo(W,0);}c.closePath();},col,[-W,-H*1.1,W,0],{lw:1.6});
    // it has been hit before
    ln([[W*0.2,-H*0.78],[W*0.34,-H*0.5],[W*0.22,-H*0.42],[W*0.42,-H*0.2]],0.8,MS_INK);ln([[-W*0.62,-H*0.3],[-W*0.5,-H*0.66],[-W*0.24,-H*0.84]],1.3,'rgba(255,255,255,0.7)');
    if(v===2)for(const q of [0.36,0.8]){const k=1-0.32*q;ln([[-W*k,-H*1.08*q],[W*k,-H*1.08*q]],1.1,'#7a5a3a');}
    msShape(c,()=>msRRect(c,-W*1.08,-1.7,W*2.16,3.2,1.6),msD(col,0.1),[-W*1.08,-1.7,W*1.08,1.5],{lw:1.2});c.fillStyle='#3a3f58';for(let k=-2;k<=2;k++){c.beginPath();c.arc(k*W*0.44,-0.1,0.65,0,TAU);c.fill();}c.restore();}}

/* ---------- limbs ---------- */
function msFoot(c,x,y,s,col,claw,lift){c.save();c.translate(x,y-lift);
  for(const k of [-1,0,1]){c.beginPath();c.moveTo(k*s*0.62-s*0.24,s*0.42);c.quadraticCurveTo(k*s*0.7,s*1.3,k*s*0.62+s*0.24,s*0.42);c.closePath();c.fillStyle=msBone(c,k*s*0.62-s*0.24,k*s*0.62+s*0.24,'#fffaf0','#cdb894');c.fill();c.lineWidth=0.6;c.strokeStyle=MS_INK;c.stroke();}
  msBall(c,0,0,s*1.25,s*0.75,col,0,1.2);
  c.restore();}

function msLeg(c,x0,y0,x1,y1,knee,col,th){msTube(c,()=>{c.beginPath();c.moveTo(x0,y0);c.lineTo(knee[0],knee[1]);c.lineTo(x1,y1);},th,col);}

function msTentacle(c,x,y,ang,len,th,col,t,ph,suck){const n=9,P=[];for(let i=0;i<=n;i++){const u=i/n,a=ang+Math.sin(t*3+ph+u*3)*0.55*u;P.push([x+Math.cos(ang)*len*u+Math.cos(a+Math.PI/2)*Math.sin(t*2.4+ph+u*4)*3*u,y+Math.sin(ang)*len*u+Math.sin(a+Math.PI/2)*Math.sin(t*2.4+ph+u*4)*3*u]);}
  c.lineCap='round';c.lineJoin='round';const seg=(k,w,cc,dx=0,dy=0)=>{c.lineWidth=w;c.strokeStyle=cc;c.beginPath();c.moveTo(P[k][0]+dx,P[k][1]+dy);c.lineTo(P[k+1][0]+dx,P[k+1][1]+dy);c.stroke();};
  for(let i=0;i<n;i++)seg(i,th*(1-i/n*0.75)+2.2,MS_INK,0.35,0.45);
  for(let i=0;i<n;i++)seg(i,th*(1-i/n*0.75),msSh(col));
  for(let i=0;i<n;i++){const w=th*(1-i/n*0.75);seg(i,w*0.62,col,-w*0.14,-w*0.18);}
  for(let i=0;i<n;i++){const w=th*(1-i/n*0.75);seg(i,Math.max(0.4,w*0.2),msHi(col),-w*0.28,-w*0.3);}
  if(suck)for(let i=0;i<n-1;i+=2){const w=th*(1-i/n*0.75);c.fillStyle=msHi(col);c.beginPath();c.arc(P[i][0]+w*0.1,P[i][1]+w*0.2,w*0.26,0,TAU);c.fill();c.lineWidth=0.5;c.strokeStyle=msSh(col);c.stroke();}
  return P[n];}
const msEio=u=>u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function msWing(c,sd,A,col,mem,S){// a bat wing on its shoulder: rotates with the stroke, folds on the way up, tips trail behind
  const w=S.bw,sc=S.wing||1;c.save();c.translate(sd*w*0.8,-S.bh*0.15);c.scale(sd*sc,sc);c.rotate(-A.wingA*0.85);
  c.scale(A.fold,0.82+0.18*Math.cos(A.wingA*1.6));
  const wx=9,wy=-12,rot=(p,k)=>{const a=A.tipLag*k,dx=p[0]-wx,dy=p[1]-wy;return [wx+dx*Math.cos(a)-dy*Math.sin(a),wy+dx*Math.sin(a)+dy*Math.cos(a)];};
  const tips=[[24,-14],[27,-2],[21,8]].map((p,i)=>rot(p,0.55+i*0.3)),mids=[];
  const build=()=>{c.beginPath();c.moveTo(0,-2);c.lineTo(wx,wy);c.lineTo(tips[0][0],tips[0][1]);
    for(let i=0;i<tips.length;i++){const p=tips[i],q=i<tips.length-1?tips[i+1]:[3,6],m=[(p[0]+q[0])/2-3,(p[1]+q[1])/2-1];c.quadraticCurveTo(m[0],m[1],q[0],q[1]);}c.closePath();};
  for(let i=0;i<tips.length;i++){const p=tips[i],q=i<tips.length-1?tips[i+1]:[3,6];mids.push([(p[0]+q[0])/2-1.8,(p[1]+q[1])/2-0.6]);}
  c.save();c.globalAlpha=S.bone?0.32:0.72;build();const g=c.createLinearGradient(0,-12,10,12);g.addColorStop(0,msHi(mem));g.addColorStop(0.45,mem);g.addColorStop(1,msSh(mem));c.fillStyle=g;c.fill();c.restore();
  c.save();build();c.clip();c.strokeStyle=msSh(mem);c.globalAlpha=0.85;c.lineWidth=0.55;c.beginPath();
  for(let i=0;i<tips.length;i++){const p=tips[i],[mx,my]=mids[i];for(const u of [0.35,0.6,0.82]){const bx=wx+(p[0]-wx)*u,by=wy+(p[1]-wy)*u;c.moveTo(bx,by);c.quadraticCurveTo(bx+(mx-bx)*0.5+1,by+(my-by)*0.5-1,bx+(mx-bx)*0.85,by+(my-by)*0.85);}}
  c.stroke();c.strokeStyle=msHi(mem);c.globalAlpha=0.5;c.lineWidth=0.4;c.beginPath();for(const [mx,my] of mids){c.moveTo(4,-2);c.quadraticCurveTo(mx*0.5,my*0.5-2,mx*0.8,my*0.8);}c.stroke();c.restore();
  build();c.lineWidth=1.1;c.strokeStyle=MS_INK;c.lineJoin='round';c.stroke();
  msTube(c,()=>{c.beginPath();c.moveTo(0,-2);c.lineTo(wx,wy);c.lineTo(tips[0][0],tips[0][1]);},1.35,S.bone?'#efe6d0':col);
  msTube(c,()=>{c.beginPath();for(const p of tips.slice(1)){c.moveTo(wx,wy);c.lineTo(p[0],p[1]);}},0.75,S.bone?'#efe6d0':col);
  c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+0.6,wy-3.4);c.lineTo(wx+2,wy);c.closePath();c.fillStyle='#f4ead0';c.fill();c.lineWidth=0.6;c.strokeStyle=MS_INK;c.stroke();c.restore();}
// draw a part on the right and its mirror on the left
function msMirror(c,fn){fn(1);c.save();c.scale(-1,1);fn(-1);c.restore();}

const MS_IRIS=['#3fe0c8','#ffcf3a','#ff6a3a','#7ad84a','#5ab0ff','#ff5ab0','#ff3a3a','#c06aff'];
function msHue(hex){const [r,g,b]=msHex(hex).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return -1;let hh=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return (hh*60+360)%360;}
function msPal(body,R){const hb=msHue(body),far=MS_IRIS.filter(x=>{const h2=msHue(x);return hb<0||Math.min(Math.abs(h2-hb),360-Math.abs(h2-hb))>70;}),iris=far[Math.floor(R()*far.length)]||'#3fe0c8';
  const accents=['#f4ead0','#ffd84a','#e8e0f0','#9a7a5a','#3a2a4a'];const hb2=msHue(body);
  return {b:body,d:msD(body,0.28),l:msL(body,0.45),a:accents[Math.floor(R()*accents.length)],iris,claw:'#f6eed8',tongue:'#ff5a84',
    hair:R()<0.5?msD(body,0.6):msMix(body,'#14031f',0.75),mem:msMix(msD(body,0.2),hb2>180&&hb2<300?'#ff4a6a':'#a03aff',0.25),hat:['#3fc8d8','#ffb83a','#ff5a84','#8ad84a'][Math.floor(R()*4)],l2:msD(body,0.15)};}
function msHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function msRng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
