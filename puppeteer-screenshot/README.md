# Puppeteer screenshot clip preview

**[Try the live demo →](https://onchainalpha.github.io/puppeteer-screenshot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Place a screenshot rectangle over a local landscape illustration. **See how the crop coordinates change** as the viewport gets narrower.

![A wide crop centered over a mountain illustration and its selected area.](preview.png)

## Try it in your browser

1. Pick **Square** for a 240 × 240 clip.
2. Switch to the 420 × 480 viewport. Move **Left** to its maximum of 180 px.
3. Choose **Full view**. Both offsets return to zero.

This preview clamps the top-left corner to keep every crop inside the viewport. The example uses CSS pixels and assumes a device scale factor of one.

Independent Wirebrain preview using a bundled graphic. It does not capture your screen, access other pages or create an image file.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { clipPlan } = require("./model.js");
const { clip } = clipPlan();
console.log(clip.x, clip.y); // 220 145
```

[Download the demo](https://github.com/OnchainAlpha/puppeteer-screenshot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## Puppeteer reference

Compare [Page.setViewport](https://pptr.dev/api/puppeteer.page.setviewport) and [Page.screenshot](https://pptr.dev/api/puppeteer.page.screenshot). This separate snippet assumes a fresh blank Puppeteer `page` in an async function. The interactive demo does not run it.

```javascript
await page.setViewport({ width: 800, height: 500, deviceScaleFactor: 1 });
await page.evaluate(() => {
  document.body.style.background = "linear-gradient(#f3c395, #133c4c)";
  document.body.style.height = "500px";
});
const png = await page.screenshot({
  type: "png",
  clip: { x: 220, y: 145, width: 360, height: 210 },
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20puppeteer-screenshot) to request access. Mention `puppeteer-screenshot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
