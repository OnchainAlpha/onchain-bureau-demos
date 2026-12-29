# MCP Resources Explorer for URIs and Read Responses

**[Try the live demo →](https://onchainalpha.github.io/mcp-resources-explorer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Explore a three-document catalog. Compare the metadata a client discovers with the content it receives after requesting one exact URI.

![A notebook resource list with the selected workshop brief and its plain-text contents](preview.png)

## Try it in your browser

1. Open **Discovery response** to inspect the metadata in `resources/list`. It includes a URI and MIME type for each entry.
2. Select **Pilot results**. A `resources/read` request returns the serialized JSON document inside a text content block.
3. Choose **Missing URI** to see a resource-not-found error. Edit the URI or choose a listed document to recover.

All three documents use a fictional `brief://` scheme. The URI is only a key in a local catalog. The demo never follows a link or reads a file.

The mock advertises resources after initialization. This catalog handles text only and performs exact URI matching. This independent Wirebrain teaching example uses the [Model Context Protocol 2025-11-25 specification](https://modelcontextprotocol.io/specification/2025-11-25/server/resources). It has no official affiliation with the MCP project. All examples run locally with fictional data, without a network transport or model calls.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { listResources, readResource } = require("./model.js");
const [first] = listResources().result.resources;
console.log(readResource(first.uri).result.contents[0].mimeType); // text/plain
```

[Download the demo](https://github.com/OnchainAlpha/mcp-resources-explorer/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20mcp-resources-explorer) to request access. Mention `mcp-resources-explorer` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
