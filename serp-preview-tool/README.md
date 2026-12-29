# SERP preview tool by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/serp-preview-tool/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Preview a search result title, page address and meta description in two layouts. Edit your copy and inspect the HTML tags before publishing.

![SERP preview tool with sample data](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20serp-preview-tool) and mention `serp-preview-tool`.

## Try the example

Choose **Mobile** to narrow the card. Try a longer title, then open **HTML tags** to inspect the escaped title and description. The card displays up to two lines for the title and three for the snippet where the browser supports line clamping. The preview width also depends on the screen.

The demo trims each field and counts Unicode code points. A combined emoji may count as multiple code points. The counts measure your input and impose no SEO threshold. The URL is for illustration only and is never fetched.

The layouts are illustrations. Search engines may change titles, descriptions and line breaks. The address stays plain text.

This independent JavaScript demo uses fictional starter data. It runs locally in your browser without signing in or sending your entries to a service. Reload the page or choose **Reset** to restore the example.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/serp-preview-tool/archive/refs/heads/main.zip), extract the files and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the calculation on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Trail notes", "https://trails.example", "Map and guide").titleLength); // 11
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
