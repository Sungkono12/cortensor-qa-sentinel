# Jingle Bell Rally

A 60-second browser catch game for the **Jingle to New Year: Play & Talk Jam**
(itch.io). Catch bells (10), gifts (25) and stars (50), build combos for bonus
points, and dodge coal (-15 and combo reset). Seeded deterministic core logic
with unit tests; the canvas page is the playable demo.

## Play / test
```bash
python3 -m http.server 8080   # open the game
node --test                   # 6 tests
```
Controls: arrow keys, A/D, or mouse. AI disclosure: developed with AI assistance.
