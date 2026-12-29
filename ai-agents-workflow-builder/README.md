# AI agents workflow builder

**[Try the live demo →](https://onchainalpha.github.io/ai-agents-workflow-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore a multi-agent workflow without an API key. Pick a launch brief or a partner comparison and see which handoffs happen before the budget runs out.

![A team of research, writing, fact-check and editor agents prepares a launch brief for review.](preview.png)

## Try it in your browser

1. The default launch brief takes four steps. Switch to **Partner comparison** to add a second research step.
2. Set the budget to three and inspect where the trace ends.
3. Reset the example and remove the source. The writer now asks for evidence and the draft stays on hold.

This deterministic simulation uses fictional evidence and fixed steps. No model, remote tools or publishing accounts are connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { simulate } = require("./model.js");
const run = simulate({ task: "partner", budget: 4 });
console.log(run.status); // Budget exhausted
```

[Download the demo](https://github.com/OnchainAlpha/ai-agents-workflow-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ai-agents-workflow-builder) to request access. Mention `ai-agents-workflow-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
