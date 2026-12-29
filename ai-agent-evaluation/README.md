# AI agent evaluation and regression testing

**[Try the live demo →](https://onchainalpha.github.io/ai-agent-evaluation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare two versions of an AI routing agent using exact-match evaluation. Paste labeled outputs from a previous run and a candidate run. See which cases improved, regressed or still fail.

![An agent evaluation with higher overall pass rate and a regression in the introduction case.](preview.png)

## Try it in your browser

The six fictional cases show a gain from **4/6 to 5/6**, but the candidate sends the introduction to Sales instead of CRM. Turn off **Ignore case** and the lowercase invoice label becomes a second regression. Change the candidate label and watch the results update.

Each line has four non-empty fields separated by `|`. Keep the case names unique and leave vertical bars out of labels.

This local evaluator checks exact labels after trimming spaces. It does not call an AI model or assess open-ended writing quality. Review individual cases before making a release decision.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { sampleCases, evaluate } = require("./model.js");
const result = evaluate(sampleCases);
console.log(result.oldPass, result.newPass, result.regressions); // 4 5 1
```

[Download the demo](https://github.com/OnchainAlpha/ai-agent-evaluation/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20ai-agent-evaluation) to request access. Mention `ai-agent-evaluation` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
