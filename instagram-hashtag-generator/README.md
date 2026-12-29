# Instagram hashtag generator

**[Try the live demo →](https://onchainalpha.github.io/instagram-hashtag-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

The caption mentions clay three times and pottery twice. **Rank the topics by frequency or reading order** and inspect the count behind each hashtag.

![A pottery caption becomes six topic suggestions, with clay ahead of pottery by one mention.](preview.png)

## Try it in your browser

1. Select **First appearance**. Studio moves to the front.
2. Replace the caption with `Pottery clay pottery` and select **Most frequent**. Two tags remain.
3. Set the limit to one to keep only `#pottery`.

The model normalizes case, skips @mentions and common URL forms, then counts words with at least four Unicode letters. It omits a small filler list shown in the source. Ties keep reading order. Plurals remain separate. The ranking measures caption frequency only.

This independent Wirebrain tool uses only the text on this page. Suggestions do not measure platform trends or predict reach. No Instagram account is connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { captionTags } = require("./model.js");
const result = captionTags("Pottery clay pottery");
console.log(result.tags[0].tag, result.tags[0].count); // #pottery 2
```

[Download the demo](https://github.com/OnchainAlpha/instagram-hashtag-generator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20instagram-hashtag-generator) to request access. Mention `instagram-hashtag-generator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
