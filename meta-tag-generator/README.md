# Meta tag generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/meta-tag-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Generate escaped page titles, meta descriptions, canonical links and Open Graph tags. The demo works entirely in your browser and includes a downloadable result.

![Meta tag generator with example inputs and output](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20meta-tag-generator) and mention `meta-tag-generator`.

## Try the example

Edit the title, description and URL. Notice how the ampersand in the example title is escaped in the generated HTML. Turn off **Include social tags** for the three core tags. Use **Save TXT** to download the snippet.

The generator uses plain text inputs and emits markup for the page head. Search engines may choose different [title links](https://developers.google.com/search/docs/appearance/title-link) or [snippets](https://developers.google.com/search/docs/appearance/snippet).

This drafts a subset of Open Graph fields. Review the canonical URL and add your own share image before deploying. The demo never crawls a URL or sends your data to an external service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/meta-tag-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("Maps","Local walks","https://trail.example/").count); // 7
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
