# LinkedIn scraper demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/linkedin-scraper-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try the extraction step of a LinkedIn scraper with fictional company cards. Parse names, industries and employee ranges, then filter the rows and download JSON.

![LinkedIn scraper demo showing the sample parsed companies](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20linkedin-scraper-demo) and mention `linkedin-scraper-demo`.

## Try the example

Type `Design` in the industry filter. Glass Finch and Clay Atlas match. Choose **Only teams up to 50** and clear the industry filter. The other two cards stay out because their ranges end above 50. Try changing one range to `200-50 employees` to see the review flag.

Use three lines per company. Put the name first, then industry and city separated by ·, then an employee range. Only the matching companies appear in the export.

This independent example uses fictional data and runs entirely in your browser. It never fetches a live page or connects to an account. Wirebrain is independent of LinkedIn. There is no profile lookup or collection of personal information.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/linkedin-scraper-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Clay Atlas\nDesign · Leeds\n2-10 employees", "design").rows[0].city); // "Leeds"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
