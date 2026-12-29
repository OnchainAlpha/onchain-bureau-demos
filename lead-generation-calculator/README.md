# Wirebrain Lead generation calculator and sales funnel planner

**[Try the live demo →](https://onchainalpha.github.io/lead-generation-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Set a target for closed sales. Work backwards through meetings and qualification to see how many leads each step requires.

[Explore the campaign builder ↗](https://wirebrain.onchainbureau.com/make.html) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![12 sales require 48 meetings, 96 qualified leads and 240 starting leads.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20lead-generation-calculator) to request access. Mention `lead-generation-calculator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/lead-generation-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## From 12 sales to 240 leads

Start at the last stage. At a 25% close rate, 12 sales require 48 meetings. With 50% of qualified leads attending a meeting, that takes 96 qualified leads. If 40% of incoming leads qualify, the plan starts with **240 leads**.

Move **Meeting to sale** to 50%. The target stays at 12 and the first stage drops to 120 leads.

Try a target of one sale with all three rates at 80%. Rounding at every step gives 2 meetings, 3 qualified leads and 4 initial leads. Rounding just once at the end would give only 2 initial leads.

```js
const { plan } = require("./model.js");
const funnel = plan(12, 40, 50, 25);
console.log(funnel.leads, funnel.meetings); // 240 48
```

Each step rounds up to a whole person. Bars show the share of starting leads at each stage. The fictional conversion rates are assumptions, so actual volumes can differ.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
