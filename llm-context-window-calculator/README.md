# LLM context window calculator for input and generation budgets

**[Try the live demo →](https://onchainalpha.github.io/llm-context-window-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Reserve output tokens before packing the prompt. Compare the space left for chat history and retrieved passages under two priority rules.

![The 4,096-token window holds the prompt, 1,400 history tokens, two passages and a 1,024-token answer reserve.](preview.png)

## Try it in your browser

Start with 4,096 tokens. The 600-token prompt and 1,024-token output reserve leave 2,472 for optional context. After retaining all 1,400 history tokens, 1,072 remain. Two passages fit, leaving **172 unused tokens**.

Check **Give passages priority**. All five passages fit and the remaining history shrinks to 222 tokens. The reply budget stays fixed.

| Context choice | History tokens | Passages | Free tokens |
| --- | ---: | ---: | ---: |
| History first | 1,400 | 2 | 172 |
| Passages first | 222 | 5 | 0 |
| 8,192-token window | 1,400 | 5 | 2,918 |

Choose the 2,048-token window and reserve 2,048 for the answer. The calculator reports a 600-token shortfall before allocating anything optional.

This offline calculator uses fictional token counts and a shared input and output limit. It keeps whole passages and can trim the oldest history. Actual tokenization, message overhead and output limits depend on the model.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { allocate } = require("./model.js");
const plan = allocate({ passagesFirst: true });
console.log(plan.keptPassages, plan.keptHistory); // 5 222
```

[Download the demo](https://github.com/OnchainAlpha/llm-context-window-calculator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20llm-context-window-calculator) to request access. Mention `llm-context-window-calculator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
