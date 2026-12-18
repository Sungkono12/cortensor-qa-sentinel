# Proof Vault for Parano1d (BEYONDQUANTUM prototype)

A timelocked, budget-capped delegation vault modelled on Parano1d
proof-native rights: a payment proves the right to spend, and the vault
commits to how that right may be exercised (who, how much, from when).
Every state change emits a hash-chained receipt, so the whole vault can be
replayed and verified from genesis without trusting the operator.

Status, honestly: this is the pre-registration prototype. BEYONDQUANTUM
registration closes 31 Dec 2026 and the build period is 1-14 Jan 2027; the
January work is wiring this core to the Parano1d SDK (State-bound reads,
native intent preparation, ABI 3 escrow) as described in SUBMISSION.md.
No real assets move in this demo and no on-chain claim is made yet.

## Run
```bash
python3 -m http.server 8080   # open the demo page
node --test                   # 6 tests (SHA-256 injected from Node crypto)
```
AI disclosure: developed with AI assistance.
