# MCP Client Simulator and Initialization Trace

**[Try the live demo →](https://onchainalpha.github.io/mcp-client-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Follow the initialization exchange, switch server features on or off and see which discovery requests the client can make.

![Three local initialization messages with tool and resource discovery enabled](preview.png)

## Try it in your browser

1. The client requests the 2025-11-25 protocol revision. Step through its initialization request, the server response and the client’s final notification.
2. Disable **Tools**. The client can still discover resources. Select **Prompts** to add prompt discovery.
3. Choose **Older revision only**. This client supports just one revision, so the trace ends before the notification.

The server capabilities describe functionality offered by the mock server. In this example the client offers no optional capabilities of its own. A ready connection with no advertised discovery methods is a valid outcome.

The client supports one protocol revision. Trace buttons inspect simulated messages in memory and never open a transport. This independent Wirebrain teaching example uses the [Model Context Protocol 2025-11-25 specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle). It has no official affiliation with the MCP project. All examples run locally with fictional data, without a network transport or model calls.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { initializeSession } = require("./model.js");
const session = initializeSession(["tools", "prompts"]);
console.log(session.trace.length, session.methods.join(", ")); // 3 tools/list, prompts/list
```

[Download the demo](https://github.com/OnchainAlpha/mcp-client-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mcp-client-simulator) to request access. Mention `mcp-client-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
