# Instagram carousel maker

**[Try the live demo →](https://onchainalpha.github.io/instagram-carousel-maker/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn a short studio story into a **four-slide text preview**. Choose a palette and test how much copy belongs on each card.

![An editable source caption and the peach cover of a four-slide carousel.](preview.png)

## Try it in your browser

1. Select **Next** to see how the second paragraph becomes its own slide.
2. Switch to **Moss** to change the theme without changing the slide order.
3. Set the word budget to five and edit the first paragraph. The preview rebuilds from the cover.

The splitter treats blank lines as forced breaks. It groups each paragraph into consecutive chunks up to the word budget and keeps punctuation attached. Very long text can expand the preview card.

This independent Wirebrain preview uses a fictional studio story. It creates local text layouts only. No account connects and no carousel is published.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { splitSlides } = require("./model.js");
console.log(splitSlides("Ink and paper\n\nStudio notes", 2).length); // 3
```

[Download the demo](https://github.com/OnchainAlpha/instagram-carousel-maker/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20instagram-carousel-maker) to request access. Mention `instagram-carousel-maker` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
