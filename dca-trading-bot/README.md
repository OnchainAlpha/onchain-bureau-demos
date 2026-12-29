# DCA trading bot simulator for recurring and one-time purchases

**[Try the live demo →](https://onchainalpha.github.io/dca-trading-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Spend the same budget in six weekly installments or all at once. Switch between two fictional price paths to see how timing changes the number of tokens held.

[Explore Bureau Labs ↗](https://labs.onchainbureau.com/) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Six weekly purchases finish at $850 and a single purchase at $720 in the dip and rebound example.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20dca-trading-bot) to request access. Mention `dca-trading-bot` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/dca-trading-bot/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Keep the budget fixed

Start with $600 and no fees. The first path has weekly prices of $100, $80, $60, $75, $100 and $120. The recurring plan spends $100 each week, buying one token in week one and 1.25 in week two.

| Plan | Tokens held at week six | Value at $120 |
| --- | ---: | ---: |
| Six purchases | 7.0833 | $850 |
| One purchase at $100 | 6 | $720 |

Choose **Steady rise**. The first close is still $100, but every later purchase now buys fewer tokens per dollar. Set the fee to 1% and both plans pay $6 of their original $600 in fees. Displayed token counts are rounded after the calculation.

```js
const { compare, paths } = require("./model.js");
const account = compare(paths.dip, 600, 0);
console.log(account.recurring.toFixed(2), account.upfront); // 850.00 720
```

Dollar-cost averaging here buys fractional tokens at each close. The fee comes out of each purchase budget. Both holdings use the same final price, with no sale or exit fees. This fictional comparison makes no prediction about future returns.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
