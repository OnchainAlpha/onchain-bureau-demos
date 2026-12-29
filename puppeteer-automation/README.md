# Puppeteer automation playground

**[Try the live demo →](https://onchainalpha.github.io/puppeteer-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Trace the search `ink` through six art supplies. **The final two matches are Ink wash and Pocket ink.** The trace shows each intermediate list size.

![The first typed character narrows a six-item catalog to five supplies.](preview.png)

## Try it in your browser

1. Press **Finish** to show both ink products.
2. Select a 1,200 ms delay and press **Replay**. Pause to examine the current matches.
3. Type `paper` and move the replay position to see which names survived each character.

The model compares each typed prefix with all product names using case-insensitive substring matching. The simulated delay is the selected interval multiplied by the number of characters.

This independent Wirebrain simulation filters a bundled catalog. It runs no Puppeteer process, controls no other window and sends no search requests.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { typingTrace } = require("./model.js");
console.log(typingTrace("ink").at(-1).matches.length); // 2
```

[Download the demo](https://github.com/OnchainAlpha/puppeteer-automation/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## Puppeteer reference

The typing example uses [Keyboard.type](https://pptr.dev/api/puppeteer.keyboard.type) after [focusing the input](https://pptr.dev/api/puppeteer.page.focus). This separate snippet assumes a fresh blank Puppeteer `page` in an async function. The interactive demo does not run it.

```javascript
await page.evaluate(() => {
  const box = document.createElement("input");
  const list = document.createElement("p");
  document.body.append(box, list);
  box.oninput = () => {
    list.textContent = ["Ink wash", "Paper", "Pocket ink"]
      .filter(name => name.toLowerCase().includes(box.value.toLowerCase()))
      .join(", ");
  };
});
await page.focus("input");
await page.keyboard.type("ink", { delay: 250 });
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20puppeteer-automation) to request access. Mention `puppeteer-automation` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
