# Email Sequence Builder and Follow-Up Timeline

**[Try the live demo →](https://onchainalpha.github.io/email-sequence-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Plan three points to review a conversation. Adjust the gaps, skip weekends and see what happens if a reply arrives between steps.

![A three-step email sequence with weekend adjustment and a stop rule for replies](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20email-sequence-builder) to request access. Mention `email-sequence-builder` and what you’re building.

## Try the example

Start on a Thursday. A two-day gap lands on Saturday, so the first follow-up moves to Monday. Four more days from the adjusted Monday place the final review on Friday. The plan spans eight calendar days.

Disable **Move weekend reviews to Monday** and check the new six-day span. Then choose **Reply after first review**. Only the opening review remains. An opt-out before the sequence removes all three steps. A manual pause hides pending steps without advancing the timeline.

Gaps count calendar days from the previous adjusted review. Check permission and current replies again at every step. This fictional planner has no timer, inbox access or delivery action.

## Use the calculation

```js
const { sequencePlan, samplePlan } = require("./model.js");
const plan = samplePlan();
console.log(sequencePlan(plan).map(row => row.day).join(", ")); // Thursday, Monday, Friday
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/email-sequence-builder/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore Wirebrain campaigns](https://wirebrain.onchainbureau.com/make.html) · [All Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
