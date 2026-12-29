# Cold Email Outreach Planner and Draft Editor

**[Try the live demo →](https://onchainalpha.github.io/cold-email-outreach/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Write a first email around one verifiable detail. Explain why your offer fits and give the recipient an easy way to decline.

![A first email to a fictional workshop organizer with a relevant offer and review checklist](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20cold-email-outreach) to request access. Mention `cold-email-outreach` and what you’re building.

## Try the example

Imagine Sam runs free workshops for first-time wallet users. A one-page exercise that works without real funds gives Sam a concrete way to help attendees. The sample asks whether Sam would like a copy.

Change the context and offer. The right pane updates until you start editing the message directly. After that, **Rebuild draft** applies the latest notes and replaces your edits. Confirm that you have permission to contact this recipient and that the facts, wording and opt-out are accurate. Changing the draft clears the checks.

Choose **Opted out** to suppress the draft. The review controls are a rehearsal and do not authorize any action.

Use only verified facts and respect each person’s contact preferences. The fictional example never connects to an inbox, verifies consent or sends email.

## Use the calculation

```js
const { composeEmail, sampleContext } = require("./model.js");
const details = sampleContext();
console.log(composeEmail(details).includes(details.name), composeEmail({...details, blocked: true}).length); // true 0
```

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/cold-email-outreach/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore Wirebrain playbooks](https://wirebrain.onchainbureau.com/campaigns.html) · [All Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
