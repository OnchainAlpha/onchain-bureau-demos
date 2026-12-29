# Business Email Finder for Listed Team Inboxes

**[Try the live demo →](https://onchainalpha.github.io/email-finder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn a fictional event handout into a short list of team inboxes. Choose an organization to see where each address appeared and how often.

![Three team inboxes with source line numbers and a domain filter for two fictional organizations](preview.png)

## Try it in your browser

1. The fictional handout contains three different team inboxes. The events address appears twice, so it gets one card with two source lines.
2. Select **Lumen Works** to focus on its exact domain. An unrelated organization with a similar name will stay out of the results.
3. Edit the handout. Add `press@lumen.example` twice on the same line and compare the number of mentions with the number of distinct lines.

The parser accepts plain addresses for common roles such as events, press, sales and support. Its editable role list is in `model.js`. It groups repeated spellings without regard to case. Domain filtering compares the entire domain, including any subdomain.

Only recognized team addresses already printed in the text appear. The demo never looks up people, generates candidates or checks inboxes. The example data is fictional. This page runs locally, keeps no history and makes no requests with your input.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { findInboxes } = require("./model.js");
const entries = findInboxes("Press: press@lumen.example\nSales: sales@sola.example", "lumen.example");
console.log(entries[0].address, entries[0].mentions); // press@lumen.example 1
```

[Download the demo](https://github.com/OnchainAlpha/email-finder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-finder) to request access. Mention `email-finder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
