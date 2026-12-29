# Token holder distribution calculator

**[Try the live demo →](https://onchainalpha.github.io/token-holder-distribution/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Ten fictional addresses hold 10,000 tokens. **The largest three hold 60%.** How much do the three largest remaining addresses hold after the reserve leaves the calculation?

[Explore the market quality lab ↗](https://onchainbureau.com/research/market-quality) · [Read the code](model.js) · [See the tests](model.test.cjs)

![The reserve and two other addresses hold 6,000 of 10,000 tokens, or 60%.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20token-holder-distribution) to request access. Mention `token-holder-distribution` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/token-holder-distribution/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Set the slider to **5** for 7,900 tokens, or 79%. Return to **3** and check **Exclude reserve**. Wallets 1, 2 and 3 hold 4,000 of the remaining 7,000 tokens, or about 57.1%.

## How it works

After removing any excluded balance, the calculator sorts addresses by tokens held and divides the top balances by the sum of all included balances. The ring shows that share. Bars compare individual balances with the largest included address. The count cannot exceed the number of included addresses.

```js
const { concentration, sampleHolders } = require("./model.js");
const result = concentration(sampleHolders(), 3, true);
console.log(result.held, result.total, result.share.toFixed(1)); // 4000 7000 57.1
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

This example counts fictional addresses. Several addresses can belong to one person, and one address can represent many people. The chart cannot establish beneficial ownership. No wallet data is accessed.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [Onchain Bureau](https://onchainbureau.com/).
