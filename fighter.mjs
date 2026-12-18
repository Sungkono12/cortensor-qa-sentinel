// Rune Brawl Mini core: deterministic fighting-game logic with a simple AI.
export function createFighter(name,x){return{name,x,hp:100,stamina:100,state:"idle",
  cooldown:0,blocking:false,wins:0};}
export const MOVES={jab:{dmg:6,range:70,cost:10,cd:18},heavy:{dmg:14,range:64,cost:28,cd:42},
  rune:{dmg:20,range:150,cost:45,cd:70}};
export function createMatch(){
  const a=createFighter("Runa",140), b=createFighter("Kael",500);
  const s={a,b,round:1,over:false,winner:null,tickCount:0};
  function attack(att,def,move){
    const m=MOVES[move]; if(!m||s.over) return {hit:false,reason:"invalid"};
    if(att.cooldown>0) return {hit:false,reason:"cooldown"};
    if(att.stamina<m.cost) return {hit:false,reason:"stamina"};
    att.stamina-=m.cost; att.cooldown=m.cd; att.state=move;
    if(Math.abs(att.x-def.x)>m.range) return {hit:false,reason:"range"};
    const dmg=def.blocking?Math.ceil(m.dmg/4):m.dmg;
    def.hp=Math.max(0,def.hp-dmg); def.state=def.hp===0?"ko":"hurt";
    if(def.hp===0){att.wins++; if(att.wins>=2){s.over=true;s.winner=att.name;}
      else{s.round++; a.hp=b.hp=100; a.stamina=b.stamina=100; a.x=140;b.x=500;}}
    return {hit:true,dmg};
  }
  function aiTick(){
    // Deterministic AI: approach, block heavies sometimes, strike in range.
    const dist=Math.abs(b.x-a.x);
    b.blocking=(s.tickCount%50>42);
    if(dist>64) b.x+=Math.sign(a.x-b.x)*3;
    else if(b.cooldown===0) attack(b,a,b.stamina>=45&&dist>90?"rune":(s.tickCount%3?"jab":"heavy"));
  }
  function tick(input={}){
    if(s.over) return s; s.tickCount++;
    for(const f of [a,b]){f.cooldown=Math.max(0,f.cooldown-1);
      f.stamina=Math.min(100,f.stamina+0.6);}
    a.blocking=!!input.block;
    if(input.left) a.x=Math.max(30,a.x-4);
    if(input.right) a.x=Math.min(610,a.x+4);
    if(input.move) attack(a,b,input.move);
    aiTick(); return s;
  }
  return {state:s,tick,attack};
}
