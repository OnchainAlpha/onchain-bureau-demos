# Backlink gap analyzer by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/backlink-gap-analyzer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare three referring host lists to find backlink gaps. Filter for hosts that appear in both competitor exports and are absent from yours.

![Three referring hosts missing from the first site, with kite.example shared by the two competitors.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20backlink-gap-analyzer) and mention `backlink-gap-analyzer`.

## Try the example

The two competitor lists share atlas.example and kite.example. Your list already has atlas.example. Choose **Require both competitors** to isolate kite.example. Add it to your list to close the remaining gap.

## Use your own data

Paste referring hosts or full HTTP or HTTPS source URLs. Put one entry per line in each list. Use exports with comparable dates and scope.

```text
https://atlas.example/field-guide
reed.example
https://atlas.example/another-path
```

This list has two distinct hosts. The analyzer ignores case, scheme, port and path. Subdomains remain separate. It combines the competitor lists, subtracts the hosts in your list and puts the shared gaps first. When your own list is empty, every matching competitor host is a gap. Invalid rows are reported by list and line number.

A gap reflects the coverage of the supplied lists. A missing host may still link to your site. The sample data is fictional. Input stays in the current page and clears when you select **Reset**.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/backlink-gap-analyzer/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. The implementation and tests have no external dependencies.

```js
const { calculate } = require("./model.js");
console.log(calculate("atlas.example","atlas.example\nkite.example","kite.example",true).shared); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
