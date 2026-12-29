# Discord ticket bot simulator with categories and ownership

**[Try the live demo →](https://onchainalpha.github.io/discord-ticket-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Work through a fictional workshop support queue. Filter by category, claim a question for a desk, resolve it and reopen it for another review.

![Four open tickets grouped into three categories, with venue ticket 101 ready for a desk to claim.](preview.png)

## Try it in your browser

1. Pick **Venue**. The queue narrows to tickets 101 and 104. Claim ticket 101 as Maple.
2. Switch the acting desk to **Cedar**. The Resolve button is unavailable because Maple owns the claim.
3. Switch back to Maple and resolve the ticket. Reopen it and let Cedar claim it. The history shows the handoff.

Filtering changes which tickets are visible. It preserves ownership and status. Reopening clears the prior owner so either desk can take the next turn. The display shows the four latest transitions.

This offline simulation keeps a fictional queue in memory. Desk selection models ownership only. No account is authenticated, no real ticket changes and no reply leaves the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { queue, transition } = require("./model.js");
const [ticket] = queue();
const claimed = transition(ticket, "claim", "Maple");
console.log(claimed.status, claimed.owner); // Claimed Maple
```

[Download the demo](https://github.com/OnchainAlpha/discord-ticket-bot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20discord-ticket-bot) to request access. Mention `discord-ticket-bot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
