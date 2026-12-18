// Proof Vault: a timelocked, budget-capped delegation vault modelled on
// Parano1d proof-native rights. Every state change emits a hash-chained
// receipt, so an auditor can replay the vault from genesis and verify each
// step without trusting the operator. Hash function is injected: browsers
// pass SHA-256 (Web Crypto), tests pass Node crypto, both over the same
// canonical receipt string.
export function canonical(r){return [r.seq,r.type,r.actor,r.amount,r.at,r.prev].join("|");}
export function createVault({owner,hashFn,now=()=>Date.now()}){
  if(!owner||typeof hashFn!=="function") throw new Error("owner and hashFn required");
  let balance=0,seq=0,prev="GENESIS"; const receipts=[]; const delegates=new Map();
  function emit(type,actor,amount){
    const r={seq:++seq,type,actor,amount,at:now(),prev};
    r.hash=hashFn(canonical(r)); prev=r.hash; receipts.push(r); return r;
  }
  return {
    deposit(amount){ if(!(amount>0)) throw new Error("amount must be positive");
      balance+=amount; return emit("deposit",owner,amount); },
    delegate({to,cap,unlockAt}){ if(to===owner) throw new Error("cannot delegate to owner");
      if(!(cap>0)) throw new Error("cap must be positive");
      delegates.set(to,{cap,spent:0,unlockAt,revoked:false}); return emit("delegate",to,cap); },
    spend({by,amount}){ const d=delegates.get(by);
      if(!d||d.revoked) throw new Error("no active delegation");
      if(now()<d.unlockAt) throw new Error("timelock not reached");
      if(d.spent+amount>d.cap) throw new Error("budget cap exceeded");
      if(amount>balance) throw new Error("insufficient balance");
      d.spent+=amount; balance-=amount; return emit("spend",by,amount); },
    revoke(to){ const d=delegates.get(to); if(!d) throw new Error("unknown delegate");
      d.revoked=true; return emit("revoke",to,0); },
    state:()=>({owner,balance,receipts:receipts.map(r=>({...r})),
      delegates:[...delegates].map(([to,d])=>({to,...d}))}),
    verify(){ let p="GENESIS";
      for(const r of receipts){ if(r.prev!==p) return false;
        if(hashFn(canonical(r))!==r.hash) return false; p=r.hash; }
      return true; }
  };
}
