# Morning Market: an open agentic website

Built for the **Cognizant Open Agentic Web Challenge** (Devpost). A public
website that publishes its agent network as data and runs it in the visitor's
browser, following the MVP profile in cognizant-ai-labs/agentic-web:

- `morning_market.network.json`: resolved, data-only network (front agent
  `market_guide` delegating to `stock_agent` and `price_agent`)
- `agent-manifest.json`: site manifest with front_man, BYOK inference mode,
  peer policy (deny by default, consent before contact) and site actions
- `links.json`: peer-network link map (empty: no peer is contacted silently)
- `runtime.mjs`: validating browser runtime. Rejects malformed networks,
  enforces an execution limit, requires confirmation before the write action
  `add_to_basket`, and supports BYOK OpenAI-compatible routers where the key
  is sent only to the visitor-selected router.
- Without a key, a deterministic grounded mode answers from the same site
  actions, so judges can test it with zero setup and zero cost.

## Run
```bash
python3 -m http.server 8080   # then open http://127.0.0.1:8080
node --test                   # 7 tests
```
Demo basket only: no payment is collected and no stock is reserved.
AI disclosure: developed with AI assistance; market data is fictional.
