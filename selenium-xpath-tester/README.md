# Selenium XPath Tester for a Local Element Tree

**[Try the live demo →](https://onchainalpha.github.io/selenium-xpath-tester/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Test an XPath locator against two fictional workshop cards. Compare a broad button search with a precise attribute or text match.

![Two workshop buttons highlighted inside a local fixture alongside the XPath locator and matching count](preview.png)

## Try it in your browser

1. Start with `//button`. Both buttons match.
2. Select **By attribute** to narrow the locator to the morning button. **By text** finds the heading labeled Print lab.
3. Try `//*[@id='later']` for one match or `//input` for none. Try `//button[1]` to see an unsupported expression.

This exercise treats the fixture as its entire document. It recognizes `//tag`, `//*`, an optional single attribute equality, or an exact direct text comparison. Tag and attribute names use lowercase HTML spelling. It parses these forms locally without handing arbitrary expressions to a browser engine.

The small XPath subset covers descendant tags, one attribute or exact direct text. Predicates such as positions and functions beyond text() are outside the example. This independent Wirebrain simulation runs offline in JavaScript. It has no official affiliation with Selenium.

## Selenium Python example

With `driver` displaying the local file, scope the search to the fixture with a relative XPath. This excludes the demo controls outside it.

```python
from selenium.webdriver.common.by import By

fixture = driver.find_element(By.ID, "fixture")
buttons = fixture.find_elements(By.XPATH, ".//button")
assert len(buttons) == 2
assert fixture.find_element(By.XPATH, ".//button[@id='early']").text == "Choose morning"
```

See [the Selenium documentation](https://www.selenium.dev/documentation/webdriver/elements/locators/) for the corresponding API and concepts. The demo displays the behavior locally and never executes Python or connects to a remote browser.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { matchFixture } = require("./model.js");
const matches = matchFixture("//button[@id='early']");
console.log(matches.length, matches[0].text); // 1 Choose morning
```

[Download the demo](https://github.com/OnchainAlpha/selenium-xpath-tester/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The JavaScript example needs no package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20selenium-xpath-tester) to request access. Mention `selenium-xpath-tester` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
