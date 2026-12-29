# Browser Use demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/browser-use-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Walk through a Browser Use style task in a fictional library. Change the action budget to see what the agent can return before it stops.

![Browser Use demo showing the sample action log](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20browser-use-demo) and mention `browser-use-demo`.

## Try the example

Start with Night maps and a budget of three. The agent can open a record but cannot yet report the shelf. Click **One more step** to get Atlas · 06. Switch to Coral index to compare a completed search with no match.

This exercise counts individual actions. In [Browser Use](https://github.com/browser-use/browser-use), an agent step can contain multiple actions. See the [migration guide](https://github.com/browser-use/browser-use/blob/main/MIGRATING.md) for the real step budget and final response behavior.

This is a fixed local plan. It does not run Browser Use or an AI model.

This independent example uses fictional data and runs entirely in your browser. It does not control another browser or connect to a real service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/browser-use-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("maps",4).answer); // "Atlas · 06"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
