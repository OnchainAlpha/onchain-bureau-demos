# Google Maps scraper demo by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/google-maps-scraper-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore the extraction step of a Google Maps scraper with fictional business listings. Compare ratings with review volume, then export a shortlist as JSON.

![Google Maps scraper demo showing the sample business shortlist](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20google-maps-scraper-demo) and mention `google-maps-scraper-demo`.

## Try the example

The highest rating belongs to Sunrise Pantry, with just seven reviews. Turn on **At least 25 reviews** and compare the two remaining businesses. Lower the minimum rating to bring Tidehouse into the list.

Each listing has a name, category and area, then a rating with a review count in parentheses. The bars scale to the largest count in the filtered list.

This independent example uses fictional data and runs entirely in your browser. It never fetches a live page or connects to an account. This independent exercise has no affiliation with Google and uses no Google Maps data.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/google-maps-scraper-demo/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Tidehouse\nCafe · East Bank\n4.2 (86 reviews)", 4).reviews); // 86
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
