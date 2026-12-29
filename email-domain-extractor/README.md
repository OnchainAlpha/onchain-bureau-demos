# Email Domain Extractor and Frequency Report

**[Try the live demo →](https://onchainalpha.github.io/email-domain-extractor/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Group a list by exact domain. Switch between every listed address and distinct inboxes to see which repeats come from duplicate rows.

![A domain distribution report with three domains, six rows and two repeated addresses](preview.png)

## Try it in your browser

The example has six usable rows, four distinct addresses and three domains. One additional row needs review.

1. Choose **Repeated only**. Lumen has three rows and Sola has two.
2. Select **Unique inboxes**. Sola drops out of the repeated list because its two rows were the same address.
3. Clear the repeat filter. The training subdomain remains separate from its parent. The bars use all accepted rows in the selected mode as the denominator, even when some domains are hidden.

Enter one address per line. The model trims whitespace and lowercases domains, but preserves mailbox spelling, case and plus tags. It makes no attempt to infer corporate ownership from a domain.

The report accepts simple address-shaped lines and lists skipped line numbers. It never queries DNS, verifies mailboxes or enriches organizations. The example data is fictional. This page runs locally, keeps no history and makes no requests with your input.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { domainSummary } = require("./model.js");
const sample = "help@sola.example\nhelp@SOLA.example\nevents@lumen.example";
const report = domainSummary(sample);
console.log(report.total, report.distinct, report.groups[0].domain); // 3 2 sola.example
```

[Download the demo](https://github.com/OnchainAlpha/email-domain-extractor/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-domain-extractor) to request access. Mention `email-domain-extractor` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
