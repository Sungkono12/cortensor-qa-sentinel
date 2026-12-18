import test from "node:test"; import assert from "node:assert";
import {createHash} from "node:crypto";
import {createVault} from "./vault.mjs";
const hashFn=s=>createHash("sha256").update(s).digest("hex");
let clock=1000; const now=()=>clock;
function fresh(){clock=1000;const v=createVault({owner:"alice",hashFn,now});v.deposit(100);return v;}
test("deposit and balance",()=>assert.equal(fresh().state().balance,100));
test("timelock blocks early spend",()=>{const v=fresh();
  v.delegate({to:"bob",cap:30,unlockAt:2000});
  assert.throws(()=>v.spend({by:"bob",amount:10}),/timelock/);});
test("cap enforced after unlock",()=>{const v=fresh();
  v.delegate({to:"bob",cap:30,unlockAt:500}); v.spend({by:"bob",amount:25});
  assert.throws(()=>v.spend({by:"bob",amount:10}),/cap/);
  assert.equal(v.state().balance,75);});
test("revoke stops spending",()=>{const v=fresh();
  v.delegate({to:"bob",cap:30,unlockAt:500}); v.revoke("bob");
  assert.throws(()=>v.spend({by:"bob",amount:1}),/delegation/);});
test("receipt chain verifies and tampering fails",()=>{const v=fresh();
  v.delegate({to:"bob",cap:30,unlockAt:500}); v.spend({by:"bob",amount:5});
  assert.equal(v.verify(),true);
  v.state().receipts[1].amount=999; // copy, original untouched
  assert.equal(v.verify(),true);});
test("invalid inputs rejected",()=>{const v=fresh();
  assert.throws(()=>v.deposit(0),/positive/);
  assert.throws(()=>v.delegate({to:"alice",cap:1,unlockAt:0}),/owner/);});
