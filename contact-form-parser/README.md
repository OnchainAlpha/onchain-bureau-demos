# Contact Form Parser and Permission Review

**[Try the live demo →](https://onchainalpha.github.io/contact-form-parser/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn a labeled submission into a review card. Keep the question, contact details and stated permission for one reply separate.

![A parsed workshop request with the original reply preference and a separate review status](preview.png)

## Try it in your browser

1. The fictional submission has a name, an organization, a reply address, a question and a dedicated `Reply permission` field. Only a single **yes** in that field records an affirmative preference.
2. Select **No answer**. The question stays visible but the review card now shows that permission was not recorded.
3. Choose **Conflicting answers**. The parser shows both answers, flags the duplicate and keeps the submission on hold. An explicit no takes priority over an affirmative entry.

Start each label in the first column and use one field per line. Field names ignore capitalization. Indent extra message lines with a space. An indented field label triggers a review warning, as do unrecognized or duplicate labels. The parser does not infer a choice from statements in the message.

A stated preference applies only to the submitted question. The parser cannot verify identity, authorize a reply or grant permission for marketing. The example data is fictional. This page runs locally, keeps no history and makes no requests with your input.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { parseSubmission, sampleSubmission } = require("./model.js");
const report = parseSubmission(sampleSubmission() + "\nReply permission: No");
console.log(report.permission, report.hold); // Declined true
```

[Download the demo](https://github.com/OnchainAlpha/contact-form-parser/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20contact-form-parser) to request access. Mention `contact-form-parser` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
