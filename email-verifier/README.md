# Email Verifier for Local Syntax Checks

**[Try the live demo →](https://onchainalpha.github.io/email-verifier/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Inspect a single address one part at a time. Compare an ordinary team inbox with a misplaced dot or an incomplete domain.

![A fictional team address passes checks for its separator, mailbox and domain](preview.png)

## Try it in your browser

1. Inspect `events+may@lumen.example`. The plus tag is part of the mailbox. The checker accepts it unchanged.
2. Select **Double dot**. The report explains why a blank mailbox segment fails this checker.
3. Choose **Bad domain** to isolate a leading hyphen. Try entering a second @ symbol and see which checks can still run.

The local rules cover a practical subset of unquoted ASCII mailbox names and dotted domain names. They exclude quoted strings, address literals, internationalized characters and display names. A passing result says nothing about whether an address exists or belongs to the intended person.

This syntax-only checker uses a limited ASCII format. It performs no DNS queries, mailbox probes or delivery tests. The example data is fictional. This page runs locally, keeps no history and makes no requests with your input.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { checkEmail } = require("./model.js");
const report = checkEmail("events..may@lumen.example");
console.log(report.passes, report.issues[0]); // false Mailbox has consecutive dots.
```

[Download the demo](https://github.com/OnchainAlpha/email-verifier/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-verifier) to request access. Mention `email-verifier` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
