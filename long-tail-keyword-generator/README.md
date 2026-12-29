# Long-tail keyword generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/long-tail-keyword-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Combine a seed keyword with modifiers and audience phrases. Edit the word lists and copy a shortlist of long-tail keyword ideas into your content plan.

![Six long-tail hiking boot queries based on three modifiers and two audiences](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20long-tail-keyword-generator) and mention `long-tail-keyword-generator`.

## Try the example

The seed “hiking boots” combines with three modifiers and two audiences to produce six phrases. Click **Remove audiences** to compare the three shorter alternatives. Use **Select all ideas** and your usual copy shortcut to take the list with you.

Each suggestion follows the same order of modifier, seed and audience. You can also use endings such as “under $100” or “in winter”. A blank modifier or audience list makes that part optional. If both lists are empty, the seed appears by itself.

The generator collapses extra spaces and drops repeated phrases without regard to case. Results follow input order and stop after 100 unique phrases. There is no autocomplete or search volume feed.

These phrases come from the words you enter. Review them for natural wording and validate demand separately. Everything runs locally in the browser with fictional starter data. The page makes no requests for keyword data and does not upload the input.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/long-tail-keyword-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("hiking boots", "best", "for beginners").phrases[0]); // "best hiking boots for beginners"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
