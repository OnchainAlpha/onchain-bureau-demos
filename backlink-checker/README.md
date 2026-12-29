# Backlink checker by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/backlink-checker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Check a backlink export for links to a target host. Compare referring hosts and inspect the rel tags supplied with each link.

![Three external links to fern.example from two referring hosts, with their rel values.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20backlink-checker) and mention `backlink-checker`.

## Try the example

Three rows link to fern.example from two external hosts. Row 4 is internal. Choose **Check moss.example** to isolate the sponsored link in row 5. Reset to restore the original target and rows.

## Use your own data

Enter the target host, then paste one row per link in this order.

```text
https://atlas.example/notes | https://fern.example/guide | ugc nofollow
https://reed.example/list | https://fern.example
```

Use pipes or tabs between columns. The optional third column takes rel tokens separated by spaces or commas. Missing rel data stays unlabeled. Include only public exports you are allowed to use.

Host matching ignores case, scheme, port and path. It keeps subdomains separate. Only rows with a different source host and an exact target host count as backlinks. Repeated rows remain separate, while each referring host counts once. Invalid rows are reported by line number.

This checker reads supplied rows only. It cannot confirm live links, indexing or ranking impact. The sample data is fictional. Input stays in the current page and clears when you select **Reset**.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/backlink-checker/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. The implementation and tests have no external dependencies.

```js
const { calculate } = require("./model.js");
console.log(calculate("fern.example","reed.example | fern.example | ugc").hosts); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
