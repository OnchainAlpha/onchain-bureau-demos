# Lead enrichment tool with offline company lookup

**[Try the live demo →](https://onchainalpha.github.io/lead-enrichment-tool/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Look up fictional domains in a small company directory. Toggle a rule for the www prefix and see which rows gain a company, sector and team size.

![Three out of four fictional domains match the sample directory. Driftpine remains unmatched.](preview.png)

## Try it in your browser

Start with **75% coverage**. Three of the four rows resolve to companies. Select **Show gaps only** to inspect the unmatched domain.

Turn off **Ignore a leading www.** The FrostTide row loses its match and coverage falls to 50%. Case is ignored either way. Replace the missing domain with `chalkisle.example` and enable prefix handling again to reach 100%.

The lookup skips blank lines, preserves original line numbers and keeps duplicate inputs separate. It never infers a parent company from arbitrary subdomains.

This offline lookup accepts only fictional .example domains. It never requests a website or stores your input. Unmatched domains stay unfilled. A directory match describes a company only.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { enrich, directory } = require("./model.js");
const result = enrich("www.ReedLoom.example\nmissing.example");
console.log(directory.length, result.matched, result.rows[0].company.team); // 4 1 42
```

[Download the demo](https://github.com/OnchainAlpha/lead-enrichment-tool/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20lead-enrichment-tool) to request access. Mention `lead-enrichment-tool` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
