# Crypto portfolio tracker

**[Try the live demo →](https://onchainalpha.github.io/crypto-portfolio-tracker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Ember rises 12%, Brook falls 10% and Reed rises 5%. **The portfolio gains 4%.** Compare the dollar effect of each move with the holding’s starting size.

[Explore the market quality lab ↗](https://onchainbureau.com/research/market-quality) · [Read the code](model.js) · [See the tests](model.test.cjs)

![A $10,000 portfolio rises to $10,400 after changes of $600, minus $300 and $100.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-portfolio-tracker) to request access. Mention `crypto-portfolio-tracker` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/crypto-portfolio-tracker/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Start with **Flat**. Set Brook to +10% and Reed to −15%. The two moves cancel out because $3,000 × 10% and $2,000 × 15% both equal $300. The chart keeps both effects visible.

## How it works

Prices and amounts use integer cents. The model multiplies each price change by the units held. It adds these contributions to the opening value and divides the total change by that opening value for the portfolio return. The chart measures gains and losses from a shared zero line.

```js
const { revalue } = require("./model.js");
const result = revalue([12, -10, 5]);
console.log(result.total / 100, result.percent); // 10400 4
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

These fictional holdings keep the same quantities throughout. The example omits fees, deposits and withdrawals. It reads no wallets or market feeds and offers no investment advice.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [Onchain Bureau](https://onchainbureau.com/).
