# JSON-LD extractor

**[Try the live demo →](https://onchainalpha.github.io/json-ld-extractor/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Find a store and two product records inside one JSON-LD graph. **The path under each result points back to its original position** even when the list is filtered.

![An editable JSON-LD graph with Vessel Studio and two fictional products shown in the extracted records.](preview.png)

## Try it in your browser

1. Select **Products** to see two matching records.
2. Change the bowl’s `@type` to `"CreativeWork"`. Only one product remains.
3. Return to **All types** to locate the changed object by its source path.

The extractor walks objects and arrays, including nested `@graph` entries. It reads literal `@type`, `name` and `@id` fields. Type arrays are supported and comparisons are case sensitive. It skips context definitions and does no vocabulary expansion, identity resolution or schema validation.

This local inspector treats all input as data. It never follows IDs, fetches contexts or loads scripts. Input is limited to 16,000 characters and 32 nesting levels.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { extractRecords } = require("./model.js");
const data = '{"@graph":[{"@type":"Product","name":"Fog mug"}]}';
console.log(extractRecords(data, "Product").rows[0].name); // Fog mug
```

[Download the demo](https://github.com/OnchainAlpha/json-ld-extractor/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20json-ld-extractor) to request access. Mention `json-ld-extractor` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
