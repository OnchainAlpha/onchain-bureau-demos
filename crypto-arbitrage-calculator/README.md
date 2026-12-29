# Crypto arbitrage calculator for exchange fees and transfer costs

**[Try the live demo →](https://onchainalpha.github.io/crypto-arbitrage-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare the cost of buying on one fictional venue with the proceeds of selling on another. Change the size and prices to see how flat and proportional costs add up.

[Explore market quality ↗](https://onchainbureau.com/research/market-quality) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A $50 price gap leaves $4.90 after $45.10 in costs.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-arbitrage-calculator) to request access. Mention `crypto-arbitrage-calculator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/crypto-arbitrage-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Follow a one-dollar gap

At an ask of $100 and a bid of $101, a 50-token transfer gives a gross difference of $50. Both venues charge 0.20% on their own trade value.

| Line item | Calculation | Amount |
| --- | --- | ---: |
| Buy fee | 50 × $100 × 0.20% | $10.00 |
| Sell fee | 50 × $101 × 0.20% | $10.10 |
| Transfer | One flat charge | $25.00 |
| Net difference | $50.00 − $45.10 | **$4.90** |

Reduce the size to **10 tokens**. The fixed cost stays at $25, so the result falls to **−$19.02**. The calculator rounds each fee separately to the nearest cent. The exported function takes fees in basis points, with 20 representing 0.20%.

```js
const { difference } = require("./model.js");
const sample = difference(100, 101, 50, 20, 25);
console.log(sample.gross, sample.net); // 50 4.9
```

Bars show each share of total costs. The two fictional quotes assume an immediate full fill and an unchanged token quantity. Transfer delays, slippage, minimum sizes and taxes are excluded. This is a calculation exercise only.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
