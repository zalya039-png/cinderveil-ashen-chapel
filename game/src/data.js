// Cinderveil data: cards, enemies, relics, events. All names/art original.
export const CARDS = {
  // starter
  ember_strike:{name:"Ember Strike",cost:1,type:"Attack",rarity:"starter",icon:"flame",text:"Deal 6 damage.",up:"Deal 9 damage.",dmg:6,upDmg:9,target:true},
  veil_guard:{name:"Veil Guard",cost:1,type:"Skill",rarity:"starter",icon:"shield",text:"Gain 5 Block.",up:"Gain 8 Block.",block:5,upBlock:8},
  kindle:{name:"Kindle",cost:1,type:"Attack",rarity:"starter",icon:"spark",text:"Deal 3 damage. Apply 2 Burn.",up:"Deal 4 damage. Apply 3 Burn.",dmg:3,upDmg:4,burn:2,upBurn:3,target:true},
  // common attacks
  cinder_arc:{name:"Cinder Arc",cost:1,type:"Attack",rarity:"common",icon:"arc",text:"Deal 4 damage to ALL enemies.",up:"Deal 6 damage to ALL enemies.",dmg:4,upDmg:6,aoe:true},
  twin_coals:{name:"Twin Coals",cost:1,type:"Attack",rarity:"common",icon:"coals",text:"Deal 3 damage twice.",up:"Deal 4 damage twice.",dmg:3,upDmg:4,hits:2,target:true},
  ash_lash:{name:"Ash Lash",cost:1,type:"Attack",rarity:"common",icon:"lash",text:"Deal 5 damage. Apply 1 Weak.",up:"Deal 7 damage. Apply 2 Weak.",dmg:5,upDmg:7,weak:1,upWeak:2,target:true},
  lantern_thrust:{name:"Lantern Thrust",cost:2,type:"Attack",rarity:"common",icon:"lantern",text:"Deal 12 damage.",up:"Deal 16 damage.",dmg:12,upDmg:16,target:true},
  searing_brand:{name:"Searing Brand",cost:1,type:"Attack",rarity:"common",icon:"brand",text:"Deal 4 damage. Apply 2 Vulnerable.",up:"Deal 6 damage. Apply 3 Vulnerable.",dmg:4,upDmg:6,vuln:2,upVuln:3,target:true},
  coal_toss:{name:"Coal Toss",cost:0,type:"Attack",rarity:"common",icon:"coal",text:"Deal 3 damage. Exhaust.",up:"Deal 5 damage. Exhaust.",dmg:3,upDmg:5,exhaust:true,target:true},
  // common skills
  smoke_step:{name:"Smoke Step",cost:1,type:"Skill",rarity:"common",icon:"smoke",text:"Gain 4 Block. Draw 1 card.",up:"Gain 6 Block. Draw 1 card.",block:4,upBlock:6,draw:1},
  oil_slick:{name:"Oil Slick",cost:1,type:"Skill",rarity:"common",icon:"oil",text:"Apply 2 Weak to ALL enemies.",up:"Apply 3 Weak to ALL enemies.",weak:2,upWeak:3,aoe:true},
  bell_toll:{name:"Bell Toll",cost:1,type:"Skill",rarity:"common",icon:"bell",text:"Apply 2 Vulnerable to ALL enemies.",up:"Apply 3 Vulnerable to ALL enemies.",vuln:2,upVuln:3,aoe:true},
  warm_hands:{name:"Warm Hands",cost:1,type:"Skill",rarity:"common",icon:"hands",text:"Heal 4 HP. Exhaust.",up:"Heal 7 HP. Exhaust.",heal:4,upHeal:7,exhaust:true},
  wick_trim:{name:"Wick Trim",cost:0,type:"Skill",rarity:"common",icon:"wick",text:"Draw 2 cards. Exhaust.",up:"Draw 3 cards. Exhaust.",draw:2,upDraw:3,exhaust:true},
  iron_grate:{name:"Iron Grate",cost:2,type:"Skill",rarity:"common",icon:"grate",text:"Gain 11 Block.",up:"Gain 15 Block.",block:11,upBlock:15},
  // uncommon
  pyre_dance:{name:"Pyre Dance",cost:2,type:"Attack",rarity:"uncommon",icon:"pyre",text:"Deal 3 damage 4 times.",up:"Deal 4 damage 4 times.",dmg:3,upDmg:4,hits:4,target:true},
  backdraft:{name:"Backdraft",cost:2,type:"Attack",rarity:"uncommon",icon:"wind",text:"Deal 8 damage to ALL. Apply 2 Burn to ALL.",up:"Deal 11 damage to ALL. Apply 3 Burn to ALL.",dmg:8,upDmg:11,burn:2,upBurn:3,aoe:true},
  stoke:{name:"Stoke the Flame",cost:1,type:"Skill",rarity:"uncommon",icon:"stoke",text:"Gain 2 Energy. Exhaust.",up:"Gain 2 Energy. Draw 1. Exhaust.",energy:2,upDraw:1,exhaust:true},
  mirror_veil:{name:"Mirror Veil",cost:2,type:"Skill",rarity:"uncommon",icon:"mirror",text:"Gain Block equal to 2× your Block.",up:"Gain Block equal to 3× your Block.",mirror:2,upMirror:3},
  second_breath:{name:"Second Breath",cost:1,type:"Skill",rarity:"uncommon",icon:"breath",text:"Draw 2 cards. Gain 3 Block.",up:"Draw 3 cards. Gain 4 Block.",draw:2,upDraw:3,block:3,upBlock:4},
  ember_heart:{name:"Ember Heart",cost:1,type:"Power",rarity:"uncommon",icon:"heart",text:"Gain 2 Strength.",up:"Gain 3 Strength.",str:2,upStr:3},
  ash_armor:{name:"Ashen Armor",cost:1,type:"Power",rarity:"uncommon",icon:"armor",text:"At start of your turn, gain 3 Block.",up:"At start of your turn, gain 5 Block.",armor:3,upArmor:5},
  slow_burn:{name:"Slow Burn",cost:1,type:"Power",rarity:"uncommon",icon:"hour",text:"At end of your turn, apply 2 Burn to ALL enemies.",up:"At end of your turn, apply 3 Burn to ALL.",slowburn:2,upSlowburn:3},
  cinder_dart:{name:"Cinder Dart",cost:0,type:"Attack",rarity:"uncommon",icon:"dart",text:"Deal 2 damage. If enemy is Burning, draw 1.",up:"Deal 4 damage. If enemy is Burning, draw 1.",dmg:2,upDmg:4,burnDraw:true,target:true},
  sanctuary:{name:"Sanctuary",cost:2,type:"Skill",rarity:"uncommon",icon:"chapel",text:"Gain 8 Block. Heal 3 HP.",up:"Gain 11 Block. Heal 5 HP.",block:8,upBlock:11,heal:3,upHeal:5},
  // rare
  chapel_collapse:{name:"Chapel Collapse",cost:3,type:"Attack",rarity:"rare",icon:"collapse",text:"Deal 24 damage to ALL enemies.",up:"Deal 32 damage to ALL enemies.",dmg:24,upDmg:32,aoe:true},
  phoenix_prayer:{name:"Phoenix Prayer",cost:2,type:"Skill",rarity:"rare",icon:"phoenix",text:"Heal 12 HP. Exhaust.",up:"Heal 18 HP. Exhaust.",heal:12,upHeal:18,exhaust:true},
  eternal_flame:{name:"Eternal Flame",cost:2,type:"Power",rarity:"rare",icon:"eternal",text:"Gain 1 extra Energy each turn.",up:"Gain 1 extra Energy each turn. Draw 1 now.",energyPerTurn:1,upDraw:1},
  inferno:{name:"Inferno",cost:2,type:"Attack",rarity:"rare",icon:"inferno",text:"Deal 6 damage. Double enemy Burn.",up:"Deal 9 damage. Triple enemy Burn.",dmg:6,upDmg:9,burnMult:2,upBurnMult:3,target:true},
  veil_of_ash:{name:"Veil of Ash",cost:2,type:"Power",rarity:"rare",icon:"veil",text:"Enemies deal 25% less damage.",up:"Enemies deal 35% less damage.",veil:25,upVeil:35},
  last_lantern:{name:"Last Lantern",cost:1,type:"Attack",rarity:"rare",icon:"last",text:"Deal 10 damage. Costs 1 less for each Burn on target (min 0).",up:"Deal 14 damage. Costs 1 less per Burn (min 0).",dmg:10,upDmg:14,burnDiscount:true,target:true},
};
export const POOL = Object.keys(CARDS).filter(id=>CARDS[id].rarity!=="starter");
export const RELICS = {
  brass_key:{name:"Brass Chapel Key",icon:"🗝",text:"Start each combat with 6 Block."},
  wax_heart:{name:"Wax Heart",icon:"♥",text:"Heal 6 HP after each battle."},
  oil_flask:{name:"Oil Flask",icon:"⚗",text:"First Attack each combat applies 3 Burn."},
  cracked_bell:{name:"Cracked Bell",icon:"♪",text:"Draw 1 extra card on turn 1."},
  ember_purse:{name:"Ember Purse",icon:"◉",text:"Gain 25% more gold."},
  iron_rosary:{name:"Iron Rosary",icon:"✚",text:"+12 Max HP. Heal 12 now."},
  soot_cloak:{name:"Soot Cloak",icon:"☁",text:"Start each combat: enemies gain 1 Weak."},
  twin_wick:{name:"Twin Wick",icon:"♨",text:"+1 Energy on turn 1 of each combat."},
  ash_crown:{name:"Ashen Crown",icon:"♛",text:"Gain 1 Strength at start of each combat."},
  glass_eye:{name:"Glass Eye",icon:"◍",text:"See it coming: +4 Block when an enemy buffs."},
};
export const ENEMIES = {
  acolyte:{name:"Soot Acolyte",hp:[28,34],art:"acolyte",moves:[{k:"atk",v:6},{k:"atk",v:8},{k:"def",v:6},{k:"atk",v:6}]},
  hound:{name:"Cinder Hound",hp:[24,30],art:"hound",moves:[{k:"atk",v:5,hits:2},{k:"atk",v:9},{k:"buff",v:2},{k:"atk",v:5,hits:2}]},
  gargoyle:{name:"Roof Gargoyle",hp:[38,46],art:"gargoyle",moves:[{k:"def",v:10},{k:"atk",v:11},{k:"atk",v:7},{k:"def",v:8}]},
  choir:{name:"Ash Choir Wraith",hp:[26,32],art:"wraith",moves:[{k:"debuff",v:1},{k:"atk",v:7},{k:"atk",v:5,hits:2},{k:"buff",v:2}]},
  bellringer:{name:"Bellringer",hp:[42,50],art:"bell",moves:[{k:"atk",v:10},{k:"def",v:9},{k:"atk",v:6,hits:2},{k:"buff",v:3}]},
  wax:{name:"Wax Effigy",hp:[34,42],art:"wax",moves:[{k:"atk",v:8},{k:"def",v:12},{k:"atk",v:13},{k:"debuff",v:1}]},
  inquisitor:{name:"Ember Inquisitor",hp:[48,58],art:"inquisitor",moves:[{k:"atk",v:12},{k:"debuff",v:2},{k:"atk",v:7,hits:2},{k:"buff",v:2}]},
  rat:{name:"Chimney Rat",hp:[18,24],art:"rat",moves:[{k:"atk",v:4},{k:"atk",v:6},{k:"def",v:5},{k:"atk",v:4,hits:2}]},
  moth:{name:"Lantern Moth",hp:[22,28],art:"moth",moves:[{k:"buff",v:2},{k:"atk",v:8},{k:"atk",v:8},{k:"def",v:6}]},
  boss:{name:"The Ashen Cantor",hp:[165,165],art:"boss",boss:true,moves:[{k:"atk",v:13},{k:"def",v:14},{k:"atk",v:8,hits:2},{k:"buff",v:3},{k:"atk",v:17},{k:"debuff",v:2}]},
};
export const EVENTS = [
  {title:"The Confessional",art:"chapel",text:"A whisper behind the ash-curtain offers a trade: your blood for a blessing.",choices:[
    {label:"Offer 8 HP — gain a random relic",fx:"blood_relic"},
    {label:"Pray quietly — heal 10 HP",fx:"heal10"},
    {label:"Walk away",fx:"nothing"}]},
  {title:"Fallen Offering Bowl",art:"bowl",text:"Gold coins glint in soot. Taking them feels easy. Too easy.",choices:[
    {label:"Take 75 gold — gain a Curse card (Ashen Doubt)",fx:"gold_curse"},
    {label:"Leave it — gain 20 gold honestly found nearby",fx:"gold20"}]},
  {title:"The Smouldering Library",art:"book",text:"One book still burns without being consumed. Its pages turn themselves.",choices:[
    {label:"Read it — upgrade a random card",fx:"upgrade_random"},
    {label:"Tear a page — gain a rare card, lose 6 HP",fx:"rare_card"},
    {label:"Close it gently — heal 6 HP",fx:"heal6"}]},
  {title:"Wax Saint",art:"wax",text:"A melting saint holds out two candles: one bright, one dark.",choices:[
    {label:"Bright candle — remove a card from your deck",fx:"remove_card"},
    {label:"Dark candle — gain 2 random cards",fx:"two_cards"}]},
];
export const CURSE = {name:"Ashen Doubt",cost:1,type:"Curse",rarity:"curse",icon:"doubt",text:"Unplayable. Clogs your hand.",unplayable:true};
