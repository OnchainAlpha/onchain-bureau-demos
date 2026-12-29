# Duplicate lead finder by company and city

**[Try the live demo →](https://onchainalpha.github.io/duplicate-lead-finder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare fictional company records by organization and city. A conflicting domain or a missing location sends the records to review. Offices in different cities stay separate.

![Records one and two are a possible duplicate. Two review flags cover a domain disagreement and missing city.](preview.png)

## Try it in your browser

Start with **one candidate group and two ambiguous flags**. The first pair matches despite capitalization and whitespace. The FrostTide rows share a city but disagree on their domains. The sixth record has no city and stays outside any group.

Select **Use consistent details** to give record 4 the same domain as record 3 and assign Lime Bay to record 6. Three pairs now qualify for review. The two Copperfinch offices in different cities remain separate.

Change record 6 to Maple Quay. Both Chalk Isle offices now stand alone. The comparison key uses just the normalized name and city. A complete, consistent domain is an additional check for a candidate group. No row is automatically merged.

This offline exercise flags records without changing them. Matching names and cities can still describe different entities. The sample contains only fictional companies and .example domains.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { inspect, sample } = require("./model.js");
const result = inspect(sample("frosttide.example", "Lime Bay"));
console.log(result.candidates.length, result.review.length, result.separate.length); // 3 0 2
```

[Download the demo](https://github.com/OnchainAlpha/duplicate-lead-finder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20duplicate-lead-finder) to request access. Mention `duplicate-lead-finder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
