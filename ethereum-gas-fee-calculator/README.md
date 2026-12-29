# Ethereum gas fee calculator by Onchain Bureau

**[Try the live demo →](https://onchainalpha.github.io/ethereum-gas-fee-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore an Ethereum gas fee estimate. Increase the base fee to see when a transaction would have to wait, then change the fee cap.

![Ethereum gas fee calculator showing the sample fee breakdown](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ethereum-gas-fee-calculator) and mention `ethereum-gas-fee-calculator`.

## Try the example

The example uses 21,000 gas at a 24 gwei base fee and a maximum tip of 3 gwei per gas. That gives 567,000 gwei, or 0.000567 ETH. Drop the cap to 25 gwei and only 1 gwei of tip fits per unit. A cap below the priority limit is invalid. The example uses the [EIP-1559 fee rules](https://eips.ethereum.org/EIPS/eip-1559).

Fees are in gwei per unit of gas. The chart splits the cost into the burned base fee and the validator tip. This offline example excludes blob fees, rollup fees and live network conditions.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/ethereum-gas-fee-calculator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. You can also use the calculation independently.

```js
const { calculate } = require("./model.js");
console.log(calculate(21000, 24, 3, 40).fee); // 567000
```

This example uses fictional data. It requires no API key or wallet and makes no network requests.

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
