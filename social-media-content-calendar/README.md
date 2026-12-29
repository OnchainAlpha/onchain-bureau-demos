# Social media content calendar by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/social-media-content-calendar/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A pottery studio has a week of stories to share. **Five weekday pitches span four channels.** Change the assignment for one day to see where the work moves.

[Explore campaign playbooks ↗](https://wirebrain.onchainbureau.com/campaigns.html) · [Read the code](model.js) · [See the tests](model.test.cjs)

![An editable weekly calendar with Instagram, LinkedIn, X and YouTube ideas and a channel mix.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20social-media-content-calendar) to request access. Mention `social-media-content-calendar` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/social-media-content-calendar/archive/refs/heads/main.zip), unzip it and open `index.html`. The demo runs offline without an account, API key or installation.

Choose **Full week** to add Saturday’s studio tour and Sunday’s cup poll. YouTube now has two ideas. Change Thursday to Instagram and YouTube drops to one. Clear Monday’s pitch to make room for a different story.

## How it works

Each day has one editable idea and channel. Blank ideas leave open days. The mix shows how many ideas each channel gets and its share of all filled slots. The example creates no scheduled posts.

```js
const { sampleWeek, weekMix } = require("./model.js");
const week = sampleWeek();
week[3].channel = "Instagram";
console.log(weekMix(week, true).counts.get("Instagram")); // 3
```

Run `node --test model.test.cjs` from this folder with Node.js 22. The fictional examples run locally. Edits stay in the page and disappear on reload.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
