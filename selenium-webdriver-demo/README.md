# Selenium WebDriver Demo for Select Lists and Checkboxes

**[Try the live demo →](https://onchainalpha.github.io/selenium-webdriver-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Choose an expected workshop session and kit option. Run the simulated WebDriver steps against a working form, then change the form by hand to see which check fails.

![A two-step booking scenario beside a local form with a session selector and a materials checkbox](preview.png)

## Try it in your browser

1. The fixture starts with a morning session and no kit. The expected state is afternoon with a kit. Select **Run steps** to update the actual controls.
2. Untick the kit in the booking form. Only the checkbox assertion fails.
3. Run the steps twice. The second run leaves the kit alone because the checkbox is already in the desired state.

The simulated test locates the two elements by ID. The summary price comes from fictional workshop fees of $20 in the morning or $25 in the afternoon, plus $5 for the kit.

This fixture has no submission or payment action. The steps affect only the two controls on this page. This independent Wirebrain simulation runs offline in JavaScript. It has no official affiliation with Selenium.

## Selenium Python example

With a Python WebDriver instance named `driver` already displaying this local `index.html`, select a session by value and check the kit only when needed.

```python
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

session = Select(driver.find_element(By.ID, "session"))
session.select_by_value("afternoon")
kit = driver.find_element(By.ID, "kit")
if not kit.is_selected():
    kit.click()
assert session.first_selected_option.get_attribute("value") == "afternoon"
assert kit.is_selected()
```

See [the Selenium documentation](https://www.selenium.dev/documentation/webdriver/support_features/select_lists/) for the corresponding API and concepts. The demo displays the behavior locally and never executes Python or connects to a remote browser.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { bookingTest } = require("./model.js");
const target = {session:"afternoon", kit:true};
const state = bookingTest(target, target);
console.log(state.passed, state.total); // 2 30
```

[Download the demo](https://github.com/OnchainAlpha/selenium-webdriver-demo/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The JavaScript example needs no package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20selenium-webdriver-demo) to request access. Mention `selenium-webdriver-demo` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
