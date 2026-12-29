# Wirebrain A/B test calculator for conversion rate differences

**[Try the live demo →](https://onchainalpha.github.io/ab-test-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare two versions of a signup page. Keep their conversion rates the same and increase the sample size to see what happens to uncertainty.

[Explore campaign results ↗](https://wirebrain.onchainbureau.com/results.html) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Signup rates of 12% and 14.5% differ by 2.5 percentage points, with an interval spanning zero.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ab-test-calculator) to request access. Mention `ab-test-calculator` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/ab-test-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The example works offline without an install, login or API key. It uses fictional data and keeps your changes in the open page only.

## Same lift, different precision

At 1,000 visitors per page, A gets 120 signups and B gets 145. The conversion rates are 12% and 14.5%. Subtract A from B to get **2.5 percentage points** of absolute lift.

Choose **10,000 per group**. The second fictional experiment multiplies both counts by ten. The difference stays fixed while the interval narrows enough to exclude zero. Both presets are separate examples.

The calculator combines the lower uncertainty for B and upper uncertainty for A in quadrature for the lower bound. It reverses those directions for the upper bound. Even when zero signups are observed, the interval allows for uncertainty.

An interval containing zero leaves the direction unresolved. An interval excluding zero still leaves a business question about whether the observed improvement is worth the cost.

```js
const { compare } = require("./model.js");
const result = compare(120, 1000, 145, 1000);
console.log((100 * result.difference).toFixed(1)); // 2.5 percentage points
console.log(result.low < 0 && result.high > 0); // true
```

Newcombe’s method combines two Wilson score intervals to estimate the difference between independent groups. The approximate 95% interval assumes random assignment, one observation per visitor and a fixed stopping point. Repeated peeking and multiple comparisons need separate treatment. The data are fictional.

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [Contact Onchain Bureau](https://onchainbureau.com/contact)
