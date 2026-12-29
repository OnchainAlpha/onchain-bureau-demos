# n8n Merge node demo

**[Try the live demo →](https://onchainalpha.github.io/n8n-merge-node/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Four orders arrive, but only three SKUs have a shelf. **Which orders survive the merge?** Compare a matched-only result with a result that keeps every order.

[Explore Wirebrain ↗](https://wirebrain.onchainbureau.com/) · [Read the code](model.js) · [See the tests](model.test.cjs)

![An SKU match combines three of four orders with shelf locations. Clip has no storage match.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20n8n-merge-node) to request access. Mention `n8n-merge-node` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/n8n-merge-node/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Switch to **Enrich Input 1**. Order A4 appears with no match. Change the key to **Batch** and A2 also loses its shelf because P2 differs from P3. Add a second ink location to get five output rows from four orders.

## How it works

The example models two output choices from [Merge by Matching Fields](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.merge). It uses exact string equality and includes every matching pair. The display projects three fields for clarity. Real workflows may use other options for duplicates, missing values or overlapping field names.

```js
const { sampleLists, combineLists } = require("./model.js");
const { orders, storage } = sampleLists(true);
console.log(combineLists(orders, storage, "batch", true).rows.length); // 5
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

Independent Wirebrain illustration, unaffiliated with n8n. All records are fictional and the merge runs locally. No database or live workflow is connected.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Visit Onchain Bureau](https://onchainbureau.com/)
