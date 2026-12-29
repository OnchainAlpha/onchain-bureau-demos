# Puppeteer network interception simulator

**[Try the live demo →](https://onchainalpha.github.io/puppeteer-network-interception/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare policies for a fictional 500 kB page. **Blocking both images leaves 80 kB.** Replacing them with two small placeholders leaves 84 kB.

![Six fictional assets totaling 500 kB before applying image or font rules.](preview.png)

## Try it in your browser

1. Select **Block images** to exclude 420 kB.
2. Select **Mock images** to count 2 kB for each placeholder.
3. Check **Block font**. Three assets stay unchanged and the remaining total is 44 kB.

The model assigns one action to each row and adds the resulting sizes. The values describe payload bytes only. They exclude caches, compression, request headers and timing.

This independent Wirebrain simulation reads a local list of invented filenames. It never observes, sends or intercepts actual traffic.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { modelRequests } = require("./model.js");
const result = modelRequests("mock", true);
console.log(result.total, result.counts.mock); // 44 2
```

[Download the demo](https://github.com/OnchainAlpha/puppeteer-network-interception/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## Puppeteer reference

The snippet shows [request interception](https://pptr.dev/api/puppeteer.page.setrequestinterception) and [mock responses](https://pptr.dev/api/puppeteer.httprequest.respond) with one fictional fixture. It registers a handler only and starts no navigation. This separate snippet assumes a fresh blank Puppeteer `page` in an async function. The interactive demo does not run it.

```javascript
const fixture = new Map([["/stock.json", '{"stock":12}']]);
await page.setRequestInterception(true);
page.on("request", request => {
  const body = fixture.get(new URL(request.url()).pathname);
  if (!body) return request.abort();
  return request.respond({ status: 200, contentType: "application/json", body });
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20puppeteer-network-interception) to request access. Mention `puppeteer-network-interception` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
