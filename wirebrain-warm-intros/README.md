# Wirebrain warm introduction finder for CRM teams

**[Try the live demo →](https://onchainalpha.github.io/wirebrain-warm-intros/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Maya exchanged seven messages with a founder. Theo exchanged 38. **Maya ranks first** because they spoke four days ago.

[See a CRM example ↗](https://wirebrain.onchainbureau.com/campaign-answer-asks.html#crm-example) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![Maya scores 4 out of 5, Theo scores 2.5 and Jules has no reply.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20wirebrain-warm-intros) to request access. Mention `wirebrain-warm-intros` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/wirebrain-warm-intros/archive/refs/heads/main.zip), unzip it and open `index.html`. It works offline without an install, login or API key.

Move Maya’s last conversation from **30 to 31 days** ago. Her score drops from 3 to 2, putting Theo’s 2.5 ahead. Toggle who wrote first to see the effect of reciprocity.

## How the ranking works

This demo uses an illustrative five-point scale. You can change the weights in [model.js](model.js) to test your own assumptions.

| Signal | What counts |
| --- | --- |
| Reciprocity | 2.5 points if the founder started a two-way exchange, 1.5 if the teammate did |
| Volume | Half a point for each group of up to three messages, capped at 2.5 points |
| Recency | Keep the full score for five days, then 75% through day 30, 50% through day 60 and 25% afterward |

An unanswered thread scores zero even after many attempts. Ties favor the more recent conversation. Scores help you choose whom to ask. Get both people’s permission before making an introduction.

```js
const { rankIntroductions, sampleThreads } = require("./model.js");
const threads = sampleThreads();
threads[0].days = 31;
const [first] = rankIntroductions(threads);
console.log(first.name, first.score); // Theo 2.5
```

[model.js](model.js) takes fictional message counts. The demo reads no inboxes, connects no accounts and sends nothing.

Run `node --test model.test.cjs` from this folder with Node.js 22 to check the examples.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

[Wirebrain](https://wirebrain.onchainbureau.com/) brings relationships, campaign plans and outcomes into one workspace. Browse [company playbooks](https://wirebrain.onchainbureau.com/companies.html) or explore [Onchain Bureau](https://onchainbureau.com/).
