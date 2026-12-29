# Discord welcome bot preview with rules acknowledgement

**[Try the live demo →](https://onchainalpha.github.io/discord-welcome-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Personalize a fictional workshop welcome, check the club rules and review the exact wording. Try opting out to see how the draft changes.

![Sprig’s welcome draft contains the club name. One of the two rules is acknowledged and the review control is unavailable.](preview.png)

## Try it in your browser

Start with Sprig’s draft. The first sample rule has already been acknowledged. Check the photo permission rule and select **Mark wording reviewed**.

Add a word to the template. The review clears because it belonged to the previous wording. Try an unsupported placeholder such as `{date}` to see the validation state. Only `{member}` and `{club}` are substituted.

Select **Opt out** to suppress the preview and disable review. Switch to another sample member and back to verify that the opt-out still applies. Reset the exercise to restore the initial sample.

This offline simulation keeps the acknowledgement and review state only on this page. A reviewed draft never triggers delivery or implies permission to contact someone. No server, member account or messaging service is connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { preview, template } = require("./model.js");
const draft = preview({member: "Sprig", wording: template, credit: true, permission: true});
console.log(draft.status); // Ready for review
```

[Download the demo](https://github.com/OnchainAlpha/discord-welcome-bot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20discord-welcome-bot) to request access. Mention `discord-welcome-bot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
