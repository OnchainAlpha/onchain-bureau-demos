# Crypto price alerts by Onchain Bureau

**[Try the live demo →](https://onchainalpha.github.io/crypto-price-alerts/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Replay twelve fictional hourly prices. Highlight upward crossings and see which repeat alerts a cooldown would silence.

![Crypto price alerts showing the sample price replay](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20crypto-price-alerts) and mention `crypto-price-alerts`.

## Try the example

At $105, the price crosses the threshold at hours 3, 5, 8 and 11. The four-hour cooldown blocks hours 5 and 11. Set cooldown to zero to see all four alerts.

An alert needs a move from below the line to the threshold or higher. Only a triggered alert starts the cooldown. The vertical scale starts at $85. No live feed, notification service or background timer is used.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/crypto-price-alerts/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. You can also use the calculation independently.

```js
const { calculate } = require("./model.js");
console.log(calculate(105, 4, 12).alerts.join(',')); // "3,8"
```

This example uses fictional data. It requires no API key or wallet and makes no network requests.

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
