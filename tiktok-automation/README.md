# TikTok automation planner by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/tiktok-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Rehearse TikTok automation with a fictional studio. Edit one clip, check its rights and see how a changed caption affects approval.

![TikTok automation planner showing the sample production queue](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20tiktok-automation) and mention `tiktok-automation`.

## Try the example

The first clip has a reviewed caption. Select **Glaze test**, confirm the usage rights and mark the draft reviewed. Two clips are now ready. Change one character in the caption and the second clip returns to review.

This example requires a nonblank caption, confirmed usage rights and a review of the exact current text. Review status lasts only for this page session.

This independent example uses fictional data and runs entirely in your browser. It never reads an account, publishes content or contacts a live service. The examples describe this simulator’s rules. They do not represent platform requirements.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/tiktok-automation/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate().ready); // 1
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
