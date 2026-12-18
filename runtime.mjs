// Minimal browser runtime for the Open Agentic Web MVP profile (0.3):
// validates the published network, runs the front agent loop over registered
// site actions, enforces execution limits, and supports BYOK inference where
// the key is sent only to the visitor-selected router.
export const MARKET=[
 {id:"mango",stall:"Fruit",name:"Mango",price:2.5,stock:14,tags:["vegan","gluten-free"]},
 {id:"sourdough",stall:"Bakery",name:"Sourdough loaf",price:4,stock:6,tags:["vegan"]},
 {id:"eggs",stall:"Farm",name:"Free-range eggs (6)",price:3.2,stock:20,tags:["gluten-free"]},
 {id:"honey",stall:"Farm",name:"Wild honey",price:7,stock:3,tags:["gluten-free"]}];
export function validateNetwork(net){
  if(!net?.metadata?.front_man) throw new Error("missing front_man");
  const names=new Set(); for(const t of net.tools||[]){ if(names.has(t.name)) throw new Error("duplicate agent "+t.name); names.add(t.name); }
  if(!names.has(net.metadata.front_man)) throw new Error("front agent not defined");
  for(const t of net.tools) for(const ref of t.tools||[])
    if(!ref.includes("://") && !names.has(ref) && !["get_market_state","add_to_basket"].includes(ref))
      throw new Error("unknown reference "+ref);
  return true;
}
export function createRuntime(net,{maxSteps=8}={}){
  validateNetwork(net); const basket=[];
  const actions={
    get_market_state:()=>({market:MARKET,basket:[...basket],
      total:+basket.reduce((s,id)=>s+(MARKET.find(m=>m.id===id)?.price||0),0).toFixed(2)}),
    add_to_basket:({id,confirmed})=>{ if(!confirmed) throw new Error("confirmation required");
      const item=MARKET.find(m=>m.id===id); if(!item) throw new Error("unknown item "+id);
      if(item.stock<=basket.filter(x=>x===id).length) throw new Error("out of stock");
      basket.push(id); return actions.get_market_state(); }};
  let steps=0;
  function ask(question){
    if(++steps>maxSteps) throw new Error("execution limit exceeded");
    const q=question.toLowerCase(); const state=actions.get_market_state();
    const tag=["vegan","gluten-free"].find(t=>q.includes(t));
    if(tag){ const hits=state.market.filter(m=>m.tags.includes(tag)&&m.stock>0);
      return {agent:"stock_agent",answer:hits.length?hits.map(m=>`${m.name} at ${m.stall} stall, $${m.price}`).join("; "):"Nothing in stock matches."}; }
    const item=state.market.find(m=>q.includes(m.id)||q.includes(m.name.toLowerCase()));
    if(item && /(add|buy|basket)/.test(q)) return {agent:"price_agent",needsConfirmation:{action:"add_to_basket",id:item.id},
      answer:`Add ${item.name} ($${item.price}) to your basket? Confirm to proceed.`};
    if(item) return {agent:"stock_agent",answer:`${item.name}: $${item.price}, ${item.stock} in stock at the ${item.stall} stall.`};
    if(/total|basket/.test(q)) return {agent:"price_agent",answer:`Basket total $${state.total} (${state.basket.length} items).`};
    return {agent:"market_guide",answer:"I can check stock, prices, vegan or gluten-free options, and add items to a demo basket. I cannot take payment or reserve stock."};
  }
  async function askBYOK(question,{routerUrl,model,key,fetchFn=fetch}){
    if(!routerUrl||!model||!key) throw new Error("BYOK router, model and key are required");
    const res=await fetchFn(routerUrl.replace(/\/$/,"")+"/chat/completions",{method:"POST",
      headers:{"content-type":"application/json",authorization:"Bearer "+key},
      body:JSON.stringify({model,messages:[{role:"system",content:net.tools[0].instructions},
        {role:"user",content:question+"\nMarket state: "+JSON.stringify(actions.get_market_state())}]})});
    if(!res.ok) throw new Error("router error "+res.status);
    const data=await res.json(); return data.choices?.[0]?.message?.content||"";
  }
  return {ask,actions,askBYOK,confirmAdd:id=>actions.add_to_basket({id,confirmed:true})};
}
