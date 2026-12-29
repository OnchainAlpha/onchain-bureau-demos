# OpenClaw agent routing by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/openclaw-agent-routing/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore OpenClaw agent routing. Change the sender, account or channel to see how a more specific binding wins.

![OpenClaw agent routing showing the sample routing decision](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20openclaw-agent-routing) and mention `openclaw-agent-routing`.

## Try the example

Mira in the Studio account matches the project rule first. Disable her binding to select the studio agent. Change the account to Events and the channel rule wins. Forum uses the fallback.

The four rules illustrate a subset of binding precedence. The example uses fictional channels and an explicit fallback. Thread, team, role and group rules are omitted.

This independent example uses fictional data and runs entirely in your browser. It has no affiliation with OpenClaw and never reads a real workspace. See the [OpenClaw documentation](https://docs.openclaw.ai/concepts/multi-agent) for the full behavior.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/openclaw-agent-routing/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Chat","Studio","Mira").target); // "Project agent"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
