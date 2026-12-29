# Discord moderation bot simulator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/discord-moderation-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A club announcement includes a group ping and a web link. **Two rules flag it for review.** Change the rules and inspect what triggered each match.

[Explore the campaign builder ↗](https://wirebrain.onchainbureau.com/make.html) · [Read the code](model.js) · [See the tests](model.test.cjs)

![A poster exhibition announcement with two flagged rules and a clear personal mention count.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20discord-moderation-bot) to request access. Mention `discord-moderation-bot` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/discord-moderation-bot/archive/refs/heads/main.zip), unzip it and open `index.html`. The demo runs offline without an account, API key or installation.

Choose **Many mentions**. The four names exceed the default limit of two. Raise the limit to four and the message clears. Choose **Quiet chat** and lower the limit to zero to catch the single name.

## How it works

Three independent checks look for group mentions, HTTP or HTTPS links and personal mentions. The last check counts occurrences, including repeated names. The text matcher can miss unfamiliar formats or flag quoted text. It never opens links, connects to Discord or enforces a moderation decision.

```js
const { inspectChat } = require("./model.js");
const checks = inspectChat("@Ana @Bo @Kit", { limit: 2 });
console.log(checks.filter(row => row.flag).map(row => row.name)); // ["Personal mentions"]
```

Run `node --test model.test.cjs` from this folder with Node.js 22. The fictional examples run locally. Edits stay in the page and disappear on reload.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
