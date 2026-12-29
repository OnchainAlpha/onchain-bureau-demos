# Wirebrain RFM customer segmentation with adjustable thresholds

**[Try the live demo →](https://onchainalpha.github.io/customer-segmentation-rfm/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Use recency, frequency and monetary value to group six customers. Adjust one threshold at a time to see who moves between segments.

[Explore company workspaces ↗](https://wirebrain.onchainbureau.com/companies.html) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Ash and Rye meet all three thresholds. Bay and Fir are lapsed core customers.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20customer-segmentation-rfm) to request access. Mention `customer-segmentation-rfm` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/customer-segmentation-rfm/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Find the boundary between core and lapsed

A customer qualifies as core when their most recent order was within 30 days, they placed at least three orders over the past year, and they spent at least $1,000 in that year. Equality counts.

| Account | Days since order | Orders | Spend | Segment |
| --- | ---: | ---: | ---: | --- |
| Ash | 8 | 5 | $1,200 | Core |
| Rye | 28 | 3 | $1,000 | Core |
| Sky | 12 | 1 | $450 | Developing |
| Bay | 45 | 7 | $2,100 | Lapsed core |
| Fir | 65 | 4 | $1,250 | Lapsed core |
| Zen | 90 | 2 | $500 | Inactive |

Set **Last order within** to 45 days. Bay joins the core group and combined annual core spend increases from **$2,200 to $4,300**. This changes the definition of the group while every purchase stays the same.

```js
const { segment, customers } = require("./model.js");
const core = segment(customers, 45, 3, 1000).filter(row => row.group === "Core");
console.log(core.map(row => row.name)); // ["Ash", "Rye", "Bay"]
```

Core customers meet all three thresholds. Recent customers who miss a threshold are developing. Among older accounts, those meeting both order and spend minimums are lapsed core. The rest are inactive. All records are fictional.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
