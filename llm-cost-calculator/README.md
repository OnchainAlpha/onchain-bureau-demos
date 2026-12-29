# LLM cost calculator

**[Try the live demo →](https://onchainalpha.github.io/llm-cost-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare uncached input, cached input and generated token costs for two language model pricing plans. Edit every price and volume directly in the browser.

![Two editable model rate cards compare monthly input, cached and output token costs.](preview.png)

## Try it in your browser

The sample workload sends 1,000 requests per day, each with 2,000 input and 500 output tokens. Half of the input is cached. Plan A costs **$195 per month** and Plan B costs **$234**. Reduce output tokens to zero and the lower input price makes Plan B cheaper.

Rates are fictional US dollars per million tokens. Enter the prices that apply to your workload. The estimate uses 30 identical days and excludes storage, tool calls, taxes and retries.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { estimate } = require("./model.js");
const workload = { daily: 1000, input: 2000, output: 500, cache: 50 };
console.log(estimate(workload, [2, 0.5, 8]).total); // 195
```

[Download the demo](https://github.com/OnchainAlpha/llm-cost-calculator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20llm-cost-calculator) to request access. Mention `llm-cost-calculator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
