# n8n expression playground

**[Try the live demo →](https://onchainalpha.github.io/n8n-expression-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Read a nested value from an editable JSON item. **Quantity returns the number 12** while Priority returns the boolean `false`.

[Explore Wirebrain ↗](https://wirebrain.onchainbureau.com/) · [Read the code](model.js) · [See the tests](model.test.cjs)

![An expression follows the body and city keys to the string Harbor.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20n8n-expression-playground) to request access. Mention `n8n-expression-playground` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/n8n-expression-playground/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Pick **Quantity** and follow `body → lines → 0 → qty`. Replace `[0]` with `[1]` and the path reports a missing index. Add a second line to the input array to make that index available.

## How it works

This focused subset of [n8n expressions](https://docs.n8n.io/build/work-with-data/transform-data/expressions-for-data-transformation) accepts dot paths, quoted keys and zero-based array indexes. It reads only an item’s own JSON fields and returns a string, number, boolean or null. Calls, operators, inherited fields and reserved names are excluded.

```js
const { readField } = require("./model.js");
const item = '{"body":{"lines":[{"qty":12}]}}';
console.log(readField(item, "{{ $json.body.lines[0].qty }}").value); // 12
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

Independent Wirebrain illustration, unaffiliated with n8n. Use fictional JSON only. This local parser handles a limited set of field paths. It never runs code from your input or connects to an account.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Visit Onchain Bureau](https://onchainbureau.com/)
