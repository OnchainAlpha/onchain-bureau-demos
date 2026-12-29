# Subtitle generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/subtitle-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build an SRT subtitle file for a short video. Enter timestamps and text, scrub through the captions and check for overlaps before downloading.

![Subtitle generator showing the sample subtitle preview](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20subtitle-generator) and mention `subtitle-generator`.

## Try the example

At three seconds the second caption is visible. Move to 5.1 seconds to inspect the gap. Choose **Try an overlap** to see how conflicting cues block the download. Reset to restore the sample.

Use one line per caption, ordered by start time. Times accept up to three decimal places. The preview shows supplied text only. It does not transcribe audio or upload video.

This independent example uses fictional data and runs entirely in your browser. It never reads an account, publishes content or contacts a live service. The examples describe this simulator’s rules. They do not represent platform requirements.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/subtitle-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("0-2 Intro\n2-4 Details", 2).active); // "Details"
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
