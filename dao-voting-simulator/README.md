# DAO voting simulator by Onchain Bureau

**[Try the live demo →](https://onchainalpha.github.io/dao-voting-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A fictional DAO is voting on a community grant. Move one delegation between the two sides and test how turnout changes the result.

![DAO voting simulator showing the sample vote count](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20dao-voting-simulator) and mention `dao-voting-simulator`.

## Try the example

At 600 votes cast, quorum is met. Approval needs 360 votes. With 55% support only 330 vote yes. Raise the support slider to 60% to pass, then set quorum to 70% to see why support alone is insufficient.

This example rounds support to whole votes. Quorum counts both sides, approval counts yes votes among those cast, and meeting either threshold exactly satisfies that rule. The example has no abstentions or onchain actions.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/dao-voting-simulator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. You can also use the calculation independently.

```js
const { calculate } = require("./model.js");
console.log(calculate(600, 55, 40, 60).yes); // 330
```

This example uses fictional data. It requires no API key or wallet and makes no network requests.

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
