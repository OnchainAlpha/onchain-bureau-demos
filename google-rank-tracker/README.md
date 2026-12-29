# Google rank tracker by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/google-rank-tracker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Track one keyword’s Google ranking from dated positions you enter. Compare the latest result against the previous check and the first day in your log.

![Google rank tracker with sample data](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20google-rank-tracker) and mention `google-rank-tracker`.

## Try the example

Choose **Try a four-place drop** to see how a short-term decline can coexist with a gain since the start. Edit the dates or ranks to explore your own history. Use the same query, location and device throughout the series.

Use `YYYY-MM-DD | position` on each line. Enter whole positions from 1 to 10,000. The demo sorts by date, keeps the last valid row for each day and counts invalid or superseded rows as skipped. With just one check it shows the position without calculating movement.

The change equals the earlier position minus the newer one. Moving from position 18 to 10 is a gain of eight places.

This tool only compares the positions you supply. It never requests live results or saves a ranking history.

This independent JavaScript demo uses fictional starter data. It runs locally in your browser without signing in or sending your entries to a service. Reload the page or choose **Reset** to restore the example.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/google-rank-tracker/archive/refs/heads/main.zip), extract the files and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the calculation on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("2026-03-01 | 18\n2026-03-08 | 10").net); // 8
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
