/* ================= CANAVAR STÜDYOSU 3: oyuna bağlantı =================
   Every monster kind of the game is drawn from its genome. The genome's way of moving is taken from the
   game's own movement data, so the drawing walks, hops, flies or swims exactly as the monster travels. */
const MS_SELF=new Set(['step','stomp','waddle','skitter','flap']),MS_OWN=new Set(),MS_SPEC={};
{const MV={flap:'fly',drift:'drift',hover:'hover',hop:'hop',slither:'slither',skitter:'walk',stomp:'walk',waddle:'walk',step:'walk'};
 for(const id in MS_GENOMES){const ET=ETYPES.find(x=>x.id===id);if(!ET&&!ENEMY_DRAW[id])continue;const K=(ET&&ET.kit)||{},G=Object.assign(JSON.parse(JSON.stringify(MS_GENOMES[id])),{id}),mv=MOVE_STYLE[id]||K.mv;
   if((K.w||mv==='flap')&&!G.wings)G.wings={type:'insect',size:0.8,n:2};
   G.move=K.mk==='swim'&&!(G.legs&&G.legs.n)?'swim':mv==='dart'?(G.wings?'fly':'drift'):MV[mv]||(K.mk==='burrow'?'walk':G.move||MS_AMOVE[G.arch]);
   if(G.move==='fly'&&!G.wings)G.move='drift';
   G.scale=1;const S=msCompile(G);S.sc=1;MS_SPEC[id]=S;delete FACE[id];MS_OWN.add(id);
   ENEMY_DRAW[id]=(c,col,T,lx,ly,blink,t,e)=>msDraw2(c,S,col,T,lx,ly,blink,t,e);}}
// everybody with a front and a back end is drawn looking left; the game mirrors them when the wizard stands to the right. a comet is drawn the other way round
for(const id of 'worm cryptworm sandworm leech caterpillar centipede snail glowworm snake rat dragonfly eel shark salamander lavaslug rubberduck yarnball seal licker teapot vinegrabber seahorse narwhal orca whale drippy vinyly toadelder papercrane'.split(' '))if(MS_SPEC[id])FACE[id]='side';
if(MS_SPEC.comet)FACE.comet='sideR';
