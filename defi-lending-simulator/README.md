# DeFi Lending Simulator and Health Factor Calculator

**[Try the live demo →](https://onchainalpha.github.io/defi-lending-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A borrower deposits 10 tokens and takes out a dollar loan. Move the collateral price, debt or threshold to see when the position crosses the model’s liquidation boundary.

[Explore the market terminal ↗](https://onchainbureau.com/project-terminal) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A 1.60 health factor with $600 between adjusted collateral and debt](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20defi-lending-simulator) to request access. Mention `defi-lending-simulator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/defi-lending-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app runs offline without a wallet, login or API key.

The starting deposit is worth $2,000. At an 80% threshold, the model counts $1,600 against $1,000 of debt. The health factor is 1.60.

Set the token price to $125. Counted collateral falls to $1,000 and the ratio reaches 1.00. At $100, the position is $200 below the boundary. Set the debt to zero to see why no finite factor applies.

## How the model works

The simulator holds 10 tokens throughout. The threshold is expressed as a percentage of their market value. It is a model input, separate from any borrowing limit.

- Adjusted collateral = 10 × price × threshold / 100
- Health factor = adjusted collateral / debt
- Boundary price = debt / (10 × threshold / 100)

A factor below one means the debt exceeds adjusted collateral. An exact tie lies on the boundary. With no debt, both the factor and boundary price return `null`.

```js
const { loanHealth } = require("./model.js");
const loan = loanHealth(200, 1000, 80);
console.log(loan.factor, loan.boundaryPrice, loan.buffer); // 1.6 125 600
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

The model fixes the deposit at 10 tokens and ignores interest, price feeds, penalties and protocol-specific liquidation rules. The model uses fictional inputs for education only. It gives no financial advice and never connects to a wallet or executes a transaction.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) or [explore Onchain Bureau’s tools](https://onchainbureau.com/). Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for campaign planning.
