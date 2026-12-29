# Job scraper demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/job-scraper-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try an offline job scraper on sample listings. Extract work arrangements and annual salary ranges, then compare the guaranteed lower ends with a target.

![Job scraper demo showing the sample salary comparison](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20job-scraper-demo) and mention `job-scraper-demo`.

## Try the example

The $65,000 target admits Research Editor and Design Lead. Check **Remote only** to keep Research Editor. Lower the target to $62,000 to include Copy Editor as well.

Use a title, an employer and work mode separated by ·, then two dollar amounts. The supported modes are Remote, Hybrid and Onsite. Only the listed lower bound determines a salary match.

This independent example uses fictional data and runs entirely in your browser. It never fetches a live page or connects to an account.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/job-scraper-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Designer\nPaint Desk · Remote\n$60,000 - $80,000").rows[0].high); // 80000
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
