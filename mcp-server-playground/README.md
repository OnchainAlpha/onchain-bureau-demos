# MCP Server Playground for Tools and JSON-RPC

**[Try the live demo →](https://onchainalpha.github.io/mcp-server-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Edit a JSON-RPC request and dispatch it to a mock server. Discover two local tools, run a word count or turn a title into a URL slug.

![Editable tools/call request with a local word count and matching JSON-RPC response](preview.png)

## Try it in your browser

1. The default `tools/call` sends five words to `count_words`. Change the text and select **Run request**. The response echoes the request ID.
2. Select **List tools** to see two tool definitions with their input schemas.
3. Choose **Make slug**. Empty the text and run it again to see a tool error. Choose **Unknown tool** for a protocol error.

The model accepts one request at a time with a string or integer ID. It deliberately omits notifications and pagination. The slug tool targets ASCII titles. Nothing executes user-provided code.

The mock starts after initialization. Tool failures use isError while an unknown tool produces a JSON-RPC error. This independent Wirebrain teaching example uses the [Model Context Protocol 2025-11-25 specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools). It has no official affiliation with the MCP project. All examples run locally with fictional data, without a network transport or model calls.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { dispatch, toolExample } = require("./model.js");
const reply = dispatch(toolExample("count_words"));
console.log(reply.id, reply.result.content[0].text); // 2 5 words
```

[Download the demo](https://github.com/OnchainAlpha/mcp-server-playground/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mcp-server-playground) to request access. Mention `mcp-server-playground` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
