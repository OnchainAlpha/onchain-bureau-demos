# Ideal customer profile builder with company filters

**[Try the live demo →](https://onchainalpha.github.io/ideal-customer-profile-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Choose a sector, company size and region for an ideal customer profile. See which fictional teams match every rule and which miss by just one.

![Two European software companies have 25–99 employees. Four other companies miss a single rule.](preview.png)

## Try it in your browser

Start with European software companies employing 25–99 people. Willow Loom and Cobalt Fern both qualify. Open **Review nonmatches** to see why each other company falls outside the profile.

Select **Any region**. Citrine Pike and Frostlight Row now qualify as well. This doubles the matching sample from two to four while preserving the original sector and team size.

Employee bands include both endpoints. A company with 24 employees is small, 25 through 99 is medium and 100 or more is large. Choosing **Any** removes only that criterion.

This offline exercise applies explicit filters to eight fictional companies. Counts describe only this sample. No customer accounts, external data sources or enrichment services are connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { profile, companies } = require("./model.js");
const selection = profile({ sector: "Software", size: "medium" }, companies);
console.log(selection.matches.length); // 4
```

[Download the demo](https://github.com/OnchainAlpha/ideal-customer-profile-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ideal-customer-profile-builder) to request access. Mention `ideal-customer-profile-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
