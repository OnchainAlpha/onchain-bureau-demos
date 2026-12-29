# n8n webhook tester demo

**[Try the live demo →](https://onchainalpha.github.io/n8n-webhook-tester/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A stockroom receives a delivery event. The supplier changes `count` to `units`. **Find the missing quantity and repair the mapping** with a dropdown.

[Explore Wirebrain ↗](https://wirebrain.onchainbureau.com/) · [Read the code](model.js) · [See the tests](model.test.cjs)

![An incoming JSON delivery event maps SKU, count and zone to a three-field stock record.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20n8n-webhook-tester) to request access. Mention `n8n-webhook-tester` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/n8n-webhook-tester/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Choose **New schema**. The quantity is now missing, so the preview shows `null`. Select `units` as its source and the value becomes 12. Change 12 to 0 in the request body to see that zero is preserved.

## How it works

The [n8n Webhook node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook) provides the context for this exercise. This example starts with an invented body and maps its top-level scalar fields. Arrays, nested objects and null values are excluded. The demo checks field presence and JSON syntax only.

```js
const { mapPayload } = require("./model.js");
const body = '{"sku":"INK-04","units":12,"zone":"North"}';
console.log(mapPayload(body, ["sku", "units", "zone"]).output.quantity); // 12
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

Independent Wirebrain illustration, unaffiliated with n8n. Use fictional JSON only. No endpoint listens, no request leaves the page and no payload is saved.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Visit Onchain Bureau](https://onchainbureau.com/)
