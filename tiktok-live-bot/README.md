# TikTok LIVE bot simulator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/tiktok-live-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try a TikTok LIVE bot on a fictional craft stream. Group repeated questions and see which topics rise to the top as the chat unfolds.

![TikTok LIVE bot simulator showing the sample question queue](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20tiktok-live-bot) and mention `tiktok-live-bot`.

## Try the example

Seven chat lines contain six questions. Combining repeats produces three entries. Turn grouping off to see each occurrence or move the replay slider back to the third line.

This example treats a final question mark as the signal. It groups exact matches after normalizing case, whitespace and final question marks. It only displays the questions for review.

This independent example uses fictional data and runs entirely in your browser. It never reads an account, publishes content or contacts a live service. The examples describe this simulator’s rules. They do not represent platform requirements.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/tiktok-live-bot/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Which clay?\nNice!\nwhich clay??").rows[0].count); // 2
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
