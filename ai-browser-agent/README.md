# AI browser agent simulator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/ai-browser-agent/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Give a simulated AI browser agent an Open instruction. Inspect how a local rule handles a single target, an ambiguous request or a missing control.

![AI browser agent simulator showing the sample sample workspace](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ai-browser-agent) and mention `ai-browser-agent`.

## Try the example

“Open guide” finds two candidates and pauses. Try **Open trail guide** to narrow the match. **Open receipt** returns no result. Type “Open map” to select Park map.

The local model accepts only the verb Open followed by English words. It ignores case and matches whole words. A production browser agent would need page context and permission checks before acting. This demo uses no language model or live browser connection.

This decision rule uses whole words. It cannot follow links or run the text as code.

This independent example uses fictional data and runs entirely in your browser. It does not control another browser or connect to a real service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/ai-browser-agent/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Open bird guide").choice); // "Bird guide"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
