# Grid trading bot simulator with a step-by-step fill replay

**[Try the live demo →](https://onchainalpha.github.io/grid-trading-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Walk a fictional price through seven grid levels. Each crossing trades one token and moves the next buy and sell one level away from the latest fill.

[Compare strategies in Bot Lab ↗](https://onchainbureau.com/labs/bot-lab) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![The fourth observation reaches $107, leaving the anchor at the upper grid boundary of $106.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20grid-trading-bot) to request access. Mention `grid-trading-bot` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/grid-trading-bot/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Replay a reversal

With $2 spacing, the seven levels run from $94 to $106. The initial $100 anchor has no order on it. Each step fills eligible prices in order.

| Observation | Price | Fills in this move | Cash left | Tokens held |
| --- | ---: | --- | ---: | ---: |
| 1 | $100 | None | $300 | 3 |
| 2 | $94 | Buy at $98, $96, $94 | $12 | 6 |
| 3 | $103 | Sell at $96, $98, $100, $102 | $408 | 2 |
| 4 | $107 | Sell at $104, $106 | $618 | 0 |

Move back to observation two and widen the grid to $4. Only the $96 order fills. Repeated prices near that anchor leave the account unchanged until an adjacent level is reached.

```js
const { grid, path } = require("./model.js");
const account = grid(path.slice(0, 3), 2);
console.log(account.fills.length, account.cash); // 7 408
```

This paper account begins with $300 and three tokens. Each move follows a straight path and fills all crossed orders at their grid prices. The ladder stops at both ends. Fees, slippage and partial fills are excluded.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
