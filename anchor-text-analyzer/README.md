# Anchor text analyzer by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/anchor-text-analyzer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Measure anchor text distribution from a link export. Compare counts and percentages with or without capitalization differences.

![Seven anchor text entries grouped into four phrases with counts and percentage bars.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20anchor-text-analyzer) and mention `anchor-text-analyzer`.

## Try the example

Fern Atlas appears three times when capitalization is ignored. Turn on **Keep capitalization distinct** to separate the lowercase variant. The total stays at seven while the number of distinct labels increases from four to five.

## Use your own data

Paste anchor text only, one link label per line. Each repeated row counts as another occurrence. For a count of unique referring pages, deduplicate your export by source and label before pasting it.

```text
Fern Atlas
fern atlas
Field guide
```

The analyzer trims each line, collapses consecutive whitespace and normalizes Unicode to NFC. It ignores blank labels. Case-insensitive grouping uses the first spelling as the display label. Ties keep the order in which the phrases first appeared. The share of a label equals its row count divided by the number of nonblank rows.

Counts describe labels in your export. They cannot establish search performance or an ideal mix. The sample data is fictional. Input stays in the current page and clears when you select **Reset**.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/anchor-text-analyzer/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. The implementation and tests have no external dependencies.

```js
const { calculate } = require("./model.js");
console.log(calculate("Field guide\nField Guide\nMap").distinct); // 2
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
