# Selenium Grid Simulator for Browser Slots and Session Queues

**[Try the live demo →](https://onchainalpha.github.io/selenium-grid-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Assign five fictional browser tests to matching slots. Add capacity, remove a browser or change the longest task to see what the queue does.

![A test schedule with two Chrome slots and one Firefox slot, showing session IDs and simulated start times](preview.png)

## Try it in your browser

1. All five tests arrive together. With two Chrome slots and one Firefox slot, the final test finishes at 9 seconds. Inspect the start of each bar to see how long the session waited.
2. Select **One of each**. Three Chrome tests share one slot and finish at 15 seconds.
3. Choose **No Firefox**. The two Firefox requests are listed as unassigned. They do not consume Chrome capacity or count as completed tests.

Jobs are considered in input order. Each takes the earliest available matching slot, with ties going to the first slot. The finish time covers assigned jobs only. Zero capacity leaves every job unassigned.

The model assumes independent slots, no startup delay and browser-name matching only. It illustrates one scheduling policy and omits shared node limits. This independent Wirebrain simulation runs offline in JavaScript. It has no official affiliation with Selenium.

## Selenium Python example

Inspect the browser names in two local Selenium options objects, corresponding to the two slot types in this fixture. This example starts no session and needs no Grid URL.

```python
from selenium import webdriver

requests = [webdriver.ChromeOptions(), webdriver.FirefoxOptions()]
for options in requests:
    capabilities = options.to_capabilities()
    print(capabilities["browserName"])
```

See [the Selenium documentation](https://www.selenium.dev/documentation/grid/architecture/) for the corresponding API and concepts. The demo displays the behavior locally and never executes Python or connects to a remote browser.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { scheduleGrid } = require("./model.js");
const plan = scheduleGrid(1, 0, 8);
console.log(plan.finish, plan.unassigned.length); // 15 2
```

[Download the demo](https://github.com/OnchainAlpha/selenium-grid-simulator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The JavaScript example needs no package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20selenium-grid-simulator) to request access. Mention `selenium-grid-simulator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
