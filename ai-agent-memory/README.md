# AI agent memory search with relevance and recency

**[Try the live demo →](https://onchainalpha.github.io/ai-agent-memory/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Search four fictional workshop notes. Shift the balance between matching the question and favoring recent information, then inspect the ranking.

![The month-old Venue guide ranks first at 87.5 points for a three-word query.](preview.png)

## Try it in your browser

Start with **workshop venue capacity**. The Venue guide matches all three words and is 30 days old. Its relevance is 1 and its freshness is 0.5. At a 25% recency weight, its score is **87.5 points** out of 100.

Select **Favor recent**. The one-day-old Room update now outranks the guide despite missing the word *capacity*. Its content shows why the highest-ranked note can still leave part of a question unanswered.

Relevance is the fraction of distinct query terms found in the note body. The freshness formula is `30 / (30 + age in days)`. Ties favor newer notes. Search for *library* to find the fourth note.

This offline example matches whole words. A note must match at least one term. Recency falls to half after 30 days. Scores rank matches only. No language model or memory service is connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { search, notes } = require("./model.js");
const [first] = search("workshop venue capacity", 75, notes);
console.log(first.title); // Room update
```

[Download the demo](https://github.com/OnchainAlpha/ai-agent-memory/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ai-agent-memory) to request access. Mention `ai-agent-memory` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
