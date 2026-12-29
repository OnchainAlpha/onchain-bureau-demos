# AI agent router with specialist selection and fallback

**[Try the live demo →](https://onchainalpha.github.io/ai-agent-router/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try a writing, research or analysis request. See which words point to a specialist and when the router asks a person to clarify the brief.

![Three research keywords route the example to the Researcher while the Editor and Analyst have zero matches.](preview.png)

## Try it in your browser

The opening prompt contains **find**, **sources** and **verify**, so the Researcher gets three votes. Increase the minimum to four and the same request falls back to human review.

Return the minimum to two. Choose **Mixed brief** to give the Editor and Analyst two votes each. The router asks for clarification instead of silently choosing a specialist. Select **No match** to try an unsupported task.

Each specialist has five exact keywords. The router compares distinct lowercase words, checks the minimum and requires one clear leader. It does not interpret intent or recognize synonyms.

This offline router counts distinct keywords. Repeated words earn no extra votes. A tie or a weak match goes to human review. No AI model runs and no task leaves this page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { route, specialists } = require("./model.js");
const decision = route("Draft and edit the workshop brief.");
console.log(decision.destination, specialists.length); // Editor 3
```

[Download the demo](https://github.com/OnchainAlpha/ai-agent-router/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ai-agent-router) to request access. Mention `ai-agent-router` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
