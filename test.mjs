import test from "node:test"; import assert from "node:assert";
import {createMatch} from "./fighter.mjs";
test("jab hits in range and costs stamina",()=>{const m=createMatch();
  m.state.a.x=460; const r=m.attack(m.state.a,m.state.b,"jab");
  assert.equal(r.hit,true); assert.equal(m.state.b.hp,94); assert.equal(m.state.a.stamina,90);});
test("out of range whiffs",()=>{const m=createMatch();
  assert.equal(m.attack(m.state.a,m.state.b,"jab").reason,"range");});
test("blocking cuts damage",()=>{const m=createMatch(); m.state.a.x=460; m.state.b.blocking=true;
  assert.equal(m.attack(m.state.a,m.state.b,"heavy").dmg,4);});
test("cooldown and stamina gates",()=>{const m=createMatch(); m.state.a.x=460;
  m.attack(m.state.a,m.state.b,"jab");
  assert.equal(m.attack(m.state.a,m.state.b,"jab").reason,"cooldown");});
test("two round wins end the match",()=>{const m=createMatch(); m.state.a.x=460;
  for(let round=0;round<2;round++){m.state.a.x=460;m.state.b.hp=5;m.state.a.cooldown=0;m.state.a.stamina=100;
    m.attack(m.state.a,m.state.b,"jab");}
  assert.equal(m.state.over,true); assert.equal(m.state.winner,"Runa");});
test("AI approaches the player",()=>{const m=createMatch(); const x0=m.state.b.x;
  for(let i=0;i<20;i++) m.tick({}); assert.ok(m.state.b.x<x0);});
