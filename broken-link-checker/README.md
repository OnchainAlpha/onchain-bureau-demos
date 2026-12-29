# Broken link checker by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/broken-link-checker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Sort a crawl export by HTTP status. Find missing pages, separate server failures and review redirects without requesting a single URL.

![Broken link review with a missing kit, a retired season page and three other responses to inspect.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20broken-link-checker) and mention `broken-link-checker`.

## Try the example

Start with six rows. The stale kit URL returns 404 and the retired season page returns 410. Choose **Load repaired sample** to replace those paths and clear the simulated 503. The 301 and 403 still need review.

## Use your own data

Paste a two-column export without its header. Use a root-relative path or an absolute HTTP or HTTPS URL, then whitespace and the status code. The tool preserves repeated observations and lists invalid line numbers separately.

```text
/guide 200
https://fern.example/old-kit 404
/account 403
```

Only 404 and 410 count as missing. Inspect other 4xx responses and 5xx failures separately. Verify redirect destinations before updating links. The tool also flags 1xx and 3xx for review, except 304. It leaves 2xx and 304 responses unflagged. It accepts numeric codes from 100 to 599 without checking whether each code is assigned.

A recorded 404 or 410 may be intentional. This tool cannot check current availability or follow redirects. The sample data is fictional. Input stays in the current page and clears when you select **Reset**.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/broken-link-checker/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. The implementation and tests have no external dependencies.

```js
const { calculate } = require("./model.js");
console.log(calculate("/kit 404\n/map 301").missing); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
