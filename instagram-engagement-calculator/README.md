# Instagram engagement rate calculator

**[Try the live demo →](https://onchainalpha.github.io/instagram-engagement-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

The same photo post earns 240 interactions. It reaches 3,000 accounts and belongs to a page with 6,000 followers. **The two rates are 8% and 4%.**

![Photo metrics produce 8% engagement by reach and 4% by followers.](preview.png)

## Try it in your browser

1. Turn off **Include saves and shares** to count 180 likes and comments. The rates fall to 6% and 3%.
2. Select **Video post** for 200 interactions, 5,000 reached accounts and 10,000 followers.
3. Set reach to zero. The reach rate becomes unavailable while the follower rate stays at 2%.

Count likes and comments plus optional saves and shares. Divide that total by each audience count and multiply by 100. The bars scale to the larger rate with a 1% minimum scale. Interaction counts can exceed the number of people, so these percentages can exceed 100.

These are illustrative formulas and fictional counts. The calculator works offline and reads no Instagram accounts or analytics.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { engagement } = require("./model.js");
const result = engagement([160, 20, 40, 20, 3000, 6000]);
console.log(result.byReach, result.byFollowers); // 8 4
```

[Download the demo](https://github.com/OnchainAlpha/instagram-engagement-calculator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20instagram-engagement-calculator) to request access. Mention `instagram-engagement-calculator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
