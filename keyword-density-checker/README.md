# Keyword density checker by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/keyword-density-checker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Count whole-word and phrase matches in a draft. See how much of the text they occupy and inspect the surrounding words for each occurrence.

![A two-word phrase matched twice with excerpts of the sample paragraph](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20keyword-density-checker) and mention `keyword-density-checker`.

## Try the example

The 20-word example contains “trail map” twice. That gives a phrase density of 10% and word coverage of 20%. Click **Check “trail”** and the three single-word matches produce 15% for both measures.

Paste plain text and specify a word or phrase. The checker compares consecutive words case-insensitively and skips past each match before resuming the search. It treats punctuation as a separator, so matches can span sentence boundaries. A substring such as “trail” inside “trailhead” does not qualify.

The first 20 matches include bracketed excerpts and word positions starting at one. Use the excerpts to decide whether repetitions make the writing harder to read.

Density counts occurrences per 100 words. Coverage counts all matched words per 100 words. Neither number is an SEO target. Everything runs locally in the browser with fictional starter data. The page makes no requests for keyword data and does not upload the input.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/keyword-density-checker/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("A trail map helps.", "trail map").coverage); // 50
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
