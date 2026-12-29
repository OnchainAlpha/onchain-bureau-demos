# Discord bot simulator for slash commands and argument checks

**[Try the live demo →](https://onchainalpha.github.io/discord-bot-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try three fictional slash commands for a workshop club. Inspect the arguments, preview the reply and see how a missing or invalid value changes the result.

![A command for 17 members and four teams produces sizes of five, four, four and four.](preview.png)

## Try it in your browser

Start with `/teams 17 4`. Splitting 17 members across four teams leaves one extra member, so the first team has five and each other team has four.

Choose **Missing argument**. The team handler explains that a second number is required. Try `/teams 3 4` to see why four teams cannot each have a member.

Select **Find a session** to look up Sunday. A day outside the sample schedule produces a different error. An unknown command falls back to **Help**.

The simulator parses a small text grammar locally. It uses fictional sessions and never runs the input as code. No Discord server, bot or real member is connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { dispatch } = require("./model.js");
const preview = dispatch("/teams 17 4");
console.log(preview.ok, preview.message); // true Team sizes · 5 / 4 / 4 / 4
```

[Download the demo](https://github.com/OnchainAlpha/discord-bot-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20discord-bot-simulator) to request access. Mention `discord-bot-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
