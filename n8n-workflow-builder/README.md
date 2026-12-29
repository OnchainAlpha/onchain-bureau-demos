# n8n workflow builder demo

**[Try the live demo →](https://onchainalpha.github.io/n8n-workflow-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A bakery receives six morning orders. **Four are confirmed and two of those are large.** Trace the decisions one order at a time.

[Explore Wirebrain ↗](https://wirebrain.onchainbureau.com/) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Six sample bakery orders flow through a confirmation filter. Two large and two regular orders remain.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20n8n-workflow-builder) to request access. Mention `n8n-workflow-builder` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/n8n-workflow-builder/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

At 12 loaves, Ash qualifies as large. Raise the threshold to 13 to move Ash to regular. Bypass the filter to include Pine and Dune, then switch to the evening batch.

## How it works

The sample trigger supplies a fictional batch. A [Filter](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.filter) keeps confirmed items. An [If branch](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if) then checks whether the quantity meets the chosen minimum. The trace also shows discarded items so you can explain missing orders.

```js
const { previewFlow } = require("./model.js");
const run = previewFlow({ limit: 13 });
console.log(run.passed, run.large, run.regular); // 4 1 3
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

Independent Wirebrain illustration, unaffiliated with n8n. The orders are fictional. This page runs locally and never connects to n8n or creates a live workflow.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Visit Onchain Bureau](https://onchainbureau.com/)
