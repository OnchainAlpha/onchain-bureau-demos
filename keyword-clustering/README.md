# Keyword clustering tool by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/keyword-clustering/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Group keyword ideas by the words they share. Change the minimum overlap to see where a broad topic splits into narrower clusters.

![Six hiking keywords grouped into three topic clusters](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20keyword-clustering) and mention `keyword-clustering`.

## Try the example

The six sample searches start in three clusters. Click **Raise to 75%** and every phrase gets its own cluster. Try adding “trail planner map” to see what happens when two phrases use exactly the same words in a different order.

Each search becomes a set of distinct lowercase words. The Jaccard similarity between two sets equals the shared word count divided by the combined distinct word count. Matching pairs form connected groups. At 50%, “hiking boots” can connect “hiking” with “boots” even though those two single words have no overlap.

The model keeps the first 120 distinct word sequences, ignores punctuation and treats accented characters as letters. It counts duplicate lines, punctuation-only lines and excess entries as skipped. For best results, enter phrases with visible word boundaries.

A phrase can join two groups by sharing enough words with each. The model compares the words you enter and does not infer a searcher’s intent. Everything runs locally in the browser with fictional starter data. The page makes no requests for keyword data and does not upload the input.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/keyword-clustering/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("hiking boots\nblue hiking boots", 50).clusters.length); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
