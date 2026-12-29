# OpenClaw workspace planner by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/openclaw-workspace-planner/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Sort sample notes into an OpenClaw agent workspace. Compare your choices with a suggested file layout and see the reason for each one.

![OpenClaw workspace planner showing the sample workspace checklist](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20openclaw-workspace-planner) and mention `openclaw-workspace-planner`.

## Try the example

Choose AGENTS.md for the glossary rule and SOUL.md for the writing style. Then decide which file holds the user’s preferences and which names the assistant. Choose **Show suggested layout** for the completed example.

The checklist illustrates four common file roles. It is a teaching exercise, and other layouts may work. It reads and writes no files.

This independent example uses fictional data and runs entirely in your browser. It has no affiliation with OpenClaw and never reads a real workspace. See the [OpenClaw documentation](https://docs.openclaw.ai/concepts/agent-workspace) for the full behavior.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/openclaw-workspace-planner/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate(["AGENTS.md","SOUL.md","",""]).correct); // 2
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
