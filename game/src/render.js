// Procedural SVG art: chapel backdrop, hero, enemies, card icons. No external assets.
const P = {
  flame:'#ff8a2e', gold:'#ffd23d', ember:'#ff5a2e', smoke:'#8d7d6b', veil:'#b07fe8',
  steel:'#c9d4dc', green:'#8fce5a', blue:'#6fa8c9', red:'#e84a35', bone:'#efe3c8', dark:'#241207'
};
function iconPaths(icon){
  const f=P.flame,g=P.gold,e=P.ember,s=P.steel,v=P.veil,gr=P.green,b=P.blue,r=P.red,bn=P.bone;
  const flame=(x,y,sc,c)=>`<path d="M${x} ${y} C ${x-14*sc} ${y-16*sc}, ${x-4*sc} ${y-30*sc}, ${x} ${y-44*sc} C ${x+5*sc} ${y-30*sc}, ${x+15*sc} ${y-17*sc}, ${x} ${y}Z" fill="${c}"/>`;
  switch(icon){
    case 'flame': case 'inferno': case 'eternal': case 'pyre': return flame(50,82,1.5,e)+flame(50,82,1.0,f)+flame(50,82,.55,g);
    case 'spark': case 'stoke': case 'kindle': return flame(50,84,1.25,f)+flame(50,84,.7,g)+`<circle cx="28" cy="38" r="4" fill="${g}"/><circle cx="72" cy="30" r="3" fill="${f}"/><circle cx="66" cy="58" r="3" fill="${g}"/>`;
    case 'shield': case 'armor': case 'grate': return `<path d="M50 12 L80 24 V52 C80 72 66 84 50 92 C34 84 20 72 20 52 V24Z" fill="${b}" stroke="${bn}" stroke-width="4"/><path d="M50 24 V80 M32 40 H68" stroke="${bn}" stroke-width="5"/>`;
    case 'arc': case 'wind': return `<path d="M14 74 Q50 8 88 66" fill="none" stroke="${f}" stroke-width="9" stroke-linecap="round"/>${flame(88,72,.8,e)}${flame(16,80,.7,g)}`;
    case 'coals': case 'coal': return `<circle cx="36" cy="62" r="19" fill="#3a2418"/><circle cx="64" cy="56" r="16" fill="#2c1a10"/><circle cx="36" cy="62" r="8" fill="${e}"/><circle cx="64" cy="56" r="6" fill="${f}"/>${flame(50,46,.7,f)}`;
    case 'lash': return `<path d="M18 84 Q60 70 44 40 Q34 18 78 14" fill="none" stroke="${e}" stroke-width="8" stroke-linecap="round"/>${flame(80,26,.8,g)}`;
    case 'lantern': case 'last': return `<rect x="34" y="26" width="32" height="48" rx="7" fill="#2c1a10" stroke="${g}" stroke-width="4"/>${flame(50,66,.85,f)}<path d="M42 26 Q50 10 58 26" fill="none" stroke="${g}" stroke-width="4"/><path d="M28 84 H72" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`;
    case 'brand': return `<circle cx="50" cy="52" r="26" fill="none" stroke="${e}" stroke-width="7"/>${flame(50,66,.9,f)}`;
    case 'smoke': case 'veil': return `<path d="M22 70 Q14 44 38 40 Q36 18 58 20 Q82 22 76 44 Q92 56 78 72 Q50 84 22 70Z" fill="${P.smoke}" opacity=".9"/><circle cx="44" cy="52" r="4" fill="${g}"/><circle cx="62" cy="52" r="4" fill="${g}"/>`;
    case 'oil': return `<path d="M50 14 C50 14 24 46 24 64 a26 22 0 0 0 52 0 C76 46 50 14 50 14Z" fill="#5a4a1c" stroke="${g}" stroke-width="3"/>${flame(50,78,.6,f)}`;
    case 'bell': return `<path d="M50 16 a26 26 0 0 1 26 26 c0 16 6 22 10 26 H14 c4-4 10-10 10-26 a26 26 0 0 1 26-26Z" fill="${g}" stroke="#8a5a10" stroke-width="3"/><circle cx="50" cy="80" r="8" fill="#8a5a10"/>`;
    case 'hands': case 'heart': case 'breath': return `<path d="M50 84 C20 60 16 34 34 24 C46 18 50 30 50 34 C50 30 54 18 66 24 C84 34 80 60 50 84Z" fill="${r}"/>${flame(50,66,.65,g)}`;
    case 'wick': case 'dart': return `<path d="M16 84 L78 22" stroke="${s}" stroke-width="6" stroke-linecap="round"/><path d="M78 22 L58 26 L74 42Z" fill="${g}"/>${flame(24,80,.7,f)}`;
    case 'mirror': return `<ellipse cx="50" cy="48" rx="27" ry="34" fill="${b}" stroke="${g}" stroke-width="5"/><path d="M36 66 Q50 30 66 34" stroke="#eaf6ff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'hour': return `<path d="M30 14 H70 M30 86 H70 M36 14 C36 38 64 42 64 50 C64 58 36 62 36 86 M64 14 C64 38 36 42 36 50 C36 58 64 62 64 86" stroke="${bn}" stroke-width="5" fill="none"/>${flame(50,84,.55,f)}`;
    case 'chapel': case 'collapse': return `<path d="M50 8 L64 30 H82 V88 H18 V30 H36Z" fill="#4a3423" stroke="${bn}" stroke-width="3"/><path d="M42 88 V58 a8 10 0 0 1 16 0 V88Z" fill="${f}"/><circle cx="50" cy="40" r="7" fill="${g}"/>`;
    case 'phoenix': return `<path d="M50 88 C38 66 20 62 12 40 C28 44 34 38 36 26 C44 36 48 32 50 16 C52 32 56 36 64 26 C66 38 72 44 88 40 C80 62 62 66 50 88Z" fill="${e}"/><circle cx="50" cy="52" r="9" fill="${g}"/>`;
    case 'doubt': return `<circle cx="50" cy="50" r="30" fill="none" stroke="${v}" stroke-width="6"/><text x="50" y="66" font-size="42" text-anchor="middle" fill="${v}" font-family="Georgia">?</text>`;
    case 'book': return `<path d="M50 26 C38 16 22 16 14 20 V80 C22 76 38 76 50 86 C62 76 78 76 86 80 V20 C78 16 62 16 50 26Z" fill="${bn}" stroke="#8a5a34" stroke-width="3"/><path d="M50 26 V86" stroke="#8a5a34" stroke-width="3"/>${flame(50,58,.6,f)}`;
    case 'bowl': return `<path d="M14 44 H86 a36 30 0 0 1-72 0Z" fill="${g}"/><circle cx="36" cy="38" r="9" fill="#ffe9a8"/><circle cx="56" cy="34" r="10" fill="${g}"/><circle cx="70" cy="40" r="7" fill="#ffe9a8"/>`;
    default: return flame(50,84,1.3,f)+flame(50,84,.75,g);
  }
}
export function cardArt(icon, rarity){
  const bg={starter:'#5a2c14',common:'#4a2410',uncommon:'#23404a',rare:'#6b4a08',curse:'#33203f'}[rarity]||'#4a2410';
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="${bg}"/><circle cx="50" cy="52" r="40" fill="#ffffff14"/>${iconPaths(icon)}</svg>`;
}
export function heroArt(){
  return `<svg viewBox="0 0 200 230" width="190" height="218">
    <ellipse cx="100" cy="216" rx="62" ry="12" fill="#000" opacity=".45"/>
    <path d="M100 34 C66 44 54 84 58 130 L48 208 H152 L142 130 C146 84 134 44 100 34Z" fill="#31465e"/>
    <path d="M100 34 C76 42 64 76 66 120 L60 208 H140 L134 120 C136 76 124 42 100 34Z" fill="#3f5a78"/>
    <path d="M58 208 L74 108 H126 L142 208Z" fill="#2a3d54" opacity=".7"/>
    <circle cx="100" cy="66" r="27" fill="#e8c39a"/>
    <path d="M70 66 a30 30 0 0 1 60 0 l6-14 a38 34 0 0 0-72 0Z" fill="#24374e"/>
    <circle cx="90" cy="66" r="3.4" fill="#241207"/><circle cx="110" cy="66" r="3.4" fill="#241207"/>
    <path d="M91 80 Q100 86 109 80" stroke="#8a5a34" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M74 44 Q100 30 126 44" stroke="#ffb347" stroke-width="5" fill="none"/>
    <rect x="84" y="104" width="32" height="10" rx="4" fill="#c98f3d"/>
    <path d="M138 118 Q166 128 168 156" stroke="#e8c39a" stroke-width="13" fill="none" stroke-linecap="round"/>
    <g><rect x="150" y="148" width="36" height="50" rx="8" fill="#241207" stroke="#ffd23d" stroke-width="3.5"/>
    <path d="M168 190 C156 176 162 162 168 152 C174 162 180 176 168 190Z" fill="#ff8a2e"/>
    <path d="M168 188 C162 178 165 170 168 164 C171 170 174 178 168 188Z" fill="#ffd23d"/>
    <circle cx="168" cy="173" r="26" fill="#ffb347" opacity=".22"/></g>
    <path d="M62 118 Q42 140 48 168" stroke="#e8c39a" stroke-width="13" fill="none" stroke-linecap="round"/>
    <rect x="34" y="160" width="30" height="42" rx="4" fill="#7a2c14" stroke="#ffd98a" stroke-width="2.5" transform="rotate(-10 49 181)"/>
    <text x="49" y="188" font-size="20" text-anchor="middle" fill="#ffd23d">♨</text>
  </svg>`;
}
const BODIES={
  acolyte:['#4a3423','#6b4a2c','☠'],hound:['#5a2410','#8a3a16','♨'],gargoyle:['#3c4450','#5a6675','♜'],
  wraith:['#3a2c4e','#5a4680','☾'],bell:['#5a4416','#8a6a24','♪'],wax:['#7a6a4a','#a8905e','✚'],
  inquisitor:['#5e1616','#8a2424','⚖'],rat:['#4e4238','#6e5e4e','☁'],moth:['#4a3a5e','#7a5e9e','◍'],
  boss:['#2c1420','#5e1e2e','♛']
};
export function enemyArt(kind,boss=false){
  const [dark,light,glyph]=BODIES[kind]||BODIES.acolyte;
  const w=boss?250:196,h=boss?252:200;
  const wings=(kind==='gargoyle'||kind==='moth'||boss)?`<path d="M70 92 Q8 40 16 118 Q44 104 62 128Z" fill="${dark}"/><path d="M130 92 Q192 40 184 118 Q156 104 138 128Z" fill="${dark}"/>`:'';
  const horns=(kind==='hound'||kind==='boss'||kind==='gargoyle')?`<path d="M72 52 Q52 22 66 8 Q80 30 86 44Z" fill="#efe3c8"/><path d="M128 52 Q148 22 134 8 Q120 30 114 44Z" fill="#efe3c8"/>`:'';
  const crown=boss?`<path d="M72 34 L82 10 L96 28 L104 6 L114 28 L126 10 L130 36Z" fill="#ffd23d" stroke="#8a5a10" stroke-width="2"/>`:'';
  const ears=kind==='rat'?`<circle cx="66" cy="46" r="17" fill="${light}"/><circle cx="134" cy="46" r="17" fill="${light}"/><circle cx="66" cy="46" r="8" fill="#c98a8a"/><circle cx="134" cy="46" r="8" fill="#c98a8a"/>`:'';
  // kind-specific props so each enemy reads at a glance
  const props={
    bell:`<g><path d="M158 60 a20 20 0 0 1 20 20 c0 12 5 17 8 20 h-56 c3-3 8-8 8-20 a20 20 0 0 1 20-20Z" fill="#ffd23d" stroke="#8a5a10" stroke-width="3" transform="translate(-8,-6)"/><circle cx="150" cy="102" r="6" fill="#8a5a10"/></g>`,
    hound:`<path d="M64 58 L40 30 L78 40Z M136 58 L160 30 L122 40Z" fill="${dark}"/><ellipse cx="100" cy="96" rx="17" ry="12" fill="${dark}"/><circle cx="100" cy="90" r="5" fill="#241207"/>`,
    wraith:`<path d="M58 196 l12-20 12 20 12-20 12 20 12-20 12 20 12-20 12 20Z" fill="${dark}" opacity=".85"/><circle cx="100" cy="52" r="10" fill="none" stroke="#b07fe8" stroke-width="3"/>`,
    inquisitor:`<path d="M100 108 v44 M84 124 h32" stroke="#ffd23d" stroke-width="6" stroke-linecap="round"/><path d="M66 40 h68 l-8 18 h-52Z" fill="#8a2424"/>`,
    wax:`<path d="M74 44 q4 26-4 34 M126 44 q-4 30 4 40 M100 38 q2 20-3 28" stroke="#e8dcc0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    moth:`<circle cx="46" cy="86" r="13" fill="#ffd98a" opacity=".55"/><circle cx="154" cy="86" r="13" fill="#ffd98a" opacity=".55"/><path d="M86 48 Q70 22 54 20 M114 48 Q130 22 146 20" stroke="#efe3c8" stroke-width="4" fill="none"/>`,
    acolyte:`<path d="M64 52 a36 36 0 0 1 72 0 l-10-26 a42 38 0 0 0-52 0Z" fill="#2c1a10"/>`,
    boss:`<path d="M40 150 Q100 118 160 150 L152 196 H48Z" fill="#5e1e2e" opacity=".8"/><path d="M100 116 l10 22-10 14-10-14Z" fill="#ffd23d"/>`,
  }[kind]||'';
  return `<svg viewBox="0 0 200 210" width="${w}" height="${h}">
    <ellipse cx="100" cy="198" rx="64" ry="11" fill="#000" opacity=".45"/>${wings}
    <path d="M100 36 C64 46 52 92 58 140 L46 196 H154 L142 140 C148 92 136 46 100 36Z" fill="${dark}"/>
    <path d="M100 44 C74 52 64 92 68 136 L60 196 H140 L132 136 C136 92 126 52 100 44Z" fill="${light}"/>
    ${ears}${horns}${crown}
    <circle cx="100" cy="76" r="30" fill="${dark}"/>
    <circle cx="88" cy="74" r="5.5" fill="#ffb347"/><circle cx="112" cy="74" r="5.5" fill="#ffb347"/>
    <circle cx="88" cy="74" r="2.2" fill="#fff2cc"/><circle cx="112" cy="74" r="2.2" fill="#fff2cc"/>
    <path d="M84 94 Q100 86 116 94" stroke="#ffb347" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M90 92 l4 9 4-8 M104 92 l4 9 4-8" fill="#efe3c8"/>
    <text x="100" y="152" font-size="40" text-anchor="middle" fill="#ffd98a" opacity=".92">${glyph}</text>${props}
    <path d="M58 128 Q34 146 40 172 M142 128 Q166 146 160 172" stroke="${dark}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M72 196 Q78 168 100 166 Q122 168 128 196Z" fill="#ff5a2e" opacity=".55"/>
  </svg>`;
}
export function backdrop(){
  let windows='',embers='';
  for(let i=0;i<7;i++){const x=90+i*165;windows+=`<path d="M${x} 470 V210 a44 70 0 0 1 88 0 V470Z" fill="#ff9a2e" opacity="${0.10+ (i%3)*0.045}"/><path d="M${x+44} 150 V470 M${x} 300 H${x+88}" stroke="#120806" stroke-width="7" opacity=".65"/>`;}
  for(let i=0;i<26;i++){const x=(i*173)%1280,y=640-((i*97)%560),s=2+(i%4);embers+=`<circle cx="${x}" cy="${y}" r="${s}" fill="#ffb347" opacity="${.35+(i%5)*.12}"/>`;}
  return `<div class="backdrop"><svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
    <rect width="1280" height="720" fill="none"/>${windows}
    <path d="M0 720 L0 560 Q320 505 640 545 Q960 505 1280 560 L1280 720Z" fill="#160a05" opacity=".88"/>
    <path d="M0 585 Q320 532 640 570 Q960 532 1280 585" stroke="#ff8a2e" stroke-width="3" fill="none" opacity=".35"/>
    <g opacity=".5" fill="#0d0503"><rect x="596" y="70" width="88" height="150" rx="8"/><path d="M640 22 L676 78 H604Z"/><circle cx="640" cy="128" r="26" fill="#ffb347" opacity=".5"/></g>
    ${embers}</svg></div>`;
}
export const NODE_ICON={battle:'⚔',elite:'☠',rest:'♨',shop:'◉',event:'?',boss:'♛',start:'🕯'};
