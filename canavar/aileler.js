/* ================= AİLELER: kim hangi gezegende yaşar =================
   Every planet has a population of its own. A planet with a theme (dunya/diyar.js) uses its family from here; the eight
   first planets use FLOOR_CROWD. Each list is a size class of the waves; the rarer a kind, the fewer lists it is on. */
{const MOVE={skip:'step',boing:'hop',spring:'hop',plop:'hop',leap:'hop',tumble:'hop',cartwheel:'hop',slide:'slither',snake:'slither',inch:'slither',scuttle:'skitter',jitter:'skitter',creep:'skitter',prowl:'skitter',stomp:'stomp',swagger:'stomp',march:'step',strut:'step',lurch:'waddle',hobble:'waddle',waddle:'waddle',heave:'stomp',twirl:'drift',flutter:'flap',swoop:'flap',glide:'flap',dart:'dart',zigzag:'dart'},
   SPAWN={hang:'drop',float:'fade',haunt:'fade',orbit:'portal',dart:'swoop',flutter:'swoop',swoop:'swoop',glide:'swoop',zigzag:'swoop',stomp:'thud',heave:'thud'};
 for(const id in MS_NEW){const [,kit,tr]=MS_NEW[id],[c,d,a,r,mk,g,,,,spell]=kit.split(' '),mv=MOVE[g]||(mk==='fly'?'hover':'step'),K={id,c,d,a,r:+r,mk,mv,spell,tr};
   ETYPES.push({id,color:c,dark:d,acc:a,r:+r,kit:K});MOVE_STYLE[id]=mv;if(SPAWN[g])SPAWN_STYLE[id]=SPAWN[g];SPELL_LOOK[id]=spell;SPELL_BY[spell]=(SPELL_BY[spell]?SPELL_BY[spell]+' ':'')+id;TRAITS[id]=Object.assign({},tr);}}
const FAMILIES=Object.fromEntries(Object.entries({
  candy:'lolly floss popcorn firefly bubblesprite | cupcake gumbear snail caterpillar slime cheese | ginger patchbear gumballer',
  food:'yolk chili pizzabat popcorn cornling housefly | cheese sushi cupcake plunger toasty crab pickler | burger boiler',
  fair:'balloony popcorn floss lolly topsy dicey vinyly | clown jackbox cardjack cupcake tinbot | carousel slotty nutcrack gumballer',
  flesh:'molar heartling eye germy leech tick lippy | brainy licker horror ghoul gazer stomacho | devourer jarhead',
  toys:'topsy ragdoll buttony rubberduck alarmy dicey | tinbot jackbox sockpup clown drumling | nutcrack patchbear carousel gumballer',
  soap:'rubberduck soapbar brushy bubblesprite starfish crab lippy | plunger frog octopus cube penguin toothpasty | tubby whale',
  paper:'papercrane pencily quillbird lettersprite paperbat inkblot | scrunch stapler scrollworm bookmark cardjack | lexgolem cabinet pianola',
  yarn:'yarnball buttony ragdoll dustmoth icemoth | sockpup yeticub owl snail caterpillar | patchbear sewmachine',
  gears:'cogling alarmy topsy cricket beetle batteryy | teapot tinbot hourglass centipede metronomy | boiler lexgolem knight sewmachine',
  neon:'cassette bulbhead starborn glitch phoney embers vinyly | gazer cube tvhead runeorb jelly | arcadey speakey',
  screens:'cctv phoney glitch bulbhead cassette eye batteryy | tvhead cube gazer echo runeorb | arcadey monolith fridgy',
  web:'housefly tick bat mosquito dustmoth strider | cocoony spider centipede brimspider bonepile | gargoyle mossgolem',
  clinic:'pilly syringey germy molar eye heartling lippy | brainy zombie mummy cocoony leech drippy stomacho | jarhead fridgy',
  casino:'dicey chippy bulbhead imp lolly | cardjack mimic clown jackbox cheese roulettey | slotty arcadey gumballer pianola',
  desert:'cowskull vulty tick beetle snake crow tumbly | cactling scorpy pangolin centipede hourglass bonepile | sandworm oreling',
  harvest:'cornling turnipy crow mole cricket housefly tumbly | pumpkiny spider caterpillar plant ghost hayball pickler | scarecrow mossgolem',
  junk:'tirey toasty housefly rockling rat phoney batteryy | binny stapler tinbot plunger toad hound | fridgy boiler cabinet sewmachine',
  concert:'drumling trumpeter cassette bulbhead cricket soulflame vinyly lippy | metronomy clown banshee runeorb toad | speakey arcadey carousel pianola'}).map(([k,v])=>[k,v]));
const FAM_IX={};// strain → indexes into ETYPES by size class
for(const k in FAMILIES){const [s,b,h]=FAMILIES[k].split('|').map(l=>[...new Set(l.trim().split(/\s+/).map(x=>IX(x)))]);if([...s,...b,...h].includes(-1))console.warn('aile eksik',k,FAMILIES[k]);FAM_IX[k]={small:s,big:b,huge:h};}
// the population of the planet on screen
const KIN_IX={};for(const r of ROAD){const [s,b]=r.kin.split('|').map(l=>l.trim().split(/\s+/).map(x=>IX(x)));if([...s,...b].includes(-1))console.warn('yol eksik',r.id,r.kin);KIN_IX[r.id]={small:s,big:b,huge:b};}
function crowdNow(){const rd=G&&roadOf(planetNo(G));if(rd)return KIN_IX[rd.id];const D=dimNow();return D&&D.st&&FAM_IX[D.st]||ROSTER[thIdx()];}
