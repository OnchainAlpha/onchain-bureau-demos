# Impermanent Loss Calculator for a 50/50 Liquidity Pool

**[Try the live demo →](https://onchainalpha.github.io/impermanent-loss-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Split a fictional deposit equally between a token and dollars. Change the token price to compare a constant-product pool with keeping the original quantities.

[Explore pool design ↗](https://onchainbureau.com/hooks) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A token price doubling leaves a $1,414.21 liquidity position next to $1,500 held outside the pool](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20impermanent-loss-calculator) to request access. Mention `impermanent-loss-calculator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/impermanent-loss-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app runs offline without a wallet, login or API key.

Start with $1,000 at $10 per token. Half buys 50 tokens and the other half stays in dollars. If the price doubles, holding the original assets gives $1,500. The simplified pool instead holds about 35.36 tokens and $707.11, worth $1,414.21 in total.

Change the final price to $5. The percentage gap is the same as when the price doubled, although the dollar values differ. Return to $10 and the gap disappears.

## Why the two values diverge

Let `r` be the final token price divided by its starting price. Keeping the original assets gives `deposit × (1 + r) / 2`. Preserving the reserve product while matching the new price gives `deposit × √r`.

The relative difference is `pool value / hold value − 1`. A negative figure measures underperformance relative to holding. It can coexist with a gain in dollars from the original deposit.

```js
const { compareLiquidity } = require("./model.js");
const position = compareLiquidity(1000, 10, 20);
console.log(position.hold, position.pool.toFixed(2), (position.relative * 100).toFixed(2)); // 1500 1414.21 -5.72
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

The illustration assumes a full-range 50/50 pool, a constant dollar value for the quote asset and immediate repricing. It excludes trading fees, incentives and transaction costs. The model uses fictional inputs for education only. It gives no financial advice and never connects to a wallet or executes a transaction.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) or [explore Onchain Bureau’s tools](https://onchainbureau.com/). Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for campaign planning.
