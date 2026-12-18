# Rune Brawl Mini

A best-of-three browser fighting game prepared for **Forbidden Finds Jam #1:
Fighting Games** (itch.io). Jab, heavy strike and a ranged rune blast, stamina
and cooldown management, blocking that cuts damage to a quarter, and a
deterministic AI opponent. Core logic is seeded-free but fully deterministic
and unit-tested; the canvas page is the playable demo.

## Play / test
```bash
python3 -m http.server 8080   # open the game
node --test                   # 6 tests
```
Controls: A/D or arrows to move, J jab, K heavy, L rune blast, S/Down block.
AI disclosure: developed with AI assistance.
