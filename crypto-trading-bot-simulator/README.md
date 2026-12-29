# Crypto trading bot simulator with moving averages

**[Try the live demo →](https://onchainalpha.github.io/crypto-trading-bot-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Replay 16 fictional daily closes. The bot uses today’s moving average to decide what to do at the next close. Change the lookback and inspect each fill.

[Explore Bot Lab ↗](https://onchainbureau.com/labs/bot-lab) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Sixteen fictional closes with buys and sells marked on the day they fill.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-trading-bot-simulator) to request access. Mention `crypto-trading-bot-simulator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/crypto-trading-bot-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Stop the replay on day three

At a three-day lookback the first closes are $100, $102 and $105. The third close is above their **$102.33 average**. A buy is pending and cash is still $2,000.

Advance to day four. The order fills at $107 per token. Buying 10 tokens costs $1,070 plus $1.07 in fees at 10 basis points. The account now holds **$928.93 in cash and 10 tokens**. A signal generated at the final close stays pending.

Use **Inspect signals and fills** to compare the executed side and the next signal. An unaffordable purchase expires without a fill.

```js
const { replay, closes } = require("./model.js");
const account = replay(closes.slice(0, 4), 3, 10);
console.log(account.cash, account.tokens); // 928.93 10
```

This paper account starts with $2,000. Each fill pays a fee on trade value. One basis point is 0.01%. The final value includes unsold tokens at the last close. Slippage and taxes are excluded. Educational simulation only.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
