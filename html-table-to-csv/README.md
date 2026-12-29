# HTML table to CSV converter

**[Try the live demo →](https://onchainalpha.github.io/html-table-to-csv/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Choose the fields to keep from a four-row stock table. **See how CSV preserves a comma inside a product name** and how a quoted name changes on export.

![A stock table with product, count and notes columns beside its escaped CSV preview.](preview.png)

## Try it in your browser

1. Find `Paper, A4` inside quotes and the doubled quotation marks around Sea.
2. Clear **Notes** to get two columns and remove the prefixed note.
3. Choose **Download CSV** to save the selected fields as `sample-stock.csv`.

The model reads a rectangular table, preserves header order and quotes cells containing delimiters, line breaks or double quotes. It prefixes formula-like text with an apostrophe, including the sample `+2 extras`. Spreadsheet import behavior can vary. Inspect unfamiliar files as text.

The source is a fixed fictional table. The browser builds the file locally. Nothing is uploaded or fetched.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { tableToCsv } = require("./model.js");
const result = tableToCsv([["Item", "Note"], ["Paper, A4", "+2"]], [0, 1]);
console.log(result.guarded); // 1
```

[Download the demo](https://github.com/OnchainAlpha/html-table-to-csv/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20html-table-to-csv) to request access. Mention `html-table-to-csv` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
