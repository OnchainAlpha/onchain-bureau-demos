# Google Search Console dashboard by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/google-search-console-dashboard/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore a sample Google Search Console query report. Filter your own rows and compare clicks, impressions and click-through rate (CTR) across search terms.

![Google Search Console dashboard with sample data](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20google-search-console-dashboard) and mention `google-search-console-dashboard`.

## Try the example

Type “trail” in the filter. Two queries account for 90 clicks from 1,500 impressions. Their combined CTR is 6%. The rate equals total clicks divided by total impressions, multiplied by 100. Averaging the two individual rates would give a different answer.

Format each line as `query | clicks | impressions` with no header or thousands separators. This example accepts counts up to 1 billion per line. Duplicate query names are grouped without regard to case. The filter matches any part of the name. The skipped count covers invalid rows in the full input, even when a filter is active. The dashboard shows a dash when a rate has no impressions to divide by.

This independent dashboard reads the rows you enter. It has no connection to a Google account or the Search Console API.

This independent JavaScript demo uses fictional starter data. It runs locally in your browser without signing in or sending your entries to a service. Reload the page or choose **Reset** to restore the example.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/google-search-console-dashboard/archive/refs/heads/main.zip), extract the files and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the calculation on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("coastal trail | 60 | 1200\nridge trail | 30 | 300").ctr); // 6
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
