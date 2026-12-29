# Instagram bot simulator

**[Try the live demo →](https://onchainalpha.github.io/instagram-bot-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Test a fictional flower workshop’s comment rules. A single supported topic produces a **public draft for human review**. Mixed questions and private contact requests stay on hold.

![A price question produces a $35 workshop reply awaiting exact-text review.](preview.png)

## Try it in your browser

1. Select **Price**, read the draft and check the review box.
2. Edit one word. The check clears because the text changed.
3. Choose **Both** for a mixed request, then **Opt-out** to see a stop request take priority.

The example recognizes simple timing and price phrases. It checks stop requests first and holds comments that mention private contact. Each sample stands alone. Keyword matching can miss intent and the checkbox affects this local preview only.

Independent Wirebrain simulation with fictional comments. No accounts connect, opt-outs are never stored, and no replies or direct messages are sent.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { classifyComment } = require("./model.js");
console.log(classifyComment("Please stop. What time?").state); // Opt-out
```

[Download the demo](https://github.com/OnchainAlpha/instagram-bot-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20instagram-bot-simulator) to request access. Mention `instagram-bot-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
