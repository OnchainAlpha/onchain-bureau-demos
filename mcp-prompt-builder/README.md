# MCP Prompt Builder and Argument Playground

**[Try the live demo →](https://onchainalpha.github.io/mcp-prompt-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Choose a review template, supply a topic and evidence, then inspect the user message returned by a mock prompts/get request.

![A pilot review prompt rendered from workshop observations and an optional audience argument](preview.png)

## Try it in your browser

1. Select **Pilot review** to turn fictional workshop observations into a structured request for a reviewer.
2. Switch to **Interview guide**. The inputs stay the same but the suggested task changes.
3. Clear the audience to use the template’s default, then remove the topic. The mock returns an invalid-arguments error because the topic is required.

Open the discovery and request panels to compare the template’s argument declarations with the submitted string values. The response is a prompt for the next step. There is no generated answer.

The mock returns one user message per template. Required fields must contain text. Supplied arguments stay in the page. This independent Wirebrain teaching example uses the [Model Context Protocol 2025-11-25 specification](https://modelcontextprotocol.io/specification/2025-11-25/server/prompts). It has no official affiliation with the MCP project. All examples run locally with fictional data, without a network transport or model calls.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { listPrompts, getPrompt } = require("./model.js");
const template = listPrompts().result.prompts[0];
const reply = getPrompt(template.name, {topic:"Workshop", evidence:"Six of eight completed."});
console.log(reply.result.messages[0].role); // user
```

[Download the demo](https://github.com/OnchainAlpha/mcp-prompt-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mcp-prompt-builder) to request access. Mention `mcp-prompt-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
