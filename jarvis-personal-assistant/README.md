# Jarvis personal assistant and task planner

**[Try the live demo →](https://onchainalpha.github.io/jarvis-personal-assistant/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A Jarvis-style personal assistant in JavaScript for planning short work sessions. Type a task and a time budget to see what fits. Commands run locally with a small parser. No microphone, language model, API key or account is required.

![Task list and a 45-minute plan with five minutes free](preview.png)

## Try a 25-minute session

Choose **plan 25m**. The first ten-minute task fits. The assistant skips a 30-minute task and schedules the remaining 15-minute one. Tasks stay in their original order, and anything that did not fit stays on the list.

| Command | Result |
| --- | --- |
| `add 5m Check demo links` | Append a task with a five-minute estimate |
| `plan 25m` | Rebuild the agenda for the next 25 minutes |
| `done 1` | Mark the first task complete and replan |
| `reopen 1` | Put that task back into consideration |

The list lives in memory until you refresh or reset. No calendar entries, messages or reminders leave the page.

## Use the planner in JavaScript

The [command parser and scheduler](model.js) return new data without changing your input.

```js
const { startSession, runCommand, planSession } = require("./model.js");
const state = runCommand(startSession(), "plan 25m");
const { scheduled, left } = planSession(state);
console.log(scheduled.map(t => t.id), left); // [1, 3] and 0 minutes left
```

[Download the demo](https://github.com/OnchainAlpha/jarvis-personal-assistant/archive/refs/heads/main.zip), unzip it and open `index.html`. Run `node --test model.test.cjs` with Node.js 22 to check the [tests](model.test.cjs).

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20jarvis-personal-assistant) to request access. Mention `jarvis-personal-assistant` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain repositories in this collection](https://github.com/OnchainAlpha/onchain-bureau-demos)
