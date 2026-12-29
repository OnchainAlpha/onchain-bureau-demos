# MCP Tool Schema Builder and Argument Validator

**[Try the live demo →](https://onchainalpha.github.io/mcp-tool-schema-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Define the inputs for a fictional notes search tool. Switch field types, require a value and test a JSON object against the generated schema.

![A notes search tool with a required query, integer limit and validated example arguments](preview.png)

## Try it in your browser

1. The tool starts with a mandatory nonempty `query` and an optional integer `limit` between 1 and 50. Select **Wrong type** to try a quoted number.
2. Select **Omit field** and turn on **Require the second field**. The previously valid request now fails.
3. Choose **Boolean** and rename the second field to `includeArchived`. Choose **Match schema** to build a valid example.

The generated object includes the tool name, description and `inputSchema` for a `tools/list` response. The editable JSON is the arguments object that would appear under `params.arguments` in a `tools/call` request.

The small validator covers only rules generated here. It accepts a required query, one configurable field and no additional properties. No search runs. This independent Wirebrain teaching example uses the [Model Context Protocol 2025-11-25 specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools). It has no official affiliation with the MCP project. All examples run locally with fictional data, without a network transport or model calls.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { defineTool, checkArguments } = require("./model.js");
const tool = defineTool("limit", "integer", true);
console.log(checkArguments(tool, { query: "launch" })[0]); // Missing limit.
```

[Download the demo](https://github.com/OnchainAlpha/mcp-tool-schema-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mcp-tool-schema-builder) to request access. Mention `mcp-tool-schema-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
