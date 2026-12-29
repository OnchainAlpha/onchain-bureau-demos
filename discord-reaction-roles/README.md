# Discord reaction roles simulator with conflict review

**[Try the live demo →](https://onchainalpha.github.io/discord-reaction-roles/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try a fictional club’s self-service role menu. Combine interests, choose one workshop time and review any conflict before replacing a selection.

![Printmaking and Morning are selected. Three interest choices can coexist, but the two workshop times are mutually exclusive.](preview.png)

## Try it in your browser

Start with Printmaking and Morning selected. Add **Ink drawing** and both interests remain active. Select Ink drawing a second time to remove it.

Choose **Evening**. The preview keeps Morning until you select **Replace time**. Choosing **Keep current** dismisses the proposal. A new reaction also cancels the previous proposal.

Use **Remove all** to return to an empty selection. The example uses a closed list of five labels. It contains no staff roles or permissions.

This offline simulation represents one fictional member. Selections are optional and removable. They grant no permissions, subscribe nobody to messages and never connect to a Discord server.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { react, roles } = require("./model.js");
const preview = react(["print", "morning"], "evening");
console.log(roles.length, preview.status, preview.previous); // 5 conflict morning
```

[Download the demo](https://github.com/OnchainAlpha/discord-reaction-roles/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20discord-reaction-roles) to request access. Mention `discord-reaction-roles` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
