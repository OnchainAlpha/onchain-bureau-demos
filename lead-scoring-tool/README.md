# Wirebrain Lead scoring tool for ranking sales opportunities

**[Try the live demo →](https://onchainalpha.github.io/lead-scoring-tool/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

One team fits the product, another has asked for a walkthrough, and a third needs a solution this month. Change the weights to rank their priorities.

[See partner qualification in Wirebrain ↗](https://wirebrain.onchainbureau.com/campaign-answer-asks.html#crm-example) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Harbor ranks first with 74 points, followed by Elm with 68 and Drift with 66.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20lead-scoring-tool) to request access. Mention `lead-scoring-tool` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/lead-scoring-tool/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## When fit matters most

Multiply each rating by its weight, divide the sum by the total weight, then multiply by 20 to put the result on a 100-point scale.

| Opportunity | Fit | Engagement | Timing | Score with weights 50, 30, 20 |
| --- | ---: | ---: | ---: | ---: |
| Harbor | 5 | 2 | 3 | 74 |
| Elm | 3 | 3 | 5 | 68 |
| Drift | 2 | 5 | 4 | 66 |

Move **Product fit** to zero. Drift now leads with **92 points**. Change the two remaining weights to see when Elm overtakes it. Exact ties keep the input order. With all weights at zero, the ranking stays empty.

```js
const { rank, opportunities } = require("./model.js");
const [first] = rank(opportunities, [0, 30, 20]);
console.log(first.name, first.score); // Drift 92
```

Each fictional opportunity has three ratings from 0 to 5. Weights are scaled to their total. A high score signals a match to your criteria and gives no probability of a sale.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
