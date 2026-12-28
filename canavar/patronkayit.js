/* ---------- the planets' own rulers, entered in the game's books ---------- */
for(const id in BOSS_X)if(MS_GENOMES[id]&&!ENEMY_DRAW[id])ENEMY_DRAW[id]=1;
Object.assign(SPELL_LOOK,{cakeQueen:'cream',drMolar:'tooth',puppet:'card',widow:'web',piggy:'coin',scrapKing:'sock'});
Object.assign(SPELL_COL,{cream:'#ffc0e0',tooth:'#fff0cc',card:'#ff6a78',sock:'#ff6a9a'});
Object.assign(BOSS_HAND,{cakeQueen:[22,16],drMolar:[17,16],puppet:[18,17],widow:[15,20],piggy:[19,17],scrapKing:[20,19]});
Object.assign(BOSS_SHOT,{cakeQueen:{n:3,gap:0.42,at:(e,i)=>bsAt(e,[[-27,4],[0,4],[27,4]][i%3])},drMolar:{n:4,gap:0.3,at:(e,i)=>bsAt(e,[(i-1.5)*3.4,-12])},puppet:{n:4,gap:0.36,at:(e,i)=>bsAt(e,[(i%2?1:-1)*22,-2])},widow:{n:4,gap:0.38,at:(e,i)=>bsAt(e,[(i%2?1:-1)*24,-26])},piggy:{n:4,gap:0.28,at:(e,i)=>bsAt(e,[(i%3-1)*8,9])},scrapKing:{n:3,gap:0.42,at:(e,i)=>bsAt(e,[(i%3-1)*8,8])}});
for(const id of ['cakeQueen','drMolar','piggy','scrapKing'])BOSS_WALKERS.add(id);
/* what the crowd throws, now that everybody has something of their own */
for(const [look,ids] of Object.entries({dice:'dicey roulettey chippy',pill:'pilly germy',gum:'gumballer gumbear lolly',pickle:'pickler burger',disc:'vinyly cassette',needle:'sewmachine syringey drippy',note:'pianola trumpeter speakey metronomy',gear:'cogling tinbot topsy',button:'buttony ragdoll patchbear',popcorn:'popcorn',sock:'sockpup',card:'cardjack',tooth:'molar',cream:'clown jackbox cupcake'}))for(const id of ids.split(' '))if(MS_NEW[id])SPELL_LOOK[id]=look;else console.warn('no such guest',id);
Object.assign(SPELL_COL,{dice:'#ff5a6a',pill:'#8af0ff',gum:'#ff7ac8',pickle:'#a8dc4a',disc:'#a88aff',needle:'#d8e8ff',note:'#ffd05a',gear:'#ffc070',button:'#7ad0ff',popcorn:'#fff0b0'});

