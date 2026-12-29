# Email Campaign Analytics and Reply Rate Calculator

**[Try the live demo →](https://onchainalpha.github.io/email-campaign-analytics/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Trace a single email campaign from first attempts to booked meetings. See which audience each rate actually measures.

![Email funnel showing 950 deliveries, 76 replies and 19 booked meetings from 1,000 attempts](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-campaign-analytics) to request access. Mention `email-campaign-analytics` and what you’re building.

## Try the example

Imagine one email per person. Of 1,000 attempts, 50 bounced. The remaining 950 generated 76 replies, including 38 positive replies. Nineteen of those people booked a meeting.

| Measure | Numerator | Denominator | Result |
| --- | ---: | ---: | ---: |
| Delivery | 950 | 1,000 attempted | 95% |
| Bounce | 50 | 1,000 attempted | 5% |
| Reply | 76 | 950 delivered | 8% |
| Positive share | 38 | 76 replies | 50% |
| Meeting conversion | 19 | 38 positive replies | 50% |
| Meeting yield | 19 | 950 delivered | 2% |

Change booked meetings to 38. Meeting conversion rises to 100%, while meeting yield reaches 4%. Use **Clear counts** to see how empty denominators are handled.

Use one final outcome per person at each stage. The sample assumes every attempt has either delivered or bounced, with no pending results. A dash means the denominator is zero. No inbox data is requested.

## Use the calculation

```js
const { campaignRates, sampleCounts } = require("./model.js");
const report = campaignRates(sampleCounts());
console.log(report.delivered, report.replyRate, report.meetingYield); // 950 0.08 0.02
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/email-campaign-analytics/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore campaign reports](https://wirebrain.onchainbureau.com/results.html) · [All Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
