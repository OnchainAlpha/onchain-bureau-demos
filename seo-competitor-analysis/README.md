# SEO competitor analysis by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/seo-competitor-analysis/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare keyword coverage across your site and two competitors. Change the ranking cutoff to find queries where a rival ranks inside the target and your site falls outside it.

![SEO competitor analysis with sample data](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20seo-competitor-analysis) and mention `seo-competitor-analysis`.

## Try the example

Choose **Top 3**. The sample flags “coastal map” and “city walks”. At least one competitor appears in the first three results for each query, while your site does not. Choose **Top 10** to see how the gaps change.

Enter `query | your rank | rival A rank | rival B rank` per line. Use positions 1 to 10,000. Enter a dash only when the site is confirmed absent from the top 20. Leave unknown positions blank to exclude the whole row. Repeated query names use the last valid row and count earlier readings as skipped. Compare the same device, market and observation date across sites.

Coverage is an unweighted count of the queries supplied. This comparison does not request live rankings, estimate traffic or infer search volume.

This independent JavaScript demo uses fictional starter data. It runs locally in your browser without signing in or sending your entries to a service. Reload the page or choose **Reset** to restore the example.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/seo-competitor-analysis/archive/refs/heads/main.zip), extract the files and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the calculation on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("hiking map | 4 | 2 | 9", 3).gaps.length); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
