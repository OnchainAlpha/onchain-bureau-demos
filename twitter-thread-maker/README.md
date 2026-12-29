# Twitter thread maker for X by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/twitter-thread-maker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Six artists sketch one street corner. Turn their story into **three numbered posts** and see how the draft changes when space gets tight.

[Explore the campaign builder ↗](https://wirebrain.onchainbureau.com/make.html) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Three numbered posts about a street corner fit a budget of 120 characters each.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20twitter-thread-maker) to request access. Mention `twitter-thread-maker` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/twitter-thread-maker/archive/refs/heads/main.zip), unzip it and open `index.html`. The demo runs offline without an account, API key or installation.

At the default 120 characters, each paragraph fits in one post. Lower the budget to 60 to split the paragraphs. Uncheck **Number posts** and compare the new lengths. Copy the full thread as plain text with blank lines between posts.

## How it works

The splitter keeps whole words, treats blank lines as post breaks and normalizes other whitespace. It reserves space for the label and recalculates when the total gains another digit. Long unbroken tokens trigger a warning. Counts are Unicode code points and can differ from X’s weighting of links or emoji. No posts are sent.

```js
const { makeThread } = require("./model.js");
console.log(makeThread("one two\n\nthree", 12));
// ["1/2 one two", "2/2 three"]
```

Run `node --test model.test.cjs` from this folder with Node.js 22. The fictional examples run locally. Edits stay in the page and disappear on reload.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
