# Blockchain explorer demo

**[Try the live demo →](https://onchainalpha.github.io/blockchain-explorer-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore three blocks and six transfers in a fictional ledger. **Which block contains TX-04, and where did the tokens go?** Search by identifier or follow the timeline.

[Explore market replay ↗](https://onchainbureau.com/research/market-replay) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Block 4101 contains two transfers totaling 150 tokens. The selected transfer moves 60 from Gallery to Studio.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20blockchain-explorer-demo) to request access. Mention `blockchain-explorer-demo` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/blockchain-explorer-demo/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Enter **TX-04** and select **Find record**. The transfer moves 90 tokens from Studio to Loft in block 4101. Choose **View block 4101** to see its first transfer, then use the right arrow to reach block 4102.

## How it works

The explorer matches exact block heights 4100 through 4102 and transaction IDs TX-01 through TX-06. Block totals add the transferred quantities in either direction. A new block opens its first transaction. An unknown ID leaves the previous record on screen and shows an error.

```js
const { locateRecord } = require("./model.js");
const { block, selected } = locateRecord("tx-04");
console.log(block.height, selected.amount, selected.to); // 4101 90 Loft
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

This educational ledger uses invented IDs, names and times. It performs local lookups only. It cannot verify a real transfer or connect to a network.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [Onchain Bureau](https://onchainbureau.com/).
