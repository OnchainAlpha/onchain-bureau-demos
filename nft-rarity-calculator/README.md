# NFT rarity calculator by Onchain Bureau

**[Try the live demo →](https://onchainalpha.github.io/nft-rarity-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare twelve fictional badges. Select a badge and change which traits count toward its rarity score.

![NFT rarity calculator showing the sample trait frequency](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20nft-rarity-calculator) and mention `nft-rarity-calculator`.

## Try the example

Badge #7 has a lilac background, a star and a ring. Those occur 3, 1 and 3 times respectively. Its score is 12/3 + 12/1 + 12/3 = 20. Reduce the trait count to one and six badges tie for first.

Each selected trait adds the collection size divided by its count. The bars show frequency. Shorter bars contribute more points. This scoring convention does not estimate a market price.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/nft-rarity-calculator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. You can also use the calculation independently.

```js
const { calculate } = require("./model.js");
console.log(calculate(7, 3).score); // 20
```

This example uses fictional data. It requires no API key or wallet and makes no network requests.

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
