# Building Blocks Tested
- Agent execution: CLI demo runs end to end, exit code 0.
- Tools/permissions boundary: model access isolated in OpenMinionRunner; no
  shell access is granted to model output, it is only printed.
- Sessions/memory: delegated to OpenMinion (`openminion config init`, then
  `openminion run`); not reimplemented here.
- Diagnostics: adapter failure is reported on stderr and the deterministic
  report still stands, instead of failing the whole run.
- What did not get tested here: a live provider run (needs operator keys).
  The adapter contract is covered by an injected-runner unit test.
