# Wirebrain Sales pipeline forecast by deal stage

**[Try the live demo →](https://onchainalpha.github.io/sales-pipeline-forecast/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Estimate bookings for one quarter. Edit each stage’s open value and chance of closing by quarter end, then compare the weighted total with your goal.

[Explore campaign attribution ↗](https://wirebrain.onchainbureau.com/results.html) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![$160,000 in open deals produces $61,000 in weighted bookings, $14,000 below the quarterly goal.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20sales-pipeline-forecast) to request access. Mention `sales-pipeline-forecast` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/sales-pipeline-forecast/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Does the pipeline cover a $75,000 goal?

Multiply the open amount in each stage by its chance of closing within the period, then add those contributions.

| Stage | Open deals | Probability | Weighted |
| --- | ---: | ---: | ---: |
| Discovery | $80,000 | 15% | $12,000 |
| Proposal | $50,000 | 50% | $25,000 |
| Contract | $30,000 | 80% | $24,000 |
| Total | $160,000 | | $61,000 |

The opening gap is **$14,000**. Move the proposal probability to 78% and the weighted total reaches $75,000. Enter zero for discovery to remove that stage from the calculation.

The model accepts whole dollar amounts and whole percentage points. A negative gap means the expected value exceeds the goal.

```js
const { forecast } = require("./model.js");
const result = forecast([{ amount: 50000, chance: 50 }], 30000);
console.log(result.expected, result.gap); // 25000 5000
```

Each deal belongs to a single stage. Bars show each stage’s share of weighted bookings. These fictional probabilities describe the chance of closing by the deadline. Actual results can vary.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
