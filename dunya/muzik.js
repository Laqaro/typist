/* ================= A TUNE FOR EVERY TRIP: each way of travelling has its own little piece, played on its own odd band, and its last note falls
   exactly when he touches the ground. All melodies are long in the public domain (listed in STIL_VE_TELIF.md) or made up here; the playing is ours.
   Notes are booked a quarter of a second ahead, a few at a time, so no frame has to build a whole song. ================= */
const TRIP=(()=>{const tone=(d,o)=>AU.tone(d,o),noise=(d,o)=>AU.noise(d,o),mtof=m=>AU.mtof(m),I=new Proxy({},{get:(_,k)=>AU.I[k]}),R=(a,b)=>a+Math.random()*(b-a);
  // extra players for the band
  const B={
    theremin(d,f,t,v,l,q){const f0=B._l||f*0.8;tone(d,{t,f:f0,f2:f,gl:Math.min(0.13,l*0.45),type:'sine',a:0.05,h:l*0.75,d:0.16,v:v*0.8,vib:6.2,vibd:f*0.017,lin:true});tone(d,{t,f:f0*2,f2:f*2,gl:Math.min(0.13,l*0.45),type:'sine',a:0.05,h:l*0.7,d:0.14,v:v*0.12,vib:6.2,vibd:f*0.034,lin:true});B._l=f;},
    whale(d,f,t,v,l){tone(d,{t,f:f*0.82,f2:f,gl:0.16,w:'round',a:0.07,h:l*0.7,d:0.4,v:v*0.8,vib:3.1,vibd:f*0.012,lin:true});tone(d,{t:t+0.02,f:f*1.64,f2:f*2,gl:0.2,type:'sine',a:0.09,h:l*0.5,d:0.3,v:v*0.2,lin:true});},
    calliope(d,f,t,v,l){for(const [r,k,dt] of [[1,0.7,0],[2,0.28,6],[3,0.1,-5]])tone(d,{t,f:f*r*0.985,f2:f*r,gl:0.05,type:'triangle',det:dt,a:0.018,h:l*0.62,d:0.07,v:v*k,vib:7.4,vibd:f*r*0.008,lin:true});noise(d,{t,bp:f*3,q:2,a:0.01,h:l*0.4,d:0.06,v:v*0.1});},
    accord(d,f,t,v,l){for(const q of [-9,8])tone(d,{t,f,w:'reed',det:q,a:0.03,h:l*0.65,d:0.09,v:v*0.42,lp:Math.min(6000,f*7),lin:true});},
    fiddle(d,f,t,v,l){for(const q of [-5,6])tone(d,{t,f,w:'string',det:q,a:0.02,h:l*0.7,d:0.1,v:v*0.4,lp:Math.min(7500,f*9),vib:6,vibd:f*0.006,lin:true});noise(d,{t,bp:f*5,q:2,d:0.03,v:v*0.2});},
    bee(d,f,t,v,l){tone(d,{t,f,type:'sawtooth',a:0.008,h:l*0.7,d:0.04,v:v*0.5,bp:1250,q:0.9,vib:29,vibd:f*0.03,lin:true});tone(d,{t,f:f/2,type:'square',a:0.008,h:l*0.7,d:0.04,v:v*0.14,lp:900,lin:true});},
    brass(d,f,t,v,l){for(const [q,p] of [[-4,-0.3],[5,0.3]])tone(d,{t,f,w:'horn',det:q,pan:p,a:0.03,h:l*0.7,d:0.14,v:v*0.42,lp:f*3,lp2:f*8,q:0.8,lin:true});},
    kazoo(d,f,t,v,l){tone(d,{t,f:f*0.95,f2:f,gl:0.05,type:'sawtooth',a:0.02,h:l*0.7,d:0.07,v:v*0.45,bp:Math.min(3000,f*2.6),q:1.1,vib:6.5,vibd:f*0.012,lin:true});tone(d,{t,f,type:'square',a:0.02,h:l*0.7,d:0.07,v:v*0.08,lp:1800,lin:true});},
    chip(d,f,t,v,l){tone(d,{t,f,type:'square',a:0.002,h:l*0.6,d:0.05,v:v*0.3,lp:4200,lin:true});},
    monk(d,f,t,v,l){for(const q of [-7,6])tone(d,{t,f:f*0.97,f2:f,gl:0.08,w:'horn',det:q,a:0.06,h:l*0.7,d:0.18,v:v*0.4,bp:620,q:0.9,vib:4.6,vibd:f*0.008,lin:true});tone(d,{t,f:f/2,type:'sine',a:0.06,h:l*0.7,d:0.2,v:v*0.35,lin:true});},
    suona(d,f,t,v,l){for(const q of [-6,7])tone(d,{t,f:f*0.94,f2:f,gl:0.05,type:'sawtooth',det:q,a:0.012,h:l*0.7,d:0.06,v:v*0.4,bp:1900,q:1.3,vib:7.5,vibd:f*0.016,lin:true});tone(d,{t,f,w:'reed',a:0.012,h:l*0.7,d:0.06,v:v*0.3,lp:3800,lin:true});},
    vibes(d,f,t,v){tone(d,{t,f,type:'sine',a:0.002,d:0.95,v:v*0.8,vib:5.5,vibd:f*0.004});tone(d,{t,f:f*4,type:'sine',a:0.001,d:0.16,v:v*0.18});},
    glass(d,f,t,v){for(const [r,k,l] of [[1,0.7,1.1],[2.76,0.3,0.5],[5.4,0.16,0.28]])tone(d,{t,f:f*r,type:'sine',a:0.001,d:l,v:v*k});noise(d,{t,hp:6500,d:0.03,v:v*0.25});},
    steps(d,f,t,v){tone(d,{t,f,w:'pluck',a:0.002,d:0.26,v:v*0.75,lp:f*6,lp2:f*2});tone(d,{t,f:f/2,type:'sine',a:0.003,d:0.2,v:v*0.4});}};
  const player=n=>B[n]||I[n];
  /* ---------- single noises the band's accidents are made of; each gets (out, time) ---------- */
  const F={
    puff:(d,t,v=0.3)=>noise(d,{t,bp:420,f2:900,q:0.7,a:0.05,h:0.12,d:0.3,v,kind:'pink'}),
    lick:(d,t)=>{noise(d,{t,bp:700,f2:2300,q:4,a:0.03,d:0.12,v:0.24});tone(d,{t:t+0.02,f:210,f2:480,gl:0.13,type:'sine',a:0.02,d:0.12,v:0.16});},
    cutlery:(d,t)=>{for(const [k,f] of [[0,2850],[0.09,3320]])for(const r of [1,2.31,3.9])tone(d,{t:t+k,f:f*r*0.8,type:'sine',a:0.001,d:0.34/r,v:0.08/r});},
    slide:(d,t,a=1500,b=260,l=0.45,v=0.12)=>tone(d,{t,f:a,f2:b,gl:l,type:'sine',a:0.02,h:l*0.7,d:0.08,v,vib:7,vibd:18,lin:true}),
    whoosh:(d,t,l=0.6,v=0.22,a=350,b=2400)=>noise(d,{t,bp:a,f2:b,q:0.9,a:l*0.6,d:l*0.5,v,kind:'pink',lin:true}),
    thud:(d,t,v=0.5,f=95)=>{tone(d,{t,f:f*1.7,f2:f*0.5,gl:0.1,type:'sine',a:0.002,d:0.26,v});noise(d,{t,lp:900,d:0.12,v:v*0.6,kind:'brown'});},
    boing:(d,t,v=0.2)=>tone(d,{t,f:150,f2:390,gl:0.28,type:'triangle',a:0.003,d:0.42,v,vib:19,vibd:52}),
    cym:(d,t,v=0.16)=>{noise(d,{t,hp:5200,a:0.002,d:0.55,v});tone(d,{t,f:4100,type:'square',a:0.001,d:0.2,v:v*0.06,hp:4000});},
    crack:(d,t,v=0.3)=>{for(let i=0;i<6;i++){const s=t+Math.random()*0.16;noise(d,{t:s,hp:R(2200,5200),d:R(0.02,0.05),v:v*R(0.3,1)});tone(d,{t:s,f:R(2400,5600),type:'sine',a:0.001,d:R(0.08,0.24),v:v*0.18});}},
    rip:(d,t,l=0.4,v=0.26)=>{for(let i=0;i<14;i++)noise(d,{t:t+i/14*l,bp:900+i*170+R(0,300),q:1.6,d:0.03,v:v*R(0.5,1)});},
    zap:(d,t,v=0.2)=>{noise(d,{t,hp:1800,a:0.002,h:0.05,d:0.05,v});tone(d,{t,f:1900,f2:180,gl:0.09,type:'square',a:0.001,d:0.09,v:v*0.25,lp:3500});},
    drip:(d,t,v=0.2,f=0)=>tone(d,{t,f:f||R(480,760),f2:(f||620)*2.1,gl:0.05,type:'sine',a:0.003,d:0.09,v}),
    gurgle:(d,t)=>{for(let i=0;i<6;i++)tone(d,{t:t+i*0.07+R(0,0.02),f:R(95,170),f2:R(190,300),gl:0.06,type:'sine',a:0.008,d:0.08,v:0.26});},
    blow:(d,t,v=0.3)=>{noise(d,{t,hp:1200,f2:3600,a:0.05,h:0.25,d:0.7,v:v*0.7,lin:true});noise(d,{t,bp:700,q:0.7,a:0.03,d:0.5,v,kind:'pink'});},
    ding:(d,t,v=0.24)=>{I.glock(d,1318.5/2,t,v,0.4);I.glock(d,1046.5/2,t+0.22,v*0.9,0.4);},
    page:(d,t,v=0.16)=>{noise(d,{t,bp:2600,f2:5200,q:0.8,a:0.05,d:0.13,v,lin:true});noise(d,{t:t+0.13,bp:1500,q:1,d:0.04,v:v*1.2});},
    swish:(d,t,v=0.17)=>noise(d,{t,bp:1500,f2:3400,q:0.8,a:0.09,d:0.16,v,lin:true}),
    hum:(d,t,l=1,v=0.12)=>{for(const f of [73,110.4])tone(d,{t,f,type:'sawtooth',a:0.1,h:l,d:0.2,v,lp:320,vib:8,vibd:3,lin:true});},
    chuckle:(d,t,f=170,v=0.12)=>{for(let i=0;i<4;i++)SFX.voice(d,{t:t+i*0.115,f:f*(1.2-i*0.07),f2:f*(0.95-i*0.06),a:'e',b:'a',d:0.085,v,air:0.5});},
    gasp:(d,t)=>SFX.voice(d,{t,f:300,f2:420,a:'o',b:'a',d:0.16,v:0.09,air:1.6})};
  /* ---------- the pieces. tokens are note:beats (one beat when left out), _ is a rest; T: chords for the left hand, one per bar.
     n: the tune's player(s), key: where C sits, end: what happens on the last note, fx: [part of the way 0..1, noise] ---------- */
  const X={
    // Daisy Bell (Harry Dacre, 1892), on a steam organ. "I'm half crazy..." says the one with the fork
    octo:{n:['calliope','accord'],v:0.3,m:'79:3 76:3 72:3 67:3 69 71 72 69:2 72 67:5',bar:3,T:'C C C C F F C C',end:(d,t)=>{F.cutlery(d,t+0.04);F.lick(d,t+0.34);},fx:[[0.02,'puff'],[0.36,'puff'],[0.62,'lick'],[0.74,'puff']],wrong:1},
    // The Flight of the Bumblebee (Rimsky-Korsakov, 1900), by a bee
    bee:{n:['bee'],v:0.3,m:'88 87 86 85 86 85 84 83 84 85 86 85 84 83 82 81 88 87 86 85 86 85 84 83 82 83 84 85 86 87 88 89 88:3',end:(d,t)=>{F.boing(d,t+0.02,0.16);},bar:8,bass:'57 57 57 57 52'},
    // the finale of William Tell (Rossini, 1829), only faster
    hyper:{n:['brass'],v:0.33,m:'67:.5 67:.5 67 67:.5 67:.5 67 67:.5 67:.5 72 74 76 67:.5 67:.5 67 67:.5 67:.5 72 76:.5 76:.5 74 71 67 72:2',bar:2,gal:1,T:'C C C C G C C C',fx:[[0.0,'whoosh',1.1,0.2,200,4200]],end:(d,t)=>{F.cym(d,t,0.2);F.thud(d,t,0.4);}},
    // The Blue Danube (Johann Strauss II, 1867): planets waltzing past
    orbit:{n:['strings','glock'],v:0.36,m:'60 60 64 67 67 79 79 _ 76 76 _ 72:2',bar:3,pick:1,up:1,T:'C C C G',end:(d,t)=>{I.glock(d,mtof(72),t,0.1,1);F.whoosh(d,t,0.4,0.08);}},
    // the Toccata in D minor (attributed to J. S. Bach): the planet comes apart at the organ
    rift:{n:['organ'],v:0.3,oct:1,m:'69:.5 67:.5 69:4 _:1 67:.7 65:.7 64:.7 62:.7 61:1.4 62:3.4',end:(d,t)=>{for(const n of [38,50,53,56,59])I.organ(d,mtof(n),t,0.12,0.5);F.thud(d,t,0.45,70);},fx:[[0.1,'rip',0.5],[0.45,'rip',0.35],[0.62,'crack',0.22]]},
    // O du lieber Augustin (Vienna, 1679) on a merry-go-round that will not stop
    swirl:{n:['calliope','musicbox'],v:0.26,m:'67:1.5 69:.5 67:.5 65:.5 64 60 60 62 55 55 64 60 60:3',oct:1,bar:3,T:'C C G C',dizzy:1,end:(d,t)=>{F.boing(d,t,0.13);},fx:[[0.1,'whoosh',1.2,0.13,300,900]]},
    // the Fifth (Beethoven, 1808), on whatever glass was left
    shatter:{n:['glass','strings'],v:0.34,m:'_:.5 67:.5 67:.5 67:.5 63:2.5 _:.5 65:.5 65:.5 65:.5 62:2.6',low:-12,end:(d,t)=>{F.crack(d,t,0.36);I.timpani(d,mtof(43),t,0.3);},fx:[[0.02,'crack',0.16],[0.3,'crack',0.3],[0.55,'crack',0.2]]},
    // Dies Irae (13th-century chant): he is, after all, on fire
    entry:{n:['monk'],v:0.42,m:'65:1 64:1 65:1 62:2 64:1 60:1 62:1 62:2.4',oct:0,low:-12,bar:2,bell:1,fx:[[0.0,'whoosh',2,0.24,260,1100],[0.5,'whoosh',1,0.24,700,2600]],end:(d,t)=>{F.thud(d,t,0.75,75);I.toll(d,mtof(50),t,0.22,2);}},
    // The Swan (Saint-Saens, 1886), on the instrument saucers prefer
    beam:{n:['theremin'],v:0.3,m:'79:1.6 78 71 76:1.4 74 67 69 71 72:3.4',arp:'43 50 55 59',end:(d,t)=>{F.drip(d,t+0.05,0.12,900);F.chuckle(d,t+0.35,430,0.05);},fx:[[0.0,'hum',1.8,0.05]],wrong:1},
    // Twinkle, twinkle (Ah! vous dirai-je, maman, 1761), for a passing star
    comet:{n:['glock','musicbox'],v:0.2,m:'60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2',bar:4,T:'C F G C',soft:1,arp:'',end:(d,t)=>{for(let i=0;i<5;i++)I.glock(d,mtof([72,76,79,83,85][i]),t+i*0.05,0.06,0.3);F.thud(d,t,0.3);},fx:[[0,'whoosh',1.7,0.13,800,3200]]},
    // the Minuet in G (Petzold, 1725), from the music book he fell into
    book:{n:['harpsi'],v:0.42,m:'74 67:.5 69:.5 71:.5 72:.5 74 67 67 76 72:.5 74:.5 76:.5 78:.5 79 67 67:2',bar:3,bass:'43 47 48 47 43',fx:[[0.05,'page'],[0.36,'page'],[0.68,'page']],end:(d,t)=>{F.thud(d,t,0.34,120);F.page(d,t,0.2);}},
    // somebody is sitting on the remote control: four channels, none of them good
    tv:{n:['chip'],zap:1,v:0.3,end:(d,t)=>{F.zap(d,t,0.26);tone(d,{t:t+0.03,f:8200,f2:60,gl:0.3,type:'sine',a:0.002,d:0.32,v:0.06});}},
    // the Lullaby (Brahms, 1868), sung by something the size of a street
    whale:{n:['whale'],v:0.42,m:'64:.5 64:.5 67:2 64:.5 64:.5 67:2 64:.5 67:.5 72 71 69:1.4 69 67:2.6',low:-12,arp:'48 55 60 64',end:(d,t)=>{const a=Math.max(d._t0||0,t-1.2);F.gasp(d,Math.max(d._t0||0,t-1.52));F.blow(d,a,0.36);F.slide(d,a,300,1500,0.34,0.09);F.slide(d,t-0.52,1700,330,0.5,0.09);F.thud(d,t+0.04,0.42);for(let i=0;i<4;i++)F.drip(d,t+0.12+i*0.09,0.08);F.boing(d,t+0.55,0.15);F.swish(d,t+1.04,0.12);F.drip(d,t+1.03,0.16,300);},fx:[[0.17,'drip',0.13],[0.3,'drip',0.13]]},
    // our own: what plays in a lift that also goes sideways
    lift:{n:['vibes'],v:0.3,m:'76:1.5 74:.5 71:1 _:.5 69:1.5 71:.5 72:1 _:.5 76:.5 74:.5 71:.5 68:.5 69:2',bossa:1,bass:'45 52 50 57 47 52 45',end:(d,t)=>F.ding(d,t),fx:[[0,'hum',1.7,0.04]]},
    // Pop! Goes the Weasel (1850s): round and round the wormhole, and the lid flies open on the last bar
    tunnel:{n:['musicbox'],v:0.27,m:'60 60:.5 62 62:.5 64:.5 67:.5 64:.5 60:1.5 60 60:.5 62 62:.5 64:1.5 60 _:.5 69:1.5 62 65:.5 64:1.5 60:2',bar:3,oct:0,crank:1,end:(d,t)=>{F.boing(d,t,0.2);F.chuckle(d,t+0.25,260,0.07);}},
    // Morning Mood (Grieg, 1875), with wings
    ray:{n:['flute'],v:0.34,m:'79 76 74 72 74 76 79 76 74 72 74:.5 76:.5 74:.5 76:.5 79 72:3',bar:6,arp:'48 55 60 64 67 64',end:(d,t)=>{F.whoosh(d,t,0.4,0.12);},fx:[[0.1,'swish',0.1],[0.45,'swish',0.1],[0.75,'swish',0.1]]},
    // The Ride of the Valkyries (Wagner, 1870), as heard from the saddle
    dragon:{n:['brass'],v:0.36,m:'54 59:1.5 54:.5 59 62:3 59:3 62:1.5 59:.5 62 66:3',end:(d,t)=>{noise(d,{t,lp:1400,f2:300,a:0.05,h:0.2,d:0.5,v:0.3,kind:'brown'});F.cym(d,t,0.16);F.thud(d,t,0.4);},fx:[[0.0,'whoosh',0.8,0.16],[0.36,'whoosh',0.8,0.2,400,1500]],trem:1},
    // the can-can (Offenbach, 1858), at the snail's own speed; then it finds the other gear
    snail:{n:['tuba'],n2:'kazoo',v:0.42,gears:1,end:(d,t)=>{F.slide(d,t,1200,240,0.35,0.07);F.thud(d,t+0.05,0.35);}},
    // In the Hall of the Mountain King (Grieg, 1875): he creeps up, and throws
    throw:{n:['pizz','steps'],v:0.42,creep:1,end:(d,t)=>{F.thud(d,t,0.6);F.boing(d,t+0.12,0.14);F.gasp(d,t+0.3);}},
    // the Funeral March (Chopin, 1839), for a trombone that has been eaten too
    gulp:{n:['tuba'],v:0.5,m:'46:1.5 46 46:.5 46:1.5 49 48:.5 48 46:.5 46 45:.5 46:2',end:(d,t)=>{SFX.voice(d,{t:t+0.02,f:92,f2:58,a:'a',b:'o',d:0.5,v:0.34,growl:27,air:0.8});},fx:[[0.02,'gurgle'],[0.4,'gurgle'],[0.66,'gurgle']],drum:1},
    // Spring (Vivaldi, 1725), and the brush keeps time
    brush:{n:['fiddle'],v:0.34,m:'64 68 68 68 66:.5 64:.5 71:2 71:.5 69:.5 68 68 68 66:.5 64:.5 71:2 71:.5 69:.5 68 69:.5 71:.5 69 68 66 64:2.5',oct:1,bar:4,bass:'52 52 59 52 47 52',fx:[[0.05,'swish'],[0.22,'swish'],[0.4,'swish'],[0.58,'swish'],[0.74,'swish'],[0.88,'drip']],end:(d,t)=>{noise(d,{t,lp:2600,f2:500,d:0.18,v:0.34});for(let i=0;i<4;i++)F.drip(d,t+0.12+i*0.09,0.1);}}};
  const CH={C:[48,64,67,72],F:[53,65,69,72],G:[43,62,65,71],m:[48,63,66,72]},toks=s=>(s||'').split(' ').filter(Boolean).map(q=>{const [n,b]=q.split(':');return [n==='_'?null:+n,b?+b:1];});
  // the whole score as a list of [seconds, what to do], the last note at T
  function score(st,T,o={}){const S=X[st],L=[],key=Math.floor(R(-2,3)),put=(t,f)=>L.push([t,f]),fz=o.far?0.7:1,inst=S.n[Math.floor(Math.random()*S.n.length)],note=(t,who,m,v,l,det=0)=>{const pl=player(who);put(t,d=>pl(d,mtof(m+key+det),d._t,v*fz,l));};
    if(S.zap){// scraps of other tunes, each switched off before it gets good
      const sc=[['brass','67:.5 67:.5 67 67:.5 67:.5 72 74 76'],['chip','76 76 77 79 79 77 76 74'],['harpsi','76 75 76 75 76 71 74 72 69:2'],['accord','72 74 76 72 72 74 76 72'],['kazoo','60 62:.5 64:.5 65 67 69 71 72'],['monk','53 52 53 50:2']].sort(()=>Math.random()-0.5).slice(0,4);sc.forEach(([w,m],i)=>{const a=T*i/4,b=T*(i+1)/4-0.05;put(a,d=>F.zap(d,d._t,0.17*fz));let t=a+0.07;for(const [n,l] of toks(m)){const e=l*0.13;if(t+e*0.6>b)break;if(n!=null)note(t,w,n,0.3,e);t+=e;}});}
    else if(S.gears){// slow, slower, and then the boost (the snail kicks in at .42 of the trip)
      const M=toks('60:2 62:.5 65:.5 64:.5 62:.5 67 67 67:.5 69:.5 64:.5 65:.5 62 62 62:.5 65:.5 64:.5 62:.5 60:.5 72:.5 71:.5 69:.5 67:.5 65:.5 64:.5 62:.5'),a=T*(o.far?0.5:0.36);let t=0;const slow=a/4.4;for(const [n,b] of M){if(t+b*slow*0.5>a)break;note(t,'tuba',n-12,0.4,b*slow*0.8);t+=b*slow;}put(a*0.98,d=>F.whoosh(d,d._t,0.5,0.24*fz,300,3600));
      const f=(T-a-0.05)/16;t=a+0.05;for(const [n,b] of M){note(t,'kazoo',n+12,0.3,b*f*0.9);if(b>=1)note(t,'tuba',n-24+(n<62?12:0),0.26,f*0.7);t+=b*f;}for(let i=0;i<16;i++)put(a+0.05+i*f,d=>noise(d,{t:d._t,hp:6000,d:0.03,v:(i%2?0.1:0.05)*fz}));note(T,'kazoo',72,0.34,0.3);note(T,'tuba',36,0.4,0.35);}
    else if(S.creep){const M=toks('47 49 50 52 54 50 54:2 53 49 53:2 52 48 52:2 47 49 50 52 54 50 54 59 57 54 50 54 57:2 59:2'),n=M.reduce((a,q)=>a+q[1],0)-2;let b=0;const at=q=>T*(1-Math.pow(1-q,1.45));/* tip-toe, faster and faster */for(const [m,l] of M){const t=b>=n?T:at(b/n),e=b>=n?0.4:at(Math.min(1,(b+l)/n))-t,v=0.24+0.26*b/n;note(t,b>n*0.55?'brass':'pizz',m+(b>n*0.55?0:0),v,e);if(b>n*0.55)note(t,'pizz',m+12,v*0.7,e);if(l===2||b%4===0)put(t,d=>noise(d,{t:d._t,lp:700,d:0.06,v:v*0.7*fz,kind:'brown'}));b+=l;}}
    else{const M=toks(S.m),pk=S.pick||0, oct=(S.oct||0)*12+(inst==='strings'&&S.low?S.low:inst==='musicbox'||inst==='glock'?0:S.low||0),tot=M.reduce((a,q)=>a+q[1],0)-M[M.length-1][1],bt=T/tot;let b=0;
      M.forEach(([m,l],i)=>{const last=i===M.length-1,t=b*bt,det=(S.dizzy?Math.sin(b*0.7)*0.05*b/tot*8:Math.sin(i*2.1)*0.05)+(S.wrong&&i===M.length-3?0.9:0);if(m!=null){note(t,inst,m+oct,S.v,last?Math.min(0.5,l*bt):l*bt*0.92,det);if(S.up&&m>72)note(t,'glock',m,0.05,0.2);if(S.soft)note(t+0.03,'glock',m+12,S.v*0.25,0.2);}b+=l;});
      // the left hand
      if(S.T){const C=S.T.split(' ');for(let k=0;k*S.bar+pk<tot;k++){const c=CH[C[k%C.length]],t=(k*S.bar+pk)*bt;note(t,'pizz',c[0]-(c[0]>50?12:0),0.36,bt*0.7);for(let q=1;q<S.bar&&k*S.bar+pk+q<tot;q++)for(const n of [1,2])note(t+q*bt,'pizz',c[n],0.13,bt*0.5);}note(T,'pizz',36,0.4,0.3);}
      if(S.bass){const N=S.bass.split(' ');N.forEach((n,i)=>note(T*i/(N.length-1),S.bossa?'steps':'pizz',+n,0.36,0.3));}
      if(S.arp){const N=S.arp.split(' '),n=Math.max(6,Math.round(T/0.16));for(let i=0;i<n;i++)note(T*i/n,'vibes',+N[i%N.length],0.075,0.3);}
      if(S.gal)for(let i=0;i<tot*2;i++)if(i%4!==1)put(i*bt/2,d=>noise(d,{t:d._t,bp:i%4?1400:820,q:4,d:0.03,v:0.3*fz}));
      if(S.bossa){const n=16;for(let i=0;i<n;i++)put(T*i/n,d=>{noise(d,{t:d._t,hp:7200,d:0.03,v:(i%2?0.05:0.09)*fz});if([0,3,6,10,12].includes(i))tone(d,{t:d._t,f:1650,type:'sine',a:0.001,d:0.03,v:0.1*fz});});}
      if(S.crank)for(let i=0;i<Math.round(T/0.09);i++)put(i*0.09,d=>noise(d,{t:d._t,bp:i%2?2600:2100,q:7,d:0.014,v:0.1*fz}));
      if(S.bell)for(const q of [0,0.5])put(T*q,d=>I.toll(d,mtof(50+key),d._t,0.13*fz,1.4));
      if(S.drum)for(const q of [0,1.5,2.5,3,4.5,5.5,6,7])if(q<tot)put(q*bt,d=>I.tom(d,d._t,0.24*fz,62));
      if(S.trem)for(let i=0;i<T/0.075;i++)note(i*0.075,'pizz',(i%2?50:47)+12*(i%4>1?1:0),0.07+0.05*i*0.075/T,0.06);}
    if(S.perc)S.perc(put,T,fz,{noise,tone,I,F,mtof});
    for(const [q,n,...a] of S.fx||[])put(q*T,d=>{const g=d;F[n](g,d._t,...a);});if(!o.far)put(T+0.001,d=>S.end(d,d._t));return L.sort((a,b)=>a[0]-b[0]);}
  // measured, so that no trip is louder than another
  const LV={whale:0.4,gulp:0.54,ray:0.64,beam:0.66,orbit:0.68,rift:0.82,tunnel:0.85,snail:0.88,entry:0.95,book:1.8,tv:1.4,bee:1.4,dragon:1.25,throw:1.1};delete LV.dragon;
  let cur=null;
  const ok=()=>AU.A&&(AU.A.state==='running'||AU.off);
  // st: way of travelling, T: seconds until he touches the ground
  function play(st,T,o={}){if(!X[st]||!ok())return false;stop(0.08);const A=AU.A,g=A.createGain(),t0=A.currentTime+0.07,v=(o.far?0.4:0.8)*(LV[st]||X[st].lv||1);B._l=0;g.gain.value=v;let tail=g;if(o.dir&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.setValueAtTime(-0.7*o.dir,t0);p.pan.linearRampToValueAtTime(0.7*o.dir,t0+(o.max||T));g.gain.setValueAtTime(v*0.35,t0);g.gain.linearRampToValueAtTime(v,t0+T*0.45);g.gain.linearRampToValueAtTime(v*0.3,t0+T+0.4);g.connect(p);tail=p;}
    tail.connect(AU.BUS.sfx);const rv=A.createGain();rv.gain.value=0.3;tail.connect(rv);rv.connect(AU.BUSR.sfx);cur={g,t0,L:score(st,T,o),i:0};AU.duck(o.far?0.35:0.06,T+(o.far?0:0.25),t0-0.05);pump();return true;}
  // called every 25 ms: book what is due in the next quarter second, at most a handful of notes a time
  function pump(){if(!cur)return;const now=AU.A.currentTime;let n=0;while(cur.i<cur.L.length&&cur.t0+cur.L[cur.i][0]<now+0.26&&n<5){const [t,f]=cur.L[cur.i++],at=cur.t0+t;if(at<now-0.12)continue;cur.g._t=Math.max(at,now+0.004);try{f(cur.g);}catch(e){console.error(e);}n++;}if(cur.i>=cur.L.length)cur=null;}
  function stop(l=0.25){if(!cur)return;const g=cur.g,t=AU.A.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,l/3);AU.duck(1,0,t);cur=null;}
  return {X,play,pump,stop,score,F,wire(){const f0=AU.ambTick;AU.ambTick=()=>{pump();if(f0)f0();};},get on(){return !!cur;}};})();
// the trip that has just begun: how long until his feet are on the ground
function tripSong(b){const st=b.style;if(st==='santa'||b.tune)return;b.tune=1;const L=LAND[st]||LAND.tunnel;TRIP.play(st,Math.max(1.2,b.max*CL_B-b.t+L.hit-0.05));}
const PASS_TUNE={octo:'octo',ray:'ray',serpent:'dragon',snail:'snail',saucer:'beam',whale:'whale'};
function passSong(n,max,d){if(PASS_TUNE[n]&&!TRIP.on)TRIP.play(PASS_TUNE[n],Math.min(6.5,max*0.6),{far:1,dir:d,max});}
