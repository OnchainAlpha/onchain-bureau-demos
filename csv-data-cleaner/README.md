# CSV data cleaner for quoted fields and blank rows

**[Try the live demo →](https://onchainalpha.github.io/csv-data-cleaner/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Clean a small CSV in the browser. Inspect how blank records, quoted commas, escaped quotes and spaces inside cells affect the final table.

![Three data rows remain after removing a blank record and trimming whitespace around quoted company names.](preview.png)

## Try it in your browser

The opening sample includes a company named **Reedloom, Studio**. Its comma belongs to the field. The preview keeps the name in one cell, removes a blank record and reduces repeated spaces in city names.

Select **Try multiline cells**. A quoted line break stays in the Notes field. Two double quotes inside that field represent one literal quote. Choose **Try broken quotes** to see how a missing closing quote stops the preview.

The first nonempty row supplies the column count. Empty cells appear as dashes. The preview accepts up to eight columns and 1,600 characters. Only the displayed table is cleaned. The input stays available for inspection.

This offline preview expects a header and consistent column counts. Quoted line breaks stay inside their cells. Formula-like text is displayed literally and flagged. Nothing runs, uploads or exports.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { clean, parseCsv } = require("./model.js");
const input = 'Company,City\n"Reedloom, Studio", Lime   Bay\n,\n';
console.log(parseCsv(input).length); // 3
console.log(clean(input).rows[1]); // ["Reedloom, Studio", "Lime Bay"]
```

[Download the demo](https://github.com/OnchainAlpha/csv-data-cleaner/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20csv-data-cleaner) to request access. Mention `csv-data-cleaner` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
