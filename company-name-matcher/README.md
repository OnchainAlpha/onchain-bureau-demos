# Company name matcher for punctuation and legal suffixes

**[Try the live demo →](https://onchainalpha.github.io/company-name-matcher/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare two fictional organization names. See how punctuation, capitalization and legal endings change the match, then inspect the words that still differ.

![Reed-Loom, L.L.C. and REED LOOM Ltd. produce the same two-word key.](preview.png)

## Try it in your browser

Compare **Reed-Loom, L.L.C.** with **REED LOOM Ltd.** Both reduce to the key `reed loom`. Turn off suffix removal and the keys end in different words.

Choose **Similar names**. The first difference is *works* versus *workshop*. The matcher preserves that difference instead of guessing that both labels refer to the same entity. Choose **Ampersand** to see how the symbol and the word *and* compare.

Normalization uses Unicode compatibility normalization, lowercase words, punctuation boundaries and a small list of trailing legal endings. It retains word order and numbers. An empty key is always inconclusive.

This offline comparison flags similar labels for review. It does not establish a legal identity, check a registry or merge records. All supplied organizations are fictional.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { compare, normalize, endings } = require("./model.js");
const result = compare("Reed-Loom, L.L.C.", "Reed Loom Ltd.");
console.log(result.status, result.left.key); // candidate reed loom
console.log(normalize("Dawn Isle Co Ltd").key, endings.includes("co")); // dawn isle true
```

[Download the demo](https://github.com/OnchainAlpha/company-name-matcher/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20company-name-matcher) to request access. Mention `company-name-matcher` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
