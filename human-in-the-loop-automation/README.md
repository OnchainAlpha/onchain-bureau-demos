# Human-in-the-loop automation for document review

**[Try the live demo →](https://onchainalpha.github.io/human-in-the-loop-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Review a fictional workshop agenda, approve its exact wording, then change a detail. Follow the decision history to see which version the reviewer actually saw.

![The first agenda and reviewer copy show Room A. Version one awaits a decision.](preview.png)

## Try it in your browser

1. Choose **Approve copy**. Version 1 is approved for the exact text shown in the reviewer’s copy.
2. Select **Change room**. Room A becomes Room B and version 2 starts unapproved. Returning to Room A does not restore the old decision.
3. Choose **Start review** and inspect the new copy. **Request changes** closes this review without approval. Edit the working draft to begin a new version.

A first edit after a review checkpoint opens a working version. Further keystrokes stay in that version until a new review begins. Decisions must name the current version and match the captured text. The page shows the four latest history entries.

This offline simulation keeps decisions only in the open page. One person plays both roles. It has no identity checks, permanent audit log, AI service or publishing connection.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { start, transition } = require("./model.js");
const approved = transition(start(), { type: "approve", revision: 1 });
const edited = transition(approved, { type: "edit", text: "Room B" });
console.log(edited.revision, edited.status); // 2 draft
```

[Download the demo](https://github.com/OnchainAlpha/human-in-the-loop-automation/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20human-in-the-loop-automation) to request access. Mention `human-in-the-loop-automation` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
