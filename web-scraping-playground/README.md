# Web scraping playground

**[Try the live demo →](https://onchainalpha.github.io/web-scraping-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare selectors against a three-product HTML catalog. **Each field is read inside its own product card**, so a missing old price cannot shift the next product’s data.

![Three highlighted HTML products and their extracted names and current prices.](preview.png)

## Try it in your browser

1. Select **In stock** to keep Fog mug and Sky bowl.
2. Change the price field to `.old`. Fog mug has a $24 previous price, while Sky bowl has none.
3. Try `.cost` to see how a selector can match no prices even when both products are present.

The browser reads a fixed HTML template and highlights the selected cards. `selectorPlan` supplies a limited set of CSS selectors. `extractCatalog` returns the records and a count of missing price fields.

The catalog is fictional and bundled with the demo. This exercise reads no external sites and accepts no URLs or custom HTML.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { selectorPlan } = require("./model.js");
const fields = selectorPlan("stock", ".old");
console.log(fields.card, fields.price); // .product.stock .old
```

[Download the demo](https://github.com/OnchainAlpha/web-scraping-playground/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20web-scraping-playground) to request access. Mention `web-scraping-playground` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
