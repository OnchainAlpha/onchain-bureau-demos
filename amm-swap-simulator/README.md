# AMM Swap Simulator and Price Impact Calculator

**[Try the live demo →](https://onchainalpha.github.io/amm-swap-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Spend fictional dollars in a constant-product pool. Compare the tokens available at the initial price with the actual quote after fees and the reserve curve.

[Explore pool design ↗](https://onchainbureau.com/hooks) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A simulated dollar-to-token swap with distinct effects from the pool fee and the price curve](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20amm-swap-simulator) to request access. Mention `amm-swap-simulator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/amm-swap-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app runs offline without a wallet, login or API key.

A pool starts with $100,000 and 10,000 tokens. A $1,000 order would buy 100 tokens at the initial price. At 30 basis points the fee is $3. The remaining $997 would buy 99.70 tokens at the initial price, but the pool curve quotes about 98.72 tokens.

Turn the fee down to zero. The curve still reduces output. Double the pool’s dollar reserve while leaving the initial price unchanged to see the effect of deeper liquidity.

## Separating fees from the curve

Let `x` be the pool’s dollar reserve and `y = x / 10` its token reserve. The effective input `a` equals the dollar order minus the fee.

- Token output = y × a / (x + a)
- Curve impact = 1 − token output / (a / 10)
- Average dollar price including fee = full order / token output

Curve impact is measured against the fee-adjusted input at the initial spot price. The model’s impact metric therefore excludes the input fee. Bars show an idealized progression from spot to fee-adjusted spot to final quote.

```js
const { quoteSwap } = require("./model.js");
const swap = quoteSwap(1000, 100000, 30);
console.log(swap.feePaid, swap.output.toFixed(2)); // 3 98.72
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

One constant-product pool starts at $10 per token. Each change resets the reserves. The simulation omits rounding to onchain units, transaction costs, routing and market movement. The model uses fictional inputs for education only. It gives no financial advice and never connects to a wallet or executes a transaction.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) or [explore Onchain Bureau’s tools](https://onchainbureau.com/). Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for campaign planning.
