import {CARDS,POOL,RELICS,ENEMIES,EVENTS,CURSE} from './data.js';
import {cardArt,heroArt,enemyArt,backdrop,NODE_ICON} from './render.js';
import {audioInit,sfx,toggleMute,isMuted} from './audio.js';

const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const params=new URLSearchParams(location.search);
let uidC=1;
function hashSeed(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rng=mulberry(1);
const ri=(a,b)=>a+Math.floor(rng()*(b-a+1));
const pick=a=>a[Math.floor(rng()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cardDef=c=>c.id==='curse'?CURSE:CARDS[c.id];
const mkCard=(id,up=false)=>({uid:uidC++,id,up});
function cv(c,key){const d=cardDef(c);const upKey='up'+key[0].toUpperCase()+key.slice(1);return c.up&&d[upKey]!==undefined?d[upKey]:(d[key]||0)}
function cardText(c){const d=cardDef(c);return c.up&&d.up?d.up:d.text}
function cardCost(c,target){
  const d=cardDef(c);let cost=d.cost;
  if(d.burnDiscount&&target)cost=Math.max(0,cost-(target.burn||0));
  return cost;
}

let S=null;
function newRun(seed){
  rng=mulberry(hashSeed(seed));
  const deck=[...Array(5)].map(()=>mkCard('ember_strike'))
    .concat([...Array(4)].map(()=>mkCard('veil_guard')),[mkCard('kindle')]);
  S={seed,screen:'map',hp:72,maxHp:72,gold:60,deck,relics:[],floor:0,nodeId:null,
     map:genMap(),combat:null,reward:null,shop:null,event:null,log:[],startTime:Date.now(),
     elapsed:0,kills:0,overlay:null,selected:null,busy:false,banner:'',floaters:[],pickMode:null,eventDone:false};
  S.nodeId=S.map[0][0].id; S.map[0][0].visited=true;
}
function genMap(){
  const rows=[];let id=0;
  for(let f=0;f<12;f++){
    if(f===11){rows.push([{id:id++,floor:f,col:1.5,x:50,type:'boss',next:[],visited:false}]);continue}
    if(f===0){rows.push([{id:id++,floor:0,col:1.5,x:50,type:'start',next:[],visited:false}]);continue}
    const n=f===1?3:ri(3,4);const row=[];
    for(let i=0;i<n;i++){
      let type;
      if(f===1)type='battle';
      else if(f===10)type=pick(['rest','shop','battle']);
      else{const r=rng();type=r<.46?'battle':r<.58?'event':r<.70?'rest':r<.82?'shop':(f>=3?'elite':'battle')}
      row.push({id:id++,floor:f,col:i,x:n===3?[24,50,76][i]:[16,39,61,84][i],type,next:[],visited:false});
    }
    rows.push(row);
  }
  for(let f=0;f<11;f++){
    const cur=rows[f],nxt=rows[f+1];
    for(const node of cur){
      const sorted=[...nxt].sort((a,b)=>Math.abs(a.x-node.x)-Math.abs(b.x-node.x));
      node.next=[sorted[0].id];
      if(nxt.length>1&&rng()<.55&&sorted[1]&&Math.abs(sorted[1].x-node.x)<42)node.next.push(sorted[1].id);
    }
    // guarantee every next node reachable
    for(const nn of nxt){
      if(!cur.some(c=>c.next.includes(nn.id))){
        const nearest=[...cur].sort((a,b)=>Math.abs(a.x-nn.x)-Math.abs(b.x-nn.x))[0];
        nearest.next.push(nn.id);
      }
    }
  }
  return rows;
}
const allNodes=()=>S.map.flat();
const nodeById=id=>allNodes().find(n=>n.id===id);
const curNode=()=>nodeById(S.nodeId);
const hasRelic=id=>S.relics.includes(id);
function gainRelic(id){
  if(!id||hasRelic(id))return null;
  S.relics.push(id);
  if(id==='iron_rosary'){S.maxHp+=12;S.hp=Math.min(S.maxHp,S.hp+12)}
  return RELICS[id];
}
function randomRelic(){const left=Object.keys(RELICS).filter(r=>!hasRelic(r));return left.length?pick(left):null}
function log(msg){S.log.unshift(msg);S.log=S.log.slice(0,6)}
function floater(target,text,cls=''){const id=uidC++;S.floaters.push({id,target,text,cls});setTimeout(()=>{S.floaters=S.floaters.filter(f=>f.id!==id);const el=document.querySelector(`[data-floater="${id}"]`);if(el)el.remove()},1050)}

// ---------- combat ----------
function startCombat(kind){
  const floor=S.floor;
  let kinds=[];
  if(kind==='boss')kinds=['boss'];
  else if(kind==='elite')kinds=[pick(['inquisitor','bellringer','gargoyle'])];
  else{
    const pool=floor<=2?['acolyte','rat','moth','hound']:floor<=6?['acolyte','hound','gargoyle','choir','wax','moth','rat']:['bellringer','wax','choir','inquisitor','gargoyle','hound'];
    const n=floor<=1?1:(rng()<.42?2:(rng()<.14?3:1));
    for(let i=0;i<n;i++)kinds.push(pick(pool));
    if(kind==='elite')kinds.push(pick(pool));
  }
  const scale=1+Math.max(0,floor-1)*0.035;
  const enemies=kinds.map((k,i)=>{
    const d=ENEMIES[k];const hp=Math.round(ri(d.hp[0],d.hp[1])*(d.boss?1:scale));
    return {kind:k,name:d.name,art:d.art,boss:!!d.boss,hp,maxHp:hp,block:0,burn:0,vuln:0,weak:0,str:0,
            moveIdx:ri(0,d.moves.length-1),intent:null,phase:1,uid:uidC++};
  });
  S.combat={kind,enemies,draw:shuffle(S.deck.map(c=>({...c}))),hand:[],discard:[],exhaust:[],
    energy:3,block:hasRelic('brass_key')?6:0,str:hasRelic('ash_crown')?1:0,armor:0,slowburn:0,veil:0,
    energyPerTurn:0,turn:0,firstAttackDone:false,over:false};
  if(hasRelic('soot_cloak'))enemies.forEach(e=>e.weak+=1);
  S.screen='combat';S.selected=null;
  log(kind==='boss'?'The Ashen Cantor rises!':kind==='elite'?'An elite blocks the stair!':'Enemies approach!');
  startPlayerTurn(true);
}
function rollIntent(e){
  const d=ENEMIES[e.kind];
  e.intent={...d.moves[e.moveIdx%d.moves.length]};
  e.moveIdx++;
  if(e.boss&&e.phase===2&&e.intent.k==='atk')e.intent.v+=3;
}
function intentLabel(e){
  const it=e.intent;if(!it)return'';
  if(it.k==='atk'){let v=it.v+e.str;if(e.weak>0)v=Math.floor(v*.75);if(S.combat.veil)v=Math.floor(v*(1-S.combat.veil/100));
    return {icon:'⚔',text:`Attack ${v}${it.hits?` ×${it.hits}`:''}`,cls:''}}
  if(it.k==='def')return{icon:'🛡',text:`Defend ${it.v}`,cls:'def'};
  if(it.k==='buff')return{icon:'✦',text:`Buff +${it.v} Str`,cls:'buff'};
  return{icon:'☠',text:`Debuff`,cls:'debuff'};
}
function drawCards(n){
  const c=S.combat;
  for(let i=0;i<n;i++){
    if(c.hand.length>=10)return;
    if(!c.draw.length){if(!c.discard.length)return;c.draw=shuffle(c.discard);c.discard=[];log('Discard shuffled into deck.')}
    c.hand.push(c.draw.pop());
  }
}
function startPlayerTurn(first=false){
  const c=S.combat;c.turn++;
  if(!first)c.block=0;
  if(c.armor)c.block+=c.armor;
  c.energy=3+c.energyPerTurn+((first&&hasRelic('twin_wick'))?1:0);
  drawCards(5+((first&&hasRelic('cracked_bell'))?1:0));
  c.enemies.forEach(e=>{if(e.hp>0)rollIntent(e)});
  banner(first?'⚔ BATTLE ⚔':`— TURN ${c.turn} —`);
  sfx.turn();render();
}
function banner(t){S.banner=t;setTimeout(()=>{if(S.banner===t){S.banner='';const el=$('.turnbanner');if(el)el.remove()}},1180)}
function damageEnemy(e,amount,opts={}){
  if(e.hp<=0)return;
  let dmg=amount;
  if(!opts.pierce){
    if(e.vuln>0)dmg=Math.floor(dmg*1.5);
    const blocked=Math.min(e.block,dmg);e.block-=blocked;dmg-=blocked;
    if(blocked>0)floater('e'+e.uid,`🛡 ${blocked}`,'blocked');
  }
  e.hp-=dmg;
  floater('e'+e.uid,`-${dmg}`,'');
  e.hitFlash=true;setTimeout(()=>e.hitFlash=false,340);
  if(e.boss&&e.phase===1&&e.hp<=e.maxHp/2&&e.hp>0){
    e.phase=2;e.str+=3;e.block+=12;log('The Cantor screams — Phase 2! +3 Strength.');banner('☠ PHASE TWO ☠');
  }
  if(e.hp<=0){e.hp=0;S.kills++;sfx.death();log(`${e.name} crumbles to ash.`)}
}
function damagePlayer(amount){
  const c=S.combat;let dmg=amount;
  const blocked=Math.min(c.block,dmg);c.block-=blocked;dmg-=blocked;
  if(blocked>0){floater('hero',`🛡 ${blocked}`,'blocked');sfx.block()}
  if(dmg>0){S.hp-=dmg;floater('hero',`-${dmg}`,'hurt');sfx.hurt()}
  if(S.hp<=0){S.hp=0;setTimeout(gameOver,650)}
}
function checkCombatEnd(){
  const c=S.combat;
  if(c&&c.enemies.every(e=>e.hp<=0)&&!c.over){
    c.over=true;
    setTimeout(()=>combatWon(),750);
    return true;
  }
  return false;
}
function playCard(uid,targetUid=null){
  const c=S.combat;if(!c||S.busy||c.over)return;
  const idx=c.hand.findIndex(x=>x.uid===uid);if(idx<0)return;
  const card=c.hand[idx],d=cardDef(card);
  if(d.unplayable){log('Ashen Doubt cannot be played.');return}
  const alive=c.enemies.filter(e=>e.hp>0);
  let target=targetUid?c.enemies.find(e=>e.uid===targetUid):null;
  if(d.target&&!target){
    if(alive.length===1)target=alive[0];
    else{S.selected=uid;render();return}
  }
  const cost=cardCost(card,target);
  if(cost>c.energy){log('Not enough Energy!');return}
  audioInit();sfx.card();
  c.energy-=cost;c.hand.splice(idx,1);S.selected=null;
  const strBonus=d.type==='Attack'?c.str:0;
  const hitOne=(e)=>{
    const hits=d.hits||1;
    for(let h=0;h<hits;h++)damageEnemy(e,cv(card,'dmg')+strBonus);
    if(cv(card,'burn'))e.burn+=cv(card,'burn');
    if(cv(card,'weak'))e.weak+=cv(card,'weak');
    if(cv(card,'vuln'))e.vuln+=cv(card,'vuln');
    if(d.burnMult&&e.burn>0)e.burn*=cv(card,'burnMult');
    if(d.burnDraw&&e.burn>0)drawCards(1);
    if(d.type==='Attack'&&hasRelic('oil_flask')&&!c.firstAttackDone){e.burn+=3;log('Oil Flask ignites the target!')}
  };
  if(d.aoe)alive.forEach(hitOne);
  else if(target)hitOne(target);
  if(d.type==='Attack'){c.firstAttackDone=true;if(cv(card,'dmg'))sfx.hit()}
  if(cv(card,'block')){c.block+=cv(card,'block');floater('hero',`🛡 +${cv(card,'block')}`,'blocked');sfx.block()}
  if(cv(card,'mirror')){const gain=c.block*cv(card,'mirror');c.block+=gain;floater('hero',`🛡 +${gain}`,'blocked')}
  if(cv(card,'heal')){const h=Math.min(cv(card,'heal'),S.maxHp-S.hp);S.hp+=h;floater('hero',`+${h} HP`,'heal');sfx.heal()}
  if(cv(card,'energy'))c.energy+=cv(card,'energy');
  if(cv(card,'draw'))drawCards(cv(card,'draw'));
  if(cv(card,'str'))c.str+=cv(card,'str');
  if(cv(card,'armor'))c.armor+=cv(card,'armor');
  if(cv(card,'slowburn'))c.slowburn+=cv(card,'slowburn');
  if(cv(card,'veil'))c.veil=Math.max(c.veil,cv(card,'veil'));
  if(cv(card,'energyPerTurn'))c.energyPerTurn+=cv(card,'energyPerTurn');
  log(`Played ${d.name}${card.up?'+':''}.`);
  if(d.type==='Power'||d.exhaust)c.exhaust.push(card);else c.discard.push(card);
  render();checkCombatEnd();
}
function endTurn(){
  const c=S.combat;if(!c||S.busy||c.over)return;
  audioInit();S.busy=true;S.selected=null;
  // end-of-turn effects
  if(c.slowburn)c.enemies.forEach(e=>{if(e.hp>0)e.burn+=c.slowburn});
  c.discard.push(...c.hand);c.hand=[];
  render();
  const foes=c.enemies.filter(e=>e.hp>0);
  let i=0;
  const step=()=>{
    if(S.hp<=0)return;
    if(i>=foes.length){
      // burn ticks + status decay
      c.enemies.forEach(e=>{
        if(e.hp>0&&e.burn>0){damageEnemy(e,e.burn,{pierce:true});e.burn=Math.max(0,e.burn-1);log(`${e.name} burns.`)}
        e.vuln=Math.max(0,e.vuln-1);e.weak=Math.max(0,e.weak-1);
      });
      S.busy=false;render();
      if(!checkCombatEnd())setTimeout(()=>startPlayerTurn(),420);
      return;
    }
    const e=foes[i++];if(e.hp<=0){step();return}
    const it=e.intent;e.block=0;
    if(it.k==='atk'){
      let v=it.v+e.str;if(e.weak>0)v=Math.floor(v*.75);if(c.veil)v=Math.floor(v*(1-c.veil/100));
      const hits=it.hits||1;let h=0;
      const hitStep=()=>{if(h++<hits){damagePlayer(v);render();setTimeout(hitStep,300)}else setTimeout(step,260)};
      hitStep();return;
    }else if(it.k==='def'){e.block+=it.v;floater('e'+e.uid,`🛡 +${it.v}`,'blocked');sfx.block()}
    else if(it.k==='buff'){e.str+=it.v;floater('e'+e.uid,`✦ +${it.v} Str`,'heal');
      if(hasRelic('glass_eye')){c.block+=4;log('Glass Eye: +4 Block.')}}
    else if(it.k==='debuff'){c.weakTurns=(c.weakTurns||0)+it.v;floater('hero','☠ Weakened','hurt');log('You are weakened: next turn -1 Energy per stack (min 1).')}
    render();setTimeout(step,520);
  };
  setTimeout(step,380);
}
// weak penalty applied in startPlayerTurn wrapper
const _spt=startPlayerTurn;
startPlayerTurn=function(first=false){
  _spt(first);
  const c=S.combat;
  if(c.weakTurns){c.energy=Math.max(1,c.energy-c.weakTurns);c.weakTurns=0;render()}
};
function combatWon(){
  const c=S.combat,kind=c.kind;
  let gold=kind==='boss'?120:kind==='elite'?ri(45,65):ri(16,30);
  if(hasRelic('ember_purse'))gold=Math.round(gold*1.25);
  S.gold+=gold;
  if(hasRelic('wax_heart'))S.hp=Math.min(S.maxHp,S.hp+6);
  let relic=null;
  if(kind==='elite'||kind==='boss'){const id=randomRelic();if(id)relic=gainRelic(id)}
  sfx.gold();
  if(kind==='boss'){winRun();return}
  const choices=shuffle([...POOL]).slice(0,3).map(id=>mkCard(id));
  S.reward={gold,choices,relic,kind};
  S.combat=null;S.screen='reward';render();
}
function score(){
  const t=Math.floor((Date.now()-S.startTime)/1000);
  return Math.max(0,S.floor*220+S.kills*45+S.deck.length*18+S.relics.length*160+S.gold+(S.hp>0?400:0)-Math.floor(t/4));
}
function saveBest(sc){try{const b=+localStorage.getItem('cinderveil_best')||0;if(sc>b)localStorage.setItem('cinderveil_best',sc);return Math.max(b,sc)}catch(e){return sc}}
function winRun(){S.elapsed=Math.floor((Date.now()-S.startTime)/1000);S.finalScore=score()+1500;S.best=saveBest(S.finalScore);S.screen='win';S.combat=null;sfx.victory();render()}
function gameOver(){if(S.screen==='death')return;S.elapsed=Math.floor((Date.now()-S.startTime)/1000);S.finalScore=score();S.best=saveBest(S.finalScore);S.screen='death';sfx.defeat();render()}

// ---------- map / rooms ----------
function travel(nodeId){
  const node=nodeById(nodeId);if(!node||S.busy)return;
  audioInit();sfx.click();
  S.nodeId=nodeId;S.floor=node.floor;node.visited=true;S.log=[];
  if(node.type==='battle'||node.type==='elite'||node.type==='boss')startCombat(node.type);
  else if(node.type==='rest'){S.screen='rest';render()}
  else if(node.type==='shop'){openShop()}
  else if(node.type==='event'){S.event=pick(EVENTS);S.eventDone=false;S.screen='event';render()}
  else{S.screen='map';render()}
}
function openShop(){
  const cards=shuffle([...POOL]).slice(0,3).map(id=>({card:mkCard(id),price:CARDS[id].rarity==='rare'?ri(140,175):CARDS[id].rarity==='uncommon'?ri(75,105):ri(45,70),sold:false}));
  const rid=randomRelic();
  S.shop={cards,relic:rid?{id:rid,price:ri(150,190),sold:false}:null,removePrice:75,removed:false};
  S.screen='shop';render();
}
function backToMap(){S.screen='map';S.reward=null;S.shop=null;S.event=null;S.pickMode=null;render()}
function eventChoice(fx){
  audioInit();
  const done=(msg)=>{S.eventDone=msg;render()};
  switch(fx){
    case 'blood_relic':S.hp-=8;{const id=randomRelic();const r=id?gainRelic(id):null;done(r?`The whisper takes its due. You gain ${r.name}.`:'The whisper takes its due, but has nothing left to give.')}if(S.hp<=0){S.hp=1}break;
    case 'heal10':S.hp=Math.min(S.maxHp,S.hp+10);sfx.heal();done('Warmth returns to your hands. +10 HP.');break;
    case 'nothing':done('You walk on, lantern high.');break;
    case 'gold_curse':S.gold+=75;S.deck.push(mkCard('curse'));sfx.gold();done('+75 gold. Ashen Doubt joins your deck…');break;
    case 'gold20':S.gold+=20;sfx.gold();done('+20 gold, honestly found.');break;
    case 'upgrade_random':{const opts=S.deck.filter(c=>!c.up&&c.id!=='curse');if(opts.length){const c=pick(opts);c.up=true;done(`${CARDS[c.id].name} is upgraded!`)}else done('Every page is already known.')}break;
    case 'rare_card':S.hp=Math.max(1,S.hp-6);{const rares=POOL.filter(id=>CARDS[id].rarity==='rare');const c=mkCard(pick(rares));S.deck.push(c);done(`You gain ${CARDS[c.id].name}. -6 HP.`)}break;
    case 'heal6':S.hp=Math.min(S.maxHp,S.hp+6);sfx.heal();done('+6 HP.');break;
    case 'remove_card':S.pickMode={kind:'remove',then:'event'};S.overlay='pick';render();break;
    case 'two_cards':{const a=mkCard(pick(POOL)),b=mkCard(pick(POOL));S.deck.push(a,b);done(`You gain ${CARDS[a.id].name} and ${CARDS[b.id].name}.`)}break;
  }
}

// ---------- rendering ----------
function fmtTime(s){return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function hud(){
  if(!S||S.screen==='title')return'';
  const t=Math.floor((Date.now()-S.startTime)/1000);
  return `<div class="hud">
    <span class="brand">🕯 CINDERVEIL</span>
    <span class="stat"><div class="hpbar"><div class="hpfill" style="width:${100*S.hp/S.maxHp}%"></div><div class="hptext">♥ ${S.hp} / ${S.maxHp}</div></div></span>
    <span class="stat" title="Gold">◉ <b style="color:#ffd23d">${S.gold}</b></span>
    <span class="stat">Floor <b>${S.floor+1} / 12</b></span>
    <span class="stat">▭ Deck <b>${S.deck.length}</b></span>
    <span class="relics">${S.relics.map(id=>`<span class="relic" data-tip="${esc(RELICS[id].name)} — ${esc(RELICS[id].text)}">${RELICS[id].icon}</span>`).join('')}</span>
    <span class="spacer"></span>
    <span class="stat" id="timer">⏱ ${fmtTime(t)}</span>
    <button class="hudbtn" onclick="G.showDeck()">Deck</button>
    <button class="hudbtn" onclick="G.mute()">${isMuted()?'✕ Muted':'♪ Sound'}</button>
  </div>`;
}
function cardHTML(c,opts={}){
  const d=cardDef(c);
  const cost=S&&S.combat?cardCost(c,opts.target||null):d.cost;
  const unaf=S&&S.combat&&cost>S.combat.energy&&opts.inHand;
  return `<div class="card rarity-${d.rarity} ${unaf?'unaffordable':''} ${S&&S.selected===c.uid?'selected':''} ${opts.small?'small':''}"
    style="--rot:${opts.rot||0}deg;animation-delay:${opts.delay||0}ms" ${opts.onclick?`onclick="${opts.onclick}"`:''} title="${esc(d.name)}">
    <div class="cost">${d.unplayable?'✕':cost}</div>${c.up?'<div class="upgraded">+</div>':''}
    <div class="cname">${esc(d.name)}${c.up?'+':''}</div>
    <div class="cart">${cardArt(d.icon,d.rarity)}</div>
    <div class="ctype">${d.type} · ${d.rarity}</div>
    <div class="ctext">${esc(cardText(c))}</div>
  </div>`;
}
function chipsFor(e){
  const out=[];
  if(e.block>0)out.push(`<span class="chip blockchip">🛡 ${e.block}</span>`);
  if(e.burn>0)out.push(`<span class="chip bad">♨ Burn ${e.burn}</span>`);
  if(e.vuln>0)out.push(`<span class="chip bad">◎ Vuln ${e.vuln}</span>`);
  if(e.weak>0)out.push(`<span class="chip good">↓ Weak ${e.weak}</span>`);
  if(e.str>0)out.push(`<span class="chip bad">✦ Str ${e.str}</span>`);
  return out.join('');
}
function floatersHTML(target){
  return S.floaters.filter(f=>f.target===target).map(f=>`<span class="dmgnum ${f.cls}" data-floater="${f.id}" style="top:${f.cls==='hurt'?30:6}%">${esc(f.text)}</span>`).join('');
}
function combatHTML(){
  const c=S.combat;
  const selCard=c.hand.find(x=>x.uid===S.selected);
  const targetable=selCard&&cardDef(selCard).target;
  const heroChips=[
    c.block>0?`<span class="chip blockchip">🛡 Block ${c.block}</span>`:'',
    c.str>0?`<span class="chip good">✦ Str ${c.str}</span>`:'',
    c.armor>0?`<span class="chip good">♜ Armor ${c.armor}</span>`:'',
    c.veil>0?`<span class="chip good">☁ Veil ${c.veil}%</span>`:'',
    c.slowburn>0?`<span class="chip good">♨ Slow Burn ${c.slowburn}</span>`:'',
  ].join('');
  const n=c.hand.length;
  return `<div class="screen combat">
    <div class="arena">
      <div class="log">${S.log.map(l=>`<div>${esc(l)}</div>`).join('')}</div>
      <div class="hero">${floatersHTML('hero')}
        <div class="hero-art">${heroArt()}</div>
        <div class="hero-name">🕯 The Lantern-Keeper</div>
        <div class="ehpbar"><div class="hpfill" style="width:${100*S.hp/S.maxHp}%"></div><div class="hptext">♥ ${S.hp} / ${S.maxHp}</div></div>
        <div class="statusrow">${heroChips}</div>
      </div>
      <div class="enemies">${c.enemies.map(e=>{
        const it=e.hp>0?intentLabel(e):null;
        return `<div class="enemy ${e.hp<=0?'dead':''} ${targetable&&e.hp>0?'targetable':''} ${e.hitFlash?'hit':''}" ${targetable?`onclick="G.target(${e.uid})"`:''}>
          ${floatersHTML('e'+e.uid)}
          ${it?`<div class="intent ${it.cls}">${it.icon} ${it.text}</div>`:'<div style="height:38px"></div>'}
          <div class="enemy-art">${enemyArt(e.art,e.boss)}</div>
          <div class="enemy-name">${esc(e.name)}${e.boss&&e.phase===2?' — ENRAGED':''}</div>
          <div class="ehpbar"><div class="hpfill" style="width:${100*e.hp/e.maxHp}%"></div><div class="hptext">♥ ${e.hp} / ${e.maxHp}</div></div>
          <div class="statusrow">${chipsFor(e)}</div>
        </div>`}).join('')}
      </div>
      ${S.banner?`<div class="turnbanner">${esc(S.banner)}</div>`:''}
    </div>
    ${targetable?`<div class="hint">Choose a target for ${esc(cardDef(selCard).name)} — or press Esc to cancel</div>`:''}
    <div class="handbar">
      <div class="energy"><div class="energy-orb">${c.energy}/3</div><div class="energy-label">ENERGY</div></div>
      <div class="pile" onclick="G.showPile('draw')"><div class="pile-art">✦</div><div class="pile-label">Draw ${c.draw.length}</div></div>
      <div class="hand">${c.hand.map((card,i)=>cardHTML(card,{inHand:true,rot:(i-(n-1)/2)*2.2,delay:i*55,onclick:`G.clickCard(${card.uid})`})).join('')||'<div style="color:#c9a06d;font-size:18px;padding-bottom:80px">Hand empty</div>'}</div>
      <div class="pile" onclick="G.showPile('discard')"><div class="pile-art">♻</div><div class="pile-label">Discard ${c.discard.length}</div></div>
      <div class="pile" onclick="G.showPile('exhaust')"><div class="pile-art">♨</div><div class="pile-label">Exhaust ${c.exhaust.length}</div></div>
      <button class="endturn" ${S.busy?'disabled':''} onclick="G.endTurn()">End Turn ⏎</button>
    </div>
  </div>`;
}
function mapHTML(){
  const cur=curNode();
  const W=1060,H=548;
  const pos=n=>({x:n.x/100*W,y:H-28-(n.floor/11)*(H-62)});
  let lines='';
  for(const n of allNodes())for(const nid of n.next){
    const a=pos(n),b=pos(nodeById(nid));
    const onPath=n.visited&&nodeById(nid).visited;
    const avail=n.id===S.nodeId;
    lines+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${avail?'#ffb347':onPath?'#7fae4c':'#6b4a2c'}" stroke-width="${avail?4:2.5}" stroke-dasharray="${avail?'':'7 6'}" opacity="${avail?1:.75}"/>`;
  }
  const nodes=allNodes().map(n=>{
    const p=pos(n);
    const avail=cur.next.includes(n.id);
    const cls=n.id===S.nodeId?'current':avail?'available':n.visited?'visited':'locked';
    return `<div class="node ${cls}" style="left:${p.x}px;top:${p.y}px" ${avail?`onclick="G.travel(${n.id})"`:''} title="${n.type}">
      ${NODE_ICON[n.type]}${(avail||n.id===S.nodeId||n.type==='boss')?`<span class="nlabel">${n.type==='start'?'gate':n.type}</span>`:''}</div>`;
  }).join('');
  return `<div class="screen">
    <div class="map-title">🕯 The Ashen Chapel — Floor ${S.floor+1} of 12</div>
    <div class="map-sub">Choose your next room. The Cantor waits at the top. &nbsp;♥ ${S.hp}/${S.maxHp} · ◉ ${S.gold} gold · ▭ ${S.deck.length} cards</div>
    <div class="mapwrap" style="height:${H}px;flex:none">
      <svg width="${W}" height="${H}" style="position:absolute;inset:0">${lines}</svg>${nodes}
    </div>
    <div class="legend"><span>⚔ Battle</span><span>☠ Elite (relic!)</span><span>♨ Rest</span><span>◉ Shop</span><span>? Event</span><span>♛ Boss</span></div>
  </div>`;
}
function rewardHTML(){
  const r=S.reward;
  return `<div class="screen"><div class="panel">
    <h2>✦ Victory ✦</h2>
    <p>The ash settles. You gain <b style="color:#ffd23d">◉ ${r.gold} gold</b>${r.relic?` and the relic <b style="color:#ffd98a">${r.relic.icon} ${esc(r.relic.name)}</b> — ${esc(r.relic.text)}`:''}.</p>
    <p style="margin-top:8px">Choose a card to add to your deck:</p>
    <div class="choice-row">${r.choices.map(c=>`<div class="reward-card">${cardHTML(c,{onclick:`G.takeReward(${c.uid})`})}</div>`).join('')}</div>
    <button class="choicebtn" style="margin-top:20px" onclick="G.skipReward()">Skip — keep the deck lean</button>
  </div></div>`;
}
function restHTML(){
  const healAmt=Math.floor(S.maxHp*.3);
  return `<div class="screen"><div class="panel">
    <div style="font-size:56px">♨</div><h2>Rest Site</h2>
    <p>A brazier still burns clean here. ♥ ${S.hp} / ${S.maxHp}</p>
    <div class="choice-row">
      <button class="choicebtn" onclick="G.restHeal()">🛌 Rest<br>Heal ${healAmt} HP</button>
      <button class="choicebtn" onclick="G.restUpgrade()">⚒ Stoke a Card<br>Upgrade one card</button>
    </div>
  </div></div>`;
}
function shopHTML(){
  const sh=S.shop;
  return `<div class="screen"><div class="panel" style="max-width:1020px">
    <h2>◉ The Soot Merchant</h2>
    <p>“Cards, relics, forgetting — all for gold, keeper.” &nbsp; You have <b style="color:#ffd23d">◉ ${S.gold}</b></p>
    <div class="choice-row" style="align-items:flex-start">
      ${sh.cards.map((it,i)=>`<div class="shop-item">${cardHTML(it.card,{small:true})}
        <button class="choicebtn" style="padding:8px 18px;font-size:16px" ${it.sold||S.gold<it.price?'disabled':''} onclick="G.buyCard(${i})">${it.sold?'SOLD':`Buy · ◉ ${it.price}`}</button></div>`).join('')}
      ${sh.relic?`<div class="shop-item"><div style="width:150px;height:205px;border:3px solid #c98f1d;border-radius:13px;background:linear-gradient(#fff3cf,#f5d98a);color:#2a1708;padding:16px 12px">
        <div style="font-size:52px">${RELICS[sh.relic.id].icon}</div>
        <div style="font-weight:bold;font-size:17px;margin:6px 0">${esc(RELICS[sh.relic.id].name)}</div>
        <div style="font-size:14.5px;line-height:1.35">${esc(RELICS[sh.relic.id].text)}</div></div>
        <button class="choicebtn" style="padding:8px 18px;font-size:16px" ${sh.relic.sold||S.gold<sh.relic.price?'disabled':''} onclick="G.buyRelic()">${sh.relic.sold?'SOLD':`Buy · ◉ ${sh.relic.price}`}</button></div>`:''}
    </div>
    <div class="choice-row">
      <button class="choicebtn" ${sh.removed||S.gold<sh.removePrice?'disabled':''} onclick="G.shopRemove()">✂ Remove a card · ◉ ${sh.removePrice}${sh.removed?' (done)':''}</button>
      <button class="choicebtn" onclick="G.leave()">Leave shop →</button>
    </div>
  </div></div>`;
}
function eventHTML(){
  const ev=S.event;
  return `<div class="screen"><div class="panel">
    <div style="font-size:54px">?</div><h2>${esc(ev.title)}</h2><p>${esc(ev.text)}</p>
    ${S.eventDone?`<p style="margin-top:16px;color:#ffd98a">${esc(S.eventDone)}</p>
      <button class="bigbtn" style="font-size:20px;padding:11px 36px" onclick="G.leave()">Continue →</button>`
    :`<div class="choice-row" style="flex-direction:column;align-items:center">${ev.choices.map(ch=>`<button class="choicebtn" onclick="G.eventChoice('${ch.fx}')">${esc(ch.label)}</button>`).join('')}</div>`}
  </div></div>`;
}
function endHTML(won){
  const t=fmtTime(S.elapsed||0);
  return `<div class="screen"><div class="panel">
    <div style="font-size:64px">${won?'🕯':'☠'}</div>
    <h2>${won?'The Chapel Breathes Again':'The Lantern Goes Out'}</h2>
    <p>${won?'The Ashen Cantor falls silent. Dawn finds the tower — and you, still holding the light.':`You fell on floor ${S.floor+1}. The ash keeps what it catches… this time.`}</p>
    <div class="stats-grid">
      <span>Floors climbed</span><b>${S.floor+1} / 12</b>
      <span>Enemies defeated</span><b>${S.kills}</b>
      <span>Deck size</span><b>${S.deck.length} cards</b>
      <span>Relics</span><b>${S.relics.length}</b>
      <span>Gold</span><b>◉ ${S.gold}</b>
      <span>Run time</span><b>${t}</b>
      <span>Score</span><b>${S.finalScore}</b>
      <span>Best score</span><b>${S.best}</b>
      <span>Seed</span><b>${esc(S.seed)}</b>
    </div>
    <button class="bigbtn" onclick="G.restart()">↻ New Run</button>
  </div></div>`;
}
function overlayHTML(){
  if(!S||!S.overlay)return'';
  let title='',cards=[];
  if(S.overlay==='deck'){title=`Your Deck (${S.deck.length})`;cards=S.deck}
  else if(S.overlay==='pick'){
    title=S.pickMode.kind==='upgrade'?'Choose a card to upgrade':'Choose a card to remove';
    cards=S.deck.filter(c=>S.pickMode.kind==='remove'||(!c.up&&c.id!=='curse'));
  }else if(S.combat&&S.overlay.startsWith('pile:')){
    const k=S.overlay.slice(5);cards=S.combat[k];title=`${k[0].toUpperCase()+k.slice(1)} pile (${cards.length})`;
  }
  const click=c=>S.overlay==='pick'?`G.pickCard(${c.uid})`:'';
  return `<div class="overlay" onclick="if(event.target===this)G.closeOverlay()"><div class="panel" style="width:96%;max-width:1080px">
    <h2 style="font-size:30px">${title}</h2>
    <div class="deckgrid">${cards.map(c=>cardHTML(c,{small:true,onclick:click(c)})).join('')||'<p>Empty.</p>'}</div>
    <button class="choicebtn" onclick="G.closeOverlay()">Close (Esc)</button>
  </div></div>`;
}
function titleHTML(seed,best){
  return `<div class="screen title-wrap">
    <div class="lantern-big">🕯</div>
    <h1 class="game-title">CINDERVEIL</h1>
    <div class="subtitle">— Deck of the Ashen Chapel —</div>
    <div class="howto">Climb <b>12 floors</b> of a burning chapel with a deck of ember &amp; veil cards.
      Each turn: <b>3 Energy</b>, draw <b>5</b>. Enemies telegraph their <b>intent</b> — block the big hits, stack <b>Burn</b>, exploit <b>Vulnerable</b>.
      Choose your path: battles, elites for <b>relics</b>, rests, shops, strange events… and the <b>Ashen Cantor</b> at the top.<br>
      <span style="font-size:14.5px;color:#c9a06d">Keys: 1–9 play card · Space end turn · Esc cancel · M mute</span></div>
    <button class="bigbtn" onclick="G.start()">▶ &nbsp;START RUN</button>
    <div class="seedline">Seed <input id="seedInput" value="${esc(seed)}"> ${best?`· Best score <b style="color:#ffd23d">${best}</b>`:''}</div>
  </div>`;
}
let titleSeed=params.get('seed')||String(Math.floor(Math.random()*900000)+100000);
function render(){
  let body='';
  if(!S||S.screen==='title'){
    let best=0;try{best=+localStorage.getItem('cinderveil_best')||0}catch(e){}
    body=titleHTML(titleSeed,best);
  }else{
    body=hud()+
      (S.screen==='map'?mapHTML():
       S.screen==='combat'?combatHTML():
       S.screen==='reward'?rewardHTML():
       S.screen==='rest'?restHTML():
       S.screen==='shop'?shopHTML():
       S.screen==='event'?eventHTML():
       S.screen==='win'?endHTML(true):
       S.screen==='death'?endHTML(false):'');
  }
  app.innerHTML=backdrop()+body+overlayHTML();
}
setInterval(()=>{const el=document.getElementById('timer');if(el&&S)el.textContent='⏱ '+fmtTime(Math.floor((Date.now()-S.startTime)/1000))},1000);

// ---------- actions ----------
window.G={
  start(){audioInit();const inp=document.getElementById('seedInput');newRun(inp?inp.value.trim()||titleSeed:titleSeed);sfx.victory();render()},
  restart(){titleSeed=String(Math.floor(Math.random()*900000)+100000);S=null;render()},
  travel(id){travel(id)},
  clickCard(uid){audioInit();if(S.selected===uid){S.selected=null;render();return}playCard(uid)},
  target(uid){if(S.selected)playCard(S.selected,uid)},
  endTurn(){endTurn()},
  takeReward(uid){const c=S.reward.choices.find(x=>x.uid===uid);if(c){S.deck.push(c);log(`Added ${cardDef(c).name} to deck.`)}sfx.card();backToMap()},
  skipReward(){backToMap()},
  restHeal(){S.hp=Math.min(S.maxHp,S.hp+Math.floor(S.maxHp*.3));sfx.heal();backToMap()},
  restUpgrade(){S.pickMode={kind:'upgrade',then:'map'};S.overlay='pick';render()},
  buyCard(i){const it=S.shop.cards[i];if(it.sold||S.gold<it.price)return;S.gold-=it.price;it.sold=true;S.deck.push(it.card);sfx.gold();render()},
  buyRelic(){const r=S.shop.relic;if(!r||r.sold||S.gold<r.price)return;S.gold-=r.price;r.sold=true;gainRelic(r.id);sfx.gold();render()},
  shopRemove(){if(S.shop.removed||S.gold<S.shop.removePrice)return;S.pickMode={kind:'remove',then:'shop'};S.overlay='pick';render()},
  leave(){backToMap()},
  eventChoice(fx){eventChoice(fx)},
  pickCard(uid){
    const idx=S.deck.findIndex(c=>c.uid===uid);if(idx<0)return;
    const then=S.pickMode.then;
    if(S.pickMode.kind==='upgrade'){S.deck[idx].up=true;sfx.heal()}
    else{S.deck.splice(idx,1);if(then==='shop'){S.gold-=S.shop.removePrice;S.shop.removed=true}sfx.card()}
    S.overlay=null;S.pickMode=null;
    if(then==='map')backToMap();
    else if(then==='event'){S.eventDone='The candle gutters out. The choice is made.';render()}
    else render();
  },
  showDeck(){if(S){S.overlay='deck';render()}},
  showPile(k){if(S&&S.combat){S.overlay='pile:'+k;render()}},
  closeOverlay(){if(S){const wasPick=S.overlay==='pick';S.overlay=null;if(wasPick&&S.pickMode&&S.pickMode.then==='event'){S.eventDone='You step back from the candle.'}S.pickMode=null;render()}},
  mute(){audioInit();toggleMute();render()},
};
document.addEventListener('keydown',e=>{
  if(e.key==='m'||e.key==='M'){G.mute();return}
  if(!S||S.screen==='title'){if(e.key==='Enter'||e.key===' ')G.start();return}
  if(e.key==='Escape'){if(S.overlay)G.closeOverlay();else if(S.selected){S.selected=null;render()}return}
  if(S.screen==='combat'&&!S.overlay){
    if(e.key===' '||e.key==='Enter'){e.preventDefault();endTurn()}
    const n=parseInt(e.key,10);
    if(n>=1&&n<=9){const c=S.combat.hand[n-1];if(c)G.clickCard(c.uid)}
  }
});
document.addEventListener('pointerdown',()=>audioInit(),{once:true});

// ---------- screenshot poses (real game states) ----------
function richRun(seed){
  newRun(seed);
  // walk the map to a mid floor, collecting a believable deck/relics
  S.deck.push(mkCard('backdraft'),mkCard('ember_heart',true),mkCard('smoke_step'),mkCard('twin_coals'),mkCard('searing_brand'),mkCard('iron_grate'),mkCard('stoke'));
  S.deck[0].up=true;S.deck[5].up=true;
  gainRelic('brass_key');gainRelic('cracked_bell');gainRelic('oil_flask');
  S.gold=143;S.hp=54;S.kills=7;
  let node=curNode();
  for(let f=0;f<6&&node.next.length;f++){
    node=nodeById(node.next[node.next.length-1]);node.visited=true;S.nodeId=node.id;S.floor=node.floor;
  }
  S.startTime=Date.now()-7*60*1000-23000;
}
function shotPose(name,seed){
  richRun(seed);
  if(name==='map'){S.screen='map';render();return}
  if(name==='reward'){
    S.reward={gold:58,kind:'elite',relic:RELICS.ash_crown,
      choices:[mkCard('inferno'),mkCard('veil_of_ash'),mkCard('pyre_dance',true)]};
    gainRelic('ash_crown');S.screen='reward';render();return;
  }
  if(name==='boss'){
    S.floor=11;S.hp=47;
    const bossNode=S.map[11][0];bossNode.visited=true;S.nodeId=bossNode.id;
    startCombat('boss');
    const c=S.combat,b=c.enemies[0];
    b.hp=74;b.burn=5;b.vuln=2;b.str=3;b.phase=2;b.intent={k:'atk',v:8,hits:2};
    c.block=11;c.str=2;c.armor=3;c.energy=3;
    c.hand=[mkCard('inferno'),mkCard('ember_strike',true),mkCard('iron_grate'),mkCard('searing_brand'),mkCard('stoke')];
    c.draw=S.deck.slice(0,9).map(x=>({...x}));c.discard=S.deck.slice(9,14).map(x=>({...x}));c.exhaust=[mkCard('wick_trim')];
    S.log=['The Cantor screams — Phase 2! +3 Strength.','Played Ember Heart+.','Bell Toll: Cantor is Vulnerable.'];
    S.banner='';render();return;
  }
  // cover: mid-combat vs 2 enemies
  S.floor=6;
  startCombat('battle');
  const c=S.combat;
  // force a readable two-enemy scene
  const mk=(kind,hp,burn,vuln,intent)=>{const d=ENEMIES[kind];return{kind,name:d.name,art:d.art,boss:false,hp,maxHp:d.hp[1]+14,block:0,burn,vuln,weak:0,str:0,moveIdx:1,intent,phase:1,uid:uidC++}};
  c.enemies=[mk('bellringer',38,4,2,{k:'atk',v:10}),mk('choir',24,0,0,{k:'debuff',v:1})];
  c.enemies[1].weak=1;
  c.block=9;c.str=2;c.energy=3;c.turn=3;
  c.hand=[mkCard('backdraft'),mkCard('ember_strike',true),mkCard('veil_guard',true),mkCard('kindle'),mkCard('twin_coals')];
  c.draw=S.deck.slice(0,8).map(x=>({...x}));c.discard=S.deck.slice(8,12).map(x=>({...x}));c.exhaust=[mkCard('coal_toss')];
  S.log=['Played Ember Heart+.','Kindle ignites the Bellringer.','Turn 3 — the choir begins to wail.'];
  S.banner='';render();
}
const shot=params.get('shot');
if(shot)shotPose(shot,params.get('seed')||'20261212');
else render();
