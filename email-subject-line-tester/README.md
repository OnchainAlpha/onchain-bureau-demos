# Email Subject Line Tester and Inbox Preview

**[Try the live demo →](https://onchainalpha.github.io/email-subject-line-tester/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

See what survives a narrow inbox. Pair a subject with preview text and check whether your most useful detail appears before the cutoff.

![Two simulated inbox widths showing how a workshop subject and preview text fit](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-subject-line-tester) to request access. Mention `email-subject-line-tester` and what you’re building.

## Try the example

Start with “A wallet safety exercise for your next workshop”. Reduce the narrow width to 18 characters. A recipient would see the topic but miss the workshop context. Try “Workshop exercise” to put the purpose first.

Select **Try noisy copy** to see flags for a reply prefix, repeated punctuation and an all-caps word. The checklist identifies patterns worth reading again. It cannot predict opens, spam filtering or delivery.

Preview widths use Unicode code points and reserve one position for the ellipsis. Real inboxes use different fonts and layouts. This fictional inbox never sends a test email.

## Use the calculation

```js
const { inspectSubject } = require("./model.js");
const report = inspectSubject("Workshop exercise", 10);
console.log(report.preview, report.flags.length); // Workshop … 0
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/email-subject-line-tester/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore Wirebrain campaigns](https://wirebrain.onchainbureau.com/make.html) · [All Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
