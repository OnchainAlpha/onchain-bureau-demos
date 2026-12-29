# Browser automation recorder by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/browser-automation-recorder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Record a browser automation test on a tiny gift box form. Replay the actions from a clean starting state or save them as JSON.

![Browser automation recorder showing the sample recorded actions](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20browser-automation-recorder) and mention `browser-automation-recorder`.

## Try the example

Choose Peach, add a ribbon and click **Add a card**. **Replay** folds the log over the original mint box with no ribbon or cards. Click **Save JSON** to download the actions, then **Reset** to clear the recording. Run `calculate` on the saved array to reconstruct the box in a test.

Each entry has an `action` of `color`, `ribbon` or `card`. The first two set a value and the third increments the card count. A recording covers at most twelve actions.

The recorder stores only predefined form actions in memory. It does not record your screen, typed text or activity on other pages.

This independent example uses fictional data and runs entirely in your browser. It does not control another browser or connect to a real service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/browser-automation-recorder/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate([{action:"ribbon", value:true}, {action:"card"}]).cards); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
