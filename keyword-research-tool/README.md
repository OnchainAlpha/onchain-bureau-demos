# Keyword research tool by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/keyword-research-tool/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Rank keyword ideas using your own monthly search estimates and difficulty scores. Adjust the difficulty cap to see which ideas stay on your shortlist.

![A keyword shortlist ranked by a weighted volume score](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20keyword-research-tool) and mention `keyword-research-tool`.

## Try the example

The fictional phrase “offline trail maps” leads with a score of 888. Click **Cap at 20** and “dog friendly trails” becomes the only eligible phrase. Replace the sample rows with estimates from the same source and time period so their scales are comparable.

Enter one keyword per line followed by a vertical bar, monthly searches, another bar and difficulty. Volume can range from zero to one trillion. Difficulty runs from 0 to 100. The first valid row for each phrase wins, ignoring differences in case or extra spaces.

The score is `round(volume × (100 − difficulty) / 100)`. A tie favors the lower difficulty. Because volume and difficulty are supplied by the user, the tool cannot verify them or account for search intent.

Priority score equals monthly volume multiplied by the remaining share of the 100-point difficulty scale. This custom score does not predict clicks or rankings. Everything runs locally in the browser with fictional starter data. The page makes no requests for keyword data and does not upload the input.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/keyword-research-tool/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("hiking apps | 800 | 25").ranked[0].score); // 600
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
