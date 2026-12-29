# LinkedIn outreach planner and message preview

**[Try the live demo →](https://onchainalpha.github.io/linkedin-outreach-planner/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build a personal message from a conversation you already had. Preview a first note, check the exact wording and decide whether a follow-up makes sense.

![A two-message LinkedIn outreach plan for Rae with conversation notes and review checks](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20linkedin-outreach-planner) to request access. Mention `linkedin-outreach-planner` and what you’re building.

## Try the example

Rae asked about testing a wallet’s first deposit. The fictional sender has a two-page checklist to offer. The first message asks whether Rae wants a copy.

1. Replace the first name, conversation detail and offer. Keep the two sentence fragments in the same voice as the field labels.
2. Switch off **Include one follow-up** to keep only the first note. Switch it back on and move the review interval from five to seven days.
3. Check both review boxes. Edit the offer. The planner clears the checks because the wording changed.
4. Choose **They replied** or **They opted out**. Both drafts disappear. A reply calls for a personal answer. An opt-out ends the conversation.

The review interval suggests when to check the conversation again. No timer runs. This tool cannot verify consent and never reads an inbox, invites a connection, sends a message or schedules an action.

## Use the planning function

```js
const { exampleBrief, planOutreach } = require("./model.js");
const brief = { ...exampleBrief(), days: 7 };
const plan = planOutreach(brief);
console.log(plan.drafts.length, planOutreach({ ...brief, state: "replied" }).drafts.length); // 2 0
```

The function accepts an integer from 1 to 30 for `days`. Only the `open` state with all three text fields filled produces copy. Use `replied` or `opted-out` to suppress the sequence.

## Run it offline

[Download the demo](https://github.com/OnchainAlpha/linkedin-outreach-planner/archive/refs/heads/main.zip), unzip it and open `index.html`. The app uses plain JavaScript with no dependencies. It keeps edits in the tab and sends no text to a server.

Read [model.js](model.js) and the [unit tests](model.test.cjs). Run `node --test model.test.cjs` with Node.js 22 from this directory.

[Explore Wirebrain’s campaign playbooks](https://wirebrain.onchainbureau.com/campaigns.html) · [All Onchain Bureau and Wirebrain repositories in the demo collection](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
