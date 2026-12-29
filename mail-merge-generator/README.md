# Mail Merge Generator with Missing Field Checks

**[Try the live demo →](https://onchainalpha.github.io/mail-merge-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Write a template once and inspect the result for each row. Spot missing values before a greeting or company name slips through unfinished.

![A mail merge template with two completed fictional previews and one missing company warning](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mail-merge-generator) to request access. Mention `mail-merge-generator` and what you’re building.

## Try the example

The table starts with three fictional attendees and the fields `name`, `team` and `topic`. Jo’s team is empty. The preview withholds Jo’s entire draft and names the missing field. Choose **Fill sample gap** to add the team and preview all three messages.

Add `{{role}}` to the template. The tool flags that field in every row until you remove it or add a role column. Names are case-sensitive and use letters, numbers and underscores, beginning with a letter. Use a vertical bar between columns. Quoted separators and multiline cells are unsupported.

Use fictional examples. Column headings must be unique. Each line is a separate record. The generator treats inserted values as plain text and never uploads, stores or sends a mailing list.

## Use the calculation

```js
const { mergeRows } = require("./model.js");
const rows = mergeRows("Hi {{name}}", "name|team\nRae|Atlas\n|Beacon");
console.log(rows[0].text, rows[1].missing[0]); // Hi Rae name
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/mail-merge-generator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore Wirebrain playbooks](https://wirebrain.onchainbureau.com/campaigns.html) · [All Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
