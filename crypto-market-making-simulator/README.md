# Crypto market making simulator

**[Try the live demo →](https://onchainalpha.github.io/crypto-market-making-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A market maker starts with 500 tokens and $5,000. Two bids and one ask fill. **How much can the maker still quote on each side?**

[Explore the quote terminal ↗](https://onchainbureau.com/project-terminal#test-your-bot) · [Read the simulator](model.js) · [See the tests](model.test.cjs)

![The maker holds 600 tokens and $4,006 after two bid fills and one ask fill.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-market-making-simulator) to request access. Mention `crypto-market-making-simulator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/crypto-market-making-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Select **Reset**, move **Quote size** to 250, then fill the ask twice. The maker has sold all 500 tokens. Fill the bid once to see the ask become available again. Move the spread slider to replay the same sequence at different prices.

## Follow the cash

With a $10 midpoint and a four-cent spread, the maker buys at $9.98 and sells at $10.02. The opening example uses 100 tokens per fill.

| Step | Tokens held | Cash left |
| --- | ---: | ---: |
| Start | 500 | $5,000 |
| Buy 100 at $9.98 | 600 | $4,002 |
| Buy 100 at $9.98 | 700 | $3,004 |
| Sell 100 at $10.02 | 600 | $4,006 |

The maker can only buy as many whole tokens as the cash balance covers. The ask is capped by the tokens on hand. If you replay a larger size, a step can fill partially or skip entirely.

```js
const { simulate } = require("./model.js");
const run = simulate(["bid", "bid", "ask"], 4, 100);
console.log(run.tokens, run.cash / 100); // 600 4006
```

Prices and cash use integer cents. Run `node --test model.test.cjs` with Node.js 22 to check the examples and balance limits.

This fictional exercise uses a constant midpoint and user-selected fills. It omits fees, price changes and order queues. It never connects to an exchange.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [how Onchain Bureau measures market quality](https://onchainbureau.com/research/market-quality).
