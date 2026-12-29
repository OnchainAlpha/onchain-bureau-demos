# Crypto wallet tracker

**[Try the live demo →](https://onchainalpha.github.io/crypto-wallet-tracker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

The studio starts with 500 tokens, receives 330 and spends 165. **It closes with 665 tokens.** Trace how each movement changes the balance.

[Explore the market quality lab ↗](https://onchainbureau.com/research/market-quality) · [Read the code](model.js) · [See the tests](model.test.cjs)

![A studio wallet rises from 500 to 665 tokens after six transfers.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-wallet-tracker) to request access. Mention `crypto-wallet-tracker` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/crypto-wallet-tracker/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Select **Sent**. Three expenses total 165 tokens. Move the cutoff back to transfer three and only the 45-token materials payment appears. The wallet still holds 635 tokens because it also received 120 and 60.

## How it works

The tracker adds every signed amount through the cutoff to the opening balance. It then applies the direction filter to the visible ledger and its subtotal. Each bar shows the full balance after a transfer.

```js
const { walletHistory } = require("./model.js");
const day = walletHistory(3, "sent");
console.log(day.balance, day.visibleTotal); // 635 -45
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

This fictional ledger uses one token and omits fees. Filters change the rows shown, never the wallet balance. No wallet connects and no funds move.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [Onchain Bureau](https://onchainbureau.com/).
