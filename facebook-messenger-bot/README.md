# Facebook Messenger bot simulator

**[Try the live demo →](https://onchainalpha.github.io/facebook-messenger-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore a shop pickup conversation one choice at a time. **Morning and afternoon lead to different collection instructions**, and the shopper can stop at any point.

![A fictional Paper Finch chat offers pickup, opening hours and a human handoff alongside a reviewable reply.](preview.png)

## Try it in your browser

1. Select **Plan a pickup** and choose **Morning**. The preview points to the front counter.
2. Select **Change window** and choose **Afternoon**. The draft now directs the shopper to the side counter.
3. Edit the wording and check the review box. Select **Stop conversation** to close the simulation without a reply.

The model replays an ordered list of shopper choices. A human handoff ends the scripted options. Stop clears the draft and locks the branch until a fresh example starts. Text edits affect the local draft only. Moving to a different step clears the review mark.

Independent Wirebrain simulation with a fictional shop. No Messenger account connects. The demo sends no messages, makes no reservations and saves no customer details.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { pickupConversation } = require("./model.js");
const result = pickupConversation(["pickup", "early", "change", "late"]);
console.log(result.state); // late
```

[Download the demo](https://github.com/OnchainAlpha/facebook-messenger-bot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20facebook-messenger-bot) to request access. Mention `facebook-messenger-bot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
