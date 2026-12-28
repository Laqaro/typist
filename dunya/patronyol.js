/* ================= THE ROAD OF RULERS =================
   Every fifth planet has a ruler, and the rulers stand in one fixed line: the soft green one that looks like a dessert first, the one
   that is nothing but teeth and eyes last. Each has a home of its own that never changes: the same sky, the same hills, the same
   floor every time anybody gets that far. After the last one the line starts again, and nobody has gone easy on you.
     key  the kind of planet underneath (words, weather, what the ground does)
     st   the face of the planet, below, in the same words diyar.js uses
     sd   the seed that is always used here
     kin  who else may be on this planet: small | big */
{const N=['s0','s1','s2','far','mid','near','g0','g1','a1','a2','gl'],p=s=>Object.fromEntries(s.split(' ').map((c,i)=>[N[i],'#'+c]));
Object.assign(STR,{
  kSlime:{day:1,pal:[p('2a92a8 74d0b8 f2ffb8 8ed870 60bc4a 3c963c b4e85a 62a840 ffd23a ff7ab0 d8ff7a')],sky:['clouds'],bod:['ring','moon'],terr:[['goo'],['goo'],['goo']],flo:['tube','anemone','mush','anemone'],gr:'goo',por:['mouth'],lamp:['jelly'],fx:'spore',mark:['sleeper']},
  kSpore:{day:1,pal:[p('a8486a f08a5a ffe8a8 e09a5c b86a40 7e4430 c8a45e 86603c ff5a3a ffd84a ffe08a')],sky:['dusk'],bod:['moon','twin'],terr:[['shroom'],['shroom'],['shroom']],flo:['mush','mush','fern','pod'],gr:'swamp',por:['mouth'],lamp:['bug'],fx:'spore',mark:['sleeper']},
  kVault:{day:1,pal:[p('8a2a78 e8588c ffe0a8 e07a92 b44a78 74285a 2e9464 1c6446 ffcf3a ff8aa8 ffe08a')],sky:['stars'],bod:['chipb','moon'],terr:[['casino'],['casino'],['casino']],flo:['coinp','cardp','coinp'],gr:'felt',por:['ring'],lamp:['lantern'],fx:'shard',mark:['vending']},
  kCake:{day:1,pal:[p('ee6cae ffa6d2 fff2dc ffc6de f298c0 cc6494 fff4f6 fcc8da ff4a7a ffe05a fff0c0')],sky:['clouds'],bod:['donut'],terr:[['cake'],['cake'],['cake']],flo:['gummy','lolli','gummy'],gr:'icing',por:['mouth'],lamp:['lantern'],fx:'spore',mark:['couch']},
  kWash:{day:1,pal:[p('3e8eb0 8accd4 fff0c4 b8ae94 8e8474 5a5250 a9bcc0 647a86 ffb82a 5ad0e8 ffe6a0')],sky:['clouds'],bod:['capb'],terr:[['yard'],['yard'],['yard']],flo:['gearf','tapp','gearf'],gr:'yard',por:['tv'],lamp:['drone'],fx:'bubble',mark:['vending']},
  kFrost:{day:1,pal:[p('2e74cc 7ec4f4 f0fcff aadaf6 74b2e0 4684c0 f8fdff c2e0f4 5af0ff ffb84a d8f8ff')],sky:['aurora'],bod:['moon','ring'],terr:[['crystal','spire'],['crystal'],['crystal']],flo:['crystal','pine','crystal'],gr:'snow',por:['rift'],lamp:['orb'],fx:'snow',mark:['sleeper']},
  kStage:{day:1,pal:[p('5a1840 b83448 ffc88a b84a4c 8a2c40 54182c d8a068 8e5a3c ffc83a ff4a5a ffd890')],sky:['stars'],bod:['disco','moon'],terr:[['fair'],['fair'],['toys']],flo:['jack','balloonp','jack'],gr:'stage',por:['door'],lamp:['lantern'],fx:'dust',mark:['sign','couch']},
  kClinic:{day:1,pal:[p('3aa8b0 98e2da f6fff8 b6e2d8 86c4bc 569a98 f6fdfa c0dcd6 ff4a64 5af0a8 d8fff0')],sky:['bands'],bod:['pillb','moon'],terr:[['clinic'],['clinic'],['clinic']],flo:['tooth','dripp','tooth'],gr:'ward',por:['door'],lamp:['orb'],fx:'dust',mark:['couch','vending']},
  kBook:{pal:[p('2a1c66 6a44b0 ffc4d8 8a66bc 664a9c 3a2668 e0ccaa 967a68 c86aff ffc83a e8b0ff')],sky:['nebula'],bod:['face','moon'],terr:[['books'],['books'],['books']],flo:['pinwheel','tube','pinwheel'],gr:'ruled',por:['door'],lamp:['lantern'],fx:'glyph',mark:['tower','pyramid']},
  kDeep:{pal:[p('063a70 1484ac a0fff0 3a9cb0 24789a 125070 a8c8b0 5a8a88 ff7aa8 ffb02a 8af8ff')],sky:['water'],bod:['moon'],terr:[['coral'],['coral'],['coral']],flo:['coral','anemone','coral'],gr:'sand',por:['mouth'],lamp:['jelly'],fx:'bubble',mark:['shell','skeleton']},
  kWeb:{pal:[p('10081e 3e1c56 e0a8f0 6e4a86 4e2e66 26143a 8a7696 4a3a5c ff3a6a c86aff f0c8ff')],sky:['nebula'],bod:['broken','moon'],terr:[['web'],['web'],['web']],flo:['cocoon','cocoon','mush'],gr:'swamp',por:['rift'],lamp:['orb'],fx:'dust',mark:['skeleton','tower']},
  kGrave:{pal:[p('06101c 143a48 7affd0 2c5a62 1e4450 0e2632 5c7078 2c3e4a 4affb8 a86aff a0ffe0')],sky:['stars'],bod:['moon','broken'],terr:[['bones','city'],['bones'],['bones']],flo:['hand','tube','bonesp'],gr:'tiles',por:['ring'],lamp:['orb'],fx:'dust',mark:['skeleton']},
  kPit:{pal:[p('0e0206 5a0c14 ff7a2a 7a1c1e 561216 2a080e 4a2020 240e12 ffb02a ff3a2a ffce5a')],sky:['rays'],bod:['giant','broken'],terr:[['volcano'],['volcano','spire'],['spire','volcano']],flo:['bonesp','crystal','bonesp'],gr:'basalt',por:['mouth'],lamp:['lantern'],fx:'ember',mark:['pyramid','skeleton']},
  kVoid:{pal:[p('030008 1c0436 ff4ab8 4a1270 320a54 18042e 2a1444 12061f c86aff ff4ab8 d890ff')],sky:['void'],bod:['giant','ring'],terr:[['float'],['float'],['flesh','float']],flo:['eyestalk','tongue','crystal'],gr:'flesh',por:['mouth'],lamp:['jelly'],fx:'shard',mark:['cube']},
});}
const ROAD=[
  {id:'slimeKing',key:'moss',st:'kSlime',sd:7101,kin:'slime gumbear yolk snail jelly | toad cheese'},
  {id:'shroomKing',key:'moss',st:'kSpore',sd:7202,kin:'shroom sporeball snail beetle | plant mossgolem'},
  {id:'piggy',key:'library',st:'kVault',sd:7303,kin:'chippy dicey bulbhead lolly | mimic slotty roulettey'},
  {id:'cakeQueen',key:'cave',st:'kCake',sd:7404,kin:'cupcake candle floss lolly popcorn | ginger gumbear'},
  {id:'scrapKing',key:'cave',st:'kWash',sd:7505,kin:'brushy soapbar tirey batteryy sockpup | binny boiler'},
  {id:'yeti',key:'ice',st:'kFrost',sd:7606,kin:'yeticub snowball icicle penguin | snowman icewisp'},
  {id:'puppet',key:'cave',st:'kStage',sd:7707,kin:'ragdoll buttony topsy sockpup | jackbox nutcrack clown'},
  {id:'drMolar',key:'library',st:'kClinic',sd:7808,kin:'molar pilly syringey germy lippy | toothpasty drippy'},
  {id:'tome',key:'library',st:'kBook',sd:7909,kin:'book paperbat lettersprite bookmark | scrollworm lexgolem'},
  {id:'kraken',key:'sunken',st:'kDeep',sd:8010,kin:'octopus squid jelly piranha | angler eel'},
  {id:'widow',key:'moss',st:'kWeb',sd:8111,kin:'spider tick strider mosquito | cocoony brimspider'},
  {id:'lich',key:'crypt',st:'kGrave',sd:8212,kin:'skull bonepile soulflame lanternghost | zombie coffin mummy'},
  {id:'demon',key:'hell',st:'kPit',sd:8313,kin:'imp embers flame hound | fiend hellknight brimgolem'},
  {id:'voidEye',key:'void',st:'kVoid',sd:8414,kin:'eye lavaeye voidling starborn | gazer horror devourer'},
];
const roadOf=n=>n>0&&n%ROOMS_PER_FLOOR===0?ROAD[(n/ROOMS_PER_FLOOR-1)%ROAD.length]:null;
// how many times the whole line has been walked already
const roadLap=n=>Math.floor((Math.ceil(n/ROOMS_PER_FLOOR)-1)/ROAD.length);
const themeIx=k=>THEMES.findIndex(t=>t.key===k);
