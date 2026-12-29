# Cypress testing playground by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/cypress-testing-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Try a Cypress testing example on an interactive task list. Change the task state and compare the actual DOM count with the expected number of open or completed items.

![Cypress testing playground showing the sample cypress command chain](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20cypress-testing-playground) and mention `cypress-testing-playground`.

## Try the example

The page begins with two open tasks. Check **Draft a route** to make the count fail. Set the expected number to one to make it pass again. The generated chain targets this page’s `data-cy` container and each task’s `data-state` attribute.

For a real test, visit the fixture in Cypress and place the generated chain inside your test after setting the same task state. Read the [Cypress assertion documentation](https://docs.cypress.io/api/commands/should) for retry behavior.

This playground evaluates the DOM once per change. It does not run Cypress or simulate its retry timing.

This independent example uses fictional data and runs entirely in your browser. It does not control another browser or connect to a real service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/cypress-testing-playground/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate(["done","open","open"],"open",2).pass); // true
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
