# LinkedIn post preview, formatter and character counter

**[Try the live demo →](https://onchainalpha.github.io/linkedin-post-preview/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Draft a text post and compare its opening in a desktop feed and a narrower mobile layout. Clean up whitespace without losing intentional paragraph breaks.

![A draft about wallet usability, a simulated LinkedIn feed preview and four live text counts](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20linkedin-post-preview) to request access. Mention `linkedin-post-preview` and what you’re building.

## Try the example

The fictional author starts with eight people testing a wallet. Four stopped on the first screen. Switch to **Mobile** to see how quickly the opening fills three visual lines. Use **See more** to check how the rest of the story reads.

Replace the sample with `Hello   world`, using three spaces. The counter shows **13** characters. Choose **Clean spacing** to get **11**, then **Undo cleanup** to restore the previous text. Typing again clears that undo point.

## What the preview measures

- The opening line ends at your first typed line break. The preview folds after three *visual* lines, so its visible text depends on the width of your screen.
- Characters include spaces and line breaks. The counter normalizes line endings and counts Unicode code points. A combined emoji can use several code points.
- The utility counts words separated by whitespace, paragraphs separated by blank lines and hashtags that begin at the start of the post or after whitespace.
- Cleanup trims each line, compresses repeated spaces and tabs, and keeps at most one blank line between paragraphs.

This is an independent simulation. Actual LinkedIn display widths, truncation and counts may differ. The tool has no account connection or publishing action.

## Use the text functions

```js
const { analyzePost, cleanSpacing } = require("./model.js");
const original = "Hello   world";
console.log(analyzePost(original).characters, analyzePost(cleanSpacing(original)).characters); // 13 11
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/linkedin-post-preview/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore the Wirebrain campaign builder](https://wirebrain.onchainbureau.com/make.html) · [All Onchain Bureau and Wirebrain repositories in the demo collection](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
