# Internal link analyzer by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/internal-link-analyzer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Map internal links from a site export. Count unique referring pages and find paths with no inbound links in the supplied graph.

![Inbound counts for five pages, with the journal and field notes both receiving no links.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20internal-link-analyzer) and mention `internal-link-analyzer`.

## Try the example

The journal links out to the guides but receives no links. The field notes page has no links in either direction. Choose **Link the journal from home** to add an edge to the current data. Click again to see the repeated link count increase without inflating the inbound count.

## Use your own data

Enter paths from one site. Each row represents one page or a source and destination separated by whitespace. Include single paths for pages you know exist even if no link points to them.

```text
/ /guide
/guide /collection#items
/collection /
/announcements
```

Fragments are ignored. Path case, trailing slashes and query strings remain significant. Use consistent paths across the export. Rows with absolute URLs, protocol-relative URLs or extra columns are skipped. The analyzer ignores self-links and repeated source–destination pairs. A page may still be unreachable from the homepage even when it has inbound links.

Counts cover the pasted graph only. Pages missing from the export may add other inbound links. The sample data is fictional. Input stays in the current page and clears when you select **Reset**.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/internal-link-analyzer/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. The implementation and tests have no external dependencies.

```js
const { calculate } = require("./model.js");
console.log(calculate("/ /map\n/map /\n/news").unlinked); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
