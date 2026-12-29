# Copy trading simulator with a follower budget and trade caps

**[Try the live demo →](https://onchainalpha.github.io/copy-trading-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Scale five fictional purchases to a follower’s budget. See when the per-trade cap limits a purchase and when the remaining cash runs out.

[Explore a simulated exchange ↗](https://fablex.onchainbureau.com/) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A $600 budget with a 10% copy ratio and $180 cap leaves $40 for the final request.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20copy-trading-simulator) to request access. Mention `copy-trading-simulator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/copy-trading-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Follow the last $40

Start with $600, scale each purchase to 10% and apply a $180 cap. The example uses whole-dollar inputs and keeps the allocation arithmetic in cents.

| Original buy | Requested | Allocated | Cash left |
| ---: | ---: | ---: | ---: |
| $1,200 | $120 | $120 | $480 |
| $2,400 | $240 | $180 | $300 |
| $800 | $80 | $80 | $220 |
| $4,000 | $400 | $180 | $40 |
| $1,600 | $160 | $40 | $0 |

Lower **Maximum per buy** to $100. The fourth purchase now consumes less cash and the fifth receives its full capped allocation. Total spending falls to **$480**.

```js
const { allocate, purchases } = require("./model.js");
const account = allocate(purchases, 600, 10, 180);
console.log(account.rows.at(-1).allocated, account.remaining); // 40 0
```

Each purchase uses cash once, in the order shown. There are no sales, fees or price changes in this sizing exercise. The example uses fictional amounts and never copies a live account.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
