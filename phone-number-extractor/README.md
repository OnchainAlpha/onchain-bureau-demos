# Phone Number Extractor and Format Preview

**[Try the live demo →](https://onchainalpha.github.io/phone-number-extractor/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare the printed phone numbers on a fictional booking sheet. Group duplicate entries and keep extensions attached to the right line.

![A repeated booking line and a separate extension shown in consistent phone number formatting](preview.png)

## Try it in your browser

1. The booking sheet contains the same desk number twice, a workshop extension and a separate production line. The first card links two mentions to one number.
2. Select **Digits only** to remove spacing from the base number. A supplied extension stays separate.
3. Turn off **Group repeats** to see all four printed occurrences with their original formatting and source lines.

This parser recognizes ten-digit North American-style numbers with optional leading 1 or +1. It accepts spaces, dots, dashes and parentheses around the area code. Grouping uses the ten digits and extension together. The display omits the optional country prefix and keeps the original text below each result.

The parser only recognizes a limited ten-digit pattern and cannot determine whether a match is an active phone number. All examples use fictional 202-555-01xx numbers. The example data is fictional. This page runs locally, keeps no history and makes no requests with your input.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { extractNumbers, formatNumber } = require("./model.js");
const [line] = extractNumbers("Desk (202) 555-0104 ext. 7");
console.log(formatNumber(line), line.extension); // 202-555-0104 7
```

[Download the demo](https://github.com/OnchainAlpha/phone-number-extractor/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20phone-number-extractor) to request access. Mention `phone-number-extractor` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
