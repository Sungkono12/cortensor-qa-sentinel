// Jingle Bell Rally core logic: seeded, deterministic, testable.
export function mulberry32(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;
  let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;
  return((t^t>>>14)>>>0)/4294967296;};}
export const KINDS={bell:{points:10,label:"bell"},gift:{points:25,label:"gift"},
  star:{points:50,label:"star"},coal:{points:-15,label:"coal"}};
export function createGame({seed=42,width=640,height=420,durationMs=60000}={}){
  const rng=mulberry32(seed);
  const s={score:0,combo:0,bestCombo:0,caught:0,missed:0,timeLeft:durationMs,
    playerX:width/2,items:[],over:false,spawnMs:0};
  function spawn(){ const roll=rng();
    const kind=roll<0.55?"bell":roll<0.8?"gift":roll<0.92?"star":"coal";
    s.items.push({kind,x:20+rng()*(width-40),y:-20,vy:120+rng()*140}); }
  function tick(dtMs,move=0){
    if(s.over) return s;
    s.timeLeft-=dtMs; if(s.timeLeft<=0){s.timeLeft=0;s.over=true;}
    s.playerX=Math.max(30,Math.min(width-30,s.playerX+move*dtMs*0.45));
    s.spawnMs-=dtMs; if(s.spawnMs<=0){spawn();s.spawnMs=650;}
    for(const it of s.items) it.y+=it.vy*dtMs/1000;
    s.items=s.items.filter(it=>{
      if(it.y>=height-46 && Math.abs(it.x-s.playerX)<=42){
        const p=KINDS[it.kind].points;
        if(p>0){s.combo++;s.bestCombo=Math.max(s.bestCombo,s.combo);
          s.score+=p+Math.min(20,(s.combo-1)*2);s.caught++;}
        else{s.combo=0;s.score=Math.max(0,s.score+p);}
        return false; }
      if(it.y>height){ if(KINDS[it.kind].points>0){s.missed++;s.combo=0;} return false; }
      return true; });
    return s;
  }
  return {state:s,tick,spawn};
}
