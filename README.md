# QA Sentinel (Cortensor Hackathon #5)

A small, working QA / issue-triage agent built for **Cortensor Hackathon #5**
(OpenMinion 0.1 Python SDK). It classifies issues, scores severity with a
transparent additive model, fingerprints duplicates, and renders a
release-blocking report. The deterministic core needs no API key and never
hallucinates a severity; the OpenMinion adapter adds a model-written
explanation on top through the documented `openminion run` CLI surface.

## Run
```bash
python3 qa_sentinel.py                 # built-in demo issues
python3 qa_sentinel.py --file issues.json
python3 -m unittest -v                 # 9 tests
pip install "openminion>=0.1"          # optional, for the model explanation
openminion config init                 # configure your provider once
python3 qa_sentinel.py --openminion    # deterministic report + model explanation
```

## How OpenMinion fits
`OpenMinionRunner` is the single integration point: it sends the structured
triage rows to `openminion run` and returns the explanation. Sessions, tools,
permissions and memory stay in OpenMinion; release gating stays in tested
code. If OpenMinion or the model is unavailable, the agent still prints the
full deterministic report and says so plainly.

## Building blocks tested
See BUILDING_BLOCKS.md. Honest status: the deterministic core and the adapter
contract are unit-tested here; a live model run needs the operator's own
OpenMinion provider configuration, so no live-model output is claimed.

AI disclosure: developed with AI assistance. Demo issues are synthetic.
