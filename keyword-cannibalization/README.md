# Keyword cannibalization checker by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/keyword-cannibalization/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare impressions for a search query across landing pages. Flag phrases where at least two pages meet your minimum impression count.

![A review list of search queries with competing landing page paths and their impressions](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20keyword-cannibalization) and mention `keyword-cannibalization`.

## Try the example

The starter list flags “trail shoes” and “rain gear”. Click **Require 100 impressions**. Only “trail shoes” remains because the jackets page earned 24 impressions for “rain gear”.

Use rows from one site, time period and filter selection. Enter a query, a page path and a nonnegative whole impression count separated by vertical bars. Paths must begin with one slash and exclude spaces, query strings and fragments. Normalize alternate URLs before pasting. Path case and trailing slashes are preserved.

The tool merges queries across case and spacing differences, then adds counts for repeated query and path pairs. Avoid overlapping exports that would count the same impressions twice. Only paths at or above the threshold appear for review. Check what each page offers before deciding whether to consolidate content.

A shared query warrants review. Two pages can serve different needs, so this report alone cannot establish that they hurt each other’s rankings. Everything runs locally in the browser with fictional starter data. The page makes no requests for keyword data and does not upload the input.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/keyword-cannibalization/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("boots | /shop | 50\nboots | /guide | 30", 10).flags.length); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
